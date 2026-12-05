# 内容迁移记录

迁移基线为 `fbfa41a9158f5efcc1e8035ddcd7a28b9acf54f5`。在独立工作树按原配置重新运行 `mkdocs build --strict`，用实际输出的 sitemap、文章编辑链接、标题和目录锚点复核 `docs/`。严格构建成功。原导航遗漏的提示词子栏目、技能模板目录与标签页均已纳入台账。

| 口径 | 结果 |
| --- | ---: |
| 旧公开 Markdown 源文件 | 51 |
| 由 MkDocs 生成的年份及分类页 | 6 |
| 旧 sitemap 页面 | 57 |
| 旧想法栏目拆出的独立详情 | 9 |
| 新内容集合记录 | 66 |
| 新记录按类型 | 12 篇文章、4 个项目、9 条想法、15 个工具、26 个栏目或资料页 |
| 原配置排除的非公开 Markdown | 5 个作者模板、1 份旧聊天助手索引 |
| 旧图片目录保留原路径与字节 | 43 个文件，含 39 张内容或界面图片、3 个旧图片规格说明和 1 个未引用的透明像素 |
| 没有迁移去向的公开正文 | 0 |

所有 57 个旧页面 URL 原址继续提供内容。9 条想法原来在 `ideas/index.md` 的 4 个标签页内，带有完整观察、判断和实践链接，迁移后拥有独立详情。旧 `/ideas/#_1` 等书签可找到相应详情的同名章节，4 个原标签页选择器也保留定位点。相对路径、混合大小写的 `/prompts/work/Verifier-skill/` 与自动生成的中文博客 slug 都按实际地址保留。旧文章列表有少量重复的标题 ID，兼容目标采用原浏览器会找到的第一个条目。

[逐项来源与去向](content-inventory.csv) · [页面、资源、哈希与锚点映射](route-map.json)

## 正文处理

- 原稿集中迁至 `web/src/content/wiki/`，正文用 Markdown 编辑。旧 `!!!` 提示框变为有标题的提示，`???`、多标签示例变为原生可展开区域，所有变体均可访问和复制。仓库没有实际的 snippets 导入、数学公式或脚注定义。新构建无需导入 MkDocs。
- 将小红书原帖卡片、GitHub 仓库卡片和封面宏展开为可读的来源、链接或本地图片。宏内的两段项目 Prompt 和一段统一测试 Prompt 转为可复制的代码块。迁移保护代码块内部文字，包括示例中的 HTML 注释、Wiki 链接样式及占位输入。
- Markdown 表格、层级标题、任务清单、作者自述、引用及原项目进度均按原稿保留。项目状态来自旧项目目录卡片，反映作者记录的阶段。涉及 MkDocs、聊天可用性等历史描述仍保留在项目记录中，当前功能状态见交接文档。
- 12 个发布日期均来自文章 frontmatter。路线图有作者写于页尾的更新日期 2026-04-07。其余 53 个集合记录省略日期。原博客作者字段为 `gy-hou`，关于页保留原作者自述中的 Lucas。新版外壳遵循任务书的 Gary Hou 署名。
- 已发布的《2026 年 AI 模型格局》《Claude Code 进阶使用技巧》《DeepSeek API 完全使用指南》确有原作者标注的占位分析或说明。迁移保留原措辞，避免自行补全评测或数据。提示词原稿仅有内部注释的效果示例章节保留书签，省去空标题。
- 纠正旧静态 Markdown 在 OpenClaw 项目页的目录相对地址、想法条目中包含空格的文章路径、栏目卡片的无效中文锚点。旧导航卡片改为正文链接和用途摘要，原首页精选、订阅入口状态、小红书联系入口与资料均有去向。

## 来源入口核验

以下为审阅当日匿名访问结果，不需要账号或提交用户数据。

| 来源 | 结果和处理 |
| --- | --- |
| Buttondown 原用户名 `gy-hou` | 公开主页、归档和原 `/api/emails/embed-subscribe/gy-hou` 均返回 HTTP 404。旧首页的 `#newsletter` 说明情况并给出 RSS，撤下邮箱输入框。未尝试订阅。 |
| 小红书旧主页短链 | 返回 HTTP 200 并跳转到 Rednote 的作者主页，保留原分享地址。保留首页原有关注与收藏数时标明为历史记录。 |
| GitHub Issues、Discussions、学术主页 | 三个入口均返回 HTTP 200。关于页可直接前往 Discussions，不再声称本站每一页都嵌入评论框。 |
| `gy-hou/openclaw` | GitHub 匿名访问返回 HTTP 404。原文章保留源仓库名称并标明当前访问情况。 |
| `gy-hou/trendr` | GitHub 匿名访问返回 HTTP 200。 |
| `gy-hou/chatgpt-advanced-prompts` | 旧地址经 GitHub 跳转至 `gy-hou/karp-wiki` 并返回 HTTP 200。保留原项目记录及其来源 URL。 |
| DeepSeek 文档、Chatbox、Claude Code 文档 | 旧 DeepSeek 文档地址返回 HTTP 403，已换为可访问的官方 API 文档首页。Chatbox 和原 Claude Code 文档地址正常跳转，均返回 HTTP 200。 |

## 复现迁移与核对

正常写作直接改 `web/src/content/wiki/`。下列命令用于切站前核对旧站增量或重现迁移快照。目标是一个新目录，避免重跑覆盖后续作者编辑。需要原站 `requirements.txt` 的 Python 环境，Node 构建本身无需 Python 依赖。

```bash
# 独立工作树根目录。激活安装了原 requirements.txt 的 Python 环境
ORW_OLD_BUILD=$(mktemp -d)
ORW_NEW_SNAPSHOT=$(mktemp -d)
python -m mkdocs build --strict --site-dir "$ORW_OLD_BUILD"
python scripts/redesign/migrate.py --legacy-site "$ORW_OLD_BUILD" --output "$ORW_NEW_SNAPSHOT"
git diff --no-index web/src/content/wiki "$ORW_NEW_SNAPSHOT/web/src/content/wiki"

# 在同一基线构建 Astro 之后，比对实际旧、新 HTML 和资产哈希
python scripts/redesign/audit_migration.py --legacy-site "$ORW_OLD_BUILD" --dist web/dist
```

审计脚本逐页核对原章节、代码行和标签页定位点，逐项比较静态输出中的段落、代码块、提示词、表格单元格、作者正文外链和图片哈希。MkDocs 与 Shiki 对空白行缩进的处理有差异，比较代码时只忽略全空行上的空格。段落比较保留中英文与数字，忽略 Markdown 解析器对原项目符号及排版标点的差异。新站自有的搜索、图谱和订阅输出另由生产验收覆盖。

## 实测结果

用本地生产构建的 `web/dist/` 执行上述 HTML 审计，退出码为 0。共检查 66 个集合页面、57 个旧 sitemap URL、1,315 个旧位置标记（含代码行和标签页）、48 个代码／Prompt 块、424 个表格单元格、638 段正文或列表内容、31 个逐页统计的外部来源链接，以及 43 个资源文件哈希。上述检查均通过。原作者将读者引至页末评论框的一句话已按现有 Discussions 入口更新，旧 404 与目录页的导览文字按新模板另行核对。

在新的临时目录完整重跑导入，66 份 Markdown、CSV 台账及 JSON URL 映射逐字节相同，43 个资源的 SHA-256 再次全部匹配。
