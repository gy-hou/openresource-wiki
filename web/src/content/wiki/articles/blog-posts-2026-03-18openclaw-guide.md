---
key: blog-posts-2026-03-18openclaw-guide
type: article
route: /blog/openclaw-advanced/
title: OpenClaw 新手到高阶全攻略：技能矩阵到手搓工作流
titleEn: "OpenClaw Complete Guide from Beginner to Power User: Skill Matrices to Hand-Crafted Workflows"
summary: 从新手到进阶，再到自己手搓工作流——一步一步带你走完
summaryEn: "From initial setup to advanced integrations and hand-crafting your own custom workflows—a step-by-step walkthrough."
tags:
- OpenClaw
- 教程
- 工作流
source: blog/posts/2026-03-18openclaw guide.md
author: gy-hou
pubDate: '2026-03-18'
category: AI 工具
---

<span id="openclaw"></span>

<div class="bi-zh lang-zh">

> 从新手到进阶，再到自己手搓工作流——一步一步带你走完

</div>
<div class="bi-en lang-en" lang="en">

> From initial setup to advanced integrations and hand-crafting your own custom workflows—a step-by-step walkthrough.

</div>

<div class="bi-zh lang-zh">

适用范围：帮助安装了 OpenClaw 但不知道怎么优化记忆、装技能和 MCP 的用户。

</div>
<div class="bi-en lang-en" lang="en">

Who this is for: Users who have installed OpenClaw but aren't sure how to optimize memory, vet skills, or integrate MCP servers.

</div>

<div class="bi-zh lang-zh">

原文引用的 GitHub 仓库为 `gy-hou/openclaw`，该地址目前无法公开访问。

</div>
<div class="bi-en lang-en" lang="en">

Note: The GitHub repository `gy-hou/openclaw` referenced in the original post is currently not publicly accessible.

</div>

<div class="bi-zh lang-zh">

[小红书原帖 · OpenClaw进阶攻略：技能矩阵到手搓工作流](https://www.xiaohongshu.com/discovery/item/69b503b1000000002102ca8e)

</div>
<div class="bi-en lang-en" lang="en">

[Original Xiaohongshu Post · OpenClaw Advanced Guide: From Skill Matrix to Hand-Crafted Workflows](https://www.xiaohongshu.com/discovery/item/69b503b1000000002102ca8e)

</div>

<div class="bi-zh lang-zh">

Lucas｜AI X Fintech（原文记录：847 赞 · 1677 收藏）

</div>
<div class="bi-en lang-en" lang="en">

Lucas | AI × Fintech (Original post stats: 847 likes · 1,677 bookmarks)

</div>

<img src="../../assets/images/blog/openclaw-guide.png" alt="OpenClaw 架构示意" loading="lazy" />

---

## <span class="lang-zh">最重要的四件事</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">The Four Most Important Foundations</span> <!--legacy:_1-->

### <span class="lang-zh">1. 优化记忆结构</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">1. Optimize Your Memory Structure</span> <!--legacy:1-->

<div class="bi-zh lang-zh">

先下载 `tree`，把你的工作区目录结构打印出来，发给 Claude 或 GPT，让它帮你梳理记忆结构、目录层级和文件组织方式。

</div>
<div class="bi-en lang-en" lang="en">

First install `tree`, print out your workspace directory layout, and send it to Claude or GPT to help organize your memory structure, directory hierarchy, and file layout.

</div>

<div class="bi-zh lang-zh">

提以下需求：

</div>
<div class="bi-en lang-en" lang="en">

Use the following prompt:

</div>

<div class="bi-zh lang-zh">

> 帮我优化记忆结构和层级，标注重要性（5⭐）：哪些内容该长期保留、哪些该拆分、哪些该放进短期 / 长期记忆结构里。

</div>
<div class="bi-en lang-en" lang="en">

> Help me optimize my memory structure and hierarchy, rating importance (out of 5⭐): identify what should be retained long-term, what should be split up, and what belongs in short-term vs. long-term memory structures.

</div>

<div class="bi-zh lang-zh">

先把记忆结构理顺，后面很多事都会顺。

</div>
<div class="bi-en lang-en" lang="en">

Get your memory structure sorted out first, and everything downstream falls into place much more smoothly.

</div>

### <span class="lang-zh">2. 技能矩阵存入长期记忆</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">2. Store Your Skill Matrix in Long-Term Memory</span> <!--legacy:2-->

<div class="bi-zh lang-zh">

让它生成自己的技能矩阵并保存在长期记忆里。当你做 agents 时，可以强制把矩阵写入元数据，确保调用技能。不要只看"装上了没有"，要一个个测试——在 UI 界面里，尽量让所有技能都变成 **eligible**（这一步解决 AI 遗忘机制）。

</div>
<div class="bi-en lang-en" lang="en">

Have OpenClaw generate an inventory matrix of its skills and save it in long-term memory. When building agents, force this matrix into metadata so skills are reliably invoked. Don't stop at checking whether a skill is "installed"—test each one individually and try to ensure every skill appears as **eligible** in the UI (this counteracts agent tool-forgetting).

</div>

### <span class="lang-zh">3. 安装 skill-vetter，然后去 ClawHub 按需装技能</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">3. Install skill-vetter, Then Pick Skills on Demand from ClawHub</span> <!--legacy:3-skill-vetter-clawhub-->

<div class="bi-zh lang-zh">

对于下载数量少的技能，要么别碰，要么自己审核。先按自己的需求找，一次只装少量。如果下载不了（超 rate），直接 unzip 到本地，让它自己配置。

</div>
<div class="bi-en lang-en" lang="en">

For skills with low download counts, either avoid them or audit the source yourself. Search based strictly on your actual needs and install only a few at a time. If downloads fail due to rate limits, simply unzip the archive locally and let OpenClaw configure it.

</div>

<div class="bi-zh lang-zh">

**推荐技能清单（按领域）：**

</div>
<div class="bi-en lang-en" lang="en">

**Recommended Skills by Domain:**

</div>

<div class="bi-zh lang-zh">

| 类别 | 技能 |
|------|------|
| 研究 | `research-vault`、`arxiv-watcher` |
| 搜索 | `tavily-search`、`deepresearchwork`、`summarize` |
| 浏览器 | `agent-browser`、`playwright-mcp` |
| 金融 | `yahoo-finance` |
| 媒体 | `youtube-watcher` |
| 工具 | `g0g`、`mcporter`、`nano-pdf` |
| 安全 | `skill-vetter` |
| 自动化 | `self-improving-agent`、`agent-team-orchestration`、`auto-updater` |
| 内容 | `humanizer`、`agent-directory` |

</div>
<div class="bi-en lang-en" lang="en">

| Category | Skills |
|----------|--------|
| Research | `research-vault`, `arxiv-watcher` |
| Search | `tavily-search`, `deepresearchwork`, `summarize` |
| Browser | `agent-browser`, `playwright-mcp` |
| Finance | `yahoo-finance` |
| Media | `youtube-watcher` |
| Utilities | `g0g`, `mcporter`, `nano-pdf` |
| Security | `skill-vetter` |
| Automation | `self-improving-agent`, `agent-team-orchestration`, `auto-updater` |
| Content | `humanizer`, `agent-directory` |

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**原则**

技能不是越多越强——甚至越多越笨。能融进你的工作流才有意义。

</div>
<div class="bi-en lang-en" lang="en">

**Principle**

More skills don't make an agent stronger—in fact, too many can make it dumber. Only skills that genuinely fit into your workflow add value.

</div>

</aside>

### <span class="lang-zh">4. 让它每周定期学习</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">4. Schedule Weekly Self-Learning</span> <!--legacy:4-->

<div class="bi-zh lang-zh">

从 Moltbook、EvoMap 每周固定去学习别的助理的热门帖子、技能和思路，通过 self-learning 把经验导入长期记忆。

</div>
<div class="bi-en lang-en" lang="en">

Set a weekly schedule to learn from top posts, skills, and workflows shared by other assistants on Moltbook and EvoMap, importing distilled lessons into long-term memory through self-learning.

</div>

---

## <span class="lang-zh">进阶：外接知识库和搜索能力</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Intermediate: External Knowledge Bases and Search</span> <!--legacy:_2-->

### <span class="lang-zh">外接 Obsidian 作为长期知识库</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Connect Obsidian as a Long-Term Knowledge Base</span> <!--legacy:obsidian-->

<div class="bi-zh lang-zh">

当你开始认真用 OpenClaw，你会发现单靠内部记忆已经不够了。这时候可以把 Obsidian 接进来，把它当成一个外置的长期知识库：

</div>
<div class="bi-en lang-en" lang="en">

Once you start using OpenClaw seriously, you'll realize internal memory alone isn't enough. That's the right moment to connect Obsidian as an external long-term knowledge vault:

</div>

<div class="bi-zh lang-zh">

- 记忆更清晰，内容容易管理
- 方便后续复用，适合长期积累
- **OpenClaw 负责调用，Obsidian 负责沉淀**

</div>
<div class="bi-en lang-en" lang="en">

- Clearer memory organization that is easy to manage
- Effortless downstream reuse built for long-term compounding
- **OpenClaw handles invocation; Obsidian handles knowledge persistence**

</div>

### <span class="lang-zh">网页抓取能力</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Web Scraping Capabilities</span> <!--legacy:_3-->

<div class="bi-zh lang-zh">

很多时候，OpenClaw 的问题不是"不会想"，而是"拿不到足够多的信息"。先用 scrapping 补充搜索短板，再利用好阿里的 **Page-Agent** 处理网页任务和页面操作。

</div>
<div class="bi-en lang-en" lang="en">

Often, OpenClaw's bottleneck isn't reasoning—it's failing to gather enough information. Use scraping tools first to cover search blind spots, then leverage Alibaba's **Page-Agent** for web tasks and in-page interactions.

</div>

### <span class="lang-zh">建立本地索引</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Build a Local Index</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

当外置记忆库有 200G 以上内容时，用 **QMD MCP** 建立索引：

</div>
<div class="bi-en lang-en" lang="en">

Once your external memory vault exceeds 200 GB of content, build a local index with **QMD MCP**:

</div>

<div class="bi-zh lang-zh">

- 低配：embedding + Gemini 免费 API
- 高配：混合语义搜索的小模型路线（需要 2G+ 内存）

</div>
<div class="bi-en lang-en" lang="en">

- Lightweight tier: Embeddings + Gemini free-tier API
- High-spec tier: Local small-model hybrid semantic search (requires 2 GB+ RAM)

</div>

### <span class="lang-zh">技能更新</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Ongoing Skill Updates</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

针对自己的领域，定期从 [awesome-openclaw-skills](https://github.com) 里找适合自己的 skills。OpenClaw 最终一定走向垂直化，而不是全能化。

</div>
<div class="bi-en lang-en" lang="en">

Regularly browse [awesome-openclaw-skills](https://github.com) for skills suited to your domain. OpenClaw setups inevitably evolve toward vertical specialization rather than trying to do everything.

</div>

---

## <span class="lang-zh">插件和 MCP：真正拉开差距的地方</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Plugins and MCP: Where the Real Gap Opens Up</span> <!--legacy:mcp-->

<div class="bi-zh lang-zh">

Skill 更像"现成能力"，而 plugins / MCP server 更像"接口层"和"扩展层"。真正把 OpenClaw 拉开差距的，往往不是 skill，而是它接了什么外部能力。

</div>
<div class="bi-en lang-en" lang="en">

Skills are like ready-made capabilities, whereas plugins and MCP servers act as the interface and extension layers. What truly sets an OpenClaw setup apart is usually not its skills, but which external capabilities it connects to.

</div>

<div class="bi-zh lang-zh">

| MCP 工具 | 核心能力 |
|----------|----------|
| Playwright | 浏览器自动化 |
| Firecrawl | 网页转 Markdown |
| Scrapling | 高效网页抓取 |
| Context7 | 深度联网搜索 |
| n8n | 工作流自动化 |
| TrendRadar | 全网趋势监测 |
| Zotero | 学术文献管理 |
| qmd | 数据内容索引 |
| Draw.io | 专业逻辑绘图 |

</div>
<div class="bi-en lang-en" lang="en">

| MCP Tool | Core Capability |
|----------|-----------------|
| Playwright | Browser automation |
| Firecrawl | Web page to Markdown conversion |
| Scrapling | High-efficiency web scraping |
| Context7 | Deep connected search |
| n8n | Workflow automation |
| TrendRadar | Cross-web trend monitoring |
| Zotero | Academic reference management |
| qmd | Data and content indexing |
| Draw.io | Technical diagramming |

</div>

### <span class="lang-zh">外接 Claude Code / Codex</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Connect Claude Code / Codex</span> <!--legacy:claude-code-codex-->

<div class="bi-zh lang-zh">

让最会做流程的去做流程，让最会写代码的去写代码：**OpenClaw 负责调度、记忆和流程，Claude Code / Codex 负责更强的编码与执行**。

</div>
<div class="bi-en lang-en" lang="en">

Let the best workflow orchestrator run workflows, and let the best coders write code: **OpenClaw handles scheduling, memory, and workflow orchestration, while Claude Code / Codex handle heavy-duty coding and execution**.

</div>

---

## <span class="lang-zh">高阶篇：手搓工作流</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Power-User Tier: Hand-Crafting Custom Workflows</span> <!--legacy:_6-->

### <span class="lang-zh">原则：先分析需求，再做逻辑链</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Principle: Analyze Requirements First, Build the Logic Chain Second</span> <!--legacy:_7-->

<div class="bi-zh lang-zh">

到了高阶阶段，需求越特殊，通用技能越不够用。第一步永远不是"先装"，而是先想清楚：

</div>
<div class="bi-en lang-en" lang="en">

At the advanced stage, the more specialized your needs, the less generic skills will suffice. Step one is never "install something first"—it is thinking clearly through four questions:

</div>

<div class="bi-zh lang-zh">

1. 我要解决什么问题
2. 这个问题的逻辑链是什么
3. 哪些环节可以自动化
4. 哪些环节必须自己把关

</div>
<div class="bi-en lang-en" lang="en">

1. What problem am I trying to solve?
2. What is the logic chain for solving it?
3. Which stages can be automated?
4. Which checkpoints require my own human review?

</div>

<div class="bi-zh lang-zh">

先有逻辑链，再有工作流。

</div>
<div class="bi-en lang-en" lang="en">

Design the logic chain first; build the workflow second.

</div>

### <span class="lang-zh">让 Claude 指导你手搓</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Have Claude Guide You as You Hand-Craft It</span> <!--legacy:claude-->

<div class="bi-zh lang-zh">

越特殊的需求，越不要期待"现成插件一键解决"：

</div>
<div class="bi-en lang-en" lang="en">

The more specialized your workflow, the less you should expect an off-the-shelf plugin to solve it in one click:

</div>

<div class="bi-zh lang-zh">

1. 先把逻辑链想清楚
2. 再让 Claude 帮你拆流程
3. 再自己一点点手搓出来

</div>
<div class="bi-en lang-en" lang="en">

1. Clarify the logic chain first
2. Have Claude break the process down into concrete steps
3. Hand-craft and wire up the workflow piece by piece

</div>

### <span class="lang-zh">实例：TrendR 学术工作流</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Example: The TrendR Academic Research Workflow</span> <!--legacy:trendr-->

<div class="bi-zh lang-zh">

我自己做的学术 skill **TrendR** 的核心逻辑链：

</div>
<div class="bi-en lang-en" lang="en">

Here is the core logic chain of **TrendR**, the academic research skill I built:

</div>

<div class="bi-zh lang-zh">

```
搜论文 → 去重/评分 → 精读提取 → 生成综述 → 整理参考文献 → 持久化到知识库 → 后续迭代
```

</div>
<div class="bi-en lang-en" lang="en">

```
Search papers → Deduplicate / score → Close-read & extract → Generate review → Format references → Persist to knowledge base → Iterate
```

</div>

<div class="bi-zh lang-zh">

完整工具栈：

</div>
<div class="bi-en lang-en" lang="en">

Full tool stack:

</div>

<div class="bi-zh lang-zh">

```
OpenClaw（多 agents 处理流程调用）
  + Scrapling MCP（辅助搜索）
  + 9 source（主要搜索）
  + Obsidian（知识沉淀）
  + qmd（混合语义搜索）
  + Zotero（文献管理）
  + Nano-pdf（PDF 处理）
```

</div>
<div class="bi-en lang-en" lang="en">

```
OpenClaw (multi-agent workflow orchestration)
  + Scrapling MCP (supplementary search)
  + 9 sources (primary academic search)
  + Obsidian (knowledge persistence)
  + qmd (hybrid semantic search)
  + Zotero (reference management)
  + Nano-pdf (PDF processing)
```

</div>

<div class="bi-zh lang-zh">

这套组合不是堆工具，是按照工作流选择每一步的最优解。

</div>
<div class="bi-en lang-en" lang="en">

This combination isn't about stacking tools for show—it selects the optimal solution for each step of the workflow.

</div>

<div class="bi-zh lang-zh">

[gy-hou/trendr](https://github.com/gy-hou/trendr)

</div>
<div class="bi-en lang-en" lang="en">

[gy-hou/trendr](https://github.com/gy-hou/trendr)

</div>

<img src="../../assets/images/blog/covers/openclaw-advanced.jpg" alt="文章封面" loading="lazy" />
