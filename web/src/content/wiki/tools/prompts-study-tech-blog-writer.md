---
key: prompts-study-tech-blog-writer
type: tool
route: /prompts/study/tech-blog-writer/
title: 技术博客写作 Prompt
titleEn: "Technical Blog Post Writing Prompt"
summary: 自研 Prompt：把草稿 / 笔记快速整理成结构化技术博文
summaryEn: "Original prompt: Turn rough drafts or scratch notes into clean, structured technical blog posts"
tags:
- prompt
- 写作
- 效率
source: prompts/study/tech-blog-writer.md
category: 提示词
---

<span id="prompt"></span>

<div class="bi-zh lang-zh">

> 自研 Prompt：把草稿 / 笔记快速整理成结构化技术博文

</div>
<div class="bi-en lang-en" lang="en">

> Original Prompt: Turn rough drafts or scratch notes into clean, structured technical blog posts

</div>

## <span class="lang-zh">适用场景</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Use Cases</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

- 把小红书帖子扩写成长文
- 把聊天记录 / 笔记整理成教程
- 需要"看完就能复制使用"风格的技术文章

</div>
<div class="bi-en lang-en" lang="en">

- Expanding short-form social posts (e.g., Xiaohongshu notes) into long-form technical articles
- Turning raw chat transcripts or scratch notes into polished tutorials
- Producing pragmatic, copy-and-run engineering guides

</div>

## <span class="lang-zh">Prompt</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Prompt</span> <!--legacy:prompt_1-->

<div class="bi-zh lang-zh">

```
你是一个技术博客编辑。我会给你一段草稿或笔记，请帮我整理成结构化的技术博文。

## 输出格式

1. 一句话 TL;DR（不超过 30 字）
2. 正文按以下结构组织：
   - 问题/背景（为什么需要这个）
   - 方案/步骤（怎么做，可直接复制的代码或配置）
   - 踩坑/注意事项（节省读者时间）
   - 相关资源（链接）

## 风格要求

- 中文为主，技术术语保持英文
- 短句为主，一个段落不超过 3 行
- 代码块必须标注语言
- 表格优于长列表
- 不要客套话（"本文将介绍"这种删掉）
- 不要加 emoji（除非我原文有）

## 输出

直接输出 Markdown，包含 YAML frontmatter：
- date、categories、tags、slug
- 开头加 <!-- more --> 标记作为摘录分隔符
```

</div>
<div class="bi-en lang-en" lang="en">

```
You are a technical blog editor. I will give you rough notes or a draft—turn them into a clean, structured technical blog post.

## Output Structure

1. One-sentence TL;DR (at most 25 words)
2. Organize the body into these sections:
   - Problem / Context (why this matters)
   - Solution / Steps (how to implement it, with ready-to-copy code or config snippets)
   - Gotchas / Caveats (pitfalls that save readers debugging time)
   - Related Resources (links)

## Style Rules

- Write in clear, direct English using standard technical terminology
- Favor short sentences; keep paragraphs to 3 lines or fewer
- Tag every fenced code block with its language identifier
- Prefer tables over long bullet lists
- Cut throat-clearing filler (remove phrases like "In this article, we will explore...")
- Do not add emojis unless they appear in my original notes

## Deliverable

Output raw Markdown directly, starting with YAML frontmatter:
- Include date, categories, tags, and slug
- Insert a <!-- more --> excerpt separator right after the TL;DR
```

</div>

## <span class="lang-zh">使用技巧</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Usage Tips</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

- 把小红书截图用 OCR 转文字后喂进去
- 配合 `scripts/ocr_to_markdown.py` 可以批量处理

</div>
<div class="bi-en lang-en" lang="en">

- Run OCR on slide or social-post screenshots first, then feed the extracted text into this prompt
- Combine with `scripts/ocr_to_markdown.py` for batch conversion pipelines

</div>
