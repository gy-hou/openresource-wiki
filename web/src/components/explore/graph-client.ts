import { TYPE_LABELS_EN } from '../../config/i18n';
import { typeLabels, connections, filterNetwork, type Network, type WikiNode } from '../../lib/network-model';
import {
  degreeMap,
  graphWidth,
  graphHeight,
  canvasLayout,
  shortLabel,
  type Point,
} from '../../lib/network-layout';

const svgNS = 'http://www.w3.org/2000/svg';
function svgElement<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
) {
  const element = document.createElementNS(svgNS, tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, String(value)));
  return element;
}
function html<K extends keyof HTMLElementTagNameMap>(tag: K, text: string) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

export async function initGraph() {
  const root = document.querySelector<HTMLElement>('#wiki-network');
  if (!root) return;
  const el = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
  const svg = el<SVGSVGElement>('#network-svg'),
    home = root.dataset.home!;
  const query = el<HTMLInputElement>('#graph-query'),
    tag = el<HTMLSelectElement>('#graph-tag');
  const detail = el<HTMLElement>('#node-detail'),
    back = el<HTMLAnchorElement>('#graph-back');
  const count = el<HTMLElement>('#graph-count'),
    list = el<HTMLUListElement>('#graph-list');
  const types = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-type]'));
  const address = new URL(location.href);
  const docUrl = (node: WikiNode) => home.replace(/\/$/, '') + node.route;
  let graph: Network | undefined;
  const originKey = address.searchParams.get('focus') ?? '';
  query.value ||= address.searchParams.get('q') ?? '';
  tag.value ||= address.searchParams.get('tag') ?? '';
  let type = address.searchParams.get('type') ?? '';
  if (!types.some((t) => t.dataset.type === type)) type = '';
  let visible: Network = { nodes: [], edges: [] },
    selected = originKey,
    zoom = 1,
    center: Point = { x: graphWidth / 2, y: graphHeight / 2 };
  let width = graphWidth,
    height = graphHeight;
  let glyphs = new Map<string, SVGAElement>();
  function viewport() {
    const w = width / zoom,
      h = height / zoom;
    svg.setAttribute('viewBox', [center.x - w / 2, center.y - h / 2, w, h].join(' '));
    el<HTMLButtonElement>('#graph-zoom-out').disabled = zoom <= 0.6;
    el<HTMLButtonElement>('#graph-zoom-in').disabled = zoom >= 4;
  }
  function changeZoom(factor: number, anchor?: Point) {
    const old = zoom;
    zoom = Math.max(0.6, Math.min(4, zoom * factor));
    if (anchor) {
      center.x = anchor.x - ((anchor.x - center.x) * old) / zoom;
      center.y = anchor.y - ((anchor.y - center.y) * old) / zoom;
    }
    viewport();
  }
  const currentLang = (): 'en' | 'zh' => (document.documentElement.dataset.lang === 'zh' ? 'zh' : 'en');
  const nodeTitle = (node: WikiNode) => (currentLang() === 'en' ? node.titleEn || node.title : node.title);
  const nodeSummary = (node: WikiNode) =>
    currentLang() === 'en' ? node.summaryEn || node.summary : node.summary;
  const typeLabel = (t: WikiNode['type']) => (currentLang() === 'en' ? TYPE_LABELS_EN[t] : typeLabels[t]);
  let backKind: 'home' | 'origin' | 'prev' = 'home';
  function syncBackLabel() {
    const zh = currentLang() === 'zh';
    if (backKind === 'origin') back.textContent = zh ? '← 返回原文' : '← Back to Entry';
    else if (backKind === 'prev') back.textContent = zh ? '← 返回上一页' : '← Previous Page';
    else back.textContent = zh ? '← 返回首页' : '← Back Home';
  }
  function show(node?: WikiNode) {
    const zh = currentLang() === 'zh';
    glyphs.get(selected)?.classList.remove('active');
    detail.replaceChildren();
    if (!node) {
      selected = '';
      detail.append(html('p', zh ? '筛选后没有可查看的节点。' : 'No node available for the current filters.'));
      return;
    }
    selected = node.key;
    glyphs.get(selected)?.classList.add('active');
    const typeTag = html('span', typeLabel(node.type));
    typeTag.className = 'type-badge';
    const title = html('h2', nodeTitle(node)),
      desc = html('p', nodeSummary(node));
    const open = html('a', zh ? '打开' + typeLabels[node.type] + ' →' : 'Open ' + TYPE_LABELS_EN[node.type] + ' →');
    open.className = 'node-open';
    open.href = docUrl(node);
    detail.append(typeTag, title, desc, open);
    const relationships = connections(selected, visible.edges);
    const ids = new Set([...relationships.inbound, ...relationships.outbound, ...relationships.related]);
    const related = visible.nodes.filter((n) => ids.has(n.key));
    if (related.length) {
      const ul = document.createElement('ul');
      for (const neighbor of related) {
        const li = document.createElement('li'),
          a = html('a', nodeTitle(neighbor));
        a.href = docUrl(neighbor);
        li.append(a);
        ul.append(li);
      }
      detail.append(html('h3', zh ? '相连的内容' : 'Connected Entries'), ul);
    } else detail.append(html('p', zh ? '当前视图中没有直接关联。' : 'No direct connections in the current view.'));
  }
  function draw() {
    const lang = currentLang();
    const zh = lang === 'zh';
    types.forEach((t) => t.setAttribute('aria-pressed', String(type === t.dataset.type)));
    for (const [k, v] of [
      ['q', query.value],
      ['type', type],
      ['tag', tag.value],
    ]) {
      if (v) address.searchParams.set(k, v);
      else address.searchParams.delete(k);
    }
    history.replaceState(history.state, '', address);
    if (!graph) return;
    visible = filterNetwork(graph, query.value, type, tag.value);
    width = svg.clientWidth || graphWidth;
    height = svg.clientHeight || graphHeight;
    const { spots, divider, isolates, hubs } = canvasLayout(visible, width, height),
      degree = degreeMap(visible);
    const byRelevance = [...visible.nodes].sort(
      (a, b) => (degree.get(b.key) ?? 0) - (degree.get(a.key) ?? 0),
    );
    const initial = visible.nodes.find((n) => n.key === selected) ?? byRelevance[0];
    count.textContent = zh
      ? visible.nodes.length + ' 个节点 · ' + visible.edges.length + ' 条关联'
      : visible.nodes.length + ' nodes · ' + visible.edges.length + ' links';
    el<HTMLElement>('#graph-list-count').textContent = zh
      ? '（' + visible.nodes.length + '）'
      : '(' + visible.nodes.length + ')';
    el<HTMLElement>('#graph-empty').hidden = !!visible.nodes.length;
    svg.replaceChildren();
    list.replaceChildren();
    glyphs = new Map();
    function sectionLabel(top: number, name: string) {
      const text = svgElement('text', { x: 12, y: top + 19, class: 'plot-heading' });
      text.textContent = name;
      svg.append(text);
    }
    const linked = visible.nodes.length - isolates;
    if (linked) sectionLabel(0, (zh ? '已有关联 · ' : 'Connected · ') + linked);
    if (isolates) {
      if (linked)
        svg.append(
          svgElement('line', { x1: 0, y1: divider, x2: width, y2: divider, class: 'graph-divider' }),
        );
      sectionLabel(divider, (zh ? '独立条目 · ' : 'Standalone · ') + isolates);
    }
    const labelBoxes: { x: number; y: number; width: number }[] = [];
    const showLabels = new Set<string>();
    for (const n of [...byRelevance].sort((a, b) => Number(hubs.has(b.key)) - Number(hubs.has(a.key)))) {
      const { x, y } = spots.get(n.key)!,
        labelWidth = shortLabel(n, width < 500 ? 6 : 11, lang).length * (width < 500 ? 13 : 12);
      const boxX = x > width * 0.7 ? x - labelWidth - 9 : x + 9;
      // Keep the isolated-node matrix free of overlapping labels; hover/focus reveals every full title.
      if (isolates > 10 && !degree.get(n.key)) continue;
      if (
        labelBoxes.every(
          (b) => Math.abs(y - b.y) > 22 || boxX > b.x + b.width + 6 || boxX + labelWidth + 6 < b.x,
        )
      ) {
        showLabels.add(n.key);
        labelBoxes.push({ x: boxX, y, width: labelWidth });
      }
    }
    for (const edge of visible.edges) {
      const a = spots.get(edge.source)!,
        b = spots.get(edge.target)!;
      svg.append(svgElement('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'edge ' + edge.kind }));
    }
    for (const n of visible.nodes) {
      const { x, y } = spots.get(n.key)!,
        r = 4 + Math.min(4, degree.get(n.key) ?? 0) * 0.85;
      const displayTitle = nodeTitle(n);
      const a = svgElement('a', {
        href: docUrl(n),
        'aria-label': displayTitle,
        class: 'graph-node ' + n.type,
        'data-key': n.key,
      });
      const title = svgElement('title');
      title.textContent = displayTitle;
      const dot =
        n.type === 'tool' || n.type === 'page'
          ? svgElement('rect', {
              x: x - r,
              y: y - r,
              width: r * 2,
              height: r * 2,
              rx: 1,
              class: 'dot',
              transform: n.type === 'page' ? 'rotate(45 ' + x + ' ' + y + ')' : '',
            })
          : svgElement('circle', { cx: x, cy: y, r, class: 'dot' });
      a.append(title, svgElement('circle', { cx: x, cy: y, r: r + 7, class: 'hit' }), dot);
      const right = x < width * 0.7;
      const label = svgElement('text', {
        x: x + (right ? r + 5 : -r - 5),
        y: y + 4,
        'text-anchor': right ? 'start' : 'end',
        class: showLabels.has(n.key) ? '' : 'hidden-label',
      });
      label.textContent = shortLabel(n, width < 500 ? 6 : 11, lang);
      a.append(label);
      a.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'touch' && !drag) show(n);
      });
      a.addEventListener('focus', () => show(n));
      glyphs.set(n.key, a);
      svg.append(a);
      const li = document.createElement('li'),
        link = html('a', displayTitle);
      link.href = docUrl(n);
      li.append(html('small', typeLabel(n.type)), link);
      list.append(li);
    }
    if (initial) {
      svg.append(glyphs.get(initial.key)!);
    } // keep focus above neighboring labels
    show(initial);
    zoom = 1;
    center = { x: width / 2, y: height / 2 };
    viewport();
  }

  let drag: { id: number; start: Point; center: Point; moved: boolean } | undefined;
  function svgPoint(x: number, y: number) {
    return new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()!.inverse());
  }
  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    drag = { id: e.pointerId, start: { x: e.clientX, y: e.clientY }, center: { ...center }, moved: false };
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.start.x, e.clientY - drag.start.y) < 5) return;
    drag.moved = true;
    svg.setPointerCapture(e.pointerId);
    const p = svgPoint(e.clientX, e.clientY),
      start = svgPoint(drag.start.x, drag.start.y);
    center = { x: drag.center.x + start.x - p.x, y: drag.center.y + start.y - p.y };
    viewport();
  });
  let ignoreClick = false;
  function stopDrag(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return;
    ignoreClick = drag.moved;
    drag = undefined;
    if (svg.hasPointerCapture(e.pointerId)) svg.releasePointerCapture(e.pointerId);
    if (ignoreClick)
      setTimeout(() => {
        ignoreClick = false;
      }, 0);
  }
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
  svg.addEventListener(
    'click',
    (e) => {
      if (ignoreClick) e.preventDefault();
    },
    true,
  );
  svg.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      changeZoom(Math.exp(-e.deltaY * 0.002), svgPoint(e.clientX, e.clientY));
    },
    { passive: false },
  );
  el('#graph-zoom-in').addEventListener('click', () => changeZoom(1.3));
  el('#graph-zoom-out').addEventListener('click', () => changeZoom(1 / 1.3));
  el('#graph-reset').addEventListener('click', () => {
    query.value = '';
    type = '';
    tag.value = '';
    selected = originKey;
    draw();
  });
  types.forEach((t) =>
    t.addEventListener('click', () => {
      type = t.dataset.type ?? '';
      draw();
    }),
  );
  tag.addEventListener('change', draw);
  query.addEventListener('input', draw);
  draw();
  try {
    const response = await fetch(root.dataset.index!);
    if (!response.ok) throw new Error(String(response.status));
    graph = (await response.json()) as Network;
  } catch {
    count.textContent =
      currentLang() === 'zh'
        ? '图谱未能加载，可使用下方文字列表。'
        : 'Graph failed to load. Browse the text list below.';
    root.querySelector('details')!.open = true;
    return;
  }
  const origin = graph.nodes.find((node) => node.key === originKey);
  if (origin) {
    back.href = docUrl(origin);
    backKind = 'origin';
    syncBackLabel();
  } else if (document.referrer) {
    const ref = new URL(document.referrer);
    if (
      ref.origin === location.origin &&
      ref.pathname.startsWith(home) &&
      ref.pathname !== location.pathname
    ) {
      back.href = ref.href;
      backKind = 'prev';
      syncBackLabel();
    }
  }
  window.addEventListener('orw:langchange', () => {
    syncBackLabel();
    draw();
  });
  new ResizeObserver(() => {
    if (Math.abs(svg.clientWidth - width) > 1 || Math.abs(svg.clientHeight - height) > 1) draw();
  }).observe(svg);
  draw();
}
