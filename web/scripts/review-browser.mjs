import assert from 'node:assert/strict';
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const base = (process.env.WIKI_PREVIEW || 'http://127.0.0.1:4322/openresource-wiki/').replace(/\/?$/, '/');
const out = process.env.WIKI_REVIEW_OUT
  ? path.resolve(process.env.WIKI_REVIEW_OUT)
  : fileURLToPath(new URL('../../reports/cosmos/screenshots/', import.meta.url));
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
await access(chrome);
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  locale: 'zh-CN',
  colorScheme: 'light', // Verify OS light mode never overrides default Cosmos theme
  reducedMotion: 'reduce',
  permissions: ['clipboard-read', 'clipboard-write'],
});
const page = await context.newPage();
const errors = new Set();
page.on('pageerror', (e) => errors.add(e.message));
page.on('response', (res) => {
  if (res.url().startsWith(base) && res.status() >= 400 && !res.url().includes('missing-cosmos-page') && !res.url().includes('missing/deep/')) {
    errors.add(res.status() + ' ' + res.url());
  }
});

const screenshots = [];
const checks = {};
const article = 'blog/karpathy-knowledge-base/';
const articleOpenclaw = 'blog/one-command-stop-openclaw-fake-work/';

const cosmosViews = [
  ['cosmos-desktop-home-1440', 'cosmos', '宇宙桌面首页（首屏）', '', { width: 1440, height: 1000 }],
  ['cosmos-desktop-article-1440', 'cosmos', '宇宙桌面文章（OpenClaw）', articleOpenclaw, { width: 1440, height: 1000 }],
  ['cosmos-desktop-article-long-1440', 'cosmos', '宇宙桌面长文（Karpathy 知识库）', article, { width: 1440, height: 1000 }],
  ['cosmos-desktop-articles-1440', 'cosmos', '宇宙桌面文章列表', 'blog/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-projects-1440', 'cosmos', '宇宙桌面项目列表', 'projects/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-project-detail-1440', 'cosmos', '宇宙桌面项目详情', 'projects/advanced-prompts-db/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-ideas-1440', 'cosmos', '宇宙桌面想法列表', 'ideas/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-idea-detail-1440', 'cosmos', '宇宙桌面想法详情', 'ideas/llm-knowledge-base/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-toolbox-1440', 'cosmos', '宇宙桌面工具库', 'toolbox/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-tool-detail-1440', 'cosmos', '宇宙桌面工具详情', 'prompts/research/paper-reader/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-graph-1440', 'cosmos', '宇宙桌面全局知识网络', 'graph/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-search-1440', 'cosmos', '宇宙桌面全站搜索', 'search/?q=智能体', { width: 1440, height: 1000 }],
  ['cosmos-desktop-about-1440', 'cosmos', '宇宙桌面关于页', 'about/', { width: 1440, height: 1000 }],
  ['cosmos-desktop-home-1280', 'cosmos', '宇宙 1280 桌面首页', '', { width: 1280, height: 900 }],
  ['cosmos-tablet-article-768', 'cosmos', '宇宙 768 平板文章', article, { width: 768, height: 1024 }],
  ['cosmos-mobile-home-390', 'cosmos', '宇宙手机首页', '', { width: 390, height: 844 }],
  ['cosmos-mobile-article-390', 'cosmos', '宇宙手机文章', articleOpenclaw, { width: 390, height: 844 }],
  ['cosmos-mobile-graph-390', 'cosmos', '宇宙手机知识网络', 'graph/', { width: 390, height: 844 }],
  ['cosmos-narrow-home-320', 'cosmos', '宇宙 320 窄屏首页', '', { width: 320, height: 800 }],
];

async function open(route, expectedStatus = 200) {
  const response = await page.goto(new URL(route, base).href);
  assert.equal(response?.status(), expectedStatus, route);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images]
        .filter((img) => img.loading !== 'lazy' && img.offsetParent !== null)
        .map((img) => img.decode().catch(() => {})),
    );
  });
  if (route.startsWith('graph/')) await page.waitForSelector('.graph-node');
  if (route.includes('search/?q=')) await page.waitForSelector('#search-results a');
}

async function noOverflow() {
  const metrics = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert.ok(metrics[0] <= metrics[1] + 1, 'Page overflow ' + JSON.stringify({ url: page.url(), metrics }));
}

async function recordShot(name, theme, label, viewport, fullPage = false) {
  const file = name + '.png';
  await page.screenshot({ path: path.join(out, file), animations: 'disabled', fullPage });
  screenshots.push({
    file,
    theme,
    label,
    url: page.url(),
    viewport,
    capturedAt: new Date().toISOString(),
  });
}

async function assertCosmosNeutralPalette() {
  const leaks = await page.evaluate(() => {
    const forbidden = new Set(['rgb(40, 94, 168)', 'rgb(247, 244, 237)', 'rgb(252, 250, 245)', 'rgb(122, 162, 247)']);
    const bad = [];
    for (const el of document.querySelectorAll('header, nav, main, aside, footer, a, button, code, pre, blockquote, h1, h2, h3')) {
      const cs = getComputedStyle(el);
      for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'borderLeftColor']) {
        if (forbidden.has(cs[prop])) {
          bad.push(`${el.tagName}.${el.className}: ${prop}=${cs[prop]}`);
          if (bad.length >= 5) return bad;
        }
      }
    }
    return bad;
  });
  assert.deepEqual(leaks, [], 'Cosmos palette leak: ' + leaks.join('; '));
}

async function withSearchBundlePaused(enterSearch, interact, discard = false) {
  const bundle = /\/_astro\/SearchPage\.[^/]+\.js(?:\?.*)?$/;
  const held = Promise.withResolvers();
  await page.route(bundle, (route) => held.resolve(route), { times: 1 });
  await Promise.all([
    page.waitForRequest((request) => bundle.test(request.url())),
    enterSearch(),
  ]);
  const route = await held.promise;
  const response = await route.fetch();
  try {
    await interact();
  } finally {
    if (discard) await route.abort();
    else await route.fulfill({ response });
    await response.dispose();
  }
}

async function checkEarlySearchInput() {
  const term = '寒蝉效应';
  const expectedResult = page.locator('#search-results a[href$="/blog/manus-chilling-effect/"]');
  const input = page.locator('#search-query');
  await withSearchBundlePaused(
    () => page.goto(new URL('search/', base).href, { waitUntil: 'commit' }),
    async () => {
      await input.fill(term);
      assert.equal(await input.inputValue(), term);
    },
  );
  await page.waitForLoadState('load');
  assert.equal(await input.inputValue(), term, '搜索组件初始化覆盖了已输入的查询');
  assert.equal(new URL(page.url()).searchParams.get('q'), term, '早期输入未同步至 URL');
  await expectedResult.waitFor({ state: 'visible' });
  await page.reload();
  await expectedResult.waitFor({ state: 'visible' });
  assert.equal(await input.inputValue(), term, '刷新后未恢复早期输入');
  assert.equal(new URL(page.url()).searchParams.get('q'), term);
}

async function checkEarlySearchEscape() {
  await open(article);
  const origin = page.url();
  const trigger = page.locator('[data-search-shortcut]');
  await trigger.focus();
  await withSearchBundlePaused(
    () => page.keyboard.press('Enter'),
    async () => {
      const input = page.locator('#search-query');
      await input.waitFor({ state: 'visible' });
      await input.focus();
      await page.keyboard.press('Escape');
      await page.waitForURL(origin, { waitUntil: 'commit', timeout: 8000 });
      await page.waitForFunction(() => document.activeElement?.matches('[data-search-shortcut]'));
    },
    true,
  );
}

async function runReview() {
  await checkEarlySearchInput();
  checks.earlySearch = '暂停首次搜索脚本响应，先输入中文；恢复后保留输入、命中 Manus 文章、同步 q，刷新可复现';
  await checkEarlySearchEscape();
  checks.earlyEscape = '从真实文章打开搜索，模块响应到达前按 Esc 返回原文章并将焦点归还搜索入口';
  if (process.argv.includes('--early-search-only')) {
    console.log(checks.earlySearch);
    console.log(checks.earlyEscape);
    return;
  }

  // Verify default Cosmos theme + default English (`en`) mode on fresh visit (no simultaneous zh+en stacking)
  await page.setViewportSize({ width: 1440, height: 1000 });
  await open('');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'cosmos');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.lang), 'en');
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  assert.ok(await page.locator('.cosmos-hero').isVisible());
  assert.ok(await page.locator('.cosmos-hero-motto-en').isVisible());
  assert.ok(await page.locator('.cosmos-hero-motto.lang-zh').isHidden());
  assert.equal(await page.locator('.top-nav a').first().innerText(), 'Home');
  await assertCosmosNeutralPalette();

  // Verify switching to Chinese (`zh`) hides English, shows Chinese, persists across pages & reload, then switch back to `en`
  await page.locator('.mast-actions [data-lang-choice="zh"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.lang), 'zh');
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-CN');
  assert.ok(await page.locator('.cosmos-hero-motto.lang-zh').isVisible());
  assert.ok(await page.locator('.cosmos-hero-motto-en').isHidden());
  assert.equal(await page.locator('.top-nav a').first().innerText(), '首页');
  await open('about/');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.lang), 'zh');
  assert.equal(await page.locator('.reader-head h1').innerText(), '关于我');
  await page.reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.lang), 'zh');
  await noOverflow();
  await recordShot('cosmos-desktop-about-zh-1440', 'cosmos', '宇宙桌面关于页（中文切换态）', { width: 1440, height: 1000 });
  await page.locator('.mast-actions [data-lang-choice="en"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.lang), 'en');
  assert.equal(await page.locator('.reader-head h1').innerText(), 'About Me');
  checks.langSwitch = '默认加载全英文 EN（零中英同时堆叠），支持一键切换中文并跨页/刷新保持，随时切回 EN';

  await open('');

  // Capture Cosmos below-the-fold home content screenshot as well
  await page.evaluate(() => document.getElementById('home-content')?.scrollIntoView({ block: 'start' }));
  await recordShot('cosmos-desktop-home-content-1440', 'cosmos', '宇宙桌面首页（正文三栏区）', { width: 1440, height: 1000 });
  await page.evaluate(() => window.scrollTo(0, 0));

  for (const [name, theme, label, route, viewport] of cosmosViews) {
    await page.setViewportSize(viewport);
    await open(route);
    await noOverflow();
    if (viewport.width === 1440) await assertCosmosNeutralPalette();
    await recordShot(name, theme, label, viewport);
  }

  // 404 screenshot in Cosmos
  await page.setViewportSize({ width: 1440, height: 1000 });
  await open('missing-cosmos-page/', 404);
  await noOverflow();
  await assertCosmosNeutralPalette();
  await recordShot('cosmos-desktop-404-1440', 'cosmos', '宇宙桌面 404 页', { width: 1440, height: 1000 });

  // Mobile navigation open screenshot in Cosmos
  await page.setViewportSize({ width: 390, height: 844 });
  await open('');
  await page.locator('.menu-toggle').click();
  assert.ok(await page.locator('#mobile-navigation').isVisible());
  await noOverflow();
  await recordShot('cosmos-mobile-navigation-390', 'cosmos', '宇宙手机导航与外观切换展开', { width: 390, height: 844 });
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('#mobile-navigation').isHidden());

  // Verify content image keeps original colors (no grayscale filter)
  await page.setViewportSize({ width: 1440, height: 1000 });
  await open('blog/claude-code-memory-analysis/');
  const imgFilter = await page.locator('.view-prose img').first().evaluate((img) => getComputedStyle(img).filter);
  assert.equal(imgFilter, 'none', '正文真实图片不应被施加灰度滤镜');
  checks.cosmosVisual = '默认 cosmos 主题、中性黑白银灰零旧蓝/米白残留、首页 G 首屏与三栏自然衔接、正文图片保留原色';

  // Switch to Paper theme, verify persistence across navigation & reload, and capture Paper screenshots
  await open('');
  await page.locator('.mast-actions [data-theme-choice="paper"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'paper');
  assert.ok(await page.locator('.cosmos-hero').isHidden());
  const paperColors = await page.evaluate(() => [
    getComputedStyle(document.documentElement).backgroundColor,
    getComputedStyle(document.querySelector('.top-nav a[aria-current]')).color,
  ]);
  assert.deepEqual(paperColors, ['rgb(247, 244, 237)', 'rgb(40, 94, 168)']);
  await noOverflow();
  await recordShot('paper-desktop-home-1440', 'paper', '纸页桌面首页', { width: 1440, height: 1000 });

  await open(article);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'paper');
  await page.reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'paper');
  await noOverflow();
  await recordShot('paper-desktop-article-1440', 'paper', '纸页桌面文章页', { width: 1440, height: 1000 });

  await page.setViewportSize({ width: 390, height: 844 });
  await open('');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'paper');
  await noOverflow();
  await recordShot('paper-mobile-home-390', 'paper', '纸页手机首页', { width: 390, height: 844 });

  // Switch back to Cosmos from mobile menu and verify
  await page.locator('.menu-toggle').click();
  await page.locator('#mobile-navigation [data-theme-choice="cosmos"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'cosmos');
  await page.keyboard.press('Escape');
  checks.themeSwitch = '桌面与移动菜单均可切换宇宙/纸页，跨页与刷新保持，paper 恢复米白/商务蓝且隐藏宇宙首屏';

  // Test storage-disabled environment gracefully falls back without crashing
  const restricted = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'zh-CN' });
  await restricted.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });
  });
  const restrictedPage = await restricted.newPage();
  const restrictedErrors = [];
  restrictedPage.on('pageerror', (e) => restrictedErrors.push(e.message));
  await restrictedPage.goto(base, { waitUntil: 'load' });
  assert.equal(await restrictedPage.evaluate(() => document.documentElement.dataset.theme), 'cosmos');
  await restrictedPage.locator('.mast-actions [data-theme-choice="paper"]').click();
  assert.equal(await restrictedPage.evaluate(() => document.documentElement.dataset.theme), 'paper');
  assert.deepEqual(restrictedErrors, []);
  await restricted.close();
  checks.storageFallback = '禁用 localStorage 时仍默认加载 cosmos 且支持当前页无报错切换纸页';

  // Full sitemap width sweep including 320px and 768px boundary layouts
  const sitemap = await (await context.request.get(new URL('sitemap.xml', base).href)).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    new URL(m[1]).pathname.slice(new URL(base).pathname.length),
  );
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    for (const route of urls) {
      await open(route);
      await noOverflow();
    }
    checks['width_' + width] = urls.length;
  }

  await page.setViewportSize({ width: 1440, height: 960 });
  await open('');
  await page.keyboard.press('Control+k');
  await page.waitForURL('**/search/');
  await page.locator('#search-query').fill('knowledge base');
  await page.waitForSelector('#search-results a');
  assert.ok((await page.locator('#search-results mark').count()) > 0);
  await page.locator('#wiki-search [data-type="idea"]').click();
  assert.ok(
    await page
      .locator('#search-results .type-badge')
      .allTextContents()
      .then((a) => a.length > 0 && a.every((t) => t === 'Idea')),
  );
  await page.reload();
  await page.waitForSelector('#search-results a');
  assert.equal(await page.locator('#search-query').inputValue(), 'knowledge base');
  await page.locator('#search-query').focus();
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'A');
  const hit = await page.evaluate(() => document.activeElement.href);
  await page.keyboard.press('Enter');
  await page.waitForURL(hit);
  await page.goBack();
  await page.waitForSelector('#search-results a');
  await page.locator('#search-query').fill('zzqq未匹配的词zzqq');
  await page.waitForFunction(() => document.querySelector('#search-status')?.textContent?.includes('No matching'));
  await page.locator('#search-clear').click();
  assert.equal(await page.locator('#search-query').inputValue(), '');
  await open('projects/');
  await page.locator('[data-search-shortcut]').click();
  await page.waitForSelector('#search-query');
  await page.keyboard.press('Escape');
  await page.waitForURL('**/projects/');
  assert.ok(await page.locator('[data-search-shortcut]').evaluate((el) => el === document.activeElement));
  checks.search = '英文/中文输入、高亮、类型、刷新保留、上下方向键/确认、返回、空结果、清除、Esc、焦点归还';

  await open('blog/');
  await page.locator('[data-category-choice]').nth(1).click();
  assert.ok(new URL(page.url()).searchParams.get('category'));
  await page.locator('[data-query]').fill('未命中的罕见查询zzq');
  assert.ok(await page.locator('[data-empty]').isVisible());
  await page.locator('[data-clear]').click();
  assert.equal(await page.locator('[data-item]:visible').count(), 12);
  await page.goBack();
  assert.ok(await page.locator('[data-empty]').isVisible());
  checks.archive = '分类、空状态、清除与浏览器后退';

  await open('prompts/research/paper-reader/');
  const enCode = await page.locator('.reader-code:visible pre code').first().textContent();
  assert.ok(enCode && /research assistant/i.test(enCode));
  await page.locator('.reader-code:visible').first().getByRole('button', { name: 'Copy code block' }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), enCode);
  await page.locator('.mast-actions [data-lang-choice="zh"]').click();
  const zhCode = await page.locator('.reader-code:visible pre code').first().textContent();
  assert.ok(zhCode?.includes('研究助理'));
  await page.locator('.reader-code:visible').first().getByRole('button', { name: '复制这段内容' }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), zhCode);
  await page.locator('.mast-actions [data-lang-choice="en"]').click();
  await page.locator('[data-copy-page]').click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), page.url());
  checks.clipboard = '英文与中文模式下提示词完整字符及分享链接均与剪贴板逐字相等';

  await open('ideas/llm-knowledge-base/');
  const origin = page.url();
  await page.locator('.network-expanded').click();
  await page.waitForSelector('.graph-node');
  assert.ok(new URL(page.url()).searchParams.has('focus'));
  await page.locator('#graph-zoom-in').click();
  const scaled = await page.locator('#network-svg').getAttribute('viewBox');
  await page.locator('#network-svg').scrollIntoViewIfNeeded();
  const bounds = await page.locator('#network-svg').boundingBox();
  const dragX = bounds.x + bounds.width * 0.34,
    dragY = Math.max(95, bounds.y + bounds.height * 0.44);
  await page.mouse.move(dragX, dragY);
  await page.mouse.down();
  await page.mouse.move(dragX + 85, dragY + 65, { steps: 8 });
  await page.mouse.up();
  assert.notEqual(await page.locator('#network-svg').getAttribute('viewBox'), scaled);
  await page.locator('#graph-reset').click();
  const total = await page.locator('.graph-node').count();
  await page.locator('.graph-types [data-type="project"]').click();
  assert.equal(await page.locator('.graph-node').count(), 4);
  await page.locator('#graph-query').fill('TrendR');
  assert.equal(await page.locator('.graph-node').count(), 1);
  await page.locator('#graph-query').fill('未匹配zzq');
  assert.ok(await page.locator('#graph-empty').isVisible());
  await page.locator('#graph-reset').click();
  await page.locator('#graph-tag').selectOption({ label: 'Knowledge Base' });
  assert.ok((await page.locator('.graph-node').count()) < total);
  assert.equal(await page.locator('.graph-node').count(), await page.locator('#graph-list li').count());
  await page.locator('#graph-reset').click();
  assert.equal(await page.locator('.graph-node').count(), total);
  const node = page.locator('.graph-node').first(),
    dest = await node.getAttribute('href');
  await node.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(new URL(dest, base).href);
  await page.goBack();
  await page.waitForSelector('.graph-node');
  assert.equal(await page.locator('#network-svg').count(), 1);
  await page.locator('#graph-back').click();
  await page.waitForURL(origin);
  checks.graph = '本文焦点、缩放、实际拖动、类型/主题/关键词组合、空状态、计数/列表一致、键盘打开节点与返回来源';

  await page.setViewportSize({ width: 390, height: 844 });
  await open('');
  await page.locator('.menu-toggle').click();
  assert.ok(await page.locator('#mobile-navigation').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('#mobile-navigation').isHidden());
  await open(article);
  await page.locator('.mobile-toc summary').click();
  await page.locator('.mobile-toc .chapter-list a').nth(1).click();
  const fragment = decodeURIComponent(new URL(page.url()).hash.slice(1));
  await page.waitForFunction((id) => {
    const h = document.getElementById(id);
    return h && h.getBoundingClientRect().top >= 0;
  }, fragment);
  assert.ok(
    await page.evaluate(
      (id) =>
        document.getElementById(id).getBoundingClientRect().top >=
        document.querySelector('.masthead').getBoundingClientRect().bottom - 1,
      fragment,
    ),
  );
  await page.reload();
  assert.equal(await page.locator('h1').count(), 1);
  await page.locator('.mobile-graph').click();
  await page.waitForSelector('.graph-node');
  await noOverflow();
  checks.mobile = '菜单开关/焦点、折叠目录、锚点无遮挡、深层刷新、按需打开图谱';

  await page.setViewportSize({ width: 360, height: 800 });
  await open('prompts/work/Verifier-skill/');
  const scrollable = page.locator('.reader-code:visible pre').first();
  const localScroll = await scrollable.evaluate((el) => {
    el.scrollLeft = 65;
    return [el.clientWidth, el.scrollWidth, el.scrollLeft];
  });
  assert.ok(localScroll[1] > localScroll[0] && localScroll[2] > 0);
  await noOverflow();
  checks.codeScroll = localScroll;

  await open('search/?q=知识库');
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator('[data-search-kind="idea"]').click();
  assert.ok((await page.locator('#wiki-search [data-type="idea"]').getAttribute('aria-pressed')) === 'true');

  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJS.newPage();
  await plain.goto(new URL('ideas/llm-knowledge-base/', base).href);
  assert.ok(
    await plain
      .locator('.reading-body')
      .innerText()
      .then((t) => /knowledge base/i.test(t) && !t.includes('知识库管理')),
  );
  assert.ok(await plain.locator('.plain-navigation a').first().isVisible());
  await plain.goto(new URL('graph/', base).href);
  await plain.locator('.graph-list summary').click();
  assert.equal(await plain.locator('#graph-list a:visible').count(), total);
  await noJS.close();
  checks.noScript = '手机静态栏目导航、完整正文和全图文字列表可用';

  const missing = await context.request.get(new URL('missing/deep/', base).href);
  assert.equal(missing.status(), 404);
  const missingBody = await missing.text();
  assert.ok(missingBody.includes('页面走丢了') && missingBody.includes('这一页，还没有被点亮。'));
  const redirect = await context.request.get(new URL('projects?tag=AI', base).href, { maxRedirects: 0 });
  assert.equal(redirect.status(), 301);
  assert.equal(redirect.headers().location, new URL('projects/?tag=AI', base).pathname + '?tag=AI');
  checks.staticHosting = '目录重定向保留查询参数，缺页返回自定义 404 正文';

  assert.deepEqual([...errors], []);
  checks.browserErrors = 0;

  const report = {
    generatedAt: new Date().toISOString(),
    base,
    browser: browser.version(),
    screenshots,
    checks,
  };
  await writeFile(path.join(out, 'manifest.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(checks, null, 2));
}

try {
  await runReview();
} finally {
  await browser.close();
}
