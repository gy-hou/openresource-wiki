import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, stringify } from 'yaml';

const contentDir = 'src/content/wiki';

function* markdownFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* markdownFiles(path);
    else if (entry.name.endsWith('.md')) yield path;
  }
}

function createDraft(title) {
  if (!title) throw new Error('请提供文章标题，例如 make new-post TITLE="阅读笔记"。');
  const slug = title.normalize('NFKC').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  if (!slug) throw new Error('标题至少需要一个汉字、字母或数字。');

  const key = 'article-' + slug;
  const route = '/blog/' + slug + '/';
  const file = join(contentDir, 'articles', slug + '.md');
  if (existsSync(file)) throw new Error('同名文件已存在：' + file);

  for (const path of markdownFiles(contentDir)) {
    const source = readFileSync(path, 'utf8');
    const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
    if (!header) throw new Error('源稿缺少 frontmatter：' + path);
    const metadata = parse(header[1]);
    if (metadata?.key === key || metadata?.route === route)
      throw new Error('标识或公开地址已被占用：' + path);
  }

  const fields = { key, type: 'article', route, title, summary: '', author: 'gy-hou', tags: [], isDraft: true };
  const draft = '---\n' + stringify(fields) + '---\n\n';
  writeFileSync(file, draft, { encoding: 'utf8', flag: 'wx' });
  console.log('已创建草稿 web/' + file);
  console.log('发布前补充摘要、正文与实际发表日期 pubDate，再移除 isDraft: true。');
}

try {
  createDraft(process.env.TITLE?.trim());
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
