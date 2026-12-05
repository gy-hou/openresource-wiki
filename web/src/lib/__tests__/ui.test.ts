import {describe,it,expect} from 'vitest';
import {navigation,SITE_CONFIG} from '../../config/site';
import {LOCALE} from '../../config/ui';
import {readFileSync} from 'node:fs';

describe('Chinese site interface', () => {
  it('uses the same Simplified Chinese locale for documents and dates', () => {
    expect(LOCALE).toEqual({html:'zh-CN',dates:'zh-CN'});
    expect(readFileSync('src/layouts/WikiLayout.astro','utf8')).toContain('lang={LOCALE.html}');
  });
  it('exposes the six translated navigation labels and canonical sections', () => {
    expect(navigation.map(n=>n.slice(1))).toEqual([
      ['首页','/'],['文章','/blog/'],['项目','/projects/'],['想法','/ideas/'],['工具库','/toolbox/'],['关于','/about/'],
    ]);
    expect(SITE_CONFIG.title).toBe('Open Resource Wiki');
  });
});
