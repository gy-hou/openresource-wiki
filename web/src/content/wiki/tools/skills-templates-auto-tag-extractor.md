---
key: skills-templates-auto-tag-extractor
type: tool
route: /skills/templates/auto-tag-extractor/
title: 博客标签自动提取 Skill
titleEn: "Auto Blog Tag Extractor Skill"
summary: 自研 Skill：用 DeepSeek API 自动为博客文章提取 2-3 个标签
summaryEn: "In-house Skill: Automatically extract 2–3 tags for blog posts using the DeepSeek API"
tags:
- skill
- 自动化
- 效率
source: skills/templates/auto-tag-extractor.md
category: 技能
---

<span id="skill"></span>

<div class="bi-zh lang-zh">

> 自研 Skill：用 DeepSeek API 自动为博客文章提取 2-3 个标签

</div>
<div class="bi-en lang-en" lang="en">

> In-house Skill: Automatically extract 2–3 tags for blog posts using the DeepSeek API

</div>

## <span class="lang-zh">类型</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Type</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

构建脚本（Python CLI）

</div>
<div class="bi-en lang-en" lang="en">

Build script (Python CLI)

</div>

## <span class="lang-zh">原理</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How It Works</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

1. 遍历 `docs/blog/posts/` 下所有 `.md` 文件
2. 读取文章正文（截取前 2000 字）
3. 调用 DeepSeek API，从预定义标签列表中选择 2-3 个最匹配的
4. 自动更新 frontmatter 中的 `tags` 字段

</div>
<div class="bi-en lang-en" lang="en">

1. Traverse all `.md` files under `docs/blog/posts/`
2. Read the post body (truncating to the first 2,000 characters)
3. Call the DeepSeek API to pick the 2–3 best-matching tags from a predefined tag list
4. Automatically update the `tags` field in the frontmatter

</div>

## <span class="lang-zh">使用</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Usage</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

```bash
# 设置环境变量
export DEEPSEEK_API_KEY=sk-xxx

# 运行
python3 scripts/auto_tags.py

# 或直接传 key
python3 scripts/auto_tags.py sk-xxx
```

</div>
<div class="bi-en lang-en" lang="en">

```bash
# Set environment variable
export DEEPSEEK_API_KEY=sk-xxx

# Run
python3 scripts/auto_tags.py

# Or pass the API key directly
python3 scripts/auto_tags.py sk-xxx
```

</div>

## <span class="lang-zh">预定义标签列表</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Predefined Tag List</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

```
Claude Code, Claude, DeepSeek, GPT, Gemini, OpenClaw,
AI Agent, API, Obsidian, prompt, skill,
知识库, 工作流, 效率, 教程, 编程, 写作, 研究,
长期记忆, 自动化, Fintech, 开源, 工具
```

</div>
<div class="bi-en lang-en" lang="en">

```
Claude Code, Claude, DeepSeek, GPT, Gemini, OpenClaw,
AI Agent, API, Obsidian, prompt, skill,
Knowledge Base, Workflow, Productivity, Tutorial, Coding, Writing, Research,
Long-Term Memory, Automation, Fintech, Open Source, Tools
```

</div>

<div class="bi-zh lang-zh">

需要新增标签时，修改 `scripts/auto_tags.py` 中的 `ALLOWED_TAGS` 列表。

</div>
<div class="bi-en lang-en" lang="en">

To add new tags, update the `ALLOWED_TAGS` list in `scripts/auto_tags.py`.

</div>

## <span class="lang-zh">配置</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Configuration</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

| 参数 | 值 | 说明 |
|------|-----|------|
| 模型 | `deepseek-chat` | 成本极低（~0.001元/篇） |
| temperature | 0.3 | 低温度保证一致性 |
| max_tokens | 100 | 只需要返回 JSON 数组 |

</div>
<div class="bi-en lang-en" lang="en">

| Parameter | Value | Description |
|-----------|-------|-------------|
| Model | `deepseek-chat` | Extremely low cost (~¥0.001 per post) |
| temperature | 0.3 | Low temperature for consistent tagging |
| max_tokens | 100 | Only needs to return a JSON array |

</div>

## <span class="lang-zh">源码</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Source Code</span> <!--legacy:_6-->

<div class="bi-zh lang-zh">

[`scripts/auto_tags.py`](https://github.com/gy-hou/openresource-wiki/blob/main/scripts/auto_tags.py)

</div>
<div class="bi-en lang-en" lang="en">

[`scripts/auto_tags.py`](https://github.com/gy-hou/openresource-wiki/blob/main/scripts/auto_tags.py)

</div>
