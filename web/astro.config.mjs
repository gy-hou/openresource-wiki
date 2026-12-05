import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeMathjax from 'rehype-mathjax';
import rehypeWrapTables from './plugins/rehype/wrap-tables';
import legacyHeadings from './plugins/legacy-headings.mjs';

import {origin, mount} from './src/config/address.mjs';
import publishedPaths from './plugins/published-paths.mjs';
import finishPages from './plugins/finish-pages.mjs';

export default defineConfig({
  site: origin,
  base: mount,
  trailingSlash: 'always',
  output: 'static',
  integrations: [finishPages()],
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {theme: 'github-light'},
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkMath, remarkGfm],
      rehypePlugins: [legacyHeadings, publishedPaths, rehypeWrapTables, rehypeMathjax],
    }),
  },
});
