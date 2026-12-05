.PHONY: help install serve build clean lint new-post deploy

PORT ?= 4321
PNPM ?= npx --yes --package=node@24.15.0 --package=pnpm@12.22.0 -- pnpm
# Pass the title as data even when it contains quotes or a dollar sign.
override TITLE := $(value TITLE)
export TITLE

help: ## 显示可用命令
	@awk 'BEGIN {FS = ":.*## "}; /^[a-z-]+:.*## / {printf "%-12s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## 安装 Astro 锁定的依赖
	cd web && $(PNPM) install --frozen-lockfile

serve: ## 运行开发服务器（默认 4321，可指定 PORT）
	cd web && $(PNPM) dev --host 127.0.0.1 --port "$(PORT)"

build: ## 检查类型并构建 web/dist/
	cd web && $(PNPM) build

clean: ## 清理本地 Astro 构建产物与缓存
	rm -rf web/dist web/.astro

lint: build ## 运行测试并验证生产输出与旧地址
	cd web && $(PNPM) test
	cd web && $(PNPM) verify

new-post: ## 创建文章草稿，例如 make new-post TITLE="阅读笔记"
	cd web && node scripts/new-post.mjs

deploy: ## 通过 GitHub Actions 发布远端 main
	gh workflow run deploy.yml --ref main
