# Open Resource Wiki 宇宙主题改造实施报告

- **实施日期**：2026-12-15（Australia/Sydney）
- **基线分支 / 提交**：`main` @ `90d9313493ee7fa0d9d9880e6f691cc945707cc6`（`Update Guangyu Hou’s author profile and About page`）
- **当前实施分支**：`design/cosmos-theme`（于当前仓库 `/Users/mac/Documents/GitHub/openresource-wiki` 本地实施，未执行 `git push` 或 `make deploy`）
- **站点挂载前缀**：`/openresource-wiki/`（`trailingSlash: 'always'`，纯静态 `output: 'static'`）

---

## 1. 实施概览与架构决策

本次在现有 Astro 7 + pnpm 静态架构上原位完成 **宇宙（`cosmos`，默认）** 与 **纸页（`paper`，完整保留）** 双主题改造，两套主题共享同一份 Markdown 内容源（`web/src/content/wiki/**/*.md`）、同一套公开 URL、同一份静态搜索索引（`/openresource-wiki/data/search.json`）与同一份真实知识关系索引（`/openresource-wiki/data/network.json`）。

### 1.1 双主题机制与首屏防闪
- **根状态语义**：`<html lang="zh-CN" data-theme="cosmos">`，合法取值为 `cosmos`（默认）与 `paper`。
- **首屏防闪**：在 `WikiLayout.astro` 的 `<head>` 样式加载前以内联脚本同步读取 `localStorage.getItem('orw-theme')`，确立 `document.documentElement.dataset.theme` 并同步浏览器标签图标，彻底避免黑色宇宙页面首次加载或跨页跳转时闪烁米白背景；同时不让操作系统的浅色 `prefers-color-scheme: light` 覆盖默认宇宙主题。
- **双端可切换与容错回退**：
  - 桌面与平板头部右侧（`.mast-actions`）提供胶囊分段控件 **`宇宙 / 纸页`**（`role="group" aria-label="外观主题"`，`aria-pressed` 状态同步）。
  - 手机展开菜单（`#mobile-navigation`）“外观”分区提供等宽双按钮 **`宇宙` / `纸页`**。
  - 当浏览器禁用 `localStorage`（抛出 `SecurityError`）时，自动回退为内存态主题切换，不阻塞正文渲染、搜索或菜单交互。

### 1.2 颜色与排版系统
- **中性宇宙灰阶（`cosmos`）**：在 `web/src/styles/tokens/primitives.css` 中定义 `--palette-cosmos-*`（`#030303` 画布、`#080808` 阅读表面、`#0c0c0c` 面板、`#111111` 代码底、`#131313` 引用底、`#191919` 次级表面、`#242424`/`#343434` 细分隔线、`#e9e9e9` 正文、`#f2f2f2` 标题、`#bdbdbd` 次级文字、`#969696` 元信息、`#ffffff` 焦点激活），**所有 `--palette-cosmos-*` 严格满足 `R = G = B`**（已由 `tokens.test.ts` 单测守护），彻底清除旧版商务蓝、米白及旧 `html.dark`（Tokyo Night 蓝紫）残留。
- **宋体 / 明体气质**：宇宙主题下中文标题、栏目导航、摘要与阅读正文采用 `"Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", "Iowan Old Style", "Georgia", serif`，桌面正文 `1.13rem`（约 18.1px）、行高 `1.84`，手机正文 `1.0625rem`（17px）、行高 `1.8`，无需外部字体账户或下载大体积中文字库。
- **纸页主题完整保留（`paper`）**：在 `:root[data-theme="paper"]` 中完整保留原有 `--palette-paper-bg`（`#f7f4ed`）、`--palette-paper-surface`（`#fcfaf5`）、`--palette-paper-ink`（`#20242b`）、`--palette-paper-blue`（`#285ea8`）、Inter 无衬线排版、蓝色书本顶栏图标、左栏蓝色圆底 `G` 徽标与紧凑双列项目卡，并隐藏仅属宇宙首页的巨幅星球首屏。
- **代码块双主题高亮**：在 `web/astro.config.mjs` 中配置 Shiki `themes: { light: 'github-light', dark: cosmosShikiTheme }` 与 `defaultColor: false`。`cosmos` 下采用纯灰阶明度与字重区分语法层次，`paper` 下保持原版 `github-light`。
- **真实内容图片保护**：正文中的架构图、项目封面与截图（`.view-prose img`）不施加 `grayscale` 滤镜，完整保留原始色彩信息。

### 1.3 品牌素材与运行成本
| 素材路径 | 来源与用途 | 实际体积 |
| --- | --- | --- |
| `web/public/assets/brand/guangyu-g-b.svg` | 包内已批准发光 G 星球矢量前景（顶栏小标、作者头像、首页前景、关于页标识说明） | 18 KB |
| `web/public/assets/brand/favicon-cosmos.svg` | 由 `guangyu-g-b.svg` 原几何路径加 `#030303` 圆角底板派生，用于宇宙模式标签图标 | 18 KB |
| `web/src/assets/brand/universe-background.webp` | 由 `universe-background.png` 原分辨率（1254×1254）经 `sharp` 导出的 WebP 衍生层，首页首屏与宽屏外缘星尘共用同一构建产物 URL，不重复下载 | 66 KB |
| `web/public/assets/brand/universe-background.png` | 原始提取银河背景母文件（完整保留存档，页面运行时不直接请求该 1.4 MB PNG） | 1.4 MB |
| `web/public/assets/brand/approved-b.webp` | 已批准品牌母图存档保留 | 117 KB |

- **阅读区抗干扰设计**：内页外缘淡星尘仅在 `>= 1180px` 宽屏通过 `body::before` 结合横向遮罩呈现，中央阅读列（`.wiki-main`）使用纯色 `#080808` 表面，确保无任何星点穿过正文、代码块或搜索结果；手机与平板内页不请求背景星云图（节省 66 KB 移动流量）。
- **按需加载**：全局图谱脚本 `GraphPage.*.js`（8.7 KB）与搜索脚本 `SearchPage.*.js`（4.0 KB）及 `explore.*.css`（11 KB）仅在访问 `/graph/` 或 `/search/` 时按需加载。

---

## 2. 改动文件清单

| 文件 | 改动摘要 |
| --- | --- |
| `web/astro.config.mjs` | 配置 Shiki `github-light` + 自定义纯灰阶 `cosmos-mono` 双主题高亮（`defaultColor: false`） |
| `web/src/styles/tokens/primitives.css` | 新增严格中性灰阶 `--palette-cosmos-*` 与原版 `--palette-paper-*` 基础色板，移除未使用的 Tokyo Night 蓝紫色值 |
| `web/src/styles/tokens/semantic.css` | 建立 `:root[data-theme="cosmos"]`（默认）与 `:root[data-theme="paper"]` 对称语义 token 层 |
| `web/src/styles/tokens/index.css` | 更新 token 分层契约注释为 `cosmos` / `paper` 双主题 |
| `web/src/layouts/WikiLayout.astro` | 接入 `data-theme="cosmos"` 默认属性、`<head>` 首屏防闪脚本、动态 favicon、宇宙 G 品牌标识、顶栏与移动菜单“宇宙/纸页”切换器、首页 `hero` 插槽 |
| `web/src/scripts/shell.ts` | 集成主题读取/切换/持久化、`storage` 与 `pageshow` 同步、Giscus 主题联动、`localStorage` 禁用容错及输入框内 `⌘K`/`Ctrl+K` 保护 |
| `web/src/components/layout/Discussion.astro` | 按当前 `cosmos`/`paper` 主题初始化 Giscus 评论深浅外观 |
| `web/src/pages/index.astro` | 新增仅 `cosmos` 显示的大幅发光 G 宇宙首屏（真实 HTML 标语与向下浏览锚点），共用单一优化版 WebP 星云资源 |
| `web/src/pages/404.astro` | 适配宇宙主题居中 404 页面（保留单 `<h1>`、“页面走丢了”标题、返回首页、搜索与四个常用栏目入口，兼容 `/openresource-wiki/` 子路径） |
| `web/src/pages/[...path].astro` | 在 `/about/` 右栏补充仅宇宙模式显示的“这个标识”说明卡，完整保留所有路由与真实作者内容 |
| `web/src/pages/search/index.astro` | 将右栏类型筛选样式迁移至统一语义变量并补充键盘操作提示 |
| `web/src/components/views/Reader.astro` | 作者缺省回退统一对齐 `SITE_CONFIG.author`（`Guangyu Hou`），保留已有代码复制与链接分享 |
| `web/src/components/explore/LocalGraph.astro` | 适配银白星座局部图谱（白色发光焦点环、银灰关联节点、实线引用/虚线关联、暗底描边文字），无关联时诚实展示空状态 |
| `web/src/components/explore/Relations.astro` | 反向链接与引用列表切换至语义变量，与图谱保持同一数据源 |
| `web/src/components/explore/graph-client.ts` | 优化窄屏（`< 500px`）节点标签碰撞盒宽度估算，避免手机图谱相邻中文标签擦碰 |
| `web/src/components/explore/explore.css` | 适配宇宙搜索聚焦面板、灰阶高亮 `<mark>`、键盘焦点框，以及全局知识网络灰阶节点形状/空实心区分与响应式面板 |
| `web/src/styles/wiki.css` | 重构全站头部、三栏骨架、宽屏外缘星尘、1024px/768px/390px/320px 响应式收纳、移动导航抽屉与 `0s` `prefers-reduced-motion` 支持 |
| `web/src/styles/views.css` | 适配首页宇宙首屏、宋体标题与长文排版、章节延伸细线、列表/项目/想法/工具库/404 视图及双主题代码块样式 |
| `web/src/lib/__tests__/tokens.test.ts` | 验证 `cosmos`/`paper` 语义 token 对称完整性及 `--palette-cosmos-*` 纯中性灰阶（`R = G = B`）约束 |
| `web/src/lib/__tests__/styling-rules.test.ts` | 更新前景文字层级不塌陷检查至 `cosmos` vs `paper` |
| `web/src/lib/__tests__/ui.test.ts` | 补充默认 `data-theme="cosmos"`、防闪初始化脚本及“宇宙/纸页”中文控件断言 |
| `web/scripts/review-browser.mjs` | 默认输出至 `reports/cosmos/screenshots/`（保护 `reports/redesign/screenshots/`），新增宇宙灰阶纯净度审计、双主题切换持久化、`localStorage` 禁用容错、320px–1440px 全站点地图无溢出扫描及 24 张真实截图采集 |

---

## 3. 内容、路由与知识网络完整性核对

对照改造前基线快照（`reports/cosmos/baseline.json`）与生产构建校验（`python3 web/scripts/verify-output.py`）：

| 指标 | 改造前基线 (`90d9313`) | 改造后 (`design/cosmos-theme`) | 结果 |
| --- | --- | --- | --- |
| Markdown 源文件总数 | 66（文章 12 / 项目 4 / 想法 9 / 工具 15 / 页面 26） | 66（文章 12 / 项目 4 / 想法 9 / 工具 15 / 页面 26） | 完全一致（未增删或篡改任何真实内容与日期） |
| 静态生成 HTML 文档 | 69（含 `/404.html` 与 `/404/index.html`） | 69 | 完全一致 |
| Sitemap 公开 URL 数 | 67 | 67 | 完全一致 |
| 静态搜索索引记录数 | 65 | 65 | 完全一致 |
| 知识图谱公开节点 / 边 | 42 个节点 / 8 条真实关联边 | 42 个节点 / 8 条真实关联边 | 完全一致（无虚构节点或随机连线） |
| 历史附件 SHA-256 校验 | 43 / 43 通过 | 43 / 43 通过 | 完全一致 |
| 旧版 URL 与锚点兼容 | 427 个历史锚点全部可达 | 427 个历史锚点全部可达 | 完全一致 |
| RSS / JSON Feed 校验 | 5 份订阅源（共 60 条目校验） | 5 份订阅源（共 60 条目校验） | 完全一致 |
| 未解析内部链接（`unresolved`） | **0** | **0** | 零失效内链 |

---

## 4. 与参考设计图的有意差异说明

1. **真实内容与最新作者身份优先**：设计图中的“Gary Hou”、虚构日期、示例段落及虚构的密集星座连线均为排版示意；实际站点严格使用仓库真实数据与最新提交 `90d9313` 中的作者信息 **`Guangyu Hou`（侯光宇）**、真实 12 篇文章、4 个项目、9 条想法、15 项工具及 42 节点 / 8 边的真实引用关系（独立节点在全局图谱底部诚实归入“独立条目 · 28”矩阵，无关联详情页展示真实空状态）。
2. **保留公开路由命名**：导航显示“文章”，实际路径继续保持已发布的 `/openresource-wiki/blog/`，未按个别示意图改名为 `/articles/`，确保所有外部链接与历史书签零破坏。
3. **独立静态搜索路由与聚焦面板融合**：`10-desktop-search.png` 呈现暗色聚焦搜索面板气质；实现时在 `/openresource-wiki/search/` 上采用同款暗色高对比聚焦面板与键盘操作体验，同时完整保留独立 URL 参数同步（`?q=&type=`）、脚本加载前抢先输入保护、按 `Esc` 返回原阅读页并归还焦点的既有可靠机制，无 JavaScript 时亦有清晰退路。
4. **顶栏常驻直达“宇宙 / 纸页”分段开关**：相比部分示意图中需二次点击展开的“外观”图标，桌面与平板顶栏直接呈现紧凑清晰的 `宇宙 | 纸页` 中文双态按钮，一次点击或键盘聚焦即可切换并即时看到当前主题状态。

---

## 5. 本地构建、预览与验收命令

在仓库根目录 `/Users/mac/Documents/GitHub/openresource-wiki` 下执行：

```bash
# 1. 安装锁定依赖
make install

# 2. 类型检查 + 生产构建 + Vitest 单测（43 项）+ 静态产物与历史 URL 校验
make lint

# 3. 启动模拟 GitHub Pages 子路径与自定义 404 的本地生产预览服务器
python3 web/scripts/preview-pages.py --host 127.0.0.1 --port 4322
```

- **本地生产预览地址**：`http://127.0.0.1:4322/openresource-wiki/`
- **开发热更新预览（可选）**：`make serve PORT=4321`（访问 `http://127.0.0.1:4321/openresource-wiki/`）
- **运行 Playwright 真实浏览器回归与截图生成**（需先启动 4322 生产预览）：
  ```bash
  cd web
  WIKI_PREVIEW=http://127.0.0.1:4322/openresource-wiki/ npx --yes --package=node@24.15.0 --package=pnpm@12.22.0 -- pnpm review:browser
  ```

---

## 6. 已知边界与未执行项声明

- **远端推送与线上部署（未执行 — 按指令保留在本地）**：按用户要求，本轮仅完成本地代码实现、生产构建与真实浏览器验收，**未执行** `git push` 或 `make deploy`。
- **GitHub Pages 线上边缘行为说明**：本地通过 `web/scripts/preview-pages.py` 完整验证了 `/openresource-wiki/` 子路径挂载、无尾斜杠目录 `301` 重定向（保留查询参数）及未知路径返回 HTTP `404` 与自定义 `404.html` 内容；线上 GitHub Pages CDN 缓存刷新需待后续用户授权推送并触发 `.github/workflows/deploy.yml` 后生效。
