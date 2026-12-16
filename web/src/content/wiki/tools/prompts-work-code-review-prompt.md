---
key: prompts-work-code-review-prompt
type: tool
route: /prompts/work/code-review-prompt/
title: 代码审查 Prompt
titleEn: "Systematic Code Review Prompt"
summary: 让 AI 对你的代码进行系统性审查
summaryEn: "Have AI conduct a structured, multi-dimensional review of your code"
tags:
- prompt
- 编程
- Code Review
source: prompts/work/code-review-prompt.md
category: 提示词
---

<span id="prompt"></span>

<div class="bi-zh lang-zh">

> 💡 **适用场景**：让 AI 对你的代码进行系统性审查
>
> **推荐模型**：Claude Opus / Sonnet
>
> **难度**：⭐ 入门

</div>
<div class="bi-en lang-en" lang="en">

> 💡 **Use Case**: Have AI conduct a structured, multi-dimensional review of your code
>
> **Recommended Models**: Claude Opus / Sonnet
>
> **Difficulty**: ⭐ Beginner

</div>

## <span class="lang-zh">Prompt 正文</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Prompt</span> <!--legacy:prompt_1-->

<div class="bi-zh lang-zh">

```text
你是一位资深软件工程师，请对以下代码进行全面的 Code Review。

请从以下维度逐一评审：

1. 正确性：代码逻辑是否正确？是否有 bug？
2. 安全性：是否存在安全漏洞（注入、XSS、敏感信息泄露等）？
3. 性能：是否有明显的性能问题？
4. 可读性：命名是否清晰？结构是否合理？
5. 可维护性：是否容易理解和修改？
6. 最佳实践：是否遵循了语言/框架的惯用写法？

对于每个问题，请：
- 指出具体的代码位置
- 解释为什么是问题
- 给出修改建议（附代码示例）

最后给出总体评分（1-10）和改进优先级排序。

代码如下：
[在这里粘贴代码]
```

</div>
<div class="bi-en lang-en" lang="en">

```text
You are a senior software engineer. Conduct a comprehensive code review of the code provided below.

Evaluate the code systematically across these six dimensions:

1. Correctness: Is the logic sound? Are there edge-case bugs or race conditions?
2. Security: Are there security vulnerabilities (injection, XSS, leaked secrets, broken access control, etc.)?
3. Performance: Are there obvious bottlenecks or unnecessary allocations/queries?
4. Readability: Are names clear and self-explanatory? Is the control flow well structured?
5. Maintainability: Is the code modular and easy to reason about or extend?
6. Best Practices: Does it follow idiomatic conventions for the target language and framework?

For every issue found:
- Pinpoint the exact lines or function
- Explain why it is problematic
- Provide a concrete fix with an updated code snippet

Conclude with an overall quality score (1–10) and a prioritized list of action items.

Code:
[Paste your code here]
```

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**使用技巧**

- 可以指定编程语言让审查更精准
- 把相关的测试代码也一起发，评审会更全面
- 如果是大型项目，分模块发送效果更好

</div>
<div class="bi-en lang-en" lang="en">

**Usage Tips**

- Specify the language version and runtime framework upfront for sharper feedback
- Include accompanying unit tests so the reviewer can spot missing test coverage
- For large codebases, review module by module rather than pasting everything at once

</div>

</aside>

<span id="_1"></span>

## <span class="lang-zh">变体版本</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Variants</span> <!--legacy:_2-->

<details id="__tabbed_1_1"><summary><span class="lang-zh">基础版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Quick Review</span></summary>

<div class="bi-zh lang-zh">

```text
请审查以下代码，指出潜在问题并给出改进建议。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
Review the following code, highlight potential bugs or design issues, and suggest concrete improvements.
```

</div>

</details>

<details id="__tabbed_1_2"><summary><span class="lang-zh">安全专项版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Security Audit</span></summary>

<div class="bi-zh lang-zh">

```text
你是一位安全工程师，请对以下代码进行安全审计。
重点检查：SQL 注入、XSS、CSRF、敏感信息泄露、
权限绕过、不安全的反序列化等 OWASP Top 10 问题。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
You are an application security engineer. Perform a focused security audit of the following code.
Check specifically for OWASP Top 10 vulnerabilities, including SQL injection, XSS, CSRF, sensitive data exposure, authorization bypass, and insecure deserialization.
```

</div>

</details>

<details id="__tabbed_1_3"><summary><span class="lang-zh">性能专项版</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Performance Audit</span></summary>

<div class="bi-zh lang-zh">

```text
你是一位性能优化专家，请分析以下代码的性能瓶颈。
关注：时间复杂度、空间复杂度、数据库查询效率、
缓存策略、并发问题等。
```

</div>
<div class="bi-en lang-en" lang="en">

```text
You are a performance engineering specialist. Analyze the following code for performance bottlenecks.
Focus on time and space complexity, database query efficiency (N+1 queries, indexing), caching opportunities, and concurrency contention.
```

</div>

</details>
