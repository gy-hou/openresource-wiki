# 审阅后的发布与回退

## 当前线上基线

2026-12-06（悉尼）只读核对 GitHub Pages API、最新构建和线上 sitemap。项目地址为 `https://gy-hou.github.io/openresource-wiki/`，构建类型为 `legacy`，发布来源为 `gh-pages` 分支根目录，状态为 `built`。当时的已部署产物提交为 `8a2acb64add6f3bacd751d8edadf08d4d51da8da`，Pages 构建时间为 2026-04-28 03:48:43 UTC。源仓库 `main` 为 `fbfa41a9158f5efcc1e8035ddcd7a28b9acf54f5`。当前工作流 `.github/workflows/deploy.yml` 在 main 推送时执行 `mkdocs build --strict`、`mkdocs gh-deploy --force`。这次本地交付保留旧配置与分支。

## 切换前

1. 审阅本地截图与页面，特别是原“想法”的拆分、旧项目状态和外部服务处理。取得正式发布授权。
2. 重新读取线上基线与工作流。线上若已有更新，以最新版本建立单独保留记录。以下命令在独立工作树根目录运行。

   ```bash
   git fetch origin main gh-pages
   git rev-parse origin/main origin/gh-pages
   gh api repos/gy-hou/openresource-wiki/pages --jq '{build_type,source,status,html_url}'
   gh api repos/gy-hou/openresource-wiki/pages/builds/latest --jq '{commit,status,updated_at}'
   git diff --name-status fbfa41a origin/main -- docs main.py overrides mkdocs.yml .github/workflows
   ```

3. 若有新增或修改的旧稿，先在临时目录对新基线重做迁移，对比后并入 `web/src/content/wiki/`，处理两边都修改过的内容。复跑构建、测试、静态验证、浏览器验收并保留新的对照记录。迁移命令见 [迁移报告](MIGRATION.md)。
4. 让发布候选包含网站代码及同一批工作流调整。现有 `gh-pages` 保留作回退来源，避免两套部署流程同时写入。可以先从审阅分支运行无部署权限的构建检查。

## 授权后的 GitHub Actions 配置

在待发布分支**替换** `.github/workflows/deploy.yml`。下列文本仅存于本报告。运行环境使用项目验证过的 Node、pnpm、静态产物和站点前缀。仓库 Pages 设置中的 **Build and deployment → Source** 切到 **GitHub Actions**，随后合入审阅通过的改动或手动运行新工作流。[Astro 官方部署说明](https://docs.astro.build/en/guides/deploy/github/)

```yaml
name: Publish Open Resource Wiki
on:
  push:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: read
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: '24.15.0'
      - uses: actions/configure-pages@v6
      - name: Install pnpm
        run: npm install -g pnpm@12.22.0
      - name: Build and verify
        working-directory: web
        run: |
          pnpm install --frozen-lockfile
          pnpm build
          pnpm test
          pnpm verify
      - uses: actions/upload-pages-artifact@v5
        with:
          path: web/dist
  deploy:
    runs-on: ubuntu-latest
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Publish artifact
        id: deployment
        uses: actions/deploy-pages@v5
```

同批更新贡献入口与 PR 检查的路径为 `web/**`，将新站的写作入口写入根 README/CONTRIBUTING。正式切换之后以新 Markdown 为唯一编辑位置。首轮上线验证应重新打开真实公开域名（含浏览器刷新），至少核对下表以及全部旧 URL 台账。

| 线上路径（站点前缀后） | 验收 |
| --- | --- |
| `/`、`/projects/trendr/`、`/blog/claude-code-进阶使用技巧/` | 深层直接打开及尾斜杠可用，样式和 JS 同源加载 |
| `/ideas/#_4`、`/tags/#tag:路线图` | 能定位旧书签 |
| `/search/?q=知识库`、`/graph/` | 实际查询、筛选、打开一个真实详情 |
| `/rss.xml`、`/feed_rss_created.xml`、`/sitemap.xml`、`/robots.txt` | 可读取，条目 URL 只有一个站点前缀 |
| 未存在的深层地址 | 返回 HTTP 404，并能从错误页返回首页或搜索 |
| `/assets/images/projects/trendr.svg` | 返回旧资源，正文可见图片 |

## 回退

**紧急恢复读者访问。** 将 Settings → Pages 的 Source 选回 **Deploy from a branch**，选择记录的 `gh-pages` 和 `/ (root)`。新工作流发布的是 Pages artifact，旧产物分支仍在。先确认分支 HEAD 与切换时记录的提交一致，再切回。检查 Pages 状态、旧首页、旧文章深层 URL 与 RSS。

**恢复后续发布。** 另开修复分支，从切换前的源码提交取回旧工作流，通过审阅再合入：

```bash
git restore --source=fbfa41a9158f5efcc1e8035ddcd7a28b9acf54f5 -- .github/workflows/deploy.yml
git diff -- .github/workflows/deploy.yml
```

若切换时记录的线上源码已经更新，用当时记录的提交替代以上 SHA。需要重新生成 MkDocs 站时，在匹配旧源码的干净工作树安装 `requirements.txt` 并先运行 `mkdocs build --strict`。旧工作流可在之后的授权发布动作中重建 `gh-pages`。保留改版分支及迁移后的 Markdown，便于修复后重新发布。
