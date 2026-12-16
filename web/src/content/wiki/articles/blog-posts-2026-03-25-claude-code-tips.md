---
key: blog-posts-2026-03-25-claude-code-tips
type: article
route: /blog/claude-code-进阶使用技巧/
title: Claude Code 进阶使用技巧
titleEn: "Advanced Tips for Using Claude Code"
summary: 10 个高频技巧，帮你把 Claude Code 用得更稳更快
summaryEn: "10 high-frequency tips to help you use Claude Code faster and more reliably."
tags:
- Claude Code
- 教程
- 效率
source: blog/posts/2026-03-25-claude-code-tips.md
author: gy-hou
pubDate: '2026-03-25'
category: AI 工具
---

<span id="claude-code"></span>

<div class="bi-zh lang-zh">

> 10 个高频技巧，帮你把 Claude Code 用得更稳更快

</div>
<div class="bi-en lang-en" lang="en">

> 10 high-frequency tips to help you use Claude Code faster and more reliably.

</div>

## <span class="lang-zh">TL;DR</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">TL;DR</span> <!--legacy:tldr-->

<div class="bi-zh lang-zh">

如果你已经会基础对话式改代码，下一步就是建立“任务拆分 + 验证闭环 + 输出规范”。这篇内容用 10 个可直接执行的技巧带你完成升级。

</div>
<div class="bi-en lang-en" lang="en">

Once you know how to make basic conversational code edits, the next step is establishing a workflow around task breakdown, closed-loop verification, and standardized output. This guide walks you through 10 actionable tips to level up your workflow.

</div>

## <span class="lang-zh">基础配置</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Basic Setup</span> <!--legacy:_1-->

### <span class="lang-zh">终端与项目准备</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Terminal and Project Preparation</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

占位内容：建议在干净目录、明确分支策略下运行。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Run in a clean working directory with a clear branching strategy.

</div>

### <span class="lang-zh">规则与上下文</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Rules and Context</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

占位内容：在仓库内保留清晰的 README/CONTRIBUTING/任务说明。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Maintain clear README, CONTRIBUTING, and task documentation inside the repository.

</div>

### <span class="lang-zh">验证方式</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Verification Workflow</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

占位内容：提前定义 lint、test、build 的最小验证路径。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Define a minimal verification path for lint, test, and build checks upfront.

</div>

## <span class="lang-zh">10 个实用技巧</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">10 Practical Tips</span> <!--legacy:10-->

### <span class="lang-zh">1. 善用 `/compact` 压缩上下文</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">1. Use `/compact` to Compress Context</span> <!--legacy:1-compact-->

<div class="bi-zh lang-zh">

占位说明：长会话后先压缩，再继续实现，避免上下文漂移。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Compress context after a long session before continuing implementation to avoid context drift.

</div>

<div class="bi-zh lang-zh">

```text
/compact 请保留任务目标、已完成变更、剩余风险，继续执行下一步。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
/compact Please retain the task goal, completed changes, and remaining risks, then proceed to the next step.
```

</div>

### <span class="lang-zh">2. 在复杂任务中先进入 Plan 模式</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">2. Start Complex Tasks in Plan Mode</span> <!--legacy:2-plan-->

<div class="bi-zh lang-zh">

占位说明：先把任务拆成可验证步骤，再逐步落地。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Break complex tasks into verifiable steps first, then execute them incrementally.

</div>

<div class="bi-zh lang-zh">

```text
请先给 5 步执行计划，每步都包含“产出文件 + 验证命令”。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Please provide a 5-step execution plan first, including the "output files + verification command" for each step.
```

</div>

### <span class="lang-zh">3. 给出明确的“完成标准”</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">3. Define Clear Completion Criteria</span> <!--legacy:3-->

<div class="bi-zh lang-zh">

占位说明：让 Agent 以结果导向执行，不在边缘问题上过度消耗。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Keep the Agent outcome-focused so it does not burn effort on peripheral tangents.

</div>

<div class="bi-zh lang-zh">

```text
完成标准：测试通过、接口文档更新、示例请求可跑通。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Definition of done: tests pass, API docs are updated, and sample requests run end-to-end.
```

</div>

### <span class="lang-zh">4. 自定义 Skills 复用高频流程</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">4. Create Custom Skills for Frequent Workflows</span> <!--legacy:4-skills-->

<div class="bi-zh lang-zh">

占位说明：把常见操作做成 Skill，减少重复指令。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Package recurring operations into a Skill to cut down on repetitive prompts.

</div>

```text
Skill: release-checklist
- bump version
- run test
- generate changelog
```

### <span class="lang-zh">5. 让它先读文件再改文件</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">5. Have It Read Files Before Editing</span> <!--legacy:5-->

<div class="bi-zh lang-zh">

占位说明：先建立上下文，再执行修改，降低误改概率。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Build context before making edits to lower the chance of unintended changes.

</div>

<div class="bi-zh lang-zh">

```text
先读取 router.ts / service.ts / test.ts，再给出最小改动方案。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Read router.ts / service.ts / test.ts first, then propose a minimal change plan.
```

</div>

### <span class="lang-zh">6. 要求“最小可行补丁”</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">6. Ask for the Minimal Viable Patch</span> <!--legacy:6-->

<div class="bi-zh lang-zh">

占位说明：优先小改动，便于 review 与回滚。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Prefer small, targeted diffs so changes are easy to review and roll back.

</div>

<div class="bi-zh lang-zh">

```text
只改必要文件，不做风格性大重构。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Modify only the necessary files; do not perform sweeping stylistic refactors.
```

</div>

### <span class="lang-zh">7. 让它同时给出风险清单</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">7. Ask for a Risk Checklist Alongside Changes</span> <!--legacy:7-->

<div class="bi-zh lang-zh">

占位说明：每次改动都输出潜在回归点。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Have every change surface potential regression points upfront.

</div>

<div class="bi-zh lang-zh">

```text
请列出本次改动可能引入的 3 个风险和验证方法。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Please list 3 potential risks this change might introduce and how to verify each one.
```

</div>

### <span class="lang-zh">8. 强制附带测试或验证命令</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">8. Always Require Test or Verification Commands</span> <!--legacy:8-->

<div class="bi-zh lang-zh">

占位说明：没有验证的改动不算完成。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: An unverified change is not a finished change.

</div>

<div class="bi-zh lang-zh">

```text
给出可直接运行的验证命令，并说明预期输出。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Provide directly runnable verification commands and explain the expected output.
```

</div>

### <span class="lang-zh">9. 使用“对比前后行为”描述需求</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">9. Describe Requirements Using Before/After Behavior</span> <!--legacy:9-->

<div class="bi-zh lang-zh">

占位说明：行为差异比“改这个文件”更不容易歧义。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Specifying behavioral diffs leaves far less room for ambiguity than saying "edit this file."

</div>

<div class="bi-zh lang-zh">

```text
修改前：接口返回 500；修改后：非法参数返回 400 + 错误码。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Before: endpoint returns 500; After: invalid parameters return 400 + an error code.
```

</div>

### <span class="lang-zh">10. 输出时固定格式便于审阅</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">10. Use a Fixed Output Format for Easy Review</span> <!--legacy:10_1-->

<div class="bi-zh lang-zh">

占位说明：统一成“改动摘要 / 文件列表 / 验证结果 / 后续建议”。

</div>
<div class="bi-en lang-en" lang="en">

Placeholder note: Standardize outputs into "Change Summary / Affected Files / Verification Results / Next Steps."

</div>

<div class="bi-zh lang-zh">

```text
最终回复必须包含：变更点、受影响文件、验证命令结果、剩余 TODO。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Your final reply must include: summary of changes, affected files, verification command results, and remaining TODOs.
```

</div>

## <span class="lang-zh">常见坑</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Common Pitfalls</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

- 一次性目标过大，导致改动范围失控。
- 没有明确验收标准，只看“看起来差不多”。
- 忽略现有项目约束，产生风格冲突。

</div>
<div class="bi-en lang-en" lang="en">

- Setting an overly broad goal in one pass, causing the scope of changes to spiral out of control.
- Lacking clear acceptance criteria and settling for "looks roughly right."
- Ignoring existing project conventions and constraints, resulting in style conflicts.

</div>

## <span class="lang-zh">相关资源</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Related Resources</span> <!--legacy:_6-->

<div class="bi-zh lang-zh">

- [Anthropic 文档](https://docs.anthropic.com/)
- [Claude Code 文档](https://docs.anthropic.com/en/docs/claude-code)
- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)

</div>
<div class="bi-en lang-en" lang="en">

- [Anthropic Documentation](https://docs.anthropic.com/)
- [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)
- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)

</div>

<div class="bi-zh lang-zh">

[gy-hou/openresource-wiki](https://github.com/gy-hou/openresource-wiki)

</div>
<div class="bi-en lang-en" lang="en">

[gy-hou/openresource-wiki](https://github.com/gy-hou/openresource-wiki)

</div>

<img src="../../assets/images/blog/covers/claude-code-%E8%BF%9B%E9%98%B6%E4%BD%BF%E7%94%A8%E6%8A%80%E5%B7%A7.jpg" alt="文章封面" loading="lazy" />
