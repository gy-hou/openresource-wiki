import type { Network, WikiNode } from './network-model';

export function degreeMap(graph: Network) {
  const degree = new Map(graph.nodes.map((n) => [n.key, 0]));
  for (const { source, target } of graph.edges) {
    degree.set(source, (degree.get(source) ?? 0) + 1);
    degree.set(target, (degree.get(target) ?? 0) + 1);
  }
  return degree;
}

export function localView(graph: Network, focus?: string) {
  const degrees = degreeMap(graph);
  const ranked = [...graph.nodes].sort((a, b) => (degrees.get(b.key) ?? 0) - (degrees.get(a.key) ?? 0));
  const root = focus ? graph.nodes.find((n) => n.key === focus) : ranked[0];
  if (!root) return { root, nodes: [], edges: [], total: 0 };
  const neighbors = new Set(
    graph.edges
      .filter((e) => e.source === root.key || e.target === root.key)
      .map((e) => (e.source === root.key ? e.target : e.source)),
  );
  const nodes = [root, ...ranked.filter((n) => neighbors.has(n.key)).slice(0, 6)];
  const keys = new Set(nodes.map((n) => n.key));
  return {
    root,
    nodes,
    total: neighbors.size,
    edges: graph.edges.filter((e) => keys.has(e.source) && keys.has(e.target)),
  };
}

/** Preview several actual connected components without inventing bridges between them. */
export function networkOverview(graph: Network) {
  const degrees = degreeMap(graph);
  const ranked = [...graph.nodes].sort((a, b) => (degrees.get(b.key) ?? 0) - (degrees.get(a.key) ?? 0));
  const adjacent = new Map<string, Set<string>>(graph.nodes.map((n) => [n.key, new Set()]));
  for (const e of graph.edges) {
    adjacent.get(e.source)?.add(e.target);
    adjacent.get(e.target)?.add(e.source);
  }
  const visited = new Set<string>(),
    groups: WikiNode[][] = [];
  for (const node of ranked) {
    if (visited.has(node.key) || !adjacent.get(node.key)?.size) continue;
    const stack = [node.key];
    visited.add(node.key);
    while (stack.length) {
      for (const id of adjacent.get(stack.pop()!)!)
        if (!visited.has(id)) {
          visited.add(id);
          stack.push(id);
        }
    }
    groups.push([node, ...ranked.filter((n) => adjacent.get(node.key)?.has(n.key)).slice(0, 2)]);
    if (groups.length === 3) break;
  }
  const keys = new Set(groups.flat().map((n) => n.key));
  return { groups, edges: graph.edges.filter((e) => keys.has(e.source) && keys.has(e.target)) };
}

export function shortLabel(node: WikiNode, length = 12, lang: 'en' | 'zh' = 'zh') {
  const rawTitle = lang === 'en' && node.titleEn ? node.titleEn : node.title;
  const title = rawTitle.replace(/^[《「“"]+/, '');
  let used = 0;
  let label = '';
  for (const char of title) {
    used += char.charCodeAt(0) < 128 ? 0.53 : 1;
    if (used > length) return label.trimEnd() + '…';
    label += char;
  }
  return label;
}

export type Point = { x: number; y: number };
export const graphWidth = 940,
  graphHeight = 590;

// A fixed number of spring iterations runs only when the visible graph changes.
function springLayout(graph: Network) {
  const { nodes, edges } = graph;
  const spots = new Map<string, Point>();
  if (!nodes.length) return spots;
  if (nodes.length === 1) return spots.set(nodes[0].key, { x: graphWidth / 2, y: graphHeight / 2 });
  const points = nodes.map((_, i) => {
    const a = i * 2.39996323,
      r = Math.sqrt((i + 0.5) / nodes.length) * 224;
    return { x: Math.cos(a) * r * 1.45, y: Math.sin(a) * r, dx: 0, dy: 0 };
  });
  const ids = new Map(nodes.map((n, i) => [n.key, i]));
  const pairs = edges.map((e) => [ids.get(e.source)!, ids.get(e.target)!]);
  for (let step = 0; step < 150; step++) {
    for (const p of points) {
      p.dx = -p.x * 0.015;
      p.dy = -p.y * 0.024;
    }
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j],
          x = a.x - b.x,
          y = a.y - b.y,
          d2 = Math.max(9, x * x + y * y);
        const f = 4300 / (d2 * Math.sqrt(d2));
        a.dx += x * f;
        a.dy += y * f;
        b.dx -= x * f;
        b.dy -= y * f;
      }
    }
    for (const [i, j] of pairs) {
      const a = points[i],
        b = points[j],
        x = b.x - a.x,
        y = b.y - a.y;
      const d = Math.max(1, Math.hypot(x, y)),
        f = ((d - 48) / d) * 0.115;
      a.dx += x * f;
      a.dy += y * f;
      b.dx -= x * f;
      b.dy -= y * f;
    }
    for (const p of points) {
      p.x += Math.max(-8, Math.min(8, p.dx));
      p.y += Math.max(-8, Math.min(8, p.dy));
    }
  }
  const xs = points.map((p) => p.x),
    ys = points.map((p) => p.y);
  const minX = Math.min(...xs),
    minY = Math.min(...ys);
  const sx = (graphWidth - 144) / Math.max(1, Math.max(...xs) - minX);
  const sy = (graphHeight - 94) / Math.max(1, Math.max(...ys) - minY);
  nodes.forEach((node, i) =>
    spots.set(node.key, {
      x: 68 + (points[i].x - minX) * sx,
      y: 46 + (points[i].y - minY) * sy,
    }),
  );
  return spots;
}

/** Distinguish linked components from isolated publications; position alone never creates an edge. */
export function canvasLayout(graph: Network, w = graphWidth, h = graphHeight) {
  const spots = new Map<string, Point>(),
    degrees = degreeMap(graph);
  const byDegree = [...graph.nodes].sort((a, b) => degrees.get(b.key)! - degrees.get(a.key)!);
  const neighbors = new Map(graph.nodes.map((n) => [n.key, new Set<string>()]));
  for (const e of graph.edges) {
    neighbors.get(e.source)!.add(e.target);
    neighbors.get(e.target)!.add(e.source);
  }
  const grouped = new Set<string>(),
    components: WikiNode[][] = [];
  const isolates = byDegree.filter((n) => !degrees.get(n.key));
  for (const hub of byDegree) {
    if (!degrees.get(hub.key) || grouped.has(hub.key)) continue;
    const stack = [hub.key],
      members = new Set(stack);
    while (stack.length)
      for (const id of neighbors.get(stack.pop()!)!) {
        if (!members.has(id)) {
          members.add(id);
          stack.push(id);
        }
      }
    for (const id of members) grouped.add(id);
    components.push(byDegree.filter((n) => members.has(n.key)));
  }
  const band = isolates.length
    ? components.length
      ? Math.min(h * 0.35, Math.max(92, 45 + (isolates.length * 25) / (w / 49)))
      : h
    : 0;
  const divider = h - band,
    innerH = divider - 36;
  const cols = Math.max(
    1,
    Math.min(components.length, Math.round(Math.sqrt(((components.length * w) / Math.max(1, innerH)) * 0.7))),
  );
  const rows = Math.ceil(components.length / cols);
  components.forEach((group, i) => {
    const col = i % cols,
      row = Math.floor(i / cols);
    const lastCols = row === rows - 1 ? components.length - row * cols : cols;
    const cw = w / lastCols,
      ch = innerH / rows;
    const cx = (col + 0.5) * cw,
      cy = 31 + (row + 0.5) * ch;
    if (group.length <= 3) {
      const flip = i % 2 === 1 ? -1 : 1;
      const dx = Math.min(cw * 0.235, 51),
        dy = Math.min(ch * 0.21, 28);
      const offsets =
        group.length === 2
          ? [
              [-dx, -dy * flip],
              [dx, dy * flip],
            ]
          : [
              [0, dy * flip],
              [-dx, -dy * flip],
              [dx * 1.2, -dy * 0.7 * flip],
            ];
      group.forEach((n, j) => spots.set(n.key, { x: cx + offsets[j][0], y: cy + offsets[j][1] }));
    } else {
      const members = new Set(group.map((n) => n.key));
      const local = springLayout({
        nodes: group,
        edges: graph.edges.filter((e) => members.has(e.source) && members.has(e.target)),
      });
      for (const [id, p] of local)
        spots.set(id, { x: col * cw + (cw * p.x) / graphWidth, y: 31 + row * ch + (ch * p.y) / graphHeight });
    }
  });
  if (isolates.length) {
    const cols = Math.min(
      isolates.length,
      Math.max(1, Math.ceil(Math.sqrt(((isolates.length * w) / Math.max(30, band - 32)) * 0.82))),
    );
    const rows = Math.ceil(isolates.length / cols);
    isolates.forEach((node, i) => {
      const row = Math.floor(i / cols),
        inRow = Math.min(cols, isolates.length - row * cols);
      spots.set(node.key, {
        x: (((i % cols) + 0.5) * w) / inRow,
        y: divider + 30 + ((row + 0.5) * (band - 36)) / rows,
      });
    });
  }
  return { spots, divider, isolates: isolates.length, hubs: new Set(components.map((c) => c[0].key)) };
}
