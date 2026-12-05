// Abfuhrtermine aus src/data/muell.json (geschrieben von scripts/import-muell.mjs).
import daten from './muell.json';
import type { Lang } from '../i18n';

export type Art = 'rest' | 'bio' | 'papier' | 'gelb' | 'schadstoff' | 'sonst';
export interface Termin { datum: string; art: Art; zeit?: string }

export const stand = daten.stand;
export const quelle = daten.quelle;
export const termine = daten.termine as Record<'oberdorf' | 'unterdorf', Termin[]>;

// Farben wie die Tonnen. Texte je Sprache.
export const arten: Record<Art, { farbe: string; de: string; en: string }> = {
  rest: { farbe: '#3b3f42', de: 'Restmüll', en: 'Residual waste' },
  bio: { farbe: '#7a4b22', de: 'Biotonne', en: 'Organic waste' },
  papier: { farbe: '#1f5fa8', de: 'Papier', en: 'Paper' },
  gelb: { farbe: '#e2b100', de: 'Gelbe Tonne', en: 'Yellow bin (packaging)' },
  schadstoff: { farbe: '#b3261e', de: 'Schadstoffmobil', en: 'Hazardous waste collection' },
  sonst: { farbe: '#6b7a72', de: 'Sonstiges', en: 'Other' },
};
export const artText = (a: Art, lang: Lang) => arten[a][lang];

const abfuhr = (l: Termin[]) => l.filter((t) => t.art !== 'schadstoff');
// Ober- und Unterdorf haben derzeit dieselben Abfuhrtage. Weichen sie ab, zeigt die Seite beide.
export const gleich = JSON.stringify(abfuhr(termine.oberdorf)) === JSON.stringify(abfuhr(termine.unterdorf));
