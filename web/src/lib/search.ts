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
export function searchWiki(documents: SearchDoc[], query: string, type = '') {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const hits = [];
  for (const item of documents) {
    if (type && type !== item.type) continue;
    const fields = [
      item.title,
      [...item.tags, item.category, typeLabels[item.type]].filter(Boolean).join(' '),
      item.summary,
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
    const text = (
      terms.some((t) => fields[2].includes(t)) || !terms.some((t) => fields[3].includes(t))
        ? item.summary || item.text
        : item.text
    ).normalize('NFKC');
    const offsets = terms.map((term) => text.toLowerCase().indexOf(term)).filter((i) => i >= 0);
    const start = Math.max(0, (offsets.length ? Math.min(...offsets) : 0) - 22);
    const excerpt =
      (start ? '…' : '') + text.slice(start, start + 136) + (start + 136 < text.length ? '…' : '');
    hits.push({ item, score, excerpt });
  }
  return hits.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'zh-Hans'));
}
