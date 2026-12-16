import { fromMarkdown } from 'mdast-util-from-markdown';
import { fromHtml } from 'hast-util-from-html';
import { publicEntry, type WikiEdge, type WikiSource, type WikiNode, type SearchDoc } from './network-model';

import { mount, origin as host } from '../config/address.mjs';
const skippedHtml = new Set(['script', 'style', 'template', 'svg', 'button']);
type HtmlTree = ReturnType<typeof fromHtml>;
type HtmlNode = HtmlTree | HtmlTree['children'][number];
type MdTree = ReturnType<typeof fromMarkdown>;
type MdNode = MdTree | MdTree['children'][number];

export function parseBody(markdown: string) {
  const links: string[] = [],
    words: string[] = [],
    refs: string[] = [];
  const definitions = new Map<string, string>();
  function visitHtml(node: HtmlNode, insideCode = false) {
    if (node.type === 'text') words.push(node.value);
    if (node.type === 'element') {
      if (skippedHtml.has(node.tagName)) return;
      insideCode ||= node.tagName === 'pre' || node.tagName === 'code';
      if (!insideCode && node.tagName === 'a' && typeof node.properties.href === 'string')
        links.push(node.properties.href);
    }
    if ('children' in node) node.children.forEach((child) => visitHtml(child, insideCode));
  }
  function visit(node: MdNode) {
    switch (node.type) {
      case 'definition':
        definitions.set(node.identifier, node.url);
        break;
      case 'link':
        links.push(node.url);
        break;
      case 'linkReference':
        refs.push(node.identifier);
        break;
      case 'html':
        visitHtml(fromHtml(node.value, { fragment: true }));
        break;
      case 'code':
      case 'inlineCode':
      case 'text':
        words.push(node.value);
        break;
      case 'image':
        if (node.alt) words.push(node.alt);
        break;
    }
    if ('children' in node) node.children.forEach(visit);
  }
  visit(fromMarkdown(markdown));
  for (const ref of refs) {
    const href = definitions.get(ref);
    if (href) links.push(href);
  }
  return { links, text: words.join(' ').replace(/\s+/g, ' ').trim() };
}

function localPath(path: string) {
  const pathOnly = decodeURIComponent(path).normalize('NFC');
  return (
    (pathOnly === mount || pathOnly.startsWith(mount + '/') ? pathOnly.substring(mount.length) : pathOnly)
      .replace(/\/index\.html$/, '/')
      .replace(/\/+$/, '') || '/'
  );
}

const navigational = (entry: WikiSource) =>
  entry.data.type === 'page' && !entry.data.route.startsWith('/about/');
export function buildWikiIndex<T extends WikiSource>(collection: T[]) {
  const entries = collection
    .filter(publicEntry)
    .sort((a, b) => (a.data.key < b.data.key ? -1 : a.data.key > b.data.key ? 1 : 0));
  const lookup = new Map<string, T>(),
    byKey = new Map<string, T>();
  for (const entry of entries) {
    const { key, route, source, type } = entry.data;
    if (byKey.has(key) || lookup.has(localPath(route)))
      throw new Error('重复的内容 key 或 route：' + key + ' ' + route);
    byKey.set(key, entry);
    lookup.set(localPath(route), entry);
    const sourceName = source?.replace(/^\/?docs\//, '').split('#')[0];
    // Split ideas share their original index source; preserve the index as that file's target.
    if (sourceName && (type === 'page' || !sourceName.endsWith('/index.md')))
      lookup.set(localPath('/' + sourceName), entry);
    lookup.set(localPath('/' + entry.id + '.md'), entry);
  }
  const edges: WikiEdge[] = [],
    edgeIds = new Set<string>(),
    unresolved: string[] = [];
  const documents: SearchDoc[] = [],
    nodes: WikiNode[] = [];
  function addEdge(from: T, to: T, kind: WikiEdge['kind']) {
    const source = from.data.key,
      target = to.data.key;
    if (source === target || navigational(from) || navigational(to)) return;
    const edgeId = JSON.stringify([source, target, kind]);
    if (!edgeIds.has(edgeId)) {
      edges.push({ source, target, kind });
      edgeIds.add(edgeId);
    }
  }
  for (const entry of entries) {
    const { key, type, title, titleEn, route, summary, summaryEn, tags, category } = entry.data;
    const { text, links } = parseBody(entry.body ?? '');
    const node: WikiNode = {
      key,
      type,
      title,
      ...(titleEn ? { titleEn } : {}),
      route,
      summary,
      ...(summaryEn ? { summaryEn } : {}),
      tags,
      category,
    };
    if (!navigational(entry)) nodes.push(node);
    if (route !== '/404/') documents.push({ ...node, text });
    for (const href of new Set(links)) {
      if (!href || href.startsWith('#') || href.startsWith('?')) continue;
      try {
        const resolved = new URL(href, host + route);
        if (resolved.origin !== host) continue;
        if (
          /^(?:https?:)?\/\//i.test(href) &&
          !resolved.pathname.startsWith(mount + '/') &&
          resolved.pathname !== mount
        )
          continue;
        if (/\.[a-z0-9]+$/i.test(resolved.pathname) && !/\.(?:md|html)$/i.test(resolved.pathname)) continue;
        const sourcePath = '/' + (entry.data.source ?? '').replace(/^\/?docs\//, '');
        const paths = [resolved.pathname, new URL(href, host + sourcePath).pathname];
        const target = paths.map((p) => lookup.get(localPath(p))).find(Boolean);
        if (target) addEdge(entry, target, 'citation');
        // Functional views have no authored collection entry and are not content nodes.
        else if (!['/graph', '/search'].includes(localPath(resolved.pathname)))
          unresolved.push(key + ' → ' + href);
      } catch {
        unresolved.push(key + ' → ' + href);
      }
    }
    for (const keyRef of entry.data.related ?? []) {
      const target = byKey.get(keyRef);
      if (target) addEdge(entry, target, 'related');
      else unresolved.push(key + ' → related: ' + keyRef);
    }
  }
  return { entries, nodes, edges, documents, unresolved: Array.from(new Set(unresolved)).sort() };
}
