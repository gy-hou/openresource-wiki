---
key: skills-templates-xhs-card-generator
type: tool
route: /skills/templates/xhs-card-generator/
title: 小红书知识卡片生成器
titleEn: "Xiaohongshu Knowledge Card Generator"
summary: 把长文内容自动切成小红书风格的知识卡片
summaryEn: "Automatically slice long-form articles into Xiaohongshu-style visual knowledge cards"
tags:
- skill
- 小红书
- 自动化
source: skills/templates/xhs-card-generator.md
category: 技能
---

<span id="_1"></span>

<div class="bi-zh lang-zh">

> 🛠️ 把长文内容自动切成小红书风格的知识卡片

</div>
<div class="bi-en lang-en" lang="en">

> 🛠️ Automatically slice long-form articles into Xiaohongshu-style visual knowledge cards

</div>

<div class="bi-zh lang-zh">

| 属性 | 信息 |
|------|------|
| 类型 | 内容生成 |
| 适用工具 | Claude Code |
| 依赖 | 无 |

</div>
<div class="bi-en lang-en" lang="en">

| Attribute | Details |
|-----------|---------|
| Type | Content Generation |
| Compatible Tools | Claude Code |
| Dependencies | None |

</div>

## <span class="lang-zh">功能说明</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Overview</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

输入一篇长文或大纲，自动生成适合小红书传播的图文卡片系列。每张卡片控制在合适的信息密度，配合美观的 HTML 模板。

</div>
<div class="bi-en lang-en" lang="en">

Feed in a long-form article or outline to automatically generate a series of visual cards tailored for sharing on Xiaohongshu (RED). Each card maintains balanced information density paired with clean HTML templates.

</div>

## <span class="lang-zh">Skill 内容</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Skill Prompt</span> <!--legacy:skill-->

<div class="bi-zh lang-zh">

```markdown
<!-- TODO: 填入完整的 Skill prompt -->
当用户提供文章或主题时，将内容拆分为 5-8 张知识卡片。
每张卡片应包含：标题、核心要点、行动建议。
输出格式优先 Markdown + HTML 卡片结构。
```

</div>
<div class="bi-en lang-en" lang="en">

```markdown
<!-- TODO: Fill in the complete Skill prompt -->
When the user provides an article or topic, split the content into 5–8 knowledge cards.
Each card should include: a headline, key takeaways, and actionable advice.
Prefer Markdown paired with an HTML card layout as the output format.
```

</div>

## <span class="lang-zh">使用方法</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How to Use</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

1. 在 Claude Code 中加载此 Skill。
2. 提供文章内容或主题。
3. 生成的卡片可以直接截图发小红书。

</div>
<div class="bi-en lang-en" lang="en">

1. Load this Skill in Claude Code.
2. Provide the source article or topic.
3. Render and screenshot the generated cards to publish directly on Xiaohongshu.

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**最佳实践**

- 每张卡片控制在 3-5 个要点
- 标题要有吸引力
- 适当使用 emoji 增加可读性

</div>
<div class="bi-en lang-en" lang="en">

**Best Practices**

- Limit each card to 3–5 bullet points
- Write punchy, attention-grabbing headlines
- Use emojis sparingly to improve visual readability

</div>

</aside>
