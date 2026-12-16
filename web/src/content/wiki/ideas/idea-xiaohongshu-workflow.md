---
key: idea-xiaohongshu-workflow
type: idea
route: /ideas/xiaohongshu-workflow/
title: 用 AI 自动化小红书内容生产工作流
titleEn: "Automating the Xiaohongshu Content Production Workflow with AI"
summary: 小红书内容生产的瓶颈不在写作，而在选题 + 排版 + 分发。
summaryEn: "The bottleneck in Xiaohongshu content creation isn't writing—it's topic selection, visual layout, and distribution."
tags:
- 科技
category: 科技
source: ideas/index.md
---

## <span class="lang-zh">现状</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Current Bottleneck</span> <!--legacy:_7-->

<div class="bi-zh lang-zh">

小红书内容生产的瓶颈不在写作，而在**选题 + 排版 + 分发**。一个帖子从想法到发布：

</div>
<div class="bi-en lang-en" lang="en">

The bottleneck in Xiaohongshu (RedNote) content production isn't writing—it's **topic research + visual layout + distribution**. Taking a post from idea to publication typically breaks down as:

</div>

<div class="bi-zh lang-zh">

1. 选题调研（30 min）
2. 写初稿（20 min）
3. 排版成图片（40 min）——这步最痛苦
4. 发布 + 互动（10 min）

</div>
<div class="bi-en lang-en" lang="en">

1. Topic research (30 min)
2. Writing the first draft (20 min)
3. Designing slide cards (40 min) — by far the most painful step
4. Publishing & engagement (10 min)

</div>

<div class="bi-zh lang-zh">

排版占了总时间的 40%，而且是最没创造力的环节。

</div>
<div class="bi-en lang-en" lang="en">

Visual formatting eats up 40% of total production time while adding the least creative leverage.

</div>

## <span class="lang-zh">方案</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">The Solution</span> <!--legacy:_8-->

<div class="bi-zh lang-zh">

用 AI + 自动化把 3 缩到 5 分钟：

</div>
<div class="bi-en lang-en" lang="en">

Use AI + rendering automation to shrink Step 3 down to under 5 minutes:

</div>

<div class="bi-zh lang-zh">

- **文字 → 知识卡片**：Markdown 直接生成小红书风格的图片卡片（HTML + 截图）
- **批量生成**：一篇长文自动切成 5-8 张卡片
- **风格模板**：预设多种视觉风格，一键切换

</div>
<div class="bi-en lang-en" lang="en">

- **Text → Knowledge cards**: Render Markdown directly into Xiaohongshu-ready image cards (HTML templates + automated headless screenshots)
- **Batch slicing**: Split a long-form note automatically into a 5–8 card carousel
- **Style presets**: Switch between curated visual themes with one flag

</div>

## <span class="lang-zh">已验证</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Validated in Production</span> <!--legacy:_9-->

<div class="bi-zh lang-zh">

这个思路已经落地成 Skill：[小红书知识卡片生成器](../../skills/templates/xhs-card-generator/)

</div>
<div class="bi-en lang-en" lang="en">

This workflow is already packaged as a reusable Skill: [Xiaohongshu Knowledge Card Generator](../../skills/templates/xhs-card-generator/)

</div>

<div class="bi-zh lang-zh">

实测效果：排版时间从 40 分钟降到 3 分钟，而且风格一致性比手动排版好。

</div>
<div class="bi-en lang-en" lang="en">

Measured results: formatting time dropped from 40 minutes to 3 minutes, with noticeably better visual consistency than manual layout.

</div>

## <span class="lang-zh">下一步</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Next Steps</span> <!--legacy:_10-->

<div class="bi-zh lang-zh">

- 接入热点监控，自动推荐选题
- 根据历史数据优化标题和封面
- 自动适配不同平台（小红书/公众号/Twitter）

</div>
<div class="bi-en lang-en" lang="en">

- Hook up trend monitoring to suggest timely topics automatically
- Optimize titles and cover slides using historical engagement metrics
- Auto-adapt aspect ratios and copy across platforms (Xiaohongshu, WeChat Official Accounts, X/Twitter)

</div>
