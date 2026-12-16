---
key: skills-templates-chrome-cdp-setup
type: tool
route: /skills/templates/chrome-cdp-setup/
title: Chrome CDP 双实例调试架构
titleEn: "Chrome CDP Dual-Instance Debugging Architecture"
summary: Chrome 146+ 远程调试的完整解决方案，支持 Claude Code / Codex / OpenClaw
summaryEn: "A complete remote debugging solution for Chrome 146+, supporting Claude Code, Codex, and OpenClaw"
tags:
- skill
- Chrome
- CDP
- 自动化
- 浏览器
source: skills/templates/chrome-cdp-setup.md
category: 技能
---

<span id="chrome-cdp"></span>

<div class="bi-zh lang-zh">

> 🛠️ Chrome 146+ 远程调试的完整解决方案，支持 Claude Code / Codex / OpenClaw

</div>
<div class="bi-en lang-en" lang="en">

> 🛠️ A complete remote debugging solution for Chrome 146+, supporting Claude Code, Codex, and OpenClaw

</div>

<div class="bi-zh lang-zh">

| 属性 | 信息 |
|------|------|
| 类型 | 浏览器自动化 |
| 适用工具 | Claude Code, Codex, OpenClaw |
| 平台 | macOS |
| 版本 | 2.0.0 |
| 依赖 | Chrome 146+ |

</div>
<div class="bi-en lang-en" lang="en">

| Attribute | Details |
|-----------|---------|
| Type | Browser Automation |
| Compatible Tools | Claude Code, Codex, OpenClaw |
| Platform | macOS |
| Version | 2.0.0 |
| Dependencies | Chrome 146+ |

</div>

## <span class="lang-zh">问题背景</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Problem Background</span> <!--legacy:_1-->

<div class="bi-zh lang-zh">

Chrome 146 引入了一条硬安全规则：

</div>
<div class="bi-en lang-en" lang="en">

Chrome 146 introduced a hard security rule:

</div>

<div class="bi-zh lang-zh">

> 当 `--user-data-dir` 指向默认 Chrome 目录时，`--remote-debugging-port` 会被拒绝。

</div>
<div class="bi-en lang-en" lang="en">

> `--remote-debugging-port` is rejected whenever `--user-data-dir` points to the default Chrome user data directory.

</div>

<div class="bi-zh lang-zh">

这意味着你**不能**直接在日常 Chrome 上启用 CDP 调试。尝试会触发：

</div>
<div class="bi-en lang-en" lang="en">

This means you **cannot** enable CDP debugging directly on your everyday Chrome instance. Attempting to do so triggers:

</div>

<div class="bi-zh lang-zh">

- 反复弹出 "Allow remote debugging?" 对话框
- `selected page has been closed` 错误
- `existing-session attach timed out` 错误

</div>
<div class="bi-en lang-en" lang="en">

- Repeated "Allow remote debugging?" confirmation dialogs
- `selected page has been closed` errors
- `existing-session attach timed out` errors

</div>

## <span class="lang-zh">解决方案：双 Chrome 实例</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Solution: Dual Chrome Instances</span> <!--legacy:chrome-->

<div class="bi-zh lang-zh">

| 实例 | 用途 | 数据目录 | 调试端口 |
|------|------|----------|----------|
| 日常 Chrome | 正常浏览 | 系统默认 | 无 |
| 自动化 Chrome | CDP 调试 | `~/.chrome-cdp/automation` | 19222 |

</div>
<div class="bi-en lang-en" lang="en">

| Instance | Purpose | Data Directory | Debug Port |
|----------|---------|----------------|------------|
| Everyday Chrome | Normal browsing | System default | None |
| Automation Chrome | CDP debugging | `~/.chrome-cdp/automation` | 19222 |

</div>

<div class="bi-zh lang-zh">

两个实例使用不同的 `user-data-dir`，可以同时运行。Cookie 从日常 Chrome 同步到自动化实例，macOS 的 Keychain 加密机制保证跨目录复制后 Cookie 仍可解密。

</div>
<div class="bi-en lang-en" lang="en">

Because the two instances use separate `user-data-dir` directories, they can run simultaneously. Cookies are synced from your everyday Chrome to the automation instance, and macOS Keychain encryption allows copied cookies to decrypt cleanly across directories.

</div>

## <span class="lang-zh">核心功能</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Core Features</span> <!--legacy:_2-->

<div class="bi-zh lang-zh">

- **一键启动** — `start-chrome-cdp.sh` 自动同步 Cookie + 启动调试 Chrome（幂等）
- **Cookie 同步** — 自动从日常 Chrome 复制登录态到自动化实例
- **Profile 隔离** — 自动化目录仅保留 Default profile，避免污染
- **多工具兼容** — 附带 Claude Code / Codex / OpenClaw 三套配置示例
- **完整排障指南** — 覆盖 Chrome 146 所有常见 CDP 坑点

</div>
<div class="bi-en lang-en" lang="en">

- **One-Command Launch** — `start-chrome-cdp.sh` automatically syncs cookies and launches debug Chrome (idempotent)
- **Cookie Sync** — Automatically copies authenticated sessions from everyday Chrome into the automation instance
- **Profile Isolation** — Retains only the Default profile in the automation directory to prevent cross-profile pollution
- **Multi-Tool Compatibility** — Includes ready-to-use configuration examples for Claude Code, Codex, and OpenClaw
- **Comprehensive Troubleshooting Guide** — Covers all common CDP pitfalls introduced in Chrome 146

</div>

## <span class="lang-zh">安装</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Installation</span> <!--legacy:_3-->

<details id="__tabbed_1_1"><summary><span class="lang-zh">Claude Code</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Claude Code</span></summary>

<div class="bi-zh lang-zh">

```bash
# 方式 1：直接复制
mkdir -p ~/.claude/skills
cp -r chrome-cdp-setup ~/.claude/skills/

# 方式 2：在 CLAUDE.md 中引用
echo "Browser CDP: http://127.0.0.1:19222" >> CLAUDE.md
```

</div>
<div class="bi-en lang-en" lang="en">

```bash
# Option 1: Copy directly
mkdir -p ~/.claude/skills
cp -r chrome-cdp-setup ~/.claude/skills/

# Option 2: Reference in CLAUDE.md
echo "Browser CDP: http://127.0.0.1:19222" >> CLAUDE.md
```

</div>

</details>

<details id="__tabbed_1_2"><summary><span class="lang-zh">OpenClaw</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">OpenClaw</span></summary>

```bash
cp -r chrome-cdp-setup ~/.openclaw/workspace/skills/
```

</details>

<details id="__tabbed_1_3"><summary><span class="lang-zh">Codex</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Codex</span></summary>

```bash
mkdir -p ~/.codex/skills
cp -r chrome-cdp-setup ~/.codex/skills/
```

</details>

## <span class="lang-zh">使用方法</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Usage</span> <!--legacy:_4-->

<div class="bi-zh lang-zh">

```bash
# 1. 启动自动化 Chrome（自动同步 Cookie）
bash ~/.chrome-cdp/scripts/start-chrome-cdp.sh

# 2. AI 工具连接 CDP 端口
curl -s http://127.0.0.1:19222/json/version

# 3. 完成后关闭
bash ~/.chrome-cdp/scripts/stop-chrome-cdp.sh
```

</div>
<div class="bi-en lang-en" lang="en">

```bash
# 1. Launch automation Chrome (syncs cookies automatically)
bash ~/.chrome-cdp/scripts/start-chrome-cdp.sh

# 2. Connect your AI tool to the CDP port
curl -s http://127.0.0.1:19222/json/version

# 3. Shut down when finished
bash ~/.chrome-cdp/scripts/stop-chrome-cdp.sh
```

</div>

## <span class="lang-zh">环境变量</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Environment Variables</span> <!--legacy:_5-->

<div class="bi-zh lang-zh">

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `CDP_PORT` | `19222` | CDP 调试端口 |
| `CDP_DATADIR` | `~/.chrome-cdp/automation` | 自动化 Chrome 数据目录 |
| `CHROME_PROFILE` | 自动检测 | 源 Chrome Profile 名称 |

</div>
<div class="bi-en lang-en" lang="en">

| Variable | Default | Description |
|----------|---------|-------------|
| `CDP_PORT` | `19222` | CDP debugging port |
| `CDP_DATADIR` | `~/.chrome-cdp/automation` | Automation Chrome data directory |
| `CHROME_PROFILE` | Auto-detected | Source Chrome profile name |

</div>

## <span class="lang-zh">关键经验</span><span class="bilingual-sep"> / </span><span class="lang-en" lang="en">Key Takeaways</span> <!--legacy:_6-->

<div class="bi-zh lang-zh">

1. Chrome 146+ **禁止在默认数据目录上开启远程调试** — 这是安全硬限制
2. **永远不要复制 `Local State`** — 会引入幽灵 Profile
3. **永远不要用 `existing-session` 传输** — 会反复触发授权弹窗
4. macOS 上 Cookie 加密密钥是 **per-app** 的，跨目录复制可正常解密
5. 启动第二个 Chrome 必须用 `open -na`，`open -a` 只会激活已有实例

</div>
<div class="bi-en lang-en" lang="en">

1. Chrome 146+ **forbids remote debugging on the default user data directory** — this is a hard security restriction
2. **Never copy `Local State`** — doing so introduces ghost profiles
3. **Never use the `existing-session` transport** — it triggers repeated authorization prompts
4. Cookie encryption keys on macOS are **per-app**, so cookies copied across directories still decrypt properly
5. Always use `open -na` to launch a second Chrome instance; `open -a` only activates the existing instance

</div>

<aside class="callout">

<div class="bi-zh lang-zh">

**最佳实践**

- 每次开始自动化前先运行 `start-chrome-cdp.sh`（幂等，已运行则跳过）
- Cookie 过期后重新运行 `sync-chrome-profile.sh` 刷新登录态
- 操作完 tab 务必关闭，避免累积导致 `selected page has been closed`

</div>
<div class="bi-en lang-en" lang="en">

**Best Practices**

- Run `start-chrome-cdp.sh` before each automation session (idempotent—skips if already running)
- Re-run `sync-chrome-profile.sh` when cookies expire to refresh authenticated sessions
- Close tabs once finished to prevent accumulation that can cause `selected page has been closed`

</div>

</aside>

<aside class="callout">

<div class="bi-zh lang-zh">

**注意**

此 Skill 目前仅支持 macOS。Windows/Linux 的 Chrome 数据目录和加密机制不同，需要适配。

</div>
<div class="bi-en lang-en" lang="en">

**Note**

This Skill currently supports macOS only. Chrome user data paths and cookie encryption mechanisms differ on Windows and Linux and require platform-specific adaptation.

</div>

</aside>

---

<div class="bi-zh lang-zh">

[查看完整 Skill 源码](https://github.com/gy-hou/openresource-wiki)

</div>
<div class="bi-en lang-en" lang="en">

[View Full Skill Source Code](https://github.com/gy-hou/openresource-wiki)

</div>
