import { translateCategory, translateTag } from '../config/i18n';

export const typeLabels = {
  article: '文章',
  project: '项目',
  idea: '想法',
  tool: '工具',
  page: '栏目',
} as const;
export type WikiType = keyof typeof typeLabels;
export type WikiNode = {
  key: string;
  type: WikiType;
  title: string;
  titleEn?: string;
  route: string;
  summary: string;
  summaryEn?: string;
  category?: string;
  tags: string[];
};
export type WikiEdge = { source: string; target: string; kind: 'citation' | 'related' };
export type Network = { nodes: WikiNode[]; edges: WikiEdge[] };
export type SearchDoc = WikiNode & { text: string };
export interface WikiSource {
  data: WikiNode & { source?: string; related?: string[]; isDraft?: boolean; visibility?: string };
  id: string;
  body?: string;
}

export const publicEntry = (entry: WikiSource) =>
  !entry.data.isDraft && (!entry.data.visibility || entry.data.visibility === 'public');

export function connections(key: string, edges: WikiEdge[]) {
  const inbound = new Set<string>(),
    outbound = new Set<string>(),
    related = new Set<string>();
  for (const edge of edges) {
    if (edge.kind === 'citation') {
      if (edge.source === key) outbound.add(edge.target);
      if (edge.target === key) inbound.add(edge.source);
    } else if (edge.source === key) related.add(edge.target);
    else if (edge.target === key) related.add(edge.source);
  }
  return { inbound, outbound, related };
}

export function filterNetwork(graph: Network, query = '', type = '', tag = ''): Network {
  const q = query.normalize('NFKC').toLowerCase().trim();
  const nodes = graph.nodes.filter(
    (n) =>
      (!type || n.type === type) &&
      (!tag || n.tags.includes(tag)) &&
      (!q ||
        [
          n.title,
          n.titleEn,
          n.category,
          translateCategory(n.category),
          ...n.tags,
          ...n.tags.map(translateTag),
        ]
          .filter(Boolean)
          .join(' ')
          .normalize('NFKC')
          .toLowerCase()
          .includes(q)),
  );
  const keys = new Set(nodes.map((n) => n.key));
  return { nodes, edges: graph.edges.filter((e) => keys.has(e.source) && keys.has(e.target)) };
}
