import { getCollection, type CollectionEntry } from 'astro:content';
import { buildWikiIndex } from './wiki-index';

export type WikiEntry = CollectionEntry<'wiki'>;
async function readWiki() {
  const index = buildWikiIndex(await getCollection('wiki'));
  if (index.unresolved.length) console.warn('[内容关系] 待检查的引用：\n' + index.unresolved.join('\n'));
  return index;
}
let cached: ReturnType<typeof readWiki> | undefined;
export function getWiki() {
  if (import.meta.env.DEV) return readWiki();
  return (cached ??= readWiki());
}
