import assert from 'node:assert/strict';
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const base = (process.env.WIKI_PREVIEW || 'http://127.0.0.1:4322/openresource-wiki/').replace(/\/?$/, '/');
const out = fileURLToPath(new URL('../../reports/redesign/screenshots/', import.meta.url));
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
await access(chrome);
await mkdir(out, {recursive:true});
const browser = await chromium.launch({executablePath:chrome,headless:true});
const context = await browser.newContext({viewport:{width:1440,height:960},locale:'zh-CN',reducedMotion:'reduce',
  permissions:['clipboard-read','clipboard-write']});
const page = await context.newPage();
const errors = new Set();
page.on('pageerror',e=>errors.add(e.message));
page.on('response',res=>{if(res.url().startsWith(base)&&res.status()>=400)errors.add(res.status()+' '+res.url());});
const screenshots = [], checks = {};
const article = 'blog/karpathy-knowledge-base/';
const views = [
  ['01_home_desktop','首页',''],['02_article_desktop','文章详情',article],
  ['03_articles_archive','文章归档','blog/'],['04_projects_index','项目列表','projects/'],
  ['05_project_detail','项目详情','projects/openresource-wiki/'],['06_ideas_index','想法列表','ideas/'],
  ['07_idea_detail','想法详情','ideas/llm-knowledge-base/'],['08_toolbox_index','工具库','toolbox/'],
  ['09_tool_detail','工具详情','prompts/research/paper-reader/'],['10_knowledge_graph','全局知识网络','graph/'],
  ['11_about','关于','about/'],['12_search','搜索“智能体”','search/?q=智能体'],
  ['13_mobile_home','手机首页',''],['14_mobile_article','手机文章',article]
];
async function open(route) {
  const response = await page.goto(new URL(route,base).href);
  assert.equal(response?.status(),200,route);
  await page.evaluate(()=>document.fonts.ready);
  if(route.startsWith('graph/')) await page.waitForSelector('.graph-node');
  if(route.includes('search/?q=')) await page.waitForSelector('#search-results a');
}
async function noOverflow() {
  const metrics=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  assert.ok(metrics[0]<=metrics[1]+1,'Page overflow '+JSON.stringify({url:page.url(),metrics}));
}
// Serve the HTML and fetch the real module, but withhold its response from Chromium.
async function withSearchBundlePaused(enterSearch, interact, discard = false) {
  const bundle = /\/_astro\/SearchPage\.[^/]+\.js(?:\?.*)?$/;
  const held = Promise.withResolvers();
  await page.route(bundle, route => held.resolve(route), {times:1});
  await Promise.all([
    page.waitForRequest(request => bundle.test(request.url())),
    enterSearch(),
  ]);
  const route = await held.promise;
  const response = await route.fetch();
  try {
    await interact();
  } finally {
    if (discard) await route.abort();
    else await route.fulfill({response});
    await response.dispose();
  }
}

async function checkEarlySearchInput() {
  const term = '寒蝉效应';
  const expectedResult = page.locator('#search-results a[href$="/blog/manus-chilling-effect/"]');
  const input = page.locator('#search-query');
  await withSearchBundlePaused(
    () => page.goto(new URL('search/',base).href, {waitUntil:'commit'}),
    async () => {
      await input.fill(term);
      assert.equal(await input.inputValue(),term);
    }
  );

  await page.waitForLoadState('load');
  assert.equal(await input.inputValue(),term,'搜索组件初始化覆盖了已输入的查询');
  assert.equal(new URL(page.url()).searchParams.get('q'),term,'早期输入未同步至 URL');
  await expectedResult.waitFor({state:'visible'});
  await page.reload();
  await expectedResult.waitFor({state:'visible'});
  assert.equal(await input.inputValue(),term,'刷新后未恢复早期输入');
  assert.equal(new URL(page.url()).searchParams.get('q'),term);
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
      await input.waitFor({state:'visible'});
      await input.focus();
      await page.keyboard.press('Escape');
      await page.waitForURL(origin,{waitUntil:'commit',timeout:8000});
      await page.waitForFunction(() => document.activeElement?.matches('[data-search-shortcut]'));
    },
    true
  );
}

async function runReview() {
  await checkEarlySearchInput();
  checks.earlySearch='暂停首次搜索脚本响应，先输入中文；恢复后保留输入、命中 Manus 文章、同步 q，刷新可复现';
  await checkEarlySearchEscape();
  checks.earlyEscape='从真实文章打开搜索，模块响应到达前按 Esc 返回原文章并将焦点归还搜索入口';
  if (process.argv.includes('--early-search-only')) {
    console.log(checks.earlySearch);
    console.log(checks.earlyEscape);
    return;
  }
  for (let i=0; i<views.length; i++) {
    const [name,label,route]=views[i];
    const viewport=i>=12 ? {width:390,height:844} : {width:1440,height:960};
    await page.setViewportSize(viewport); await open(route); await noOverflow();
    const file=name+'.png';
    await page.screenshot({path:path.join(out,file),animations:'disabled'});
    screenshots.push({file,label,url:page.url(),viewport});
  }
  // Coverage beyond the 14 evidence screenshots, including legacy subindexes and genuine long-form pages.
  const sitemap=await (await context.request.get(new URL('sitemap.xml',base).href)).text();
  const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname.slice(new URL(base).pathname.length));
  for (const width of [360,390,1024,1440]) {
    await page.setViewportSize({width,height:860});
    for (const route of urls) {
      await open(route); await noOverflow();
    }
    checks['width_'+width]=urls.length;
  }
  await open(''); await page.keyboard.press('Control+k'); await page.waitForURL('**/search/');
  await page.locator('#search-query').fill('知识库');
  await page.waitForSelector('#search-results a');
  assert.ok(await page.locator('#search-results mark').count()>0);
  await page.locator('#wiki-search [data-type="idea"]').click();
  assert.ok(await page.locator('#search-results .type-badge').allTextContents().then(a=>a.length>0&&a.every(t=>t==='想法')));
  await page.reload(); await page.waitForSelector('#search-results a');
  assert.equal(await page.locator('#search-query').inputValue(),'知识库');
  await page.locator('#search-query').focus(); await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(()=>document.activeElement?.tagName),'A');
  const hit=await page.evaluate(()=>document.activeElement.href);
  await page.keyboard.press('Enter'); await page.waitForURL(hit);
  await page.goBack(); await page.waitForSelector('#search-results a');
  await page.locator('#search-query').fill('zzqq未匹配的词zzqq');
  await page.waitForFunction(()=>document.querySelector('#search-status')?.textContent?.includes('没有找到'));
  await page.locator('#search-clear').click(); assert.equal(await page.locator('#search-query').inputValue(),'');
  await open('projects/'); await page.locator('[data-search-shortcut]').click();
  await page.waitForSelector('#search-query'); await page.keyboard.press('Escape'); await page.waitForURL('**/projects/');
  assert.ok(await page.locator('[data-search-shortcut]').evaluate(el=>el===document.activeElement));
  checks.search='中文输入、高亮、类型、刷新保留、上下方向键/确认、返回、空结果、清除、Esc、焦点归还';
  await open('blog/');
  await page.locator('[data-category-choice]').nth(1).click();
  assert.ok(new URL(page.url()).searchParams.get('category'));
  await page.locator('[data-query]').fill('未命中的罕见查询zzq'); assert.ok(await page.locator('[data-empty]').isVisible());
  await page.locator('[data-clear]').click(); assert.equal(await page.locator('[data-item]:visible').count(),12);
  await page.goBack(); assert.ok(await page.locator('[data-empty]').isVisible());
  checks.archive='分类、空状态、清除与浏览器后退';
  await open('prompts/research/paper-reader/');
  const code=await page.locator('.reader-code pre code').first().textContent();
  assert.ok(code?.includes('研究助理'));
  await page.getByRole('button',{name:'复制这段内容'}).first().click();
  assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),code);
  await page.locator('[data-copy-page]').click();
  assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),page.url());
  checks.clipboard='提示词完整字符及分享链接与剪贴板逐字相等';
  await open('ideas/llm-knowledge-base/');
  const origin=page.url();
  await page.locator('.network-expanded').click();
  await page.waitForSelector('.graph-node');
  assert.ok(new URL(page.url()).searchParams.has('focus'));
  await page.locator('#graph-zoom-in').click();
  const scaled=await page.locator('#network-svg').getAttribute('viewBox');
  await page.locator('#network-svg').scrollIntoViewIfNeeded();
  const bounds=await page.locator('#network-svg').boundingBox();
  const dragX=bounds.x+bounds.width*.34, dragY=Math.max(95,bounds.y+bounds.height*.44);
  await page.mouse.move(dragX,dragY); await page.mouse.down();
  await page.mouse.move(dragX+85,dragY+65,{steps:8}); await page.mouse.up();
  assert.notEqual(await page.locator('#network-svg').getAttribute('viewBox'),scaled);
  await page.locator('#graph-reset').click();
  const total=await page.locator('.graph-node').count();
  await page.locator('.graph-types [data-type="project"]').click();
  assert.equal(await page.locator('.graph-node').count(),4);
  await page.locator('#graph-query').fill('TrendR'); assert.equal(await page.locator('.graph-node').count(),1);
  await page.locator('#graph-query').fill('未匹配zzq'); assert.ok(await page.locator('#graph-empty').isVisible());
  await page.locator('#graph-reset').click();
  await page.locator('#graph-tag').selectOption({label:'知识库'});
  assert.ok(await page.locator('.graph-node').count()<total);
  assert.equal(await page.locator('.graph-node').count(),await page.locator('#graph-list li').count());
  await page.locator('#graph-reset').click(); assert.equal(await page.locator('.graph-node').count(),total);
  const node=page.locator('.graph-node').first(), dest=await node.getAttribute('href');
  await node.focus(); await page.keyboard.press('Enter'); await page.waitForURL(new URL(dest,base).href);
  await page.goBack(); await page.waitForSelector('.graph-node');
  assert.equal(await page.locator('#network-svg').count(),1);
  await page.locator('#graph-back').click(); await page.waitForURL(origin);
  checks.graph='本文焦点、缩放、实际拖动、类型/主题/关键词组合、空状态、计数/列表一致、键盘打开节点与返回来源';
  await page.setViewportSize({width:390,height:844}); await open('');
  await page.locator('.menu-toggle').click(); assert.ok(await page.locator('#mobile-navigation').isVisible());
  await page.keyboard.press('Escape'); assert.ok(await page.locator('#mobile-navigation').isHidden());
  await open(article);
  await page.locator('.mobile-toc summary').click();
  await page.locator('.mobile-toc .chapter-list a').nth(1).click();
  const fragment=decodeURIComponent(new URL(page.url()).hash.slice(1));
  await page.waitForFunction(id=>{const h=document.getElementById(id);return h&&h.getBoundingClientRect().top>=0},fragment);
  assert.ok(await page.evaluate(id=>document.getElementById(id).getBoundingClientRect().top>=document.querySelector('.masthead').getBoundingClientRect().bottom-1,fragment));
  await page.reload(); assert.equal(await page.locator('h1').count(),1);
  await page.locator('.mobile-graph').click(); await page.waitForSelector('.graph-node'); await noOverflow();
  checks.mobile='菜单开关/焦点、折叠目录、锚点无遮挡、深层刷新、按需打开图谱';
  await page.setViewportSize({width:360,height:800}); await open('prompts/work/Verifier-skill/');
  const scrollable=page.locator('.reader-code pre').first();
  const localScroll=await scrollable.evaluate(el=>{el.scrollLeft=65;return [el.clientWidth,el.scrollWidth,el.scrollLeft];});
  assert.ok(localScroll[1]>localScroll[0] && localScroll[2]>0); await noOverflow();
  checks.codeScroll=localScroll;
  await open('search/?q=知识库'); await page.setViewportSize({width:1440,height:960});
  await page.locator('[data-search-kind="idea"]').click();
  assert.ok(await page.locator('#wiki-search [data-type="idea"]').getAttribute('aria-pressed')==='true');
  const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const plain=await noJS.newPage(); await plain.goto(new URL('ideas/llm-knowledge-base/',base).href);
  assert.ok(await plain.locator('.reading-body').innerText().then(t=>t.includes('知识库')));
  assert.ok(await plain.locator('.plain-navigation a').first().isVisible());
  await plain.goto(new URL('graph/',base).href); await plain.locator('.graph-list summary').click();
  assert.equal(await plain.locator('#graph-list a:visible').count(),total); await noJS.close();
  checks.noScript='手机静态栏目导航、完整正文和全图文字列表可用';
  const missing=await context.request.get(new URL('missing/deep/',base).href);
  assert.equal(missing.status(),404); assert.ok((await missing.text()).includes('页面走丢了'));
  const redirect=await context.request.get(new URL('projects?tag=AI',base).href,{maxRedirects:0});
  assert.equal(redirect.status(),301); assert.equal(redirect.headers().location,new URL('projects/?tag=AI',base).pathname+'?tag=AI');
  checks.staticHosting='目录重定向保留查询参数，缺页返回自定义 404 正文';
  assert.deepEqual([...errors],[]);
  checks.browserErrors=0;
  const report={base,browser:browser.version(),screenshots,checks};
  await writeFile(path.join(out,'manifest.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(checks,null,2));
}
try { await runReview(); } finally { await browser.close(); }
