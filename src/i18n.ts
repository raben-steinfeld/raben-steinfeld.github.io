// Zweisprachig: Deutsch an der Wurzel (Standard), Englisch unter /en/ mit englischen Pfaden.
// Interne Schlüssel sind die deutschen Slugs. Hier steht, wie sie auf Englisch heißen, und alle festen Texte.
export type Lang = 'de' | 'en';

const pfade = {
  de: { aktuelles: 'aktuelles', dorfleben: 'dorfleben', entdecken: 'entdecken', 'zu-gast': 'zu-gast', buergerinfo: 'buergerinfo', gewerbe: 'gewerbe', impressum: 'impressum', datenschutz: 'datenschutz' },
  en: { aktuelles: 'news', dorfleben: 'village-life', entdecken: 'discover', 'zu-gast': 'visit', buergerinfo: 'residents', gewerbe: 'business', impressum: 'legal-notice', datenschutz: 'privacy' },
} as const;
export type Pfad = keyof typeof pfade.de;

export const other = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');
export const home = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const url = (lang: Lang, key: Pfad, slug?: string) =>
  `${lang === 'en' ? '/en' : ''}/${pfade[lang][key]}/${slug ? `${slug}/` : ''}`;
// Kartenseite: eigener Navigationspunkt, kein Bereich mit Unterseiten.
export const karteUrl = (lang: Lang) => (lang === 'en' ? '/en/map/' : '/karte/');
export const pfadEn = (key: Pfad) => pfade.en[key];
export const keyFromEn = (p: string) => (Object.keys(pfade.en) as Pfad[]).find((k) => pfade.en[k] === p)!;

// Englischer Text eines Datenfelds, sonst der deutsche (Namen bleiben meist deutsch).
export const tx = (lang: Lang, d: any, feld: string) => (lang === 'en' ? d.en?.[feld] ?? d[feld] : d[feld]);

export const ui = {
  de: {
    locale: 'de-DE',
    claim: 'Am Schweriner See',
    description: 'Das Dorf Raben Steinfeld am Schweriner See: Aktuelles, Termine, Vereine, Sehenswertes und Gemeinde.',
    mainNav: 'Hauptnavigation', quickNav: 'Schnellnavigation', areas: 'Bereiche', legalNav: 'Rechtliches',
    service: 'Bürgerservice', serviceTab: 'Service', allService: 'Alle Bürgerinfos', more: 'Mehr', start: 'Start',
    emergency: 'Notrufe', emergencyShort: 'Notrufe', map: 'Karte', mapTitle: 'Karte von Raben Steinfeld', mapIntro: 'Alle Orte auf einen Blick: Sehenswertes, Essen, Übernachten, Ausflugsziele und Betriebe. Antippen öffnet die Seite.', mapAll: 'Große Karte mit allen Orten →', install: 'Als App installieren', installIos: 'In Safari unten auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.', installMac: 'In Safari im Menü „Ablage“ auf „Zum Dock hinzufügen“ klicken.', installOther: 'Im Browser-Menü „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.', switchTo: 'English version', switchShort: 'EN',
    municipality: 'Gemeinde im', district: 'Landkreis Ludwigslust-Parchim', photos: 'Fotos: © Stefan Sturm', siteBy: 'Website: © Welf Wustlich',
    legal: 'Impressum', privacy: 'Datenschutz',
    photo: 'Foto', call: 'Anrufen', route: 'Route', website: 'Website', email: 'E-Mail', inVillage: 'im Ort', nearby: 'in der Nähe',
    allDay: 'ganztägig', oclock: ' Uhr', organiser: 'Veranstalter', noEvents: 'Keine Termine eingetragen.',
    textMissing: 'Text fehlt', contentFollows: 'Inhalt folgt', draft: 'Entwurf, wird geprüft',
    status: { fehlt: 'fehlt', entwurf: 'entwurf', fertig: '' },
  },
  en: {
    locale: 'en-GB',
    claim: 'On Lake Schwerin',
    description: 'Raben Steinfeld, a village on Lake Schwerin: news, events, clubs, sights and local services.',
    mainNav: 'Main navigation', quickNav: 'Quick navigation', areas: 'Sections', legalNav: 'Legal',
    service: 'Residents', serviceTab: 'Service', allService: 'All resident services', more: 'More', start: 'Home',
    emergency: 'Emergency numbers', emergencyShort: 'Emergency', map: 'Map', mapTitle: 'Map of Raben Steinfeld', mapIntro: 'All places at a glance: sights, food, places to stay, day trips and businesses. Tap a point to open its page.', mapAll: 'Full map with all places →', install: 'Install as app', installIos: 'In Safari, tap “Share”, then “Add to Home Screen”.', installMac: 'In Safari, choose “File” → “Add to Dock”.', installOther: 'In your browser menu, choose “Install app” or “Add to Home screen”.', switchTo: 'Deutsche Version', switchShort: 'DE',
    municipality: 'Municipality in the', district: 'District of Ludwigslust-Parchim', photos: 'Photos: © Stefan Sturm', siteBy: 'Website: © Welf Wustlich',
    legal: 'Legal notice', privacy: 'Privacy',
    photo: 'Photo', call: 'Call', route: 'Directions', website: 'Website', email: 'Email', inVillage: 'in the village', nearby: 'nearby',
    allDay: 'all day', oclock: '', organiser: 'Organiser', noEvents: 'No events listed yet.',
    textMissing: 'Text missing', contentFollows: 'Content to follow', draft: 'Draft, under review',
    status: { fehlt: 'missing', entwurf: 'draft', fertig: '' },
  },
} as const;
