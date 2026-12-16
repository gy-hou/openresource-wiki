import { TYPE_LABELS_EN, translateCategory, translateTag } from '../config/i18n';
import { typeLabels, type SearchDoc } from './network-model';

const fold = (text: string) => text.normalize('NFKC').toLowerCase();
export function searchTerms(query: string) {
  return [
    ...new Set(
      (fold(query).match(/[\p{L}\p{N}]+/gu) ?? []).flatMap((word) =>
        word.split(/([\p{Script=Han}]+)/u).filter(Boolean),
      ),
    ),
  ];
}
export function searchWiki(documents: SearchDoc[], query: string, type = '', lang?: 'en' | 'zh') {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const hits = [];
  for (const item of documents) {
    if (type && type !== item.type) continue;
    const combinedSummary = [item.summary, item.summaryEn].filter(Boolean).join(' · ');
    const preferredSummary =
      lang === 'en'
        ? item.summaryEn || item.summary
        : lang === 'zh'
          ? item.summary || item.summaryEn || ''
          : combinedSummary;
    const fields = [
      [item.title, item.titleEn].filter(Boolean).join(' '),
      [
        ...item.tags,
        ...item.tags.map(translateTag),
        item.category,
        translateCategory(item.category),
        typeLabels[item.type],
        TYPE_LABELS_EN[item.type],
      ]
        .filter(Boolean)
        .join(' '),
      combinedSummary,
      item.text,
    ].map(fold);
    let score = 0;
    for (const term of terms) {
      const index = fields.findIndex((field) => field.includes(term));
      if (index < 0) {
        score = -1;
        break;
      }
      score += [12, 7, 4, 1][index];
    }
    if (score < 0) continue;
    if (fields[0].includes(fold(query.trim()))) score += 8;
    const summaryForExcerpt =
      lang && terms.some((t) => fold(preferredSummary).includes(t)) ? preferredSummary : combinedSummary;
    const text = (
      terms.some((t) => fields[2].includes(t))
        ? summaryForExcerpt || item.text
        : !terms.some((t) => fields[3].includes(t))
          ? preferredSummary || item.text
          : item.text
    ).normalize('NFKC');
    const offsets = terms.map((term) => text.toLowerCase().indexOf(term)).filter((i) => i >= 0);
    const start = Math.max(0, (offsets.length ? Math.min(...offsets) : 0) - 22);
    const excerpt =
      (start ? '…' : '') + text.slice(start, start + 148) + (start + 148 < text.length ? '…' : '');
    hits.push({ item, score, excerpt });
  }
  return hits.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'zh-Hans'));
}
