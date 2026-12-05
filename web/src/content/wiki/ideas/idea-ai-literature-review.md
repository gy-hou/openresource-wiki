---
key: idea-ai-literature-review
type: idea
route: /ideas/ai-literature-review/
title: AI 辅助文献综述的正确姿势
summary: 让 AI 做流程中的辅助，而不是端到端的生成。
tags:
- 学术 & 研究
category: 学术 & 研究
source: ideas/index.md
---

## 误区 <!--legacy:_18-->

很多人让 ChatGPT"帮我写一篇关于 XXX 的文献综述"。这是错的，因为：

- LLM 会编造论文标题和作者
- 引用格式经常是假的
- 没有时效性保证

## 正确做法 <!--legacy:_19-->

让 AI 做**流程中的辅助**，而不是端到端的生成：

1. **搜索**：用 Semantic Scholar API / Google Scholar 搜真实论文
2. **筛选**：LLM 读摘要，按相关性和质量打分
3. **精读**：LLM 提取每篇论文的方法、数据集、核心发现
4. **综述**：LLM 基于提取结果生成综述草稿，**附带真实引用**
5. **校验**：人类检查每条引用是否真实存在

关键是第 5 步不能省。

## TrendR 的实践 <!--legacy:trendr-->

这正是 TrendR 的设计思路：搜论文 → 去重/评分 → 精读提取 → 生成综述 → 整理参考文献。

详见：[OpenClaw 高阶篇 TrendR 实例](../../blog/openclaw-advanced/)
