---
key: projects-trendr
type: project
route: /projects/trendr/
title: TrendR
titleEn: "TrendR"
summary: AI 驱动的自动化研究趋势追踪与文献综述工具
summaryEn: "AI-powered automated research trend tracking and literature review tool"
tags:
- 项目
- Python
- AI
source: projects/trendr.md
cover: /assets/images/projects/trendr.svg
status: 开发中
---

<span id="trendr"></span>

<div class="bi-zh lang-zh">

> AI 驱动的自动化研究趋势追踪与文献综述工具

</div>
<div class="bi-en lang-en" lang="en">

> AI-powered automated research trend tracking and literature review tool

</div>

<img src="../../assets/images/projects/trendr.svg" alt="TrendR Hero" loading="lazy" />

## <span class="lang-zh">要解决的问题</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Problem Statement</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

研究者每天面对海量论文和技术博客，手动追踪领域趋势既耗时又容易遗漏。需要一个能自动收集、分析、总结研究趋势的工具。

</div>
<div class="bi-en lang-en" lang="en">

Researchers face a daily deluge of papers and technical blogs; tracking domain shifts manually is time-consuming and prone to blind spots. TrendR aims to automatically collect, analyze, and synthesize emerging research trends.

</div>

## <span class="lang-zh">做了什么</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">What Was Built</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

- 构建了基于 PPO + Actor-Critic 的 RL Trading Agent，支持 MLP/Transformer 消融实验
- 开发了本地 Agent 系统，集成 QMD + Scrapling 实现自动数据采集
- 实现了结构化知识库管理，支持自动摄入和查询

</div>
<div class="bi-en lang-en" lang="en">

- Built an RL Trading Agent using PPO and Actor-Critic architectures with MLP vs. Transformer ablation experiments
- Developed a local Agent pipeline integrating QMD and Scrapling for automated data ingestion
- Implemented structured knowledge-base management with automated ingestion and querying

</div>

## <span class="lang-zh">技术栈</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Tech Stack</span> <!--legacy:_3-->

Python · PyTorch · PPO · Actor-Critic · MLP · Transformer · Scrapling · QMD · Local LLM Agent

## <span class="lang-zh">当前进度</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Current Status</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

| 模块 | 状态 |
|------|------|
| RL Trading Agent 核心 | 🟡 开发中 |
| MLP/Transformer 消融实验 | 🟡 进行中 |
| 数据采集管道 | 🟢 可用 |
| Agent 工作流 | 🟡 迭代中 |
| 文档 | 🔴 待完善 |

</div>
<div class="bi-en lang-en" lang="en">

| Module | Status |
|------|------|
| RL Trading Agent Core | 🟡 In Development |
| MLP/Transformer Ablation Study | 🟡 In Progress |
| Data Ingestion Pipeline | 🟢 Available |
| Agent Workflow | 🟡 Iterating |
| Documentation | 🔴 Pending |

</div>

## <span class="lang-zh">Repo</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Repository</span> <!--legacy:repo-->

<div class="bi-zh lang-zh">

- 暂未公开（开发阶段）

</div>
<div class="bi-en lang-en" lang="en">

- Not yet public (in active development)

</div>

## <span class="lang-zh">下一步</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Next Steps</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

- [ ] 完成 Transformer vs MLP 消融实验对比报告
- [ ] 接入更多数据源（arXiv, Semantic Scholar）
- [ ] 搭建 Web Dashboard 可视化趋势
- [ ] 开源核心模块

</div>
<div class="bi-en lang-en" lang="en">

- [ ] Complete the Transformer vs. MLP ablation benchmark report
- [ ] Integrate additional scholarly sources (arXiv, Semantic Scholar)
- [ ] Build a web dashboard for interactive trend visualization
- [ ] Open-source the core modules

</div>

<div class="bi-zh lang-zh">

[小红书主页](https://xhslink.com/m/3lRU7a53RSt) · [本站 GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
<div class="bi-en lang-en" lang="en">

[Xiaohongshu Profile](https://xhslink.com/m/3lRU7a53RSt) · [Site GitHub](https://github.com/gy-hou/openresource-wiki)

</div>
