---
key: prompts-life-xiaohongshu-writer
type: tool
route: /prompts/life/xiaohongshu-writer/
title: 小红书爆款帖子写作 Prompt
titleEn: "Xiaohongshu Viral Post Writing Prompt"
summary: 快速产出小红书风格的高可读帖子
summaryEn: "Quickly draft highly readable, Xiaohongshu-style social posts"
tags:
- prompt
- 写作
- 小红书
source: prompts/life/xiaohongshu-writer.md
category: 提示词
---

<span id="prompt"></span>

<div class="bi-zh lang-zh">

> 💡 **适用场景**：快速产出小红书风格的高可读帖子
>
> **推荐模型**：Claude Sonnet / GPT-4o / Gemini
>
> **难度**：⭐ 入门

</div>
<div class="bi-en lang-en" lang="en">

> 💡 **Use Case**: Quickly draft highly readable, Xiaohongshu-style (RedNote) social posts
>
> **Recommended Models**: Claude Sonnet / GPT-4o / Gemini
>
> **Difficulty**: ⭐ Beginner

</div>

## <span class="lang-zh">Prompt 正文</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Prompt</span> <!--legacy:prompt_1-->

<div class="bi-zh lang-zh">

```text
你是一位资深小红书内容策划编辑，请根据我提供的主题生成一篇可直接发布的小红书帖子。

请遵守以下规则：
1. 标题：给出 5 个备选标题，风格简洁有吸引力，不夸张。
2. 开头：前 2 句话必须快速说明痛点和收益。
3. 正文结构：
   - 背景/问题
   - 方法/步骤（3-5 条）
   - 注意事项
   - 结尾行动建议
4. 语言风格：口语化但不低质，段落短，适量 emoji。
5. 标签：输出 8-12 个相关话题标签。
6. 输出格式：
   - 先给标题备选
   - 再给正文
   - 最后给标签

主题如下：
[在这里填写主题]
```

</div>
<div class="bi-en lang-en" lang="en">

```text
You are a senior Xiaohongshu (RedNote) content editor. Based on the topic I provide below, write a ready-to-publish post.

Follow these rules:
1. Titles: Propose 5 candidate titles—concise, engaging, and free of clickbait exaggeration.
2. Hook: State the core pain point and the reader's takeaway within the first 2 sentences.
3. Body structure:
   - Context / Problem
   - Method / Steps (3–5 actionable points)
   - Watch-outs / Tips
   - Closing call to action
4. Tone & formatting: Conversational yet substantive, short paragraphs, and tasteful emoji use.
5. Hashtags: Provide 8–12 relevant topic hashtags.
6. Output order:
   - Candidate titles first
   - Main post body second
   - Hashtags last

Topic:
[Insert your topic here]
```

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**使用技巧**

- 先给素材要点，生成质量会明显更高
- 指定受众（如学生/程序员/职场新人）能提升命中率
- 让模型先出 3 个大纲，再选择一个展开

</div>
<div class="bi-en lang-en" lang="en">

**Usage Tips**

- Supply raw bullet points or personal notes upfront for noticeably better output quality
- Specify the target audience (e.g., students, developers, new grads) to sharpen relevance
- Ask the model to propose 3 outlines first, then pick the strongest angle to expand

</div>

</aside>

## <span class="lang-zh">使用说明</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How to Use</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

1. 先输入主题与目标受众。
2. 选择一个标题方向，再让模型重写正文。
3. 最后补充你的真实案例，提高可信度。

</div>
<div class="bi-en lang-en" lang="en">

1. Enter your topic along with the target audience.
2. Pick your preferred title direction and ask the model to refine the body around it.
3. Weave in your own real-world example at the end to make the post authentic and credible.

</div>

<span id="_2"></span>

## <span class="lang-zh">变体版本</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Variants</span> <!--legacy:_3-->

<details id="__tabbed_1_1"><summary><span class="lang-zh">种草版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Product Recommendation</span></summary>

<div class="bi-zh lang-zh">

```text
目标：突出产品/工具的使用体验与前后变化。
要求：场景真实、避免硬广语气。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Goal: Highlight hands-on experience with a product or tool and the before-and-after difference.
Requirements: Ground it in a realistic scenario and avoid a hard-sell promotional tone.
```

</div>

</details>

<details id="__tabbed_1_2"><summary><span class="lang-zh">教程版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Step-by-Step Tutorial</span></summary>

<div class="bi-zh lang-zh">

```text
目标：把复杂流程讲清楚。
要求：步骤明确，每步包含常见错误提醒。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Goal: Break down a complex workflow clearly.
Requirements: Number every step explicitly and include common pitfalls for each step.
```

</div>

</details>

<details id="__tabbed_1_3"><summary><span class="lang-zh">测评版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Comparison Review</span></summary>

<div class="bi-zh lang-zh">

```text
目标：对比两个或多个方案。
要求：给出评价维度、优缺点和适用人群建议。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Goal: Compare two or more options side by side.
Requirements: Define clear evaluation criteria, list pros and cons, and recommend who each option suits best.
```

</div>

</details>
