---
key: idea-personal-finance-agent
type: idea
route: /ideas/personal-finance-agent/
title: 个人财务 Agent 的设计思路
summary: 大多数人不缺理财知识，缺的是持续跟踪和执行。你知道该定投，但总忘记；你知道该记账，但坚持不了。
tags:
- 金融 & Fintech
category: 金融 & Fintech
source: ideas/index.md
---

## 问题 <!--legacy:_14-->

大多数人不缺理财知识，缺的是**持续跟踪和执行**。你知道该定投，但总忘记；你知道该记账，但坚持不了。

## 设想 <!--legacy:_15-->

一个本地运行的财务 Agent：

- **数据层**：自动同步银行/证券账户流水（或手动导入 CSV）
- **分析层**：每周生成消费报告，标记异常支出
- **建议层**：根据收支模式给出定投/储蓄建议
- **提醒层**：信用卡还款、定投日、保险到期

## 关键原则 <!--legacy:_16-->

- 数据必须**本地存储**，不上传任何云服务
- 建议只是建议，不能自动执行交易
- 用 Markdown 输出，Obsidian 查看，Git 版本控制

## 可行性 <!--legacy:_17-->

技术上完全可行（Claude Code + CSV 解析 + cron 定时触发）。难点是银行数据的自动获取——国内银行没有好用的 API，可能需要手动导出。

MVP 可以先从"手动导入 CSV → 自动分析"开始。
