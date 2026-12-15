# 宇宙主题改造逐项验收记录

- **验收时间**：2026-12-15（Australia/Sydney）
- **验收对象**：`web/dist/` 实际静态生产构建产物，通过 `python3 web/scripts/preview-pages.py --host 127.0.0.1 --port 4322` 在 `http://127.0.0.1:4322/openresource-wiki/` 提供服务，由真实 Chromium（Headless Chrome `143.0.7499.110` via `playwright-core`）自动化验证并采集真实网页截图。

---

## 1. 基线保护与前后核对

- [x] 记录基线分支 `main`、提交 `90d9313493ee7fa0d9d9880e6f691cc945707cc6` 及工作区状态；在独立分支 `design/cosmos-theme` 实施，未覆盖或丢失最新作者资料改动。
- [x] 改造前保存原米白（纸页）主题真实截图至 `reports/cosmos/screenshots/baseline/`（桌面首页、桌面文章、全局图谱、手机首页）并生成 `reports/cosmos/baseline.json`。
- [x] 内容与路由核对一致：66 篇 Markdown（文章 12、项目 4、想法 9、工具 15、页面 26）、69 份生成 HTML、67 条 Sitemap URL、65 条搜索索引、42 个图谱节点、8 条关联边、43 项历史静态资源哈希与 427 个旧锚点全部一致，未解析内链数为 **0**。

## 2. 宇宙主题视觉一致性

- [x] 首次访问（即使系统 `prefers-color-scheme: light`）默认显示 `cosmos` 宇宙主题；全站 UI 严格使用中性黑、白、银灰（`tokens.test.ts` 验证全部 `--palette-cosmos-*` 满足 `R = G = B`；浏览器脚本在所有 1440px 桌面页扫描计算样式确认无 `#285ea8` 旧商务蓝、`#f7f4ed`/`#fcfaf5` 米白或 `#7aa2f7` 蓝紫残留）。
- [x] 品牌统一采用包内已批准的发光 G 星球 `guangyu-g-b.svg`（顶栏小型标识、左栏与移动菜单作者标识、首页主视觉前景、关于页右栏标识卡片）与派生 `favicon-cosmos.svg`，未使用字体字母 G 或圆底蓝标替代。
- [x] 大幅发光 G 星球宇宙首屏仅在 `cosmos` 首页显示，下方无断层衔接黑色三栏内容；文章、项目、想法、工具等内页直接进入正文。
- [x] 阅读区安静稳定：外缘淡星尘仅在宽屏（`>= 1180px`）页面两侧呈现，中央 `.wiki-main` 为纯色暗底（`#080808`），无星点穿过文字、代码块或搜索结果。
- [x] 中文标题与正文呈现宋体 / 明体排版气质；代码块采用纯灰阶双主题 Shiki 语法层次与深灰底；引用块采用暗灰底与细银色左竖线；真实文章内嵌架构图与项目截图保留原色（`getComputedStyle(img).filter === 'none'`）。

## 3. 原米白“纸页”主题完整保留

- [x] 桌面顶栏与手机菜单均提供清晰中文“**宇宙 / 纸页**”切换控件，支持键盘聚焦与屏幕阅读器 `aria-pressed` 状态表达。
- [x] 切换到 `paper` 后完整恢复米白底（`#f7f4ed` / `#fcfaf5`）、深墨字（`#20242b`）、商务蓝链接与激活态（`#285ea8`）、蓝色书本标识、左栏蓝色圆底 `G` 徽标、无衬线排版与双列紧凑项目卡，并自动隐藏宇宙首屏。
- [x] 主题偏好写入 `localStorage`（键名 `orw-theme`），跨页面跳转、刷新与浏览器后退均保持且无首屏闪烁。
- [x] 禁用 `localStorage`（抛出 `SecurityError`）环境下实测通过：页面正常默认加载 `cosmos`，点击“纸页”仍可在当前页平滑切换且无控制台报错。

## 4. 全页面、知识网络、搜索与响应式验收

- [x] **全视口零横向溢出**：对 Sitemap 全部 **67 个公开路由** 在 **320px、360px、390px、768px、1024px、1440px** 六种宽度（共 402 次真实页面渲染）逐一校验 `scrollWidth <= innerWidth + 1`，全部通过。
- [x] **知识网络（局部与全局）**：局部图谱准确显示当前条目真实一阶关联或空状态；全局图谱支持缩放、实际拖拽平移、按类型/主题/关键词组合筛选、无结果提示、重置、键盘 `Enter` 打开节点、文字列表同步（无 JS 时亦可展开浏览全部 42 个节点）及返回来源页。
- [x] **静态中文搜索**：覆盖中文词（“寒蝉效应”“智能体”“知识库”）、灰阶 `<mark>` 命中标记、类型过滤、URL 参数同步、脚本未完成加载前抢先输入保留、方向键选结果回车打开、无结果与清空、按 `Esc` 返回原文章并恢复搜索按钮焦点。
- [x] **交互与无障碍**：移动菜单展开/关闭/`Esc` 焦点归还、手机折叠目录跳转后标题不被吸顶头部遮挡、360px 窄屏长代码块局部横向滚动、Prompt 代码块与页面分享链接完整复制到剪贴板、`prefers-reduced-motion: reduce` 零过渡干扰全部验证通过。
- [x] **静态托管路径与 404**：所有内部链接与静态资源均带 `/openresource-wiki/` 前缀；无尾斜杠路径 `/openresource-wiki/projects?tag=AI` 正确 `301` 重定向并保留查询参数；未知深层路径 `/openresource-wiki/missing/deep/` 返回 HTTP `404` 及带完整宇宙样式的自定义 404 页面。

---

## 5. 执行命令与退出结果

| 步骤 | 执行命令 | 退出码 | 结果摘要 |
| --- | --- | --- | --- |
| 依赖校验 | `make install` | `0` | `pnpm v12.22.0` frozen-lockfile 校验通过 |
| 类型与生产构建 | `make build`（包含于 `make lint`） | `0` | `astro check` 59 文件 0 错误 0 警告；静态构建 68 页 + 拷贝 `404/index.html` |
| 单元与规范测试 | `cd web && pnpm test`（包含于 `make lint`） | `0` | 7 个测试文件、**43 项测试全部通过** |
| 生产产物校验 | `cd web && pnpm verify`（包含于 `make lint`） | `0` | 69 HTML、5907 本地引用、905 锚点引用、43 资源哈希、67 Sitemap、5 订阅源，`issues: []` |
| 真实浏览器回归 | `WIKI_PREVIEW=http://127.0.0.1:4322/openresource-wiki/ pnpm review:browser` | `0` | 全部交互断言、402 次多视口溢出检查通过，`browserErrors: 0`，生成 24 张截图与 `manifest.json` |

---

## 6. 真实网页截图清单（`reports/cosmos/screenshots/`）

详细元数据（含完整 URL、视口与 ISO 时间戳）见 `reports/cosmos/screenshots/manifest.json`；改造前米白基线截图位于 `reports/cosmos/screenshots/baseline/`。

| 文件名 | 主题 | 视口 | 对应路由 / 状态 |
| --- | --- | --- | --- |
| `cosmos-desktop-home-1440.png` | `cosmos` | 1440×1000 | `/` 桌面首页（宇宙 G 首屏） |
| `cosmos-desktop-home-content-1440.png` | `cosmos` | 1440×1000 | `/` 桌面首页（首屏下方三栏博客内容区） |
| `cosmos-desktop-home-1280.png` | `cosmos` | 1280×900 | `/` 1280 桌面首页 |
| `cosmos-desktop-article-1440.png` | `cosmos` | 1440×1000 | `/blog/one-command-stop-openclaw-fake-work/` 文章详情 |
| `cosmos-desktop-article-long-1440.png` | `cosmos` | 1440×1000 | `/blog/karpathy-knowledge-base/` 长文详情 |
| `cosmos-desktop-articles-1440.png` | `cosmos` | 1440×1000 | `/blog/` 文章索引与年份时间线 |
| `cosmos-desktop-projects-1440.png` | `cosmos` | 1440×1000 | `/projects/` 项目列表 |
| `cosmos-desktop-project-detail-1440.png` | `cosmos` | 1440×1000 | `/projects/advanced-prompts-db/` 项目详情（保留项目彩图原色） |
| `cosmos-desktop-ideas-1440.png` | `cosmos` | 1440×1000 | `/ideas/` 想法手记列表 |
| `cosmos-desktop-idea-detail-1440.png` | `cosmos` | 1440×1000 | `/ideas/llm-knowledge-base/` 想法手记详情 |
| `cosmos-desktop-toolbox-1440.png` | `cosmos` | 1440×1000 | `/toolbox/` 工具库 |
| `cosmos-desktop-tool-detail-1440.png` | `cosmos` | 1440×1000 | `/prompts/research/paper-reader/` 工具/提示词详情与灰阶代码块 |
| `cosmos-desktop-graph-1440.png` | `cosmos` | 1440×1000 | `/graph/` 全局知识网络与选中详情面板 |
| `cosmos-desktop-search-1440.png` | `cosmos` | 1440×1000 | `/search/?q=智能体` 全站搜索与灰阶高亮 |
| `cosmos-desktop-about-1440.png` | `cosmos` | 1440×1000 | `/about/` 关于页与右栏宇宙 G 标识说明 |
| `cosmos-desktop-404-1440.png` | `cosmos` | 1440×1000 | `/missing-cosmos-page/` 自定义 404 页面 |
| `cosmos-tablet-article-768.png` | `cosmos` | 768×1024 | `/blog/karpathy-knowledge-base/` 768px 中等宽度单列收纳 |
| `cosmos-mobile-home-390.png` | `cosmos` | 390×844 | `/` 手机首页（完整 G 星球与单列导言） |
| `cosmos-mobile-article-390.png` | `cosmos` | 390×844 | `/blog/one-command-stop-openclaw-fake-work/` 手机文章阅读与折叠目录 |
| `cosmos-mobile-navigation-390.png` | `cosmos` | 390×844 | `/` 手机导航展开与“宇宙 / 纸页”外观切换 |
| `cosmos-mobile-graph-390.png` | `cosmos` | 390×844 | `/graph/` 手机知识网络画布与详情 |
| `cosmos-narrow-home-320.png` | `cosmos` | 320×800 | `/` 320px 极窄手机屏幕边界检查 |
| `paper-desktop-home-1440.png` | `paper` | 1440×1000 | `/` 纸页主题桌面首页完整恢复核对 |
| `paper-desktop-article-1440.png` | `paper` | 1440×1000 | `/blog/karpathy-knowledge-base/` 纸页主题桌面文章完整恢复核对 |
| `paper-mobile-home-390.png` | `paper` | 390×844 | `/` 纸页主题手机首页完整恢复核对 |
