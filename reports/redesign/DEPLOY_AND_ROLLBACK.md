# 发布与回退

读者从 [Open Resource Wiki](https://gy-hou.github.io/openresource-wiki/) 访问本站。GitHub Pages 使用 GitHub Actions，发布源为 `main` 上的 Astro 项目。部署版本、结论和构建日志可在[发布记录](https://github.com/gy-hou/openresource-wiki/actions/workflows/deploy.yml)中查看。

## 正常发布

1. 按[贡献指南](../../CONTRIBUTING.md)编辑 Markdown。在 `web/` 运行 `pnpm install --frozen-lockfile && pnpm build && pnpm test && pnpm verify`。
2. 审阅后合入 `main`。GitHub Actions 会用锁定的 Node 和 pnpm 版本重新安装、构建、测试并检查站内引用，然后上传 `web/dist/` 并部署到 `github-pages` 环境。[发布工作流](../../.github/workflows/deploy.yml)
3. 需要重新部署当前 `main` 时，可以从仓库运行 `gh workflow run deploy.yml --ref main`。在发布记录中核对提交 SHA，等到 build 和 deploy 均成功，再检查公网。

| 公网路径（加上 `/openresource-wiki` 前缀） | 检查项 |
| --- | --- |
| `/`、`/projects/trendr/`、`/blog/claude-code-进阶使用技巧/` | 直接打开或刷新深层页面，核对页面、图片和样式 |
| `/ideas/#_4`、`/tags/#tag:路线图` | 从历史书签抵达相应内容 |
| `/search/?q=知识库`、`/graph/` | 输入中文、筛选节点、从结果进入详情并返回 |
| `/rss.xml`、`/feed_rss_created.xml`、`/sitemap.xml`、`/robots.txt` | 可读取，站内地址只有一个项目名前缀 |
| 不存在的深层地址 | 返回 HTTP 404，且可以通过自定义错误页回到首页 |

完整的历史 URL、资源及锚点见[迁移对照](route-map.json)。

## 回退

**回到上一个 Astro 版本。** 在修复分支用 `git revert` 撤销引起问题的提交，重新构建、审阅后合入 `main`。从 Actions 核对修复提交的部署结果，并复查受影响的公网地址。

**紧急恢复切换前的 MkDocs 站。** 切换前的源码与产物分别为 `fbfa41a9158f5efcc1e8035ddcd7a28b9acf54f5` 和 `8a2acb64add6f3bacd751d8edadf08d4d51da8da`。新版的 Actions 只上传静态产物，旧产物保存在 `gh-pages` 分支。

1. 核对 `git ls-remote origin refs/heads/gh-pages` 的结果与上述产物 SHA 一致。暂停合入发布改动，等待正在执行的部署结束。
2. 在仓库 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，再选择 `gh-pages` 和 `/ (root)`，保存。
3. 检查 Pages 部署状态、旧首页、文章深层 URL 和 RSS。需要回到新版时，先在本地验证修复，再将 Pages 来源切回 **GitHub Actions**，并从 `main` 手动运行发布工作流。
