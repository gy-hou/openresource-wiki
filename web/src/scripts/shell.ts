type WikiTheme = 'cosmos' | 'paper';

const THEME_KEY = 'orw-theme';
const menu = document.querySelector<HTMLElement>('#mobile-navigation');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const search = document.querySelector<HTMLAnchorElement>('[data-search-shortcut]');
const themeButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]')];
const favicon = document.querySelector<HTMLLinkElement>('#site-favicon');

function normalizeTheme(value: string | null | undefined): WikiTheme {
  return value === 'paper' ? 'paper' : 'cosmos';
}

function readStoredTheme(): WikiTheme | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'paper' || saved === 'cosmos' ? saved : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: WikiTheme, persist = false) {
  document.documentElement.dataset.theme = theme;
  for (const btn of themeButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === theme));
  }
  if (favicon) {
    const nextHref = theme === 'paper' ? favicon.dataset.paperIcon : favicon.dataset.cosmosIcon;
    if (nextHref) favicon.href = nextHref;
  }
  const giscusFrame = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
  giscusFrame?.contentWindow?.postMessage(
    { giscus: { setConfig: { theme: theme === 'paper' ? 'light' : 'noborder_dark' } } },
    'https://giscus.app',
  );
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* In-memory theme state still works when storage is blocked. */
    }
  }
}

applyTheme(readStoredTheme() ?? normalizeTheme(document.documentElement.dataset.theme));

for (const btn of themeButtons) {
  btn.addEventListener('click', () => {
    const choice = normalizeTheme(btn.dataset.themeChoice);
    applyTheme(choice, true);
  });
}

window.addEventListener('storage', (event) => {
  if (event.key === THEME_KEY) applyTheme(normalizeTheme(event.newValue));
});

function setMenu(open: boolean) {
  if (!menu || !toggle) return;
  menu.hidden = !open;
  document.body.classList.toggle('mobile-menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
}
toggle?.addEventListener('click', () => setMenu(menu?.hidden ?? false));
matchMedia('(min-width:768px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu && !menu.hidden) {
    setMenu(false);
    toggle?.focus();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && search) {
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    ) {
      const mainSearch = document.querySelector<HTMLInputElement>('main input[type="search"]');
      if (target !== mainSearch) return;
    }
    event.preventDefault();
    const input = document.querySelector<HTMLInputElement>('main input[type="search"]');
    if (location.pathname === new URL(search.href).pathname && input) {
      input.focus();
      input.select();
    } else {
      search.focus();
      location.assign(search.href);
    }
  }
});
document.addEventListener('click', (event) => {
  if (menu && !menu.hidden && event.target instanceof Element && !event.target.closest('.masthead')) {
    setMenu(false);
  }
});

const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-heading]')];
const chapters = [...new Set(links.map((a) => a.dataset.heading!))]
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => !!el);
if (chapters.length) {
  let queued = false;
  const update = () => {
    queued = false;
    const top = (document.querySelector('.masthead')?.getBoundingClientRect().height ?? 0) + 40;
    const chapter = chapters.filter((el) => el.getBoundingClientRect().top <= top).at(-1) ?? chapters[0];
    for (const link of links) {
      if (link.dataset.heading === chapter.id) {
        link.setAttribute('aria-current', 'location');
        const current = document.querySelector('[data-current-chapter]');
        if (current) current.textContent = link.textContent?.trim() ?? '';
      } else link.removeAttribute('aria-current');
    }
  };
  update();
  document.addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  const toc = document.querySelector<HTMLDetailsElement>('.mobile-toc');
  toc?.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) toc.open = false;
  });
}

function restoreSearchFocus() {
  const stored = readStoredTheme();
  if (stored) applyTheme(stored);
  try {
    if (sessionStorage.getItem('orw-search-return') !== location.href) return;
    sessionStorage.removeItem('orw-search-return');
    search?.focus({ preventScroll: true });
  } catch {
    /* Plain navigation still works when storage is unavailable. */
  }
}
restoreSearchFocus();
window.addEventListener('pageshow', restoreSearchFocus);
const keyLabel = search?.querySelector('kbd');
if (keyLabel && !/Mac|iPhone|iPad/.test(navigator.userAgent)) keyLabel.textContent = 'Ctrl K';
