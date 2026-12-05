import {describe,it,expect} from 'vitest';
import {readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parse} from 'yaml';

function files(dir: string): string[] {
  return readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?files(join(dir,f.name)):f.name.endsWith('.md')?[join(dir,f.name)]:[]);
}
const rows = files('src/content/wiki').map(f=>parse(readFileSync(f,'utf8').split(/^---\s*$/m)[1]));
const posts=rows.filter(r=>r.type==='article');
describe('wiki taxonomy',()=>{
  it('contains real articles and all four detail types',()=>{
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(rows.map(r=>r.type))).toEqual(new Set(['page','article','idea','tool','project']));
  });
  it('keeps topics trimmed, nonempty and unique within a record',()=>{
    for (const row of rows) {
      const tags = row.tags ?? [];
      expect(tags,row.key).toEqual([...new Set(tags.map((tag:string)=>tag.trim()).filter(Boolean))]);
    }
  });
  it('preserves the source taxonomy on articles, including articles with more than three tags',()=>{
    expect(posts.filter(p=>p.source).every(p=>typeof p.category==='string' && p.category.trim() && p.tags.length)).toBe(true);
    expect(posts.some(p=>p.tags.length>3)).toBe(true);
  });
  it('requires stable and unique canonical identifiers and paths',()=>{
    for(const field of ['key','route']) expect(new Set(rows.map(r=>r[field])).size).toBe(rows.length);
  });
  it('keeps the website content separate from theme samples',()=>{
    expect(rows.every(r=>!/^\/post\/|draft-example|customizing-the-design/.test(r.route))).toBe(true);
  });
});
