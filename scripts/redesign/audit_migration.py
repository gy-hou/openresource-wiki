"""Compare a fresh MkDocs build with the finished Astro dist at the same revision."""
import argparse
from collections import Counter
import hashlib
import html
import json
from pathlib import Path
import re
from urllib.parse import unquote

BASE = "/openresource-wiki"
ROOT = Path(__file__).resolve().parents[2]


def body_text(fragment):
    return html.unescape(re.sub(r"<[^>]+>", "", fragment))


def codes(markup):
    values = re.findall(r"<pre\b[^>]*>(.*?)</pre>", markup, re.S)
    values.extend(re.findall(r'<div class="prompt-content">(.*?)</div>', markup, re.S))
    # MkDocs/Pygments strips indentation on otherwise empty lines; Shiki retains it.
    return Counter(re.sub(r"(?m)^[ \t]+$", "", body_text(value)).strip("\n") for value in values)


def words(fragment):
    # Normalize typography and HTML list markers. Preserves letters, CJK and numbers.
    return "".join(c for c in body_text(fragment) if c.isalnum())


def prose_passages(markup):
    markup = re.sub(r"<pre[^>]*>.*?</pre>", "", markup, flags=re.S)
    passages = []
    for _, fragment in re.findall(r"<(p|li)\b[^>]*>(.*?)</\1>", markup, re.S):
        if "<p" in fragment or "<li" in fragment:
            continue
        passage = words(fragment)
        if len(passage) >= 8:
            passages.append(passage)
    return passages


def cells(markup):
    return Counter(body_text(value).strip() for value in re.findall(r"<t[dh]\b[^>]*>(.*?)</t[dh]>", markup, re.S))


def original_prose(markup):
    return markup.split('<article class="md-content__inner md-typeset">', 1)[-1].split('<aside class="md-source-file">', 1)[0]


def ids(markup):
    return {html.unescape(value) for value in re.findall(r'\bid="([^"]+)"', markup)}


def external(markup):
    return {html.unescape(link) for link in re.findall(r'href="(https?://[^"]+)"', markup)
            if '/edit/main/docs/' not in link and '/blob/main/docs/' not in link}


def compare(legacy, dist):
    meta = json.loads((ROOT/"reports/redesign/route-map.json").read_text())
    errors = []
    results = Counter()
    merged_ideas = ""
    for row in meta["pages"]:
        route = row["new_url"].removeprefix(BASE).strip("/")
        after = (dist/route/"index.html").read_text()
        results["collection pages"] += 1
        if row["type"] == "idea":
            merged_ideas += after
    for row in meta["pages"]:
        if row["type"] == "idea":
            continue
        route = row["new_url"].removeprefix(BASE).strip("/")
        before = original_prose((legacy/route/"index.html").read_text())
        after = (dist/route/"index.html").read_text()
        results["legacy sitemap pages"] += 1
        old_ids = {i for i in ids(before) if i.startswith(("__span-", "__tabbed_", "__codelineno-"))}
        old_ids.update(re.findall(r'<h[1-6]\b[^>]*\bid="([^"]+)"', before))
        old_ids.discard("__comments")  # An inherited widget, separately audited in HANDOFF.
        old_ids.update(meta["legacy_content_anchors"].get("/"+route+"/" if route else "/", []))
        results["legacy fragments"] += len(old_ids)
        missing_ids = old_ids - ids(after)
        if missing_ids:
            errors.append(f"{route or '/'}: absent fragments {sorted(missing_ids)}")
        if row["type"] in {"article","tool","project"} or row["source"].startswith("docs/about/") or route == "ideas":
            check = after + merged_ideas if route == "ideas" else after
            for name, extract in [("code / prompt blocks", codes), ("table cells", cells)]:
                old_values, new_values = extract(before), extract(check)
                results[name] += old_values.total()
                if old_values - new_values:
                    errors.append(f"{route}: {sum((old_values-new_values).values())} missing {name}")
            rendered = words(check)
            for passage in prose_passages(before):
                # The current UI links to Discussions directly in the About page.
                if route == "about" and passage == words("每个页面底部都有评论区（基于 GitHub Discussions），欢迎留言讨论！"):
                    continue
                results["authored prose passages"] += 1
                if passage not in rendered:
                    errors.append(f"{route}: missing paragraph/list wording {passage[:80]}")
            old_links = external(before)
            mapped = {"https://platform.deepseek.com/docs": "https://api-docs.deepseek.com/",
                      "https://gy-hou.github.io/openresource-wiki/": BASE + "/"}
            # An authored macro named a GitHub repo now returning HTTP 404.
            # Its exact name and current status are retained as plain text.
            if "https://github.com/gy-hou/openclaw" in old_links:
                old_links.remove("https://github.com/gy-hou/openclaw")
                if "gy-hou/openclaw" not in check:
                    errors.append(f"{route}: missing original OpenClaw repository attribution")
            for url in old_links:
                target = mapped.get(url, url)
                if target not in html.unescape(check):
                    errors.append(f"{route}: missing authored external source {url}")
            results["authored external source links (per page)"] += len(old_links)
    for asset in meta["assets"]:
        file = dist / unquote(asset["new_url"].removeprefix(BASE+"/"))
        if not file.is_file() or hashlib.sha256(file.read_bytes()).hexdigest() != asset["sha256"]:
            errors.append(f"Missing or altered asset {asset['file']}")
        results["asset hashes"] += 1
    print(json.dumps(dict(results), ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit("\n".join(errors))
    print("All legacy comparisons passed.")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--legacy-site", type=Path, required=True)
    p.add_argument("--dist", type=Path, default=ROOT/"web/dist")
    args = p.parse_args()
    compare(args.legacy_site, args.dist)
