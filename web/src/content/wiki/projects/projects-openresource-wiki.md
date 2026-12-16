---
key: projects-openresource-wiki
type: project
route: /projects/openresource-wiki/
title: OpenResource Wiki
titleEn: "OpenResource Wiki"
summary: 你正在看的这个站点 — AI 工具、提示词库与技能库的开源知识站
summaryEn: "The site you're reading right now — an open-source knowledge base of AI tools, prompts, and agent skills"
tags:
- 项目
- 开源
- MkDocs
source: projects/openresource-wiki.md
cover: /assets/images/projects/openresource-wiki.svg
repo: https://github.com/gy-hou/openresource-wiki
status: 活跃
demo: /
---

<span id="openresource-wiki"></span>

<div class="bi-zh lang-zh">

> 你正在看的这个站点 — AI 工具、提示词库与技能库的开源知识站

</div>
<div class="bi-en lang-en" lang="en">

> The site you're reading right now — an open-source knowledge base of AI tools, prompts, and agent skills

</div>

<img src="../../assets/images/projects/openresource-wiki.svg" alt="OpenResource Wiki Hero" loading="lazy" />

## <span class="lang-zh">要解决的问题</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Problem Statement</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

小红书有字数和格式限制，很多干货只能做成图片，读者没法复制代码和 Prompt。好内容值得结构化，图片里的信息检索不到，不方便二次传播。

</div>
<div class="bi-en lang-en" lang="en">

Xiaohongshu imposes strict character and formatting limits, forcing in-depth technical content into static images where readers cannot copy code snippets or prompts. Great resources deserve structured storage—text locked inside images cannot be indexed, searched, or easily shared and remixed.

</div>

## <span class="lang-zh">做了什么</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">What Was Built</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

- 搭建了基于 MkDocs Material 的完整 Wiki 站点
- 实现了博客系统（RSS、归档、分类、标签）
- 建立了提示词库和技能库，所有内容可搜索、可复制
- 集成了 AI 聊天助手（Cloudflare Worker + Claude API）
- 自动化 SEO（Open Graph、Twitter Card、RSS）
- 支持深色模式、移动端适配

</div>
<div class="bi-en lang-en" lang="en">

- Built a full-featured Wiki site originally powered by MkDocs Material
- Implemented a complete blog system with RSS feeds, archives, categories, and tags
- Created searchable, copy-ready prompt and skill libraries
- Integrated an AI chat assistant powered by Cloudflare Workers and the Claude API
- Automated SEO metadata generation (Open Graph, Twitter Cards, RSS)
- Added dark mode and responsive mobile layouts

</div>

## <span class="lang-zh">技术栈</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Tech Stack</span> <!--legacy:_3-->

MkDocs · Material for MkDocs · GitHub Pages · Jinja2 · Custom CSS · Cloudflare Worker · Claude API · GitHub Actions

## <span class="lang-zh">当前进度</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Current Status</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

| 模块 | 状态 |
|------|------|
| 博客系统 | 🟢 运行中 |
| 提示词库 | 🟢 7+ prompts |
| 技能库 | 🟢 4+ skills |
| 工具库 | 🟢 可用 |
| AI 聊天助手 | 🟢 可用 |
| 邮箱订阅 | 🟢 Buttondown 集成 |
| 评论系统 | 🔴 待接入 |

</div>
<div class="bi-en lang-en" lang="en">

| Module | Status |
|------|------|
| Blog System | 🟢 Live |
| Prompt Library | 🟢 7+ prompts |
| Skill Library | 🟢 4+ skills |
| Tool Directory | 🟢 Available |
| AI Chat Assistant | 🟢 Available |
| Email Newsletter | 🟢 Buttondown Integrated |
| Comment System | 🔴 Planned |

</div>

## <span class="lang-zh">Repo</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Repository</span> <!--legacy:repo-->

[gy-hou/openresource-wiki](https://github.com/gy-hou/openresource-wiki)

## <span class="lang-zh">下一步</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Next Steps</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

- [ ] 接入评论系统（GitHub Discussions / Giscus）
- [ ] 增加更多原创提示词与技能模板
- [ ] 国际化（英文版）
- [ ] 访问统计（Google Analytics / Umami）

</div>
<div class="bi-en lang-en" lang="en">

- [ ] Integrate a comment system (GitHub Discussions / Giscus)
- [ ] Expand original prompts and reusable skill templates
- [ ] Add internationalization (English edition)
- [ ] Add privacy-friendly web analytics (Google Analytics / Umami)

</div>

<div class="bi-zh lang-zh">

[小红书主页](https://xhslink.com/m/3lRU7a53RSt) · [本站 GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
<div class="bi-en lang-en" lang="en">

[Xiaohongshu Profile](https://xhslink.com/m/3lRU7a53RSt) · [Site GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
