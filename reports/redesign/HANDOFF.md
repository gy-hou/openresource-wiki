# Open Resource Wiki 本地审阅交接

本地预览地址为 **[Open Resource Wiki](http://127.0.0.1:4322/openresource-wiki/)**。独立工作树位于 `/Users/mac/Documents/GitHub/openresource-wiki-chapter-20261206`，分支为 `codex/chapter-redesign-20261206`。原工作树位于 `/Users/mac/Documents/GitHub/openresource-wiki`，开工时 main 干净，基线提交为 `fbfa41a`。本轮只做了本地构建和提交。线上仍使用原版 MkDocs。

## 打开与重启

已构建的产物在 `web/dist/`。本机有 Python 3，可以直接启动与验收相同的静态服务器：

```bash
cd /Users/mac/Documents/GitHub/openresource-wiki-chapter-20261206/web
python3 scripts/preview-pages.py --host 127.0.0.1 --port 4322
```

`pnpm preview --host 127.0.0.1 --port 4322` 使用相同服务，只提供 dist 目录，模拟 Pages 的尾斜杠跳转和自定义 404。`pnpm preview:astro` 仍可运行 Astro 原生预览。若 4322 正在提供本次预览，直接打开地址即可。另开实例可选择其他空闲端口。

重建与验证使用 **Node 24.15.0、pnpm 12.22.0**。本机默认 Node 是 24.3.0。下面的命令临时选用已验证的版本，无需更改系统 Node。

```bash
cd /Users/mac/Documents/GitHub/openresource-wiki-chapter-20261206/web
npx --yes --package=node@24.15.0 --package=pnpm@12.22.0 -c 'pnpm install --frozen-lockfile && pnpm build && pnpm test && pnpm verify'
```

写作时可运行 `npx --yes --package=node@24.15.0 --package=pnpm@12.22.0 -c 'pnpm dev --host 127.0.0.1 --port 4321'`，打开 `http://127.0.0.1:4321/openresource-wiki/`。生产验收仍用 4322 上的静态产物。

## 内容与复核材料

| 项目 | 结果 |
| --- | --- |
| 旧源稿及 URL | 51 份公开 Markdown 加上 6 个原站生成的归档/分类页。57 个旧 sitemap URL 都在原地址访问。 |
| 新集合 | 12 篇文章、4 个项目、9 条想法、15 个工具、26 个栏目及资料页，共 66 条。9 篇想法来自原页面的完整折叠笔记。 |
| 资源 | 保留 43 个原文件的地址及字节。所有公开正文已有去向。 |
| 搜索与图谱 | 搜索含 65 个内容页面。图谱含 42 个正文或资料节点、7 条有方向的正文引用，30 个节点目前没有连线。 |
| 桌面与手机 | 12 个桌面视图及 2 个手机视图全部用真实内容截图。另验 360、390、1024、1440px。 |

[实际截图画廊](screenshots/index.html) · [生产验收结果](VALIDATION.md) · [全量迁移台账](content-inventory.csv) · [旧新 URL、资源、锚点](route-map.json) · [逐项内容核对与外部链接](MIGRATION.md)

## 写作

新站正文的唯一来源是 `web/src/content/wiki/`。文章进入 `articles/`，项目进入 `projects/`，想法进入 `ideas/`，工具、提示词及技能进入 `tools/`，栏目和关于等独立页面进入 `pages/`。图片与附件放 `web/public/assets/`。文件名可以与公开 URL 分开，发布后宜保持 `key` 和 `route` 稳定。

建议复制同类型的真实 Markdown 并替换 frontmatter 和正文。下面展示一份新想法的写作格式，仅用于维护说明。

```markdown
---
key: idea-reading-workflow
type: idea
route: /ideas/reading-workflow/
title: 我怎样记录一次阅读实验
summary: 记录实验的问题、观察和后续验证方法。
category: 学术与研究
tags: [研究, 知识库]
isDraft: true
---

## 观察

正文可以通过 [TrendR](/projects/trendr/) 引用已公开的项目。
```

- `type` 支持 `article`、`project`、`idea`、`tool`、`page`。`route` 使用站内首尾斜杠路径。按需填写 `author`、`pubDate`、`updatedDate`（日期为 `YYYY-MM-DD`）。日期缺失时允许省略。
- 正文使用标准 Markdown，代码或完整提示词用围栏代码块。表格、脚注、数学公式、折叠区与图片均可用。输入站内根链接时省略 `/openresource-wiki`，构建时添加前缀。图片示例为 `![项目配图](/assets/images/projects/trendr.svg)`。旧稿中的 `<!--legacy:…-->` 保留了原书签，新稿通常无需写。
- 正文链接会产生有方向的引用和反向链接。独立于正文的作者关联可写作 `related: [projects-trendr]`，其中值是目标条目的 `key`。标签负责主题筛选。代码示例里的 URL、外链、图片和栏目导航不会连接图谱节点。
- `isDraft: true`、`visibility: private` 和 `visibility: unlisted` 均排除在公开页面及索引之外。准备发布后移除草稿标记，或设置 `isDraft: false`、`visibility: public`。项目可填有来源的 `status`、`cover`、`repo` 和 `demo`。原始导入的 `source` 和 `legacyLinks` 用于溯源与旧书签。
- 新建文章、想法、项目或工具后，构建会重算列表、分类、标签、搜索和图谱。带发表日期的文章会进入 RSS 与 JSON Feed。只有当前线上 MkDocs 和独立的迁移工具会读旧 `docs/`、`overrides/`、`main.py`。切站前的旧稿增量在发布前做一次合并，之后直接编辑新集合。

## 实现决定与旧功能

主题源为 AndyWang505/astro-theme-chapter，获取于 2026-12-06，提交 `57a0aeedacefe71ccbe4f4887cd51576c6c582c1`。保留 MIT 声明、设计 tokens、章节与阅读时间逻辑、表格容器及测试基础。新站以普通文档导航实现返回、刷新和移动端菜单。每次打开图谱或搜索页才加载对应交互。未引入示例文章或作者头像。[Chapter 主题源码](https://github.com/AndyWang505/astro-theme-chapter/tree/57a0aeedacefe71ccbe4f4887cd51576c6c582c1)

- 桌面采用米色三栏。中屏收起作者栏，手机把目录折叠、图谱改为按需进入。项目列表使用蓝色线稿，项目正文保留原署名封面。Gary Hou 是任务书指定的站点署名，旧关于页的 Lucas 与文章作者 gy-hou 保留原文。
- 旧主题搜索仅覆盖博客的少数字段。新搜索按类型索引标题、摘要、标签、正文及可复制内容。导航、归档与索引来自同一组公开条目。
- 提示词和代码段可逐块复制，微信分享的复制链接操作改为“复制本文链接”。原小红书、GitHub、RSS 等入口已保留。评论沿用原 Giscus 配置，读者展开“文章讨论”后才联系外部服务。验证没有提交评论或订阅。
- 原站 `wiki-ai-chat.hougarry.workers.dev` 的预检响应只允许线上 `https://gy-hou.github.io`，本地浏览器不能使用。新站保留原 Worker 和前端源码以供后续评估，当前交付通过本地静态搜索查资料。没有验证模型服务的真实付费响应。
- 原 Buttondown 订阅入口及一项旧 OpenClaw 仓库地址返回 404，正文注明原来源，订阅位置提供 RSS。原稿中 3 篇带“占位”性质的旧文保留作者写下的内容。项目状态、日期和社交记录依据原稿，不代表本次重新调查的项目进展。

## 正式切换

目前仅本地可审阅。正式发布需要审阅确认、同步旧稿增量、切换 Pages 来源以及提交新的工作流。回退可以恢复原 `gh-pages`。具体命令与完整工作流在 [发布与回退说明](DEPLOY_AND_ROLLBACK.md)。
