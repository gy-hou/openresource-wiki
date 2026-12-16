/**
 * Authoritative Chinese -> English translations for sitewide navigation, categories,
 * project statuses, topic tags, and shared interface copy.
 */

export const NAVIGATION_EN: Record<string, string> = {
  home: 'Home',
  article: 'Articles',
  project: 'Projects',
  idea: 'Ideas',
  tool: 'Toolbox',
  about: 'About',
};

export const TYPE_LABELS_EN: Record<string, string> = {
  article: 'Article',
  project: 'Project',
  idea: 'Idea',
  tool: 'Tool',
  page: 'Section',
};

export const SECTION_LABELS_EN: Record<string, string> = {
  article: 'Articles',
  project: 'Projects',
  idea: 'Ideas',
  tool: 'Toolbox',
};

export const CATEGORY_EN: Record<string, string> = {
  'AI 工具': 'AI Tools',
  'AI 工程': 'AI Engineering',
  'AI 平台': 'AI Platforms',
  'AI 观察': 'AI Insights',
  '学术 & 研究': 'Research & Academia',
  '工作流': 'Workflows',
  '开发工具': 'Dev Tools',
  '开源 & 社区': 'Open Source & Community',
  '技能': 'Skills',
  '提示词': 'Prompts',
  '热点解读': 'Tech Commentary',
  '科技': 'Tech',
  '金融 & Fintech': 'Finance & FinTech',
  '项目': 'Projects',
};

export const STATUS_EN: Record<string, string> = {
  '活跃': 'Active',
  '开发中': 'In Development',
};

export const TAG_EN: Record<string, string> = {
  'AI 创业': 'AI Startups',
  'AI模型': 'AI Models',
  '产业趋势': 'Industry Trends',
  '写作': 'Writing',
  '出海': 'Global Expansion',
  '合规': 'Compliance',
  '学术 & 研究': 'Research & Academia',
  '对比': 'Comparison',
  '小红书': 'Xiaohongshu',
  '工作流': 'Workflows',
  '工具': 'Tools',
  '开源': 'Open Source',
  '开源 & 社区': 'Open Source & Community',
  '微信': 'WeChat',
  '效率': 'Productivity',
  '教程': 'Tutorial',
  '模板': 'Templates',
  '泡沫讨论': 'Hype & Bubble',
  '浏览器': 'Browser',
  '监管边界': 'Regulation',
  '知识库': 'Knowledge Base',
  '研究': 'Research',
  '科技': 'Tech',
  '编程': 'Programming',
  '自动化': 'Automation',
  '论文': 'Papers',
  '路线图': 'Roadmap',
  '金融 & Fintech': 'Finance & FinTech',
  '长期记忆': 'Long-Term Memory',
  '项目': 'Projects',
  '验收': 'Verification',
  '验收机制': 'Verification',
};

export function translateCategory(value?: string): string {
  if (!value) return '';
  return CATEGORY_EN[value] ?? STATUS_EN[value] ?? TAG_EN[value] ?? value;
}

export function translateStatus(value?: string): string {
  if (!value) return '';
  return STATUS_EN[value] ?? value;
}

export function translateTag(tag: string): string {
  return TAG_EN[tag] ?? CATEGORY_EN[tag] ?? tag;
}

export function isSameTerm(zh: string, en: string): boolean {
  return zh.trim().toLowerCase() === en.trim().toLowerCase();
}

export function formatDateEn(dateStr: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return dateStr;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(m[2]) - 1;
  return `${months[monthIdx] ?? m[2]} ${Number(m[3])}, ${m[1]}`;
}
