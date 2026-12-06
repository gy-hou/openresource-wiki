import {origin} from './address.mjs';
export const SITE_CONFIG = {
  title: 'Open Resource Wiki',
  description: '记录我做过的项目、正在思考的问题，以及值得分享的工具和经验。',
  author: 'Guangyu Hou',
  url: origin,
  timeZone: 'Australia/Sydney' as string,
};

export const navigation = [
  ['home', '首页', '/'], ['article', '文章', '/blog/'], ['project', '项目', '/projects/'],
  ['idea', '想法', '/ideas/'], ['tool', '工具库', '/toolbox/'], ['about', '关于', '/about/'],
] as const;
