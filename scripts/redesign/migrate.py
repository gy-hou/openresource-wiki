"""One-time MkDocs import. Run in a disposable worktree or supply --output.

The legacy strict build is migration evidence, never an Astro build dependency.
Use the Python environment from requirements.txt; see MIGRATION.md.
"""
from __future__ import annotations

import argparse
import ast
import csv
import hashlib
import html
import json
import posixpath
import re
import shutil
import subprocess
import textwrap
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit
from xml.etree import ElementTree

import yaml


ROOT = Path(__file__).resolve().parents[2]
BASE = "/openresource-wiki"
ORIGIN = "https://gy-hou.github.io"
GROUP = {"article": "articles", "project": "projects", "idea": "ideas", "tool": "tools", "page": "pages"}
IDEA_SLUGS = ["llm-knowledge-base", "agent-memory", "xiaohongshu-workflow", "quant-research",
              "personal-finance-agent", "ai-literature-review", "open-academic-tools",
              "open-source-cold-start", "technical-writing"]
FENCE = re.compile(r"(?m)^(?P<indent>[ ]*)(?P<marker>`{3,}|~{3,})[^\n]*\n[\s\S]*?^(?P=indent)(?P=marker)[ \t]*$")
HEADING = re.compile(r"(?m)^(#{1,6}) +(.+)$")
# Relative document URLs, including the source filename with a literal space.
LINK = re.compile(r"(!?)\[([^\]\n]*)\]\(([^()\n]+)\)")
H_TAG = re.compile(r'<h([1-6])\b[^>]*?\bid="([^"]+)"[^>]*>(.*?)</h\1>', re.S)
TAG = re.compile(r"<[^>]+>")
HTML_A = re.compile(r'<a\b([^>]*)>(.*?)</a>', re.S)


def text(value):
    return " ".join(html.unescape(TAG.sub("", value)).split())


def heading_text(value):
    value = re.sub(r'<a class="headerlink".*?</a>', "", value, flags=re.S)
    return text(value)


def note_marker(anchor):
    return f" <!--legacy:{anchor}-->"


def alias(anchor):
    return f'<span id="{html.escape(anchor, quote=True)}"></span>'


def relative(current, path):
    route, sep, fragment = path.partition("#")
    if route == current and sep:
        return "#" + fragment
    path = posixpath.relpath(route, current)
    if route.endswith("/"):
        path += "/"
    return quote(path, safe="/.-_~") + (sep + quote(fragment, safe=":-_") if sep else "")


def no_markup(line):
    return text(re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", line).replace("**", "").replace("`", "").strip(" >"))


def as_markdown(data, body):
    header = yaml.safe_dump(data, allow_unicode=True, sort_keys=False, width=500).strip()
    return f"---\n{header}\n---\n\n{body.strip()}\n"


def kind(source):
    if source.startswith("blog/posts/"):
        return "article"
    if not source.endswith("/index.md"):
        if source.startswith("projects/"):
            return "project"
        if source.startswith(("prompts/", "skills/", "toolbox/")):
            return "tool"
    return "page"


def section(source):
    if source.startswith("prompts/"):
        return "提示词"
    if source.startswith("skills/"):
        return "技能"
    return {"ai-platforms": "AI 平台", "dev-tools": "开发工具", "workflows": "工作流"}.get(source.split("/")[1])


def extract_section(html_body, css):
    m = re.search(rf'<[^>]+class="{re.escape(css)}"[^>]*>(.*?)</(?:p|div|span)>', html_body, re.S)
    return text(m[1]) if m else ""


def old_site(site):
    sitemap = ElementTree.parse(site / "sitemap.xml")
    pages, source_routes = {}, {}
    for entry in sitemap.findall(".//{*}loc"):
        route = unquote(urlsplit(entry.text).path).removeprefix(BASE)
        path = site / route.strip("/") / "index.html"
        raw = path.read_text()
        # Material's generated RSS/archive/404 pages have no source edit link.
        edit = re.search(r'href="https://github.com/gy-hou/openresource-wiki/edit/main/docs/([^"]+\.md)"', raw)
        if edit:
            source_routes[unquote(edit[1])] = route
        pages[route] = raw
    return pages, source_routes


def old_headings(raw):
    region = raw.split('<article class="md-content__inner md-typeset">', 1)[-1]
    region = region.split('<aside class="md-source-file">', 1)[0]
    return [(int(level), anchor, heading_text(label)) for level, anchor, label in H_TAG.findall(region)
            if not anchor.startswith("__")]


def archives(raw, route):
    links = {}
    for _, anchor, content in H_TAG.findall(raw):
        m = re.search(r'<a class="toclink" href="([^"]+)"', content)
        if m and anchor not in links:
            links[anchor] = {"id": anchor, "title": heading_text(content),
                             "route": unquote(urljoin(route, m[1]))}
    return list(links.values())


def normalize_url(url, source, route, source_routes, pages):
    if url == "https://platform.deepseek.com/docs":
        return "https://api-docs.deepseek.com/"
    parts = urlsplit(url.strip())
    if parts.scheme or parts.netloc:
        if parts.netloc != "gy-hou.github.io" or not parts.path.startswith(BASE + "/"):
            return url
    if not parts.path:
        return url
    path = unquote(parts.path)
    if path.startswith(BASE + "/"):
        path = path[len(BASE):]
    source_path = posixpath.normpath(posixpath.join(posixpath.dirname(source), path)).lstrip("/")
    if source_path in source_routes:
        target = source_routes[source_path]
    elif source_path.startswith("assets/"):
        target = "/" + source_path
    else:
        target = unquote(urljoin(route, path))
        if target not in pages and "/" + source_path + "/" in pages:
            target = "/" + source_path + "/"
    # Both linked headings in the old hand-written cards used Chinese labels
    # while Python-Markdown emitted ASCII-only IDs.
    target_fragment = {"综合评分": "_2", "框架层": "_1"}.get(unquote(parts.fragment), unquote(parts.fragment))
    if target not in pages and not target.startswith("/assets/") and not target.endswith((".xml", ".json")) and target != "/search/":
        raise ValueError(f"Unresolved internal URL: {source} -> {url}: {target}")
    result = relative(route, target)
    return result + ("?" + parts.query if parts.query else "") + ("#" + quote(target_fragment, safe=":-_") if target_fragment else "")


def expand_macro(expr, route):
    """Only known source macros, interpreted as literal data without executing source."""
    node = ast.parse(expr.strip(), mode="eval").body

    def expand(call):
        if not isinstance(call, ast.Call) or not isinstance(call.func, ast.Name):
            raise ValueError(expr)
        name = call.func.id
        if name == "card_row":
            return "\n\n".join(expand(arg) for arg in call.args)
        args = [ast.literal_eval(arg) for arg in call.args]
        kwargs = {kw.arg: ast.literal_eval(kw.value) for kw in call.keywords}
        if name == "github_repo":
            if args[0] == "gy-hou/openclaw":
                return "原文引用的 GitHub 仓库为 `gy-hou/openclaw`，该地址目前无法公开访问。"
            return f"[{args[0]}](https://github.com/{args[0]})"
        if name == "xhs_note":
            label, url, likes, stars, summary = args
            stats = f"{likes} 赞" + (f" · {stars} 收藏" if stars else "")
            return f"[小红书原帖 · {label}]({url})\n\n{summary}（原文记录：{stats}）"
        if name == "blog_cover":
            src = relative(route, f"/assets/images/blog/covers/{args[0]}.jpg")
            return f'<img src="{src}" alt="文章封面" loading="lazy" />'
        if name == "prompt":
            return f"**{kwargs.get('tag', '提示词')}**\n\n```text\n{args[0]}\n```"
        raise ValueError(f"Unknown macro {name}")
    return expand(node)


def restore_blocks(body, blocks):
    def restore(m):
        indent, index = m.groups()
        return textwrap.indent(blocks[int(index)], indent)
    return re.sub(r"(?m)^([ ]*)@@ORWCODE(\d+)@@$", restore, body)


def protect_blocks(body):
    blocks = []
    def hold(m):
        indent = m["indent"]
        # Dedent only the owning tab/admonition indent, preserve the code inside.
        block = "\n".join(line[len(indent):] if line.startswith(indent) else line for line in m[0].split("\n"))
        blocks.append(block)
        return indent + f"@@ORWCODE{len(blocks)-1}@@"
    return FENCE.sub(hold, body), blocks


def extensions(body):
    tab_index = 0
    lines = body.splitlines()
    result = []
    i = 0
    while i < len(lines):
        line = lines[i]
        start = re.fullmatch(r'(===|!!!|\?\?\?\+?) *(?:[\w-]+ +)?"([^"]+)"', line)
        i += 1
        if not start:
            result.append(line)
            continue
        block = []
        while i < len(lines) and (not lines[i].strip() or lines[i].startswith("    ")):
            block.append(lines[i][4:])
            i += 1
        content = "\n".join(block).strip("\n")
        marker, label = start.groups()
        if marker == "!!!":
            result.extend([f'<aside class="callout">', "", f"**{label}**", "", content, "", "</aside>", ""])
        else:
            tab_id = ""
            if marker == "===":
                tab_index += 1
                tab_id = f' id="__tabbed_1_{tab_index}"'
            result.extend([f'<details{tab_id}{" open" if marker.endswith("+") else ""}><summary>{html.escape(label)}</summary>', "", content, "", "</details>", ""])
    return "\n".join(result)


def convert_body(body, source, route, headings, source_routes, pages):
    body, blocks = protect_blocks(body)
    body = re.sub(r'(?s)<div class="blog-share">.*$', '[小红书主页](https://xhslink.com/m/3lRU7a53RSt) · [本站 GitHub](https://github.com/gy-hou/openresource-wiki)', body)
    body = re.sub(r'<div class="md-tags">(.*?)</div>', lambda m: " · ".join(re.findall(r'<span[^>]*>([^<]+)</span>', m[1])), body, flags=re.S)
    body = re.sub(r'<span class="md-tag[^"]*">(.*?)</span>', r"**\1**", body)
    body = body.replace(":material-github: ", "")
    body = re.sub(r'\{\s*\.[.\w\s-]+\}', '', body)
    body = re.sub(r'<!--\s*(?:more|TODO:.*?)\s*-->', '', body, flags=re.S)

    def link(m):
        image, label, url = m.groups()
        href = normalize_url(url, source, route, source_routes, pages)
        if image:
            return f'<img src="{html.escape(href, quote=True)}" alt="{html.escape(label, quote=True)}" loading="lazy" />'
        return f"[{label}]({href})"
    body = LINK.sub(link, body)
    body = re.sub(r'\{\{(.*?)\}\}', lambda m: expand_macro(m[1], route), body, flags=re.S)
    ids = iter(headings)
    def heading(m):
        marks, title = m.groups()
        title = re.sub(r' +\{\s*#[^}]+\}\s*$', '', title).strip()
        entry = next(ids, None)
        if not entry or entry[0] != len(marks):
            raise ValueError(f"Old heading mismatch at {source} / {title}: {entry}")
        if len(marks) == 1:
            return alias(entry[1])
        return f"{marks} {title}{note_marker(entry[1])}"
    body = HEADING.sub(heading, body)
    if list(ids):
        raise ValueError(f"Unmapped source headings: {source}")
    body = extensions(body)
    return restore_blocks(body, blocks).strip()


def listing_material(raw, source, route, routes, pages):
    items = []
    for attrs, body in HTML_A.findall(raw):
        href = re.search(r'href="([^"]*)"', attrs)
        if not href: continue
        target = normalize_url(html.unescape(href[1]), source, route, routes, pages)
        label = extract_section(body, "card-title")
        if not label:
            h = re.search(r'<h2>(.*?)</h2>', body, re.S)
            label = text(h[1]) if h else text(body)
        description = extract_section(body, "card-desc") or text(" ".join(re.findall(r'<p>(.*?)</p>', body, re.S)))
        meta = extract_section(body, "card-meta") or extract_section(body, "section-list-meta")
        details = " · ".join(filter(None, [description, meta]))
        items.append(f"- [{label}]({target})" + (f" — {details}" if details else ""))
    lead = extract_section(raw, "section-lead")
    guidance = extract_section(raw, "section-guide")
    if "暂无内容" in raw:
        guidance = "暂无内容，敬请期待。"
    return "\n\n".join(filter(None, [lead, guidance, "\n".join(items)]))


@dataclass
class Entry:
    data: dict
    body: str
    old_route: str
    note: str = ""


def home(raw):
    featured = re.search(r"\{\{ featured\((.*?)\) \}\}", raw, re.S)
    links = [f"- [{title}]({url})" for title,url,cover in ast.literal_eval(featured[1])]
    return "\n\n".join([
        "## 精选内容" + note_marker("_1"), "\n".join(links),
        "## 板块导航" + note_marker("_2"),
        "[文章](blog/) · [工具库](toolbox/) · [项目](projects/) · [想法](ideas/)",
        "## 邮箱订阅" + note_marker("_4"), alias("newsletter"),
        "原邮箱订阅入口目前无法访问。可通过 [RSS](feed_rss_created.xml) 订阅更新。",
        "原首页记录的小红书账号为 Lucas｜AI X Fintech，当时为 2,060 粉丝、7,164 获赞与收藏。",
        "[小红书 · Lucas｜AI X Fintech](https://xhslink.com/m/3lRU7a53RSt) · [RSS](feed_rss_created.xml) · [GitHub](https://github.com/gy-hou/openresource-wiki) · [贡献指南](https://github.com/gy-hou/openresource-wiki/blob/main/CONTRIBUTING.md)"])


def extract_ideas(body, old, routes, pages):
    content = body.split("*有想讨论", 1)[0]
    groups = re.split(r'^=== "([^"]+)"\s*$', content, flags=re.M)
    old_sections = re.findall(r'<details class="tip">\s*<summary>(.*?)</summary>(.*?)</details>', old, re.S)
    ideas, old_links = [], []
    for category, group in zip(groups[1::2],groups[2::2]):
        pieces = re.split(r'^    \?\?\? tip "([^"]+)"\s*$', group, flags=re.M)
        for title, content in zip(pieces[1::2], pieces[2::2]):
            label, fragment = old_sections[len(ideas)]
            assert heading_text(label) == title
            slug = IDEA_SLUGS[len(ideas)]
            route = f"/ideas/{slug}/"
            original = textwrap.dedent(content).strip()
            heads = old_headings(fragment)
            for _, anchor, heading in heads:
                old_links.append(dict(id=anchor, title=heading, route=route + "#" + anchor, ideaTitle=title))
            summary = next(no_markup(line) for line in original.splitlines() if line.strip() and not line.startswith("#"))
            # Choose complete source sentences where the opening paragraph merely introduces a list.
            excerpt = {
                "agent-memory": "没有哪个方案能同时做到：记得准、忘得掉、找得到。",
                "xiaohongshu-workflow": "小红书内容生产的瓶颈不在写作，而在选题 + 排版 + 分发。",
                "quant-research": "让 AI 做繁琐的脏活，人类做判断。",
                "ai-literature-review": "让 AI 做流程中的辅助，而不是端到端的生成。",
                "technical-writing": "把分散在小红书、聊天记录、笔记里的内容结构化，开源出来。",
            }.get(slug)
            if excerpt:
                assert excerpt.rstrip("。") in no_markup(original), (slug, excerpt)
                summary = excerpt
            data = dict(key="idea-"+slug, type="idea", route=route, title=title, summary=summary, tags=[category],
                        category=category, source="ideas/index.md")
            ideas.append(Entry(data, convert_body(original, "ideas/index.md", route, heads, routes, pages),
                               "/ideas/#"+heads[0][1], "原折叠条目拆分；未提供记录日期"))
    assert len(ideas) == len(IDEA_SLUGS) == len(old_sections)
    return ideas, old_links


def migrate(site, output, replace):
    pages, routes = old_site(site)
    docs = ROOT / "docs"
    inputs = sorted(p for p in docs.rglob("*.md") if not any(x in {"_templates","assets"} for x in p.relative_to(docs).parts))
    for path in inputs:
        src = path.relative_to(docs).as_posix()
        if src not in routes:
            candidate = "/" + re.sub(r"(?:^|/)index\.md$", "", src).removesuffix(".md").strip("/")
            if candidate != "/":
                candidate += "/"
            if candidate not in pages:
                raise ValueError(f"No built page for {src}: {candidate}")
            routes[src] = candidate
    entries = []
    source_assets = {}
    special = {}
    for path in inputs:
        src = path.relative_to(docs).as_posix()
        route = routes[src]
        old = pages[route]
        front, body = path.read_text().split("---", 2)[1:]
        meta = yaml.safe_load(front) or {}
        if any(meta.get(field) for field in ("private", "draft", "isDraft")):
            raise ValueError(f"Unexpected nonpublic source in legacy sitemap: {src}")
        type_ = kind(src)
        title_heading = re.search(r"^# (.+)$", body, re.M)
        title = meta.get("title") or (title_heading[1] if title_heading else "首页")
        summary = next((no_markup(s) for s in body.splitlines() if s.startswith("> ")), "")
        summary = re.sub(r"^(?:💡\s*适用场景[：:]|🛠️\s*)", "", summary)
        if src == "about/index.md":
            summary = "作者、研究方向、技术栈与公开联系入口。"
        summary = summary or extract_section(body, "section-lead") or {
            "/about/":"关于作者的研究方向、项目实践与公开联系入口。",
            "/404/":"你要找的页面不存在，可能已经被移动或删除。",
            "/":"记录我做过的项目、正在思考的问题，以及值得分享的工具和经验。"
        }.get(route, title)
        key = src.removesuffix(".md").replace("/", "-").replace(" ", "-")
        data = dict(key=key, type=type_, route=route, title=title, summary=summary, tags=meta.get("tags", []), source=src)
        syntax = {"fenced-code": r"^\s*(?:`{3,}|~{3,})", "table":r"^\s*\|.+\|", "admonition":r"^\s*!!!",
                  "details":r"^\s*\?\?\?", "tabs":r"^\s*===", "images":r"!\[|<img", "attribute-list":r"\{ [.#]",
                  "raw-html":r"^\s*<(?!\!)\w+", "macro":r"\{\{", "checklist":r"^- \[[ xX]\]", "snippet":r'^\s*--8<'}
        source_assets[src] = sorted(set(re.findall(r'(?:src="|!\[[^\]]*\]\()([^"\)]+(?:\.jpg|\.png|\.svg))', body)))
        special[src] = ", ".join(k for k,v in syntax.items() if re.search(v,body,re.M))
        if meta.get("authors"): data["author"] = "、".join(meta["authors"])
        if meta.get("date"): data["pubDate"] = meta["date"].isoformat()
        if meta.get("categories"): data["category"] = meta["categories"][0]
        if type_ == "tool": data["category"] = section(src)
        if type_ == "project":
            data["cover"] = "/assets/images/projects/" + path.stem + ".svg"
            repo = re.search(r'\[:material-github:.*?\]\((.*?)\)', body)
            if repo: data["repo"] = repo[1]
            # Use the authored project directory's own status description.
            listing = (docs / "projects/index.md").read_text()
            card = re.search(rf'<a class="card" href="{re.escape(path.stem)}/">(.*?)</a>', listing, re.S)
            if card:
                data["status"] = extract_section(card[1],"card-meta").split(" · ")[-1]
            if path.stem == "openresource-wiki":
                data["demo"] = "/"
        if src == "about/roadmap.md":
            data["updatedDate"] = re.search(r"最后更新：(\d{4}-\d\d-\d\d)", body)[1]
        note = ""
        if src == "ideas/index.md":
            ideas, links = extract_ideas(body, old, routes, pages)
            entries.extend(ideas)
            # Older links pointed into a single tabbed document. Keep those precise
            # fragment destinations reachable without JavaScript, at the old URL.
            sections = []
            categories = []
            for idea in ideas:
                category = idea.data["category"]
                if category not in categories:
                    categories.append(category)
                    sections.append(alias(f"__tabbed_1_{len(categories)}"))
                target = idea.data["route"]
                parts = [alias(row["id"]) + f'[{row["title"]}]({relative(route,row["route"])})'
                         for row in links if row["route"].startswith(target + "#")]
                sections.append(f'**[{idea.data["title"]}]({relative(route,target)})**\n\n' + " · ".join(parts))
            body = "导览：按主题展开阅读；每条想法都可继续转化为文章或项目任务。\n\n## 原栏目章节\n\n" + "\n\n".join(sections) + "\n\n有想讨论的想法，欢迎提 [Issue](https://github.com/gy-hou/openresource-wiki/issues)。"
            note = "9 个原有折叠条目拆出详情，保留旧章节锚点"
        elif src == "index.md":
            body = home(body)
            note = "首页导览由列表组件承载；原精选、订阅和公开联系入口保留"
        elif src == "tags.md":
            data["legacyLinks"] = [{"id":anchor,"route":route+"#"+anchor,"title":name}
                                   for _,anchor,name in old_headings(old) if anchor.startswith("tag:")]
            body = "[文章](../blog/) · [工具库](../toolbox/)"
            note = "主题列表改由公开集合计算；保留旧标签锚点"
        elif src == "404.md":
            body = f"""[回到首页]({BASE}/) · [搜索内容]({BASE}/search/) · [浏览标签]({BASE}/tags/)

你要找的页面不存在，可能已经被移动或删除。

可以检查链接拼写，或通过 [GitHub Issues](https://github.com/gy-hou/openresource-wiki/issues) 反馈。"""
            heads = old_headings(old)
            if heads: body = alias(heads[0][1]) + "\n\n" + body
        elif '<div class="section-page">' in body:
            body = listing_material(body, src, route, routes, pages)
            if src == "blog/index.md": data["legacyLinks"] = archives(old, route)
        else:
            body = convert_body(body, src, route, old_headings(old), routes, pages)
            if src == "about/index.md":
                # The legacy final line describes a Giscus widget, not author prose.
                body = body.replace("每个页面底部都有评论区（基于 GitHub Discussions），欢迎留言讨论！", "也欢迎前往 [GitHub Discussions](https://github.com/gy-hou/openresource-wiki/discussions) 留言讨论。")
            # Old prompt pages contain an editorial comment under an otherwise
            # empty “效果示例” heading. Keep the bookmark without a blank section.
            body = re.sub(r"(?m)^## 效果示例 <!--legacy:([^>]+)-->\s*(?=^## )",
                          lambda m: alias(m[1])+"\n\n",body)
            if "占位" in body: note = "旧站已公开的原稿含作者标注的占位文字，照录；未补造事实"
        entries.append(Entry(data,body,route,note))

    for route in sorted(set(pages) - {e.data["route"] for e in entries}):
        if not route.startswith(("/blog/archive/", "/blog/category/")):
            raise ValueError(f"Unmapped generated route {route}")
        heads = old_headings(pages[route]); year = "/archive/" in route
        label = heads[0][2]
        title = label + (" 年文章" if year else " · 文章")
        data = dict(key="index-"+route.strip("/").replace("/","-"), type="page", title=title, route=route,
                    summary=f"浏览{label}{' 年发表' if year else '分类下'}的文章。",tags=[],
                    legacyLinks=archives(pages[route],route))
        entries.append(Entry(data, alias(heads[0][1]) + "\n\n" + "[全部文章]("+relative(route,"/blog/")+")",
                             route, "MkDocs 博客插件自动生成的归档/分类页"))

    public = output / "web/public"
    wiki = output / "web/src/content/wiki"
    report = output / "reports/redesign"
    targets = [(wiki / GROUP[e.data['type']] / (e.data['key'] + ".md"),e) for e in entries]
    counts = Counter(e.data['type'] for e in entries)
    assert len({p for p,e in targets}) == len({e.data['route'] for e in entries}) == len(entries)
    if not replace and any(p.exists() for p,e in targets):
        raise SystemExit("Content already exists. Use --output with a fresh directory; --replace explicitly overwrites imported entries.")
    for folder in (wiki, report, public):
        folder.mkdir(exist_ok=True, parents=True)
    def local(p):
        return p.relative_to(output).as_posix()

    rows = []
    map_rows = []
    anchors = {}
    for target,e in targets:
        d = e.data
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(as_markdown(d,e.body))
        src = d.get("source")
        original = ("docs/"+src if src else "mkdocs.yml#plugins.blog")
        date_source = "frontmatter.date" if "pubDate" in d else "正文最后更新" if "updatedDate" in d else "原稿未提供"
        resource_refs = sorted({unquote(v) for v in re.findall(r'(?:src|href)="([^"]*assets/[^"]+)"',e.body)})
        row = dict(source=original,old_url=BASE+e.old_route,new_url=BASE+d["route"],file=local(target),
                   type=d["type"],title=d["title"],public="yes",date_source=date_source,
                   special_syntax=special.get(src,"插件生成"),resource_refs=" | ".join(sorted(set(source_assets.get(src,[]) + resource_refs))),
                   migration_status="已迁移",notes=e.note)
        rows.append(row)
        map_rows.append(dict(row))
        ids = re.findall(r'<!--legacy:([^>]+)-->|\bid="([^"]+)"',e.body)
        anchors[d["route"]] = sorted(set([x or y for x,y in ids]+[l["id"] for l in d.get("legacyLinks",[])]))
    for src in sorted([*docs.glob("_templates/*.md"),docs/"assets/ai/wiki-assistant-index.md"]):
        rows.append(dict(source="docs/"+src.relative_to(docs).as_posix(),old_url="",new_url="",file="",type="excluded",
                         title=src.stem,public="no",date_source="",special_syntax="",resource_refs="",migration_status="排除",
                         notes="mkdocs.yml exclude_docs；旧站不公开"))
    anchors["/"] = sorted(set(anchors["/"] + ["_3", "最近更新"]))
    assets = []
    for src in sorted((docs/"assets/images").rglob("*")):
        if not src.is_file() or src.name.startswith("."): continue
        name = src.relative_to(docs).as_posix()
        dest = public / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src,dest)
        assets.append(dict(source="docs/"+name, file=local(dest), old_url=BASE+"/"+name,new_url=BASE+"/"+name,
                           sha256=hashlib.sha256(src.read_bytes()).hexdigest()))
    with (report/"content-inventory.csv").open("w", newline="", encoding="utf-8-sig") as fp:
        writer = csv.DictWriter(fp,rows[0].keys(),lineterminator="\n")
        writer.writeheader();writer.writerows(rows)
    source_paths = ["docs", "mkdocs.yml", "overrides", "main.py", "requirements.txt"]
    def git(*args):
        return subprocess.check_output(["git", "-C", str(ROOT), *args], text=True).strip()
    content_revision = git("log", "-1", "--format=%H", "--", *source_paths)
    changed_sources = git("status", "--porcelain", "--", *source_paths).splitlines()
    index = dict(base=BASE, source_commit=content_revision, uncommitted_sources=changed_sources,
                 legacy_sitemap_pages=len(pages),
                 source_markdown=len(inputs), collection_counts=dict(counts), pages=map_rows,
                 assets=assets, legacy_content_anchors=anchors,
                 compatibility=[{"old_url":BASE+s,"new_url":BASE+s} for s in (
                     "/404.html","/feed_rss_created.xml","/feed_rss_updated.xml","/feed_json_created.json",
                     "/feed_json_updated.json","/sitemap.xml","/sitemap.xml.gz","/robots.txt")])
    (report/"route-map.json").write_text(json.dumps(index,ensure_ascii=False,indent=2)+"\n")
    print(f"{len(inputs)} public Markdown sources, {len(pages)} legacy sitemap pages, {len(entries)} collection records: {dict(counts)}, {len(assets)} assets.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--legacy-site", type=Path, required=True, help="Output of mkdocs build --strict -d PATH")
    parser.add_argument("--output", type=Path, default=ROOT)
    parser.add_argument("--replace", action="store_true", help="Overwrite imported snapshot files, only in an approved migration worktree")
    args = parser.parse_args()
    migrate(args.legacy_site.resolve(), args.output.resolve(), args.replace)
