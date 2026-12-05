---
key: idea-agent-memory
type: idea
route: /ideas/agent-memory/
title: Agent 记忆系统的未来方向
summary: 没有哪个方案能同时做到：记得准、忘得掉、找得到。
tags:
- 科技
category: 科技
source: ideas/index.md
---

## 问题 <!--legacy:_5-->

当前 AI Agent 的记忆基本是三种：

1. **上下文窗口**——对话结束就没了
2. **向量数据库**——存了但检索质量不稳定
3. **文件持久化**——靠谱但笨重

没有哪个方案能同时做到：记得准、忘得掉、找得到。

## Claude Code 泄漏版的启示 <!--legacy:claude-code-->

Anthropic 内部的方案是分层的：

- 会话内短期记忆 → 压缩记忆 → 提取型长期记忆 → 持久化共享记忆
- 关键是有一个 **Dream System**：定期合并重复、清理过时、裁剪膨胀

这意味着记忆不只是"存"，更重要的是**维护**。

## 我的预判 <!--legacy:_6-->

未来 Agent 记忆会像数据库一样分层（热/温/冷），并且有 GC（垃圾回收）机制。谁先把"记忆生命周期管理"做好，谁的 Agent 就最好用。

相关分析：[Claude Code 泄漏版：智能体长期记忆与自我进化](../../blog/claude-code-memory-analysis/)
