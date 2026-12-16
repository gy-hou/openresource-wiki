type WikiTheme = 'cosmos' | 'paper';
type WikiLang = 'en' | 'zh';

const THEME_KEY = 'orw-theme';
const LANG_KEY = 'orw-lang';
const menu = document.querySelector<HTMLElement>('#mobile-navigation');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const search = document.querySelector<HTMLAnchorElement>('[data-search-shortcut]');
const themeButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]')];
const langButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-lang-choice]')];
const favicon = document.querySelector<HTMLLinkElement>('#site-favicon');
const backToTop = document.querySelector<HTMLButtonElement>('[data-back-to-top]');

function normalizeTheme(value: string | null | undefined): WikiTheme {
  return value === 'paper' ? 'paper' : 'cosmos';
}

function normalizeLang(value: string | null | undefined): WikiLang {
  return value === 'zh' ? 'zh' : 'en';
}

function readStoredTheme(): WikiTheme | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'paper' || saved === 'cosmos' ? saved : null;
  } catch {
    return null;
  }
}

function readStoredLang(): WikiLang | null {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' || saved === 'zh' ? saved : null;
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

function syncPlaceholders(lang: WikiLang) {
  for (const input of document.querySelectorAll<HTMLInputElement>('[data-placeholder-zh][data-placeholder-en]')) {
    const zh = input.dataset.placeholderZh || '';
    const en = input.dataset.placeholderEn || '';
    input.placeholder = lang === 'zh' ? zh : en;
    if (input.dataset.ariaZh && input.dataset.ariaEn) {
      input.setAttribute('aria-label', lang === 'zh' ? input.dataset.ariaZh : input.dataset.ariaEn);
    }
  }
  for (const option of document.querySelectorAll<HTMLOptionElement>('option[data-label-zh][data-label-en]')) {
    option.textContent = lang === 'zh' ? option.dataset.labelZh || '' : option.dataset.labelEn || '';
  }
}

function applyLang(lang: WikiLang, persist = false) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const nextTitle = lang === 'zh' ? root.dataset.titleZh : root.dataset.titleEn;
  if (nextTitle) document.title = nextTitle;
  for (const btn of langButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.langChoice === lang));
  }
  syncPlaceholders(lang);
  if (toggle && menu) {
    const isOpen = !menu.hidden;
    toggle.setAttribute(
      'aria-label',
      isOpen
        ? lang === 'zh'
          ? '关闭导航菜单'
          : 'Close navigation menu'
        : lang === 'zh'
          ? '打开导航菜单'
          : 'Open navigation menu',
    );
  }
  if (backToTop) {
    const label = lang === 'zh' ? '回到顶部' : 'Back to top';
    backToTop.setAttribute('aria-label', label);
    backToTop.setAttribute('title', label);
  }
  const giscusFrame = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
  giscusFrame?.contentWindow?.postMessage(
    { giscus: { setConfig: { lang: lang === 'zh' ? 'zh-CN' : 'en' } } },
    'https://giscus.app',
  );
  if (persist) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* In-memory language state still works when storage is blocked. */
    }
  }
  window.dispatchEvent(new CustomEvent('orw:langchange', { detail: lang }));
}

applyTheme(readStoredTheme() ?? normalizeTheme(document.documentElement.dataset.theme));
applyLang(readStoredLang() ?? normalizeLang(document.documentElement.dataset.lang));

for (const btn of themeButtons) {
  btn.addEventListener('click', () => {
    applyTheme(normalizeTheme(btn.dataset.themeChoice), true);
  });
}

for (const btn of langButtons) {
  btn.addEventListener('click', () => {
    applyLang(normalizeLang(btn.dataset.langChoice), true);
  });
}

window.addEventListener('storage', (event) => {
  if (event.key === THEME_KEY) applyTheme(normalizeTheme(event.newValue));
  if (event.key === LANG_KEY) applyLang(normalizeLang(event.newValue));
});

function setMenu(open: boolean) {
  if (!menu || !toggle) return;
  menu.hidden = !open;
  document.body.classList.toggle('mobile-menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  const en = document.documentElement.dataset.lang === 'en';
  toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : '关闭导航菜单') : (en ? 'Open menu' : '打开导航菜单'));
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
    const lang = document.documentElement.dataset.lang === 'zh' ? 'zh' : 'en';
    for (const link of links) {
      if (link.dataset.heading === chapter.id) {
        link.setAttribute('aria-current', 'location');
        const current = document.querySelector('[data-current-chapter]');
        if (current) {
          const zhText = link.querySelector('.toc-label .lang-zh')?.textContent?.trim();
          const enText = link.querySelector('.toc-label .lang-en')?.textContent?.trim();
          current.textContent =
            lang === 'zh'
              ? zhText || link.querySelector('.toc-label')?.textContent?.trim() || ''
              : enText || zhText || link.querySelector('.toc-label')?.textContent?.trim() || '';
        }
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
  window.addEventListener('orw:langchange', update);
  const toc = document.querySelector<HTMLDetailsElement>('.mobile-toc');
  toc?.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) toc.open = false;
  });
}

function restoreSearchFocus() {
  const storedTheme = readStoredTheme();
  if (storedTheme) applyTheme(storedTheme);
  const storedLang = readStoredLang();
  if (storedLang) applyLang(storedLang);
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

if (backToTop) {
  let scrollQueued = false;
  const syncBackToTop = () => {
    scrollQueued = false;
    const threshold = Math.min(460, window.innerHeight * 0.55);
    if (window.scrollY > threshold) {
      backToTop.dataset.visible = 'true';
    } else {
      delete backToTop.dataset.visible;
    }
  };
  syncBackToTop();
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(syncBackToTop);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', syncBackToTop, { passive: true });
  backToTop.addEventListener('click', () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
}
