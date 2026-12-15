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

/** Neutral grayscale Shiki theme for Cosmos mode (R = G = B across all syntax scopes). */
const cosmosShikiTheme = {
  name: 'cosmos-mono',
  type: 'dark',
  colors: {
    'editor.background': '#111111',
    'editor.foreground': '#e9e9e9',
  },
  settings: [
    { settings: { foreground: '#e9e9e9', background: '#111111' } },
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: '#858585', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control'],
      settings: { foreground: '#ffffff', fontStyle: 'bold' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'entity.name.tag', 'entity.name.type', 'entity.name.class'],
      settings: { foreground: '#f2f2f2' },
    },
    {
      scope: ['string', 'string.quoted', 'markup.inline.raw', 'string.regexp'],
      settings: { foreground: '#cccccc' },
    },
    {
      scope: ['constant', 'constant.numeric', 'constant.language', 'constant.character', 'support.constant'],
      settings: { foreground: '#b8b8b8' },
    },
    {
      scope: ['variable', 'variable.parameter', 'variable.other', 'entity.other.attribute-name', 'meta.property-name'],
      settings: { foreground: '#dcdcdc' },
    },
    {
      scope: ['punctuation', 'meta.brace', 'keyword.operator'],
      settings: { foreground: '#9e9e9e' },
    },
    {
      scope: ['markup.heading', 'entity.name.section'],
      settings: { foreground: '#ffffff', fontStyle: 'bold' },
    },
  ],
};

export default defineConfig({
  site: origin,
  base: mount,
  trailingSlash: 'always',
  output: 'static',
  integrations: [finishPages()],
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: cosmosShikiTheme,
      },
      defaultColor: false,
    },
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkMath, remarkGfm],
      rehypePlugins: [legacyHeadings, publishedPaths, rehypeWrapTables, rehypeMathjax],
    }),
  },
});
