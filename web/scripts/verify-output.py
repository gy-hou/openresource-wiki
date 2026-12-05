"""Verify the generated Pages artifact and the migration ledger with the Python standard library."""
import hashlib
import json
import re
import gzip
import sys
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote

WEB = Path(__file__).resolve().parents[1]
DIST = WEB / "dist"
MAP = json.loads((WEB.parent / "reports/redesign/route-map.json").read_text())
BASE = MAP["base"] + "/"
DOMAIN = "https://gy-hou.github.io"
failures = []
counts = Counter()

class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.h1 = 0
        self.published_article = False
        self.canonical = []
        self.feed(path.read_text())
    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if key := attrs.get("id"):
            if key in self.ids: failures.append(f"{current}: duplicate id {key}")
            self.ids.add(key)
        if tag == "h1": self.h1 += 1
        if tag == "meta" and attrs.get("property") == "article:published_time": self.published_article = True
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs.get("href"))
        for k in ("href","src","action","poster","data-index"):
            if attrs.get(k): self.refs.append(attrs[k])
        if tag == "meta" and attrs.get("property") in ("og:url","og:image"):
            self.refs.append(attrs["content"])
        if attrs.get("srcset"):
            self.refs.extend(s.strip().split()[0] for s in attrs["srcset"].split(",") if s.strip())

def route(path):
    name = path.relative_to(DIST).as_posix()
    return BASE + (name[:-10] if name.endswith('index.html') else name)

def dest(path):
    loc = DIST / unquote(path[len(BASE):])
    return loc / "index.html" if loc.is_dir() else loc

def check(source, href):
    parts = urlsplit(urljoin(DOMAIN + source, href))
    if (parts.scheme,parts.netloc) != ("https","gy-hou.github.io"):
        return
    if not parts.path.startswith(BASE):
        # The academic home page is a distinct site linked by the original author.
        if href.startswith(DOMAIN) and not parts.path.startswith('/openresource-wiki'): return
        failures.append(f"{source}: missing base in {href}"); return
    counts["local_references"] += 1
    path = dest(parts.path)
    if not path.is_file(): failures.append(f"{source}: missing {href}"); return
    if parts.fragment and path in docs:
        counts["fragment_references"] += 1
        if unquote(parts.fragment) not in docs[path].ids: failures.append(f"{source}: unknown anchor {href}")

docs = {}
for path in sorted(DIST.rglob("*.html")):
    current = route(path)
    docs[path] = Document(path)
    if docs[path].h1 != 1: failures.append(f"{current}: {docs[path].h1} h1 headings")
    if len(docs[path].canonical) != 1: failures.append(f"{current}: canonical count")
    elif current != BASE + "404.html" and unquote(urlsplit(docs[path].canonical[0]).path) != current:
        failures.append(f"{current}: incorrect canonical {docs[path].canonical[0]}")
counts["html_documents"] = len(docs)
for path, doc in docs.items():
    for ref in doc.refs: check(route(path), ref)
for row in MAP["pages"] + MAP["compatibility"]:
    for field in ("old_url","new_url"):
        if row.get(field): check(BASE,row[field])
for row in MAP["assets"]:
    path = dest(row["new_url"])
    if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != row["sha256"]:
        failures.append("Changed or missing legacy asset "+row["new_url"])
    counts["source_assets"] += 1
for old_route, anchors in MAP["legacy_content_anchors"].items():
    for anchor in anchors:
        check(BASE,BASE + old_route.strip('/') + ('/' if old_route.strip('/') else '') + '#' + anchor)
        counts["legacy_anchors"] += 1
for css in DIST.rglob("*.css"):
    for _, ref in re.findall(r'url\(([\x22\x27]?)(.*?)\1\)', css.read_text()):
        check(route(css),ref)
search = json.loads((DIST/"data/search.json").read_text())
network = json.loads((DIST/"data/network.json").read_text())
for doc in search + network["nodes"]:
    check(BASE,BASE+doc["route"].lstrip("/"))
keys = set(n["key"] for n in network["nodes"])
for edge in network["edges"]:
    if edge["source"] not in keys or edge["target"] not in keys: failures.append(str(edge))
counts.update(search_records=len(search), graph_nodes=len(keys), graph_edges=len(network["edges"]))
xml = (DIST/"sitemap.xml").read_bytes()
if gzip.decompress((DIST/"sitemap.xml.gz").read_bytes()) != xml: failures.append("Sitemap gzip mismatch")
root = ET.fromstring(xml)
locations = [loc.text for loc in root.findall(".//{*}loc")]
for value in locations: check(BASE,value)
expected = {route(p) for p in docs} - {BASE+"404/",BASE+"404.html"}
if {unquote(urlsplit(loc).path) for loc in locations} != expected: failures.append("Sitemap coverage differs from the published pages")
counts["sitemap_urls"] = len(locations)
for name in ["rss.xml","feed_rss_created.xml","feed_rss_updated.xml","feed_json_created.json","feed_json_updated.json"]:
    body=(DIST/name).read_text()
    if name.endswith(".xml"):
        items=[item.findtext("link") for item in ET.fromstring(body).findall("./channel/item")]
    else: items=[item["url"] for item in json.loads(body)["items"]]
    if {unquote(urlsplit(i).path) for i in items} != {route(p) for p,d in docs.items() if d.published_article}:
        failures.append("Unexpected feed item count: "+name)
    for item in items: check(BASE,item)
    counts["feed_items_verified"] += len(items)
print(json.dumps({"counts":dict(counts), "issues":sorted(set(failures))},ensure_ascii=False,indent=2))
sys.exit(bool(failures))
