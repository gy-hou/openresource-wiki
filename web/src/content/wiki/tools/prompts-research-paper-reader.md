---
key: prompts-research-paper-reader
type: tool
route: /prompts/research/paper-reader/
title: 论文精读 Prompt
titleEn: "Academic Paper Deep-Reading Prompt"
summary: 结构化精读论文并提炼可执行结论
summaryEn: "Perform structured deep reading of research papers and extract actionable takeaways"
tags:
- prompt
- 研究
- 论文
source: prompts/research/paper-reader.md
category: 提示词
---

<span id="prompt"></span>

<div class="bi-zh lang-zh">

> 💡 **适用场景**：结构化精读论文并提炼可执行结论
>
> **推荐模型**：Claude Opus（长上下文）
>
> **难度**：⭐⭐ 进阶

</div>
<div class="bi-en lang-en" lang="en">

> 💡 **Use Case**: Perform structured deep reading of research papers and extract actionable takeaways
>
> **Recommended Model**: Claude Opus (long context)
>
> **Difficulty**: ⭐⭐ Intermediate

</div>

## <span class="lang-zh">Prompt 正文</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Prompt</span> <!--legacy:prompt_1-->

<div class="bi-zh lang-zh">

```text
你是一位研究助理，请对我提供的论文内容做结构化精读。

请严格按以下结构输出：
1. 一句话总结（不超过 40 字）
2. 核心贡献（3-5 条）
3. 方法论拆解（问题定义、方法框架、关键技术点）
4. 实验结果（数据集、指标、主要结果、对比基线）
5. 局限性（作者提到的 + 你推断的）
6. 与其他工作的关系（与经典方法/同期方法对比）
7. 可复现建议（实现难点、可能的复现路径）

输出要求：
- 使用中文
- 用小标题分节
- 对不确定信息明确标注“论文未明确说明”

论文内容如下：
[在这里粘贴论文摘要/正文/链接]
```

</div>
<div class="bi-en lang-en" lang="en">

```text
You are a research assistant. Perform a structured deep reading of the academic paper provided below.

Strictly organize your analysis into the following sections:
1. One-Sentence Summary (at most 30 words)
2. Core Contributions (3–5 bullet points)
3. Methodology Breakdown (problem formulation, architectural framework, key technical mechanisms)
4. Experimental Results (datasets, evaluation metrics, primary findings, baseline comparisons)
5. Limitations (explicitly acknowledged by the authors + additional limitations you infer)
6. Relation to Prior & Concurrent Work (comparison against classic baselines and contemporary methods)
7. Reproducibility Guide (implementation bottlenecks and a practical path to reproduction)

Output requirements:
- Write in clear, precise English
- Separate each part with section headings
- Explicitly label any missing or ambiguous detail as "Not specified in the paper"

Paper content:
[Paste paper abstract, full text, or link here]
```

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**使用技巧**

- 提供论文 PDF 全文比只给摘要效果更好
- 可以追加“请输出为表格”提升可比较性
- 多篇论文可让模型先做同构字段抽取

</div>
<div class="bi-en lang-en" lang="en">

**Usage Tips**

- Feeding the full paper PDF or Markdown text yields far richer analysis than passing only the abstract
- Append "Format the results as a comparison table" when comparing multiple papers
- For literature batches, ask the model to extract identical schema fields across every paper first

</div>

</aside>

## <span class="lang-zh">使用说明</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How to Use</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

1. 先贴摘要做快速判断。
2. 再贴全文做深度分析。
3. 最后让模型输出复现清单。

</div>
<div class="bi-en lang-en" lang="en">

1. Paste the abstract first for a quick relevance check.
2. Provide the full text for an in-depth methodological breakdown.
3. Follow up by asking for a concrete reproduction checklist.

</div>

<span id="_2"></span>

## <span class="lang-zh">变体版本</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Variants</span> <!--legacy:_3-->

<details id="__tabbed_1_1"><summary><span class="lang-zh">快速扫读版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Quick Triage</span></summary>

<div class="bi-zh lang-zh">

```text
仅输出：一句话总结 + 核心贡献 + 是否值得精读。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Output only: One-sentence summary + Core contributions + Whether this paper is worth a deep read.
```

</div>

</details>

<details id="__tabbed_1_2"><summary><span class="lang-zh">深度精读版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Critical Deep Dive</span></summary>

<div class="bi-zh lang-zh">

```text
输出完整结构，并补充潜在偏差与后续研究问题。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Output the full 7-part breakdown, plus potential experimental biases and open follow-up research questions.
```

</div>

</details>

<details id="__tabbed_1_3"><summary><span class="lang-zh">复现评估版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Reproduction Feasibility</span></summary>

<div class="bi-zh lang-zh">

```text
从工程实现角度评估复现成本、风险点和时间预算。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Evaluate reproduction compute/engineering cost, key technical risks, and an estimated implementation timeline.
```

</div>

</details>
