---
key: idea-xiaohongshu-workflow
type: idea
route: /ideas/xiaohongshu-workflow/
title: 用 AI 自动化小红书内容生产工作流
summary: 小红书内容生产的瓶颈不在写作，而在选题 + 排版 + 分发。
tags:
- 科技
category: 科技
source: ideas/index.md
---

## 现状 <!--legacy:_7-->

小红书内容生产的瓶颈不在写作，而在**选题 + 排版 + 分发**。一个帖子从想法到发布：

1. 选题调研（30 min）
2. 写初稿（20 min）
3. 排版成图片（40 min）——这步最痛苦
4. 发布 + 互动（10 min）

排版占了总时间的 40%，而且是最没创造力的环节。

## 方案 <!--legacy:_8-->

用 AI + 自动化把 3 缩到 5 分钟：

- **文字 → 知识卡片**：Markdown 直接生成小红书风格的图片卡片（HTML + 截图）
- **批量生成**：一篇长文自动切成 5-8 张卡片
- **风格模板**：预设多种视觉风格，一键切换

## 已验证 <!--legacy:_9-->

这个思路已经落地成 Skill：[小红书知识卡片生成器](../../skills/templates/xhs-card-generator/)

实测效果：排版时间从 40 分钟降到 3 分钟，而且风格一致性比手动排版好。

## 下一步 <!--legacy:_10-->

- 接入热点监控，自动推荐选题
- 根据历史数据优化标题和封面
- 自动适配不同平台（小红书/公众号/Twitter）
