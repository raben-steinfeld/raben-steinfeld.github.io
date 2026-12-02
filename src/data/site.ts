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
  amt: { name: 'Amt Crivitz', url: 'https://www.amt-crivitz.de' },
};

// Die sechs Bereiche. Reihenfolge = Navigation. Bilder: Altseite, © Stefan Sturm, nur Vorschau bis Rechte geklärt.
export const bereiche = [
  { slug: 'aktuelles', label: 'Aktuelles', icon: '◷', bild: '/fotos/start2.jpg',
    intro: 'Meldungen und Termine aus dem Dorf.' },
  { slug: 'dorfleben', label: 'Dorfleben', icon: '♣', bild: '/fotos/start1.jpg',
    intro: 'Vereine, Feuerwehr, Freizeit und Kultur. Wer hier mitmacht und wie man dazukommt.' },
  { slug: 'entdecken', label: 'Entdecken', icon: '✦', bild: '/fotos/start4.jpg',
    intro: 'Jagdschloss, Gestütswärterhäuser, 34 uralte Eichen und viel Natur zwischen zwei Seen.' },
  { slug: 'zu-gast', label: 'Zu Gast', icon: '⌂', bild: '/fotos/start7.jpg',
    intro: 'Übernachten, essen, ankommen. Und was sich in der Nähe lohnt.' },
  { slug: 'buergerinfo', label: 'Bürgerinfo', icon: 'ℹ', bild: '',
    intro: 'Müllplan, Busfahrplan, Verwaltung, Notrufe. Alles, was man im Alltag braucht.' },
  { slug: 'gewerbe', label: 'Gewerbe', icon: '⚒', bild: '',
    intro: 'Betriebe und Dienstleister aus Raben Steinfeld.' },
] as const;
export type BereichSlug = (typeof bereiche)[number]['slug'];
export const bereich = (slug: string) => bereiche.find((b) => b.slug === slug)!;

// Bürgerservice: schneller Einstieg aus der Navigation (Desktop-Menü, mobil Tab „Service“).
export const service = [
  { label: 'Müllplan', href: '/buergerinfo/muellplan/', icon: '♻' },
  { label: 'Busfahrplan', href: '/buergerinfo/busfahrplan/', icon: '⇄' },
  { label: 'Notrufe', href: '/buergerinfo/notrufe/', icon: '✚' },
  { label: 'Baustellen & Sperrungen', href: '/buergerinfo/verkehr/', icon: '⚠' },
  { label: 'Verwaltung & Amt', href: '/buergerinfo/verwaltung/', icon: '⚑' },
  { label: 'Kita & Schule', href: '/buergerinfo/kita-schule/', icon: '✎' },
  { label: 'Gesundheit', href: '/buergerinfo/gesundheit/', icon: '♥' },
  { label: 'Feuerwehr', href: '/dorfleben/feuerwehr/', icon: '▲' },
];

export const notrufe = [
  { label: 'Feuerwehr & Rettung', nr: '112' },
  { label: 'Polizei', nr: '110' },
  { label: 'Ärztlicher Bereitschaftsdienst', nr: '116117' },
];

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  d.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin', ...opts });

// Fotos mit ungeklärten Rechten liegen nur lokal in public/fotos/ (gitignored).
// Fehlt eine Datei, zeigt die Seite Farbfläche statt kaputtem Bild.
import { existsSync } from 'node:fs';
export const foto = (p?: string) => (p && existsSync(`public${p}`) ? p : undefined);
