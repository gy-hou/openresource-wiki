# Open Resource Wiki

Gary Hou 的中文个人博客，记录做过的项目、正在思考的问题，以及值得分享的工具和经验。[访问网站](https://gy-hou.github.io/openresource-wiki/)

读者可以按[文章](https://gy-hou.github.io/openresource-wiki/blog/)、[项目](https://gy-hou.github.io/openresource-wiki/projects/)、[想法](https://gy-hou.github.io/openresource-wiki/ideas/)和[工具库](https://gy-hou.github.io/openresource-wiki/toolbox/)浏览，也可以用中文搜索标题和正文。知识网络展示公开内容之间的站内引用与作者标注的关联。[搜索内容](https://gy-hou.github.io/openresource-wiki/search/) · [浏览知识网络](https://gy-hou.github.io/openresource-wiki/graph/)

## 本地开发

在仓库根目录使用 Make 与 npm 即可启动。Makefile 通过 npx 调用已验证的 Node.js 24.15.0 和 pnpm 12.22.0。依赖与版本约束见 [web/package.json](web/package.json)。

```bash
make install
make serve
```

打开[本地开发站](http://127.0.0.1:4321/openresource-wiki/)。修改 Markdown 后，开发服务器会重新生成对应页面。用 `make serve PORT=4331` 可指定起始端口，实际地址以终端输出为准。

## 检查生产版本

在仓库根目录运行 `make build` 可生成静态站点。`make lint` 同时执行构建、单元测试和产物验证，检查内部链接、静态资源、旧 URL 与公开索引。生产预览使用 Python 3。

```bash
make lint
python3 web/scripts/preview-pages.py --host 127.0.0.1 --port 4322
```

打开[生产预览](http://127.0.0.1:4322/openresource-wiki/)。预览服务器在与 GitHub Pages 相同的 `/openresource-wiki/` 子路径提供静态文件。

## 写作与维护

在根目录运行 `make new-post TITLE="文章标题"` 可以创建文章草稿。文章、项目、想法、工具和栏目页都在 [web/src/content/wiki/](web/src/content/wiki/)。新稿的字段、图片位置、正文引用及提交流程见[贡献指南](CONTRIBUTING.md)。

维护者运行 `make deploy` 会通过 GitHub CLI 请求发布远端 `main` 的版本，发布进度可在 [GitHub Actions](https://github.com/gy-hou/openresource-wiki/actions/workflows/deploy.yml) 查看。

原 MkDocs 源稿保留在 [docs/](docs/)，可用于追溯迁移。改版时记录了旧地址和资源的去向，也保存了生产验收与发布回退说明。[旧新 URL 对照](reports/redesign/route-map.json) · [验收记录](reports/redesign/VALIDATION.md) · [发布与回退](reports/redesign/DEPLOY_AND_ROLLBACK.md)

## 许可

本站内容采用 [CC BY-SA 4.0](LICENSE)，代码采用 MIT 许可。Astro 阅读界面基于 Chapter 主题，主题的 MIT 许可及版权声明见 [web/LICENSE](web/LICENSE)。
