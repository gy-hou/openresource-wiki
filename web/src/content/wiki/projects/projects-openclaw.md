---
key: projects-openclaw
type: project
route: /projects/openclaw/
title: OpenClaw 自动化浏览器
titleEn: "OpenClaw Automated Browser"
summary: 开源 AI 工具集 — 多 Agent 编排 + 可复用工作流模块
summaryEn: "Open-source AI toolkit — multi-agent orchestration and reusable workflow modules"
tags:
- 项目
- 开源
- Agent
source: projects/openclaw.md
cover: /assets/images/projects/openclaw.svg
status: 开发中
---

<span id="openclaw"></span>

<div class="bi-zh lang-zh">

> 开源 AI 工具集 — 多 Agent 编排 + 可复用工作流模块

</div>
<div class="bi-en lang-en" lang="en">

> Open-source AI toolkit — multi-agent orchestration and reusable workflow modules

</div>

<img src="../../assets/images/projects/openclaw.svg" alt="OpenClaw Hero" loading="lazy" />

## <span class="lang-zh">要解决的问题</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Problem Statement</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

现有 AI 编程工具（Claude Code、Cursor 等）各自为政，工作流、技能模板、浏览器自动化等能力无法跨工具复用。需要一个统一的开源框架来编排多 Agent 工作流。

</div>
<div class="bi-en lang-en" lang="en">

Existing AI coding tools (Claude Code, Cursor, and others) operate in silos—workflows, skill templates, and browser automation capabilities cannot be reused across tools. A unified open-source framework is needed to orchestrate multi-agent workflows.

</div>

## <span class="lang-zh">做了什么</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">What Was Built</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

- 设计了跨工具兼容的 Skill 规范（支持 Claude Code / Codex / OpenClaw）
- 实现了浏览器自动化模块（Chrome CDP 双实例架构）
- 构建了多 Agent 编排引擎，支持工作流组合和复用
- 发布了[新手到高阶全攻略](../../blog/openclaw-advanced/)

</div>
<div class="bi-en lang-en" lang="en">

- Designed a cross-tool Skill specification compatible with Claude Code, Codex, and OpenClaw
- Implemented a browser automation module built on a dual-instance Chrome CDP architecture
- Built a multi-agent orchestration engine supporting composable and reusable workflows
- Published the [Complete Beginner-to-Advanced Guide](../../blog/openclaw-advanced/)

</div>

## <span class="lang-zh">技术栈</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Tech Stack</span> <!--legacy:_3-->

TypeScript · Python · Chrome CDP · Puppeteer · Multi-agent · JSON Schema · npm · pip

## <span class="lang-zh">当前进度</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Current Status</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

| 模块 | 状态 |
|------|------|
| Skill 规范 | 🟢 v2.0 |
| Chrome CDP 模块 | 🟢 可用 |
| Agent 编排引擎 | 🟡 开发中 |
| CLI 工具 | 🟡 开发中 |
| 文档 | 🟢 基本完善 |

</div>
<div class="bi-en lang-en" lang="en">

| Module | Status |
|------|------|
| Skill Specification | 🟢 v2.0 |
| Chrome CDP Module | 🟢 Available |
| Agent Orchestration Engine | 🟡 In Development |
| CLI Tooling | 🟡 In Development |
| Documentation | 🟢 Mostly Complete |

</div>

## <span class="lang-zh">Repo</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Repository</span> <!--legacy:repo-->

<div class="bi-zh lang-zh">

- 开发阶段，部分模块已开源

</div>
<div class="bi-en lang-en" lang="en">

- Under active development; selected modules are already open-source

</div>

## <span class="lang-zh">下一步</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Next Steps</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

- [ ] 发布 Skill marketplace 原型
- [ ] 支持更多 AI 工具的 Skill 格式适配
- [ ] 完善 Agent 编排 DSL
- [ ] Windows / Linux 平台适配

</div>
<div class="bi-en lang-en" lang="en">

- [ ] Launch a Skill marketplace prototype
- [ ] Add Skill format adapters for more AI coding tools
- [ ] Refine the Agent orchestration DSL
- [ ] Add cross-platform support for Windows and Linux

</div>

<div class="bi-zh lang-zh">

[小红书主页](https://xhslink.com/m/3lRU7a53RSt) · [本站 GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
<div class="bi-en lang-en" lang="en">

[Xiaohongshu Profile](https://xhslink.com/m/3lRU7a53RSt) · [Site GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
