// Verknüpft deutsche Einträge mit ihren englischen Fassungen (Feld `de` in seiten-en / news-en).
// Eine Übersetzung, deren `de` ins Leere zeigt, bricht den Build ab.
import { getCollection } from 'astro:content';

async function paare(de: 'seiten' | 'news', en: 'seitenEn' | 'newsEn') {
  const deIds = new Set((await getCollection(de)).map((e) => e.id));
  const enList = await getCollection(en);
  for (const e of enList) {
    if (!deIds.has(e.data.de)) throw new Error(`${en}/${e.id}: de: "${e.data.de}" gibt es in ${de}/ nicht`);
  }
  return {
    deZuEn: new Map(enList.map((e) => [e.data.de, e.id])),
    enZuDe: new Map(enList.map((e) => [e.id, e.data.de])),
  };
}
export const seitenPaare = () => paare('seiten', 'seitenEn');
export const newsPaare = () => paare('news', 'newsEn');
