// Globale Fakten der Seite an einer Stelle. Komponenten importieren von hier.
export const indexable = process.env.SITE_INDEX === '1';

const matomoUrl = process.env.MATOMO_URL;
const matomoSite = process.env.MATOMO_SITE_ID;
export const matomo = matomoUrl && matomoSite
  ? { url: matomoUrl.replace(/\/?$/, '/'), siteId: matomoSite }
  : undefined;

export const site = {
  name: 'Raben Steinfeld',
  claim: 'Am Schweriner See',
  url: 'https://www.raben-steinfeld.de',
  description: 'Das Dorf Raben Steinfeld am Schweriner See: Aktuelles, Termine, Vereine, Sehenswertes und Gemeinde.',
  // Ortsmitte für Karten (weißer Punkt mit Namen) und Routenlinks.
  dorf: { name: 'Raben Steinfeld', geo: [53.6005, 11.5025] as [number, number] },
  amt: { name: 'Amt Crivitz', url: 'https://www.amt-crivitz.de' },
};

// Die sechs Bereiche. Reihenfolge = Navigation. Schlüssel = deutscher Slug, Pfade je Sprache in src/i18n.ts.
export const bereiche = [
  { slug: 'aktuelles', icon: '◷', bild: '/fotos/start2.jpg',
    de: { label: 'Aktuelles', intro: 'Meldungen und Termine aus dem Dorf.' },
    en: { label: 'News', intro: 'News and events from the village.' } },
  { slug: 'dorfleben', icon: '♣', bild: '/fotos/start1.jpg',
    de: { label: 'Dorfleben', intro: 'Vereine, Feuerwehr, Freizeit und Kultur. Wer hier mitmacht und wie man dazukommt.' },
    en: { label: 'Village life', intro: 'Clubs, fire brigade, leisure and culture. Who takes part and how to join in.' } },
  { slug: 'entdecken', icon: '✦', bild: '/fotos/schloss1.jpg',
    de: { label: 'Entdecken', intro: 'Jagdschloss, Gestütswärterhäuser, 34 uralte Eichen und viel Natur zwischen zwei Seen.' },
    en: { label: 'Discover', intro: 'A hunting lodge, the stud keepers\' cottages, 34 ancient oaks and plenty of nature between two lakes.' } },
  { slug: 'zu-gast', icon: '⌂', bild: '/fotos/start7.jpg',
    de: { label: 'Zu Gast', intro: 'Übernachten, essen, ankommen.' },
    en: { label: 'Visit', intro: 'Where to stay, where to eat, how to get here.' } },
  { slug: 'buergerinfo', icon: 'ℹ', bild: '',
    de: { label: 'Bürgerinfo', intro: 'Müllplan, Busfahrplan, Verwaltung, Notrufe. Alles, was man im Alltag braucht.' },
    en: { label: 'Residents', intro: 'Waste collection, bus timetable, administration, emergency numbers. Everything for everyday life.' } },
  { slug: 'gewerbe', icon: '⚒', bild: '',
    de: { label: 'Gewerbe', intro: 'Betriebe und Dienstleister aus Raben Steinfeld.' },
    en: { label: 'Business', intro: 'Businesses and services in Raben Steinfeld.' } },
] as const;
export type BereichSlug = (typeof bereiche)[number]['slug'];
export const bereich = (slug: string) => bereiche.find((b) => b.slug === slug)!;

// Bürgerservice: schneller Einstieg aus der Navigation (Desktop-Menü, mobil Tab „Service“).
// seite = Dateiname in src/content/seiten/ (deutsche ID); die englische URL kommt aus der Übersetzung.
export const service = [
  { bereich: 'buergerinfo', seite: 'muellplan', icon: '♻', de: 'Müllplan', en: 'Waste collection' },
  { bereich: 'buergerinfo', seite: 'busfahrplan', icon: '⇄', de: 'Busfahrplan', en: 'Bus timetable' },
  { bereich: 'buergerinfo', seite: 'notrufe', icon: '✚', de: 'Notrufe', en: 'Emergency numbers' },
  { bereich: 'buergerinfo', seite: 'verkehr', icon: '⚠', de: 'Baustellen & Sperrungen', en: 'Roadworks & closures' },
  { bereich: 'buergerinfo', seite: 'verwaltung', icon: '⚑', de: 'Verwaltung & Amt', en: 'Administration' },
  { bereich: 'buergerinfo', seite: 'kita-schule', icon: '✎', de: 'Kita & Schule', en: 'Childcare & school' },
  { bereich: 'buergerinfo', seite: 'gesundheit', icon: '♥', de: 'Gesundheit', en: 'Health' },
  { bereich: 'dorfleben', seite: 'feuerwehr', icon: '▲', de: 'Feuerwehr', en: 'Fire brigade' },
] as const;

export const notrufe = [
  { label: 'Feuerwehr & Rettung', nr: '112' },
  { label: 'Polizei', nr: '110' },
  { label: 'Ärztlicher Bereitschaftsdienst', nr: '116117' },
];

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }, lang: 'de' | 'en' = 'de') =>
  d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'de-DE', { timeZone: 'Europe/Berlin', ...opts });

// Fotos mit ungeklärten Rechten liegen nur lokal in public/fotos/ (gitignored).
// Fehlt eine Datei, zeigt die Seite Farbfläche statt kaputtem Bild.
import { existsSync } from 'node:fs';
export const foto = (p?: string) => (p && existsSync(`public${p}`) ? p : undefined);
