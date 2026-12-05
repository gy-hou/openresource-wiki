---
key: skills-templates-xhs-card-generator
type: tool
route: /skills/templates/xhs-card-generator/
title: 小红书知识卡片生成器
summary: 把长文内容自动切成小红书风格的知识卡片
tags:
- skill
- 小红书
- 自动化
source: skills/templates/xhs-card-generator.md
category: 技能
---

<span id="_1"></span>

> 🛠️ 把长文内容自动切成小红书风格的知识卡片

| 属性 | 信息 |
|------|------|
| 类型 | 内容生成 |
| 适用工具 | Claude Code |
| 依赖 | 无 |

## 功能说明 <!--legacy:_2-->

输入一篇长文或大纲，自动生成适合小红书传播的图文卡片系列。每张卡片控制在合适的信息密度，配合美观的 HTML 模板。

## Skill 内容 <!--legacy:skill-->

```markdown
<!-- TODO: 填入完整的 Skill prompt -->
当用户提供文章或主题时，将内容拆分为 5-8 张知识卡片。
每张卡片应包含：标题、核心要点、行动建议。
输出格式优先 Markdown + HTML 卡片结构。
```

## 使用方法 <!--legacy:_3-->

1. 在 Claude Code 中加载此 Skill。
2. 提供文章内容或主题。
3. 生成的卡片可以直接截图发小红书。

<aside class="callout">

**最佳实践**

- 每张卡片控制在 3-5 个要点
- 标题要有吸引力
- 适当使用 emoji 增加可读性

</aside>
