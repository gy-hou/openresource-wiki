---
key: projects-openresource-wiki
type: project
route: /projects/openresource-wiki/
title: OpenResource Wiki
summary: 你正在看的这个站点 — AI 工具、提示词库与技能库的开源知识站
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

> 你正在看的这个站点 — AI 工具、提示词库与技能库的开源知识站

<img src="../../assets/images/projects/openresource-wiki.svg" alt="OpenResource Wiki Hero" loading="lazy" />

## 要解决的问题 <!--legacy:_1-->

小红书有字数和格式限制，很多干货只能做成图片，读者没法复制代码和 Prompt。好内容值得结构化，图片里的信息检索不到，不方便二次传播。

## 做了什么 <!--legacy:_2-->

- 搭建了基于 MkDocs Material 的完整 Wiki 站点
- 实现了博客系统（RSS、归档、分类、标签）
- 建立了提示词库和技能库，所有内容可搜索、可复制
- 集成了 AI 聊天助手（Cloudflare Worker + Claude API）
- 自动化 SEO（Open Graph、Twitter Card、RSS）
- 支持深色模式、移动端适配

## 技术栈 <!--legacy:_3-->

MkDocs · Material for MkDocs · GitHub Pages · Jinja2 · Custom CSS · Cloudflare Worker · Claude API · GitHub Actions

## 当前进度 <!--legacy:_4-->

| 模块 | 状态 |
|------|------|
| 博客系统 | 🟢 运行中 |
| 提示词库 | 🟢 7+ prompts |
| 技能库 | 🟢 4+ skills |
| 工具库 | 🟢 可用 |
| AI 聊天助手 | 🟢 可用 |
| 邮箱订阅 | 🟢 Buttondown 集成 |
| 评论系统 | 🔴 待接入 |

## Repo <!--legacy:repo-->

[gy-hou/openresource-wiki](https://github.com/gy-hou/openresource-wiki)

## 下一步 <!--legacy:_5-->

- [ ] 接入评论系统（GitHub Discussions / Giscus）
- [ ] 增加更多原创提示词与技能模板
- [ ] 国际化（英文版）
- [ ] 访问统计（Google Analytics / Umami）

[小红书主页](https://xhslink.com/m/3lRU7a53RSt) · [本站 GitHub](https://github.com/gy-hou/openresource-wiki)
