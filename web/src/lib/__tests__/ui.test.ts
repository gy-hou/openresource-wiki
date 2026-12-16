import {describe,it,expect} from 'vitest';
import {navigation,SITE_CONFIG} from '../../config/site';
import {LOCALE} from '../../config/ui';
import {readFileSync} from 'node:fs';

describe('Chinese site interface and dual-theme shell', () => {
  it('uses the same Simplified Chinese locale for documents and dates', () => {
    expect(LOCALE).toEqual({html:'zh-CN',dates:'zh-CN'});
    const layout = readFileSync('src/layouts/WikiLayout.astro','utf8');
    expect(layout).toContain('lang={LOCALE.html}');
    expect(layout).toContain('data-theme="cosmos"');
  });
  it('exposes the six translated navigation labels and canonical sections', () => {
    expect(navigation.map(n=>n.slice(1))).toEqual([
      ['首页','/'],['文章','/blog/'],['项目','/projects/'],['想法','/ideas/'],['工具库','/toolbox/'],['关于','/about/'],
    ]);
    expect(SITE_CONFIG.title).toBe('Open Resource Wiki');
  });
  it('initializes theme and default English language before paint with switchable controls', () => {
    const layout = readFileSync('src/layouts/WikiLayout.astro','utf8');
    expect(layout).toContain('data-lang="en"');
    expect(layout).toContain("localStorage.getItem('orw-theme')");
    expect(layout).toContain("localStorage.getItem('orw-lang')");
    expect(layout).toContain('data-lang-choice="en"');
    expect(layout).toContain('data-lang-choice="zh"');
    expect(layout).toContain('data-theme-choice="cosmos"');
    expect(layout).toContain('data-theme-choice="paper"');
    expect(layout).toContain('>宇宙<');
    expect(layout).toContain('>纸页<');
  });
});
