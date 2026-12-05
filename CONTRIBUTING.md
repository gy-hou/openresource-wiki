# 贡献指南

可以通过 Pull Request 提交文章、项目记录、想法、提示词、技能和工具，也可以通过 [GitHub Issues](https://github.com/gy-hou/openresource-wiki/issues) 报告问题或建议选题。

## 选择写作位置

从同栏目的 Markdown 文件开始编写。正文目录和公开地址分别由文件位置与 frontmatter 的 `route` 决定。

| 内容 | 正文目录 | 公开路径 |
| --- | --- | --- |
| 文章 | [articles/](web/src/content/wiki/articles/) | `/blog/…/` |
| 项目 | [projects/](web/src/content/wiki/projects/) | `/projects/…/` |
| 想法 | [ideas/](web/src/content/wiki/ideas/) | `/ideas/…/` |
| 工具、提示词、技能 | [tools/](web/src/content/wiki/tools/) | 按栏目使用 `/toolbox/…/`、`/prompts/…/` 或 `/skills/…/` |
| 栏目、关于、路线图 | [pages/](web/src/content/wiki/pages/) | 沿用相应的栏目地址 |

## 编写一份新稿

以下是一份想法草稿的文件结构。将示例中的标识、地址、标题和正文替换为自己的内容。

```markdown
---
key: idea-reading-notes
type: idea
route: /ideas/reading-notes/
title: 我怎样整理论文阅读笔记
summary: 记录一次阅读之后，哪些笔记还值得继续追踪。
tags: [研究, 写作]
isDraft: true
---

## 观察

在这里写下实际观察到的问题。
```

- 每条内容使用唯一的 `key` 和 `route`。新建文件名和地址推荐小写英文与短横线。站内路由以斜杠开头和结尾，省略 GitHub Pages 的 `/openresource-wiki` 前缀。修改已有条目时，保留已发布地址、稳定标识和旧书签。
- `type` 使用 `article`、`project`、`idea`、`tool` 或 `page`。用 `category` 表示栏目分类，用 `tags` 描述主题。可优先沿用现有条目的标签。需要显示作者时填写 `author`，发表日和更新日分别使用 `pubDate` 与 `updatedDate`，格式为 `YYYY-MM-DD`。有发表日期的公开文章会进入订阅源。
- 准备公开时移除 `isDraft: true`，或将其改为 `false`。草稿、`visibility: private` 和 `visibility: unlisted` 条目会从页面、归档、搜索及图谱中排除。仓库中的源文件仍受仓库本身的访问权限控制。
- 项目可以填写有来源的 `status`、`repo`、`demo` 和 `cover`。缺少日期、项目状态或外部入口时可以省略。完整字段定义见 [内容集合配置](web/src/content.config.ts)。

## 链接、图片与代码

正文中可以用 `[TrendR](/projects/trendr/)` 引用已有项目。构建会在图谱中生成从当前条目到目标条目的引用，目标页会显示相应的反向链接。也可以用 `related: [projects-trendr]` 显式关联另一条内容，数组中填写目标条目的 `key`。[TrendR 源稿](web/src/content/wiki/projects/projects-trendr.md)

图片与附件放在 [web/public/assets/](web/public/assets/)。例如项目配图可写为 `![TrendR 项目封面](/assets/images/projects/trendr.svg)`。建议压缩大图、填写有意义的替代文字，并保留原作者、引用与授权信息。代码和可复制的提示词使用 Markdown 围栏代码块。

## 检查并提交

1. 从仓库根目录进入 `web/`，运行 `pnpm install --frozen-lockfile` 和 `pnpm dev --host 127.0.0.1 --port 4321`，打开对应的本地路径检查排版与内容。环境版本见[项目说明](README.md)。
2. 在 `web/` 运行 `pnpm build && pnpm test && pnpm verify`。需要核对发布效果时，运行 `pnpm preview --host 127.0.0.1 --port 4322`，用 [Pages 子路径预览](http://127.0.0.1:4322/openresource-wiki/) 打开并刷新文章详情。
3. 提交 Pull Request，说明新增或修改了什么、涉及哪些公开路径，以及已经执行的检查。正文的唯一写作来源是 `web/src/content/wiki/`。旧 `docs/` 与 `docs/_templates/` 留作 MkDocs 版本的迁移记录。
