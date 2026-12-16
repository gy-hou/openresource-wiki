import { TYPE_LABELS_EN, translateCategory } from '../../config/i18n';
import { searchTerms, searchWiki } from '../../lib/search';
import { typeLabels, type SearchDoc } from '../../lib/network-model';

function highlight(parent: HTMLElement, source: string, terms: string[]) {
  const text = source.normalize('NFKC');
  let offset = 0;
  // Literal matching also handles search terms that are meaningful in regular expressions.
  while (offset < text.length) {
    let next = -1,
      length = 0;
    for (const term of terms) {
      const i = text.toLowerCase().indexOf(term, offset);
      if (i >= 0 && (next < 0 || i < next || (i === next && term.length > length))) {
        next = i;
        length = term.length;
      }
    }
    if (next < 0) {
      parent.append(text.slice(offset));
      break;
    }
    parent.append(text.slice(offset, next));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(next, next + length);
    parent.append(mark);
    offset = next + length;
  }
}

export async function initSearch() {
  const root = document.querySelector<HTMLElement>('#wiki-search');
  if (!root) return;
  const el = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const input = el<HTMLInputElement>('#search-query');
  const clear = el<HTMLButtonElement>('#search-clear'),
    results = el('#search-results');
  const status = el('#search-status'),
    hint = el('#search-hint');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-type]'));
  const railKinds = [...document.querySelectorAll<HTMLButtonElement>('[data-search-kind]')];
  const home = root.dataset.home!,
    params = new URLSearchParams(location.search);
  let type = params.get('type') ?? '',
    docs: SearchDoc[] | undefined;
  if (!Object.hasOwn(typeLabels, type)) type = '';
  // A reader can type into the static form before this module loads.
  if (!input.value) input.value = params.get('q') ?? '';
  else if (input.value !== params.get('q')) persist();
  function persist() {
    const address = new URL(location.href);
    for (const [name, value] of [
      ['q', input.value],
      ['type', type],
    ]) {
      if (value) address.searchParams.set(name, value);
      else address.searchParams.delete(name);
    }
    history.replaceState(history.state, '', address);
  }
  const isZh = () => document.documentElement.dataset.lang === 'zh';
  const defaultHint = () =>
    isZh()
      ? '可以搜索中文短词、英文关键词、项目名称或正文中的一句话。'
      : 'Search by English or Chinese keywords, project names, or any phrase in the text.';
  function render() {
    const zh = isZh();
    const terms = searchTerms(input.value);
    clear.hidden = !input.value;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.type === type)));
    railKinds.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.searchKind===type)));
    results.replaceChildren();
    hint.hidden = !!terms.length;
    if (!terms.length) {
      status.textContent = zh ? '输入关键词搜索' : 'Type keywords to search';
      hint.textContent = defaultHint();
      return;
    }
    if (!docs) {
      status.textContent = zh ? '正在读取搜索索引…' : 'Loading search index…';
      return;
    }
    const hits = searchWiki(docs, input.value, type, zh ? 'zh' : 'en');
    const trimmed = input.value.trim();
    status.textContent = hits.length
      ? zh
        ? '与“' + trimmed + '”相关的内容 · ' + hits.length + ' 项'
        : `Results for "${trimmed}" · ${hits.length} ${hits.length === 1 ? 'entry' : 'entries'}`
      : zh
        ? '没有找到相关内容'
        : 'No matching entries found';
    if (!hits.length) {
      hint.hidden = false;
      hint.textContent = zh
        ? '试试更短的关键词，或选择“全部”内容类型。'
        : 'Try a shorter keyword or switch to the "All" tab.';
      return;
    }
    for (const { item, excerpt } of hits) {
      const row = document.createElement('article');
      row.className = 'result-row';
      const badge = document.createElement('span');
      badge.className = 'type-badge';
      badge.textContent = zh ? typeLabels[item.type] : TYPE_LABELS_EN[item.type];
      const body = document.createElement('div'),
        heading = document.createElement('h3'),
        link = document.createElement('a');
      link.href = home.replace(/\/$/, '') + item.route;
      const displayTitle = zh ? item.title : item.titleEn || item.title;
      highlight(link, displayTitle, terms);
      heading.append(link);
      body.append(heading);
      const desc = document.createElement('p');
      highlight(desc, excerpt, terms);
      body.append(desc);
      if (item.category) {
        const cat = document.createElement('small');
        cat.textContent = zh ? item.category : translateCategory(item.category);
        body.append(cat);
      }
      row.append(badge, body);
      results.append(row);
    }
  }
  const update = () => {
    persist();
    hint.textContent = defaultHint();
    render();
  };
  input.addEventListener('input', update);
  railKinds.forEach(button=>button.addEventListener('click',()=>{
    type=type === button.dataset.searchKind ? '' : button.dataset.searchKind ?? ''; update();
  }));
  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      type = tab.dataset.type ?? '';
      update();
    }),
  );
  clear.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });
  el<HTMLFormElement>('#search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    results.querySelector<HTMLAnchorElement>('a')?.click();
  });
  document.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    const links = Array.from(results.querySelectorAll('a'));
    if (
      !links.length ||
      (document.activeElement !== input && !links.includes(document.activeElement as HTMLAnchorElement))
    )
      return;
    event.preventDefault();
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      i < 0
        ? event.key === 'ArrowDown'
          ? 0
          : links.length - 1
        : (i + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
    links[next].focus();
  });
  window.addEventListener('orw:langchange', () => {
    hint.textContent = defaultHint();
    render();
  });
  render();
  input.focus({ preventScroll: true });
  try {
    const response = await fetch(root.dataset.index!);
    if (!response.ok) throw new Error(String(response.status));
    docs = (await response.json()) as SearchDoc[];
    render();
  } catch {
    status.textContent = isZh()
      ? '搜索索引未能加载，请刷新后重试。'
      : 'Search index failed to load. Please refresh and try again.';
  }
}
