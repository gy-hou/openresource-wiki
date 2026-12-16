---
key: idea-ai-literature-review
type: idea
route: /ideas/ai-literature-review/
title: AI 辅助文献综述的正确姿势
titleEn: "The Right Way to Use AI for Literature Reviews"
summary: 让 AI 做流程中的辅助，而不是端到端的生成。
summaryEn: "Use AI to assist each step of the workflow rather than generating reviews end-to-end."
tags:
- 学术 & 研究
category: 学术 & 研究
source: ideas/index.md
---

## <span class="lang-zh">误区</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Common Pitfall</span> <!--legacy:_18-->

<div class="bi-zh lang-zh">

很多人让 ChatGPT"帮我写一篇关于 XXX 的文献综述"。这是错的，因为：

</div>
<div class="bi-en lang-en" lang="en">

Many people ask ChatGPT, "Write me a literature review on XXX." That approach fails because:

</div>

<div class="bi-zh lang-zh">

- LLM 会编造论文标题和作者
- 引用格式经常是假的
- 没有时效性保证

</div>
<div class="bi-en lang-en" lang="en">

- LLMs hallucinate paper titles and authors
- Citation metadata is frequently fabricated
- There is no guarantee of recency

</div>

## <span class="lang-zh">正确做法</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">The Right Approach</span> <!--legacy:_19-->

<div class="bi-zh lang-zh">

让 AI 做**流程中的辅助**，而不是端到端的生成：

</div>
<div class="bi-en lang-en" lang="en">

Use AI to **assist within a structured pipeline** rather than generating everything end-to-end:

</div>

<div class="bi-zh lang-zh">

1. **搜索**：用 Semantic Scholar API / Google Scholar 搜真实论文
2. **筛选**：LLM 读摘要，按相关性和质量打分
3. **精读**：LLM 提取每篇论文的方法、数据集、核心发现
4. **综述**：LLM 基于提取结果生成综述草稿，**附带真实引用**
5. **校验**：人类检查每条引用是否真实存在

</div>
<div class="bi-en lang-en" lang="en">

1. **Search**: Retrieve real papers via the Semantic Scholar API or Google Scholar
2. **Screen**: Have an LLM read abstracts and score them by relevance and quality
3. **Deep Read**: Have an LLM extract each paper's methodology, datasets, and key findings
4. **Synthesize**: Have an LLM draft the review from extracted notes, **backed by real citations**
5. **Verify**: Have a human verify that every cited paper actually exists

</div>

<div class="bi-zh lang-zh">

关键是第 5 步不能省。

</div>
<div class="bi-en lang-en" lang="en">

The key is never skipping Step 5.

</div>

## <span class="lang-zh">TrendR 的实践</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How TrendR Puts This into Practice</span> <!--legacy:trendr-->

<div class="bi-zh lang-zh">

这正是 TrendR 的设计思路：搜论文 → 去重/评分 → 精读提取 → 生成综述 → 整理参考文献。

</div>
<div class="bi-en lang-en" lang="en">

This is the exact pipeline behind TrendR: paper search → deduplication & scoring → structured extraction → review drafting → reference formatting.

</div>

<div class="bi-zh lang-zh">

详见：[OpenClaw 高阶篇 TrendR 实例](../../blog/openclaw-advanced/)

</div>
<div class="bi-en lang-en" lang="en">

See details: [OpenClaw Advanced Guide: The TrendR Case Study](../../blog/openclaw-advanced/)

</div>
