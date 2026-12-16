---
key: idea-personal-finance-agent
type: idea
route: /ideas/personal-finance-agent/
title: 个人财务 Agent 的设计思路
titleEn: "Design Notes for a Personal Finance Agent"
summary: 大多数人不缺理财知识，缺的是持续跟踪和执行。你知道该定投，但总忘记；你知道该记账，但坚持不了。
summaryEn: "Most people don't lack financial literacy—they lack consistent tracking and follow-through. You know you should invest regularly, yet forget; you know you should log expenses, yet fail to stick with it."
tags:
- 金融 & Fintech
category: 金融 & Fintech
source: ideas/index.md
---

## <span class="lang-zh">问题</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">The Problem</span> <!--legacy:_14-->

<div class="bi-zh lang-zh">

大多数人不缺理财知识，缺的是**持续跟踪和执行**。你知道该定投，但总忘记；你知道该记账，但坚持不了。

</div>
<div class="bi-en lang-en" lang="en">

Most people don't lack basic financial literacy—they lack **consistent tracking and execution**. You know you should dollar-cost average, yet forget; you know you should track expenses, yet stop after two weeks.

</div>

## <span class="lang-zh">设想</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Concept</span> <!--legacy:_15-->

<div class="bi-zh lang-zh">

一个本地运行的财务 Agent：

</div>
<div class="bi-en lang-en" lang="en">

A locally hosted personal finance agent organized into four layers:

</div>

<div class="bi-zh lang-zh">

- **数据层**：自动同步银行/证券账户流水（或手动导入 CSV）
- **分析层**：每周生成消费报告，标记异常支出
- **建议层**：根据收支模式给出定投/储蓄建议
- **提醒层**：信用卡还款、定投日、保险到期

</div>
<div class="bi-en lang-en" lang="en">

- **Data layer**: Sync bank and brokerage transactions automatically (or import CSV statements manually)
- **Analysis layer**: Generate weekly spending reports and flag anomalous expenses
- **Advisory layer**: Suggest recurring investment and savings adjustments based on cash-flow patterns
- **Reminder layer**: Nudge on credit card due dates, scheduled investment days, and insurance renewals

</div>

## <span class="lang-zh">关键原则</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Core Principles</span> <!--legacy:_16-->

<div class="bi-zh lang-zh">

- 数据必须**本地存储**，不上传任何云服务
- 建议只是建议，不能自动执行交易
- 用 Markdown 输出，Obsidian 查看，Git 版本控制

</div>
<div class="bi-en lang-en" lang="en">

- Financial data must stay **strictly local**—never uploaded to third-party cloud services
- Advisory only: the agent must never execute trades or transfers autonomously
- Output plain Markdown reports viewable in Obsidian and version-controlled with Git

</div>

## <span class="lang-zh">可行性</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Feasibility</span> <!--legacy:_17-->

<div class="bi-zh lang-zh">

技术上完全可行（Claude Code + CSV 解析 + cron 定时触发）。难点是银行数据的自动获取——国内银行没有好用的 API，可能需要手动导出。

</div>
<div class="bi-en lang-en" lang="en">

Technically straightforward to build (Claude Code + CSV parsers + scheduled `cron` jobs). The real friction is automated bank feed ingestion—most retail banks in China lack consumer-friendly APIs, making manual exports necessary at first.

</div>

<div class="bi-zh lang-zh">

MVP 可以先从"手动导入 CSV → 自动分析"开始。

</div>
<div class="bi-en lang-en" lang="en">

A pragmatic MVP can start with "manual CSV drop → automated weekly analysis."

</div>
