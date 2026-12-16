---
key: blog-posts-2026-03-16-karpathy-ai-auto-research-trendr
type: article
route: /blog/karpathy-ai-auto-research-trendr/
title: Karpathy AI 自动实验启发：让 AI 自动写综述
titleEn: "Inspired by Karpathy's Autoresearch: Letting AI Write Literature Reviews Automatically"
summary: 让 AI agent 自己搜索、筛选、精读、写综述，再自动沉淀到 Obsidian。
summaryEn: "Letting an AI agent autonomously search, screen, close-read, and synthesize literature reviews—then archive everything straight into Obsidian."
tags:
- Karpathy
- TrendR
- Agentic RAG
source: blog/posts/2026-03-16-karpathy-ai-auto-research-trendr.md
author: gy-hou
pubDate: '2026-03-16'
category: AI 工具
---

<span id="karpathy-ai-ai"></span>

<div class="bi-zh lang-zh">

> 让 AI agent 自己搜索、筛选、精读、写综述，再自动沉淀到 Obsidian。

</div>
<div class="bi-en lang-en" lang="en">

> Letting an AI agent autonomously search, screen, close-read, and synthesize literature reviews—then archive everything straight into Obsidian.

</div>

<div class="bi-zh lang-zh">

Karpathy 开源了 `autoresearch`，核心思路是让 AI agent 自己改代码、跑训练、评估结果。

</div>
<div class="bi-en lang-en" lang="en">

Andrej Karpathy recently open-sourced `autoresearch`, built around letting an AI agent autonomously modify code, launch training runs, and evaluate results.

</div>

<div class="bi-zh lang-zh">

我的需求更偏研究效率：自动写文献综述、持续总结最新动态。  
所以我做了 **TrendR**，也感谢大家支持 2.0 版本更新。

</div>
<div class="bi-en lang-en" lang="en">

My own needs lean more toward research productivity: automating literature reviews and continuously tracking emerging developments.  
That led me to build **TrendR**—and thank you all for supporting the v2.0 update.

</div>

<div class="bi-zh lang-zh">

你只要说一句：

</div>
<div class="bi-en lang-en" lang="en">

All you have to say is a single prompt:

</div>

<div class="bi-zh lang-zh">

> 调研 agentic RAG 2025 最新进展

</div>
<div class="bi-en lang-en" lang="en">

> Research the latest 2025 advances in agentic RAG

</div>

<div class="bi-zh lang-zh">

然后它会自己完成这条链路：

</div>
<div class="bi-en lang-en" lang="en">

It then executes the entire pipeline end to end:

</div>

<div class="bi-zh lang-zh">

- 并行搜索 9 个学术数据库（arXiv / Semantic Scholar 等）
- 自动评分（1-5）、去重、筛选候选论文
- 精读高分论文，提取结构化笔记（研究问题 / 方法 / 结果 / 局限）
- 生成完整文献综述（分类框架 + 研究空白分析 + BibTeX）
- 自动归档到 Obsidian，论文池跨项目持久化

</div>
<div class="bi-en lang-en" lang="en">

- Searches 9 academic databases in parallel (arXiv / Semantic Scholar, etc.)
- Automatically scores (1–5), deduplicates, and screens candidate papers
- Close-reads top-scoring papers to extract structured notes (research question / method / results / limitations)
- Generates a complete literature review (taxonomy framework + research gap analysis + BibTeX)
- Archives results automatically into Obsidian, with a persistent cross-project paper pool

</div>

<div class="bi-zh lang-zh">

想查之前做过的研究？直接跟 AI 说“查之前搜过关于 XXX 的论文”，可以秒级返回。要看详细分析，去 Obsidian 打开对应论文卡片就行。

</div>
<div class="bi-en lang-en" lang="en">

Want to revisit past research? Just ask the AI, "Find the papers we previously searched on XXX," and get results in seconds. For detailed breakdowns, simply open the corresponding paper card in Obsidian.

</div>

---

## <span class="lang-zh">实测（今天刚跑完）</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Live Test Run (Completed Today)</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

- 主题：agentic RAG 2025 最新进展
- 搜到 81 篇候选论文
- 精读 11 篇，生成结构化笔记 + 对比矩阵
- 产出 14KB 完整综述
- 等待时间：约 30 分钟

</div>
<div class="bi-en lang-en" lang="en">

- Topic: Latest 2025 advances in agentic RAG
- Found 81 candidate papers
- Close-read 11 papers, generating structured notes + a comparison matrix
- Produced a 14 KB comprehensive literature review
- Turnaround time: ~30 minutes

</div>

---

<div class="bi-zh lang-zh">

已开源：[gy-hou/trendr](https://github.com/gy-hou/trendr)，几分钟就能配好。

</div>
<div class="bi-en lang-en" lang="en">

Now open source: [gy-hou/trendr](https://github.com/gy-hou/trendr) — takes just a few minutes to set up.

</div>

<div class="bi-zh lang-zh">

如果你有 Claude Opus 4.6 API 或 Semantic Scholar API，效果会更好。  
也可以直接让 OpenClaw 这样切换：

</div>
<div class="bi-en lang-en" lang="en">

Results are even better if you have a Claude Opus 4.6 API key or Semantic Scholar API key.  
You can also ask OpenClaw to switch keys directly like this:

</div>

<div class="bi-zh lang-zh">

```text
将 agent lead API 切换为 Claude Opus 4.6 key XXXXX；
Semantic Scholar API key XXXX。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Switch the agent lead API to Claude Opus 4.6 key XXXXX;
Semantic Scholar API key XXXX.
```

</div>

<div class="bi-zh lang-zh">

如果你有改进想法，欢迎 PR。

</div>
<div class="bi-en lang-en" lang="en">

If you have ideas for improvements, PRs are very welcome.

</div>
