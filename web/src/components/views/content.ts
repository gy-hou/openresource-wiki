import type { CollectionEntry } from 'astro:content';
import { url } from '../../lib/paths';

export type Entry = CollectionEntry<'wiki'>;
export type Kind = 'article' | 'project' | 'idea' | 'tool';
export const labels: Record<Kind, string> = {
  article: '文章',
  project: '项目',
  idea: '想法',
  tool: '工具库',
};
export const sections: Record<Kind, string> = {
  article: '/blog/',
  project: '/projects/',
  idea: '/ideas/',
  tool: '/toolbox/',
};
export function dateString(value?: Date | string) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : (value?.slice(0, 10) ?? '');
}
export function ordered(entries: Entry[], kind: Kind) {
  return entries
    .filter((e) => e.data.type === kind)
    .sort(
      (a, b) =>
        dateString(b.data.pubDate).localeCompare(dateString(a.data.pubDate)) ||
        a.data.title.localeCompare(b.data.title, 'zh-CN'),
    );
}
export function tagHref(tag: string) {
  return url('/tags/') + '?tag=' + encodeURIComponent(tag);
}
export function tagAnchor(tag: string) {
  return (
    'tag:' +
    tag
      .trim()
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_\s-]/gu, '')
      .replace(/[\s-]+/g, '-')
  );
}
export function categoryFor(entry: Entry) {
  return (entry.data.type === 'project' ? entry.data.status : entry.data.category) || '';
}
export function kindForRoute(route: string): Kind | 'home' | 'about' | undefined {
  if (route.startsWith('/blog/')) return 'article';
  if (route.startsWith('/projects/')) return 'project';
  if (route.startsWith('/ideas/')) return 'idea';
  if (/^\/(toolbox|prompts|skills)\//.test(route)) return 'tool';
  if (route.startsWith('/about/')) return 'about';
  if (route === '/') return 'home';
}
