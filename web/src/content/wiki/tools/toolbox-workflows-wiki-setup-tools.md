---
key: toolbox-workflows-wiki-setup-tools
type: tool
route: /toolbox/workflows/wiki-setup-tools/
title: 搭建个人 Wiki 的工具清单
titleEn: "Personal Wiki Setup Tooling Checklist"
summary: 分层梳理从写作到部署的关键工具
summaryEn: "A layered breakdown of essential tools from authoring to deployment"
tags:
- 工具
- Wiki
- 工作流
source: toolbox/workflows/wiki-setup-tools.md
category: 工作流
---

<span id="wiki"></span>

<div class="bi-zh lang-zh">

> 分层梳理从写作到部署的关键工具

</div>
<div class="bi-en lang-en" lang="en">

> A layered breakdown of essential tools from authoring to deployment

</div>

<div class="bi-zh lang-zh">

> 实践结论（2026-04）：如果目标是“快速上线 + 可持续维护”，优先 `MkDocs + GitHub Pages + VS Code`；需要更强交互再升级到前端框架。

</div>
<div class="bi-en lang-en" lang="en">

> Practical takeaway (2026-04): If your goal is fast launch plus sustainable maintenance, start with `MkDocs + GitHub Pages + VS Code`; upgrade to a frontend framework only when you need richer interactivity.

</div>

## <span class="lang-zh">框架层</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Framework Layer</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

| 工具 | 定位 | 优势 | 适用场景 |
|------|------|------|----------|
| MkDocs | 文档站点生成器 | 上手快、生态成熟 | 技术文档 / 个人知识库 |
| Docusaurus | React 文档框架 | 可扩展性强 | 文档 + 产品官网 |
| VitePress | Vue 文档框架 | 构建快、主题灵活 | 前端生态项目 |
| Hugo | 静态站点生成器 | 速度快、模板多 | 大体量内容站点 |

</div>
<div class="bi-en lang-en" lang="en">

| Tool | Positioning | Strengths | Best For |
|------|-------------|-----------|----------|
| MkDocs | Documentation site generator | Easy setup, mature ecosystem | Technical docs / personal knowledge bases |
| Docusaurus | React documentation framework | Highly extensible | Documentation + product websites |
| VitePress | Vue documentation framework | Fast builds, flexible theming | Frontend ecosystem projects |
| Hugo | Static site generator | Blazing build speed, rich templates | Large-scale content sites |

</div>

## <span class="lang-zh">编辑层</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Authoring Layer</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

| 工具 | 定位 | 优势 | 适用场景 |
|------|------|------|----------|
| VS Code | 通用编辑器 | 插件生态丰富 | 技术写作 + 开发一体 |
| Obsidian | 知识管理 | 双链与图谱能力强 | 个人知识沉淀 |
| Typora | Markdown 编辑 | 所见即所得 | 纯写作场景 |

</div>
<div class="bi-en lang-en" lang="en">

| Tool | Positioning | Strengths | Best For |
|------|-------------|-----------|----------|
| VS Code | General-purpose editor | Rich extension ecosystem | Unified technical writing & coding |
| Obsidian | Knowledge management | Bidirectional links & graph view | Personal knowledge curation |
| Typora | Markdown editor | Seamless WYSIWYG editing | Distraction-free writing |

</div>

## <span class="lang-zh">部署层</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Deployment Layer</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

| 平台 | 定位 | 优势 | 适用场景 |
|------|------|------|----------|
| GitHub Pages | 静态托管 | 免费、与 GitHub 集成 | 开源项目文档 |
| Vercel | 前端部署平台 | 自动预览、CDN 友好 | 需要快速迭代 |
| Netlify | 静态部署平台 | 配置简单、插件多 | 多站点管理 |

</div>
<div class="bi-en lang-en" lang="en">

| Platform | Positioning | Strengths | Best For |
|----------|-------------|-----------|----------|
| GitHub Pages | Static hosting | Free, native GitHub integration | Open-source project documentation |
| Vercel | Frontend deployment platform | Automatic deploy previews, global CDN | Rapid iteration workflows |
| Netlify | Static deployment platform | Simple setup, rich plugin ecosystem | Multi-site management |

</div>

## <span class="lang-zh">辅助层</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Add-On Layer</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

| 类别 | 工具示例 | 作用 |
|------|----------|------|
| 搜索插件 | Material Search / Algolia | 提升站内检索体验 |
| 评论系统 | Giscus / Utterances | 构建读者反馈回路 |
| 分析工具 | Plausible / GA4 | 追踪内容表现与访问来源 |

</div>
<div class="bi-en lang-en" lang="en">

| Category | Example Tools | Purpose |
|----------|---------------|---------|
| Search Plugins | Material Search / Algolia | Improve on-site search experience |
| Comment Systems | Giscus / Utterances | Build reader feedback loops |
| Analytics Tools | Plausible / GA4 | Track content performance & traffic sources |

</div>
