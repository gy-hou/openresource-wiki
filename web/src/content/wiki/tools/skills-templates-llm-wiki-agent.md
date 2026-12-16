---
key: skills-templates-llm-wiki-agent
type: tool
route: /skills/templates/llm-wiki-agent/
title: LLM Wiki 知识库管理 Agent
titleEn: "LLM Wiki Knowledge Base Management Agent"
summary: 用 AI Agent 自动维护 Markdown 知识库（添加、搜索、更新、整理）
summaryEn: "Use an AI Agent to automatically maintain a Markdown knowledge base (add, search, update, and organize)"
tags:
- skill
- 知识库
- Agent
source: skills/templates/llm-wiki-agent.md
category: 技能
---

<span id="llm-wiki-agent"></span>

<div class="bi-zh lang-zh">

> 🛠️ 用 AI Agent 自动维护 Markdown 知识库（添加、搜索、更新、整理）

</div>
<div class="bi-en lang-en" lang="en">

> 🛠️ Use an AI Agent to automatically maintain a Markdown knowledge base (add, search, update, and organize)

</div>

<div class="bi-zh lang-zh">

| 属性 | 信息 |
|------|------|
| 类型 | 自动化 / 知识管理 |
| 适用工具 | Claude Code / Codex |
| 依赖 | Git 仓库 + Markdown 目录 |

</div>
<div class="bi-en lang-en" lang="en">

| Attribute | Details |
|-----------|---------|
| Type | Automation / Knowledge Management |
| Compatible Tools | Claude Code / Codex |
| Dependencies | Git repository + Markdown directory |

</div>

## <span class="lang-zh">功能说明</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Overview</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

这个 Skill 参考 Karpathy 提出的 LLM Wiki 思路，让 Agent 以“知识节点 + 链接关系”的方式维护个人知识库。

</div>
<div class="bi-en lang-en" lang="en">

Inspired by Karpathy's LLM Wiki concept, this Skill enables an Agent to maintain a personal knowledge base structured around knowledge nodes and cross-links.

</div>

## <span class="lang-zh">Skill 内容</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Skill Prompt</span> <!--legacy:skill-->

<div class="bi-zh lang-zh">

```markdown
<!-- TODO: 填入完整的 Skill prompt -->
你是一个知识库维护 Agent。
目标：持续维护 docs/ 目录下的 Markdown 文档。
行为：
1. 新增知识时，先检查是否已有同主题页面。
2. 修改内容时，保持原有结构与链接有效。
3. 每次更新后输出“新增/修改/删除”清单。
4. 对低置信信息标注 TODO，避免伪造事实。
```

</div>
<div class="bi-en lang-en" lang="en">

```markdown
<!-- TODO: Fill in the complete Skill prompt -->
You are a knowledge base maintenance Agent.
Goal: Continuously maintain the Markdown documents under the docs/ directory.
Behavior:
1. Before adding new knowledge, check whether a page on the same topic already exists.
2. When modifying content, preserve the existing structure and keep all links valid.
3. Output an "Added / Modified / Deleted" summary after every update.
4. Mark low-confidence information with TODO rather than fabricating facts.
```

</div>

## <span class="lang-zh">使用方法</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How to Use</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

1. 指定知识库根目录。
2. 提供新增资料或更新需求。
3. 让 Agent 先生成变更计划，再执行修改。
4. 执行后检查 diff 并确认提交。

</div>
<div class="bi-en lang-en" lang="en">

1. Specify the root directory of your knowledge base.
2. Provide the new source material or update requirements.
3. Have the Agent generate a change plan before applying edits.
4. Review the Git diff after execution and confirm the commit.

</div>

## <span class="lang-zh">适用场景</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Use Cases</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

- 个人学习笔记持续沉淀
- 项目文档自动维护
- 多来源资料的结构化归档

</div>
<div class="bi-en lang-en" lang="en">

- Continuous curation of personal study notes
- Automated maintenance of project documentation
- Structured archiving of multi-source reference materials

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**注意事项**

- 重要页面建议保留人工审核流程
- 避免让 Agent 在无约束下批量重写全部文档

</div>
<div class="bi-en lang-en" lang="en">

**Cautions**

- Keep a human review step in place for critical pages
- Avoid letting the Agent batch-rewrite the entire documentation set without explicit constraints

</div>

</aside>
