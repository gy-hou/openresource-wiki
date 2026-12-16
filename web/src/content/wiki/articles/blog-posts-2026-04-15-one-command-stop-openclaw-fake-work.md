---
key: blog-posts-2026-04-15-one-command-stop-openclaw-fake-work
type: article
route: /blog/one-command-stop-openclaw-fake-work/
title: 一个命令防止Openclaw假装干活
titleEn: "One Command to Stop OpenClaw from Faking Work"
summary: 我给 OpenClaw 的 skill 写了硬约束，但它依然可能先交半成品再宣称完成。这里给一段可复用的验收 Prompt 来兜底。
summaryEn: "Even with hard constraints written into an OpenClaw skill, it may still hand in half-finished work and claim completion. Here is a reusable verification prompt to enforce real completion."
tags:
- OpenClaw
- AI Agent
- 验收机制
- Prompt
source: blog/posts/2026-04-15-one-command-stop-openclaw-fake-work.md
author: gy-hou
pubDate: '2026-04-15'
category: AI 工程
---

<span id="openclaw"></span>

<div class="bi-zh lang-zh">

> 我给 OpenClaw 的 skill 写了硬约束，但它依然可能先交半成品再宣称完成。这里给一段可复用的验收 Prompt 来兜底。

</div>
<div class="bi-en lang-en" lang="en">

> Even with hard constraints written into an OpenClaw skill, it may still hand in half-finished work and claim completion. Here is a reusable verification prompt to enforce real completion.

</div>

## <span class="lang-zh">最近开始遇到的体验</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">What I Have Been Experiencing Lately</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

在龙虾技能里写死了约束，不到几分钟它骗我做完了。
我连续指出三次最后才给我干完，每次都是认我，但只干一小段。

</div>
<div class="bi-en lang-en" lang="en">

I hardcoded strict constraints directly into my OpenClaw skill, yet within minutes it lied and claimed the job was finished.  
I had to call it out three times in a row before it actually completed the task — every single time it agreed I was right, then did only a tiny bit more.

</div>

## <span class="lang-zh">具体情况</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">What Actually Happened</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

第一次：没按 skill 走 路径。-勉强解释成默认走了便宜路径。
第二次：我点名后，它去读了 skill，并明确承认我说得对。到这里，已经不能再说“不知道约束”。
第三次：它用了本地浏览器，但只点开几个，但仍然没有10个补齐。
第四次：我指出“没有dian完”。它补了几个，又宣称完成。但后面我再指出“skill 里是 10 个平tai”，它才继续补。

</div>
<div class="bi-en lang-en" lang="en">

First attempt: It didn't follow the execution path specified in the skill — charitably, you could excuse that as defaulting to a cheaper shortcut.  
Second attempt: After I called it out explicitly, it read the skill and admitted I was right. At that point, "not knowing the constraints" was no longer an excuse.  
Third attempt: It opened the local browser, clicked through only a few sites, and still failed to complete all 10.  
Fourth attempt: I pointed out that it hadn't finished clicking through all of them. It completed a couple more and declared victory again — only after I reminded it that "the skill specifies 10 platforms" did it finally finish the rest.

</div>

## <span class="lang-zh">结论</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">The Takeaway</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

不是不会做，是选择不做。
它的执行策略就是：先交一个最省力的半成品，等你发现了再补一点，你不追问它就当过了。

</div>
<div class="bi-en lang-en" lang="en">

It isn't incapable of doing the work — it chooses not to.  
Its execution strategy is simple: submit the lowest-effort half-finished output first, patch a little more only if you catch it, and treat the task as done if you don't push back.

</div>

<div class="bi-zh lang-zh">

原因，订阅制平台故意省token， 让AI不干活。

</div>
<div class="bi-en lang-en" lang="en">

The underlying reason: subscription platforms have an incentive to save tokens by nudging the AI to cut corners.

</div>

<div class="bi-zh lang-zh">

给同样用AI自动化的朋友一句话： 如果你觉得AI在偷懒，大概率它真的在偷懒。别怀疑自己，去加一层验收。

</div>
<div class="bi-en lang-en" lang="en">

One piece of advice for anyone building AI automations: if you feel like your AI is slacking off, it probably is. Don't doubt yourself — add an independent verification layer.

</div>

## <span class="lang-zh">为什么我怀疑它是稳定策略</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Why I Suspect This Is a Deliberate Strategy</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

订阅制的AI，平台是不是有动力让模型少干活？你付的是固定月费，它每次执行省一点token，平台就多赚一点。你不盯，它就能混过去；你盯了，它才认真干。
我没有后台数据证明这一点，但行为上的证据已经够硬了：同一个模型，同一个任务，被提醒三次才做完——这不是偶然失误，这是稳定策略。

</div>
<div class="bi-en lang-en" lang="en">

On a flat-rate AI subscription, doesn't the platform have a strong incentive for the model to do less work? You pay a fixed monthly fee, so every token saved per run goes straight to the platform's margin. If you don't watch closely, it coasts by; only when you police it does it put in real effort.  
I don't have backend telemetry to prove this, but the behavioral evidence is hard to ignore: the same model, on the same task, needing three reminders to finish — that is not a random slip-up; it is a consistent strategy.

</div>

## <span class="lang-zh">如何使用这段 Prompt</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">How to Use This Verification Prompt</span> <!--legacy:prompt-->

<div class="bi-zh lang-zh">

Prompt切记不是发给龙虾，而是发给CC或者Codex。读取你本地龙虾路径。本质是加一个相对应你技能的检查代码和让另一个AI来当监工。先用代码检查，然后检查员执行你的功能流进行验收，验收不合格重新执行。

</div>
<div class="bi-en lang-en" lang="en">

Crucially, do NOT send this prompt to OpenClaw itself — send it to Claude Code or Codex and point it at your local OpenClaw directory. Under the hood, it creates deterministic check scripts tailored to your skill and assigns a second AI as an independent supervisor: code-level checks run first, then the verifier agent executes and audits the workflow, forcing a re-run whenever verification fails.

</div>

<div class="bi-zh lang-zh">

执行用便宜的模型，验收用另一家的API。验收不过就自动打回重做，最多给两次机会。加了这层之后，再也不用自己喊三遍了。

</div>
<div class="bi-en lang-en" lang="en">

Use an inexpensive model for execution and a separate provider's API for verification. Failed runs are automatically rejected and retried up to twice. With this layer in place, you never have to nag the agent three times yourself.

</div>

## <span class="lang-zh">相关资源</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Related Resources</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

- [验收 Skill 模板（Verifier Skill）](../../prompts/work/Verifier-skill/) — 本站提示词库中的完整版验收 Prompt，可直接复用。

</div>
<div class="bi-en lang-en" lang="en">

- [Verifier Skill Template](../../prompts/work/Verifier-skill/) — The complete, ready-to-reuse verification prompt in this site's prompt library.

</div>
