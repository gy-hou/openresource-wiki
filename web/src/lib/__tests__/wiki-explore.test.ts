import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';
import { buildWikiIndex, parseBody } from '../wiki-index';
import { connections, filterNetwork, type WikiSource } from '../network-model';
import { localView, canvasLayout } from '../network-layout';
import { searchWiki } from '../search';

function doc(key: string, options: Partial<WikiSource['data']> = {}, body = ''): WikiSource {
  return {
    id: key,
    data: {
      key,
      type: 'article',
      route: '/blog/' + key + '/',
      title: key,
      summary: '',
      tags: [],
      source: 'blog/posts/' + key + '.md',
      ...options,
    },
    body,
  };
}
describe('公开内容、正文引用与检索', () => {
  const docs = [
    doc(
      '甲',
      { related: ['丙'] },
      [
        '[已编码](%E4%B9%99.md#第二节) 与 [重复](../乙/)',
        '[定义][ref]',
        '[ref]: /openresource-wiki/blog/乙/',
        '',
        '<a href="https://gy-hou.github.io/openresource-wiki/blog/%E4%B9%99/#2">HTML</a>',
        '',
        '[外站](https://example.org/blog/丙/) [同域其他项目](https://gy-hou.github.io/elsewhere/) [附件](../图.png)',
        '[自引](#标题) [自身](../甲/)',
        '',
        '~~~md',
        '[代码](../丙/)',
        '~~~',
        '',
        '`[内联](../丙/)`',
      ].join('\n'),
    ),
    doc('乙'),
    doc('丙'),
    doc('隐藏的草稿', { isDraft: true }),
    doc('私密笔记', { visibility: 'private' }),
  ];
  it('合并引用，保留方向及关系类型，过滤非公开条目', () => {
    const index = buildWikiIndex(docs);
    expect(index.entries.map((e) => e.data.key).sort()).toEqual(['甲', '乙', '丙'].sort());
    expect(index.edges).toEqual([
      { source: '甲', target: '乙', kind: 'citation' },
      { source: '甲', target: '丙', kind: 'related' },
    ]);
    expect(index.unresolved).toEqual([]);
    expect([...connections('乙', index.edges).inbound]).toEqual(['甲']);
    expect([...connections('丙', index.edges).inbound]).toEqual([]);
    expect([...connections('丙', index.edges).related]).toEqual(['甲']);
  });
  it('缺失正文引用或显式关联有来源记录，标签不自动制造引用', () => {
    const ix = buildWikiIndex([
      doc('源', { related: ['丢失'], tags: ['相同'] }, '[无此页](../无此页/)'),
      doc('另', { tags: ['相同'] }),
    ]);
    expect(ix.edges).toEqual([]);
    expect(ix.unresolved).toHaveLength(2);
    expect(ix.unresolved.join(' ')).toContain('源 → ../无此页/');
    expect(parseBody('<pre><code><a href="../伪引用/">示例</a></code></pre>').links).toEqual([]);
    expect(parseBody('~~~\n[样例](../无此页/)\n~~~').links).toEqual([]);
  });
  it('过滤后的点与边一致，局部图只画真实一阶邻居，布局可复算', () => {
    const ix = buildWikiIndex(docs),
      filtered = filterNetwork(ix, '乙');
    expect(filtered.nodes.map((n) => n.key)).toEqual(['乙']);
    expect(filtered.edges).toEqual([]);
    expect(localView(ix, '丙').nodes.map((n) => n.key)).toEqual(['丙', '甲']);
    const layout = canvasLayout(ix);
    expect([...layout.spots]).toEqual([...canvasLayout(ix).spots]);
    expect([...layout.spots.values()].every(p => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
  });
});

function currentContent() {
  const root = join(process.cwd(), 'src/content/wiki');
  function walk(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)],
    );
  }
  return walk(root)
    .filter((p) => p.endsWith('.md'))
    .map((path) => {
      const source = readFileSync(path, 'utf8'),
        match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!match) throw new Error(path);
      return {
        id: relative(root, path).replace(/\.md$/, ''),
        data: parse(match[1]),
        body: match[2],
      } as WikiSource;
    });
}
describe('仓库真实内容', () => {
  const index = buildWikiIndex(currentContent());
  it('全部实际引用可解析，索引只发布能够生成页面的节点', () => {
    expect(index.unresolved).toEqual([]);
    const routes = new Set(index.entries.map((e) => e.data.route));
    for (const node of [...index.nodes, ...index.documents]) expect(routes.has(node.route)).toBe(true);
    expect(index.edges.some((e) => e.source.includes('idea') && e.target.includes('blog'))).toBe(true);
  });
  it('支持中文短词、标题连续词、中英文混排、标点、大小写、正文、清除和无匹配', () => {
    const query = (q: string, t = '') => searchWiki(index.documents, q, t);
    expect(query('记忆系统的未来方向')[0].item.title).toContain('记忆系统的未来方向');
    expect(query('记忆', 'idea').length).toBeGreaterThan(0);
    expect(query('aGEnt，记忆', 'idea')[0].item.title).toContain('Agent');
    expect(query('知识衰减检测')[0].excerpt).toContain('知识衰减检测');
    expect(query('    ')).toEqual([]);
    expect(query('不存在的紫色长颈鹿编号')).toEqual([]);
  });
});
