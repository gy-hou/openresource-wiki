/** Keep the static list readable before JS, then hydrate from its shareable URL. */
export function bindArchive(root: HTMLElement) {
  const query = root.querySelector<HTMLInputElement>('[data-query]');
  const tag = root.querySelector<HTMLSelectElement>('[data-tag]');
  const choices = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-category-choice]'));
  const clear = root.querySelector<HTMLButtonElement>('[data-clear]');
  const counter = root.querySelector<HTMLElement>('[data-count]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-item]')).map((el) => ({
    el,
    text: (el.dataset.text || '').normalize('NFKC').toLocaleLowerCase('zh-CN'),
    tags: JSON.parse(el.dataset.tags || '[]') as string[],
    category: el.dataset.category || '',
  }));
  const renderCount = (count: number) => {
    if (!counter) return;
    const unitZh = counter.dataset.unit || '项';
    const unitEn = counter.dataset.unitEn || 'items';
    const lang = document.documentElement.dataset.lang === 'zh' ? 'zh' : 'en';
    counter.textContent = lang === 'zh' ? `${count} ${unitZh}` : `${count} ${unitEn}`;
  };
  let lastCount = items.length;
  const apply = () => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '',
      topic = params.get('tag') || '',
      category = params.get('category') || '';
    if (query && query.value !== q) query.value = q;
    if (tag) tag.value = topic;
    choices.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.categoryChoice === category)));
    const terms = q.normalize('NFKC').toLocaleLowerCase('zh-CN').trim().split(/\s+/u).filter(Boolean);
    let count = 0;
    for (const item of items) {
      const shown =
        (!category || category === item.category) &&
        (!topic || item.tags.includes(topic)) &&
        terms.every((t) => item.text.includes(t));
      item.el.hidden = !shown;
      if (shown) count++;
    }
    lastCount = count;
    root
      .querySelectorAll<HTMLElement>('[data-group]')
      .forEach((g) => (g.hidden = !g.querySelector('[data-item]:not([hidden])')));
    renderCount(count);
    if (empty) empty.hidden = count > 0;
    if (clear) clear.hidden = !q && !topic && !category;
  };
  const change = (name: string, value: string, replace = false) => {
    const u = new URL(location.href);
    if (value) u.searchParams.set(name, value);
    else u.searchParams.delete(name);
    if (replace) history.replaceState(null, '', u);
    else history.pushState(null, '', u);
    apply();
  };
  let typing = false;
  query?.addEventListener('input', () => {
    change('q', query.value, typing);
    typing = true;
  });
  query?.addEventListener('blur', () => {
    typing = false;
  });
  tag?.addEventListener('change', () => change('tag', tag.value));
  choices.forEach((b) =>
    b.addEventListener('click', () => change('category', b.dataset.categoryChoice || '')),
  );
  clear?.addEventListener('click', () => {
    const u = new URL(location.href);
    ['q', 'category', 'tag'].forEach((key) => u.searchParams.delete(key));
    history.pushState(null, '', u);
    apply();
    (query || tag)?.focus();
  });
  window.addEventListener('popstate', apply);
  window.addEventListener('orw:langchange', () => renderCount(lastCount));
  apply();
}
