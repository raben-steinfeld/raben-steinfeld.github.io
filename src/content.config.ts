// Inhalte als Dateien, Schema wird beim Build geprüft. Neuer Eintrag = eine Datei + Rebuild.
// status: 'fehlt' (Platzhalter) · 'entwurf' (aus Altseite, prüfen) · 'fertig'.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const status = z.enum(['fehlt', 'entwurf', 'fertig']).default('entwurf');

// Meldungen
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Veranstaltungen (Kalender, ICS-Abo)
const termine = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/termine' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    ende: z.coerce.date().optional(),
    ganztags: z.boolean().default(false),
    ort: z.string().optional(),
    veranstalter: z.string().optional(),
    kurz: z.string().optional(),
    en: z.object({ title: z.string().optional(), ort: z.string().optional(), kurz: z.string().optional() }).optional(),
    status,
  }),
});

// Redaktionelle Seiten der Bereiche (Schloss, Feuerwehr, Verwaltung …). URL: /<bereich>/<dateiname>/
const seiten = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seiten' }),
  schema: z.object({
    title: z.string(),
    bereich: z.enum(['dorfleben', 'entdecken', 'zu-gast', 'buergerinfo']),
    order: z.number().default(50),
    teaser: z.string(),
    bild: z.string().optional(),
    bildnachweis: z.string().optional(),
    bildlink: z.string().optional(),
    // "lat,lon" für die Karte aller Orte auf der Anreise-Seite
    geo: z.string().optional(),
    // true: Seite wird gebaut, steht aber in keiner Übersicht und Navigation (Entwurf, noindex).
    versteckt: z.boolean().default(false),
    // false: Bild nur als Kachel (Übersicht), Seite ohne großes Titelbild, z. B. bei Hochformat-Porträts.
    hero: z.boolean().default(true),
    // Weiterlesen am Seitenende: IDs deutscher Seiten (auch aus anderen Bereichen).
    verwandt: z.array(z.string()).default([]),
    fakten: z.array(z.string()).default([]),
    status,
  }),
});

// Orte mit Adresse: Unterkünfte, Gastronomie, Gewerbe, Ausflugsziele
const orte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/orte' }),
  schema: z.object({
    name: z.string(),
    typ: z.enum(['unterkunft', 'gastronomie', 'gewerbe', 'ausflug']),
    branche: z.string().optional(),
    lage: z.enum(['im Ort', 'Umgebung']).default('im Ort'),
    kurz: z.string().optional(),
    adresse: z.string().optional(),
    telefon: z.string().optional(),
    email: z.string().optional(),
    web: z.string().optional(),
    ort: z.string().optional(),
    // Koordinaten „lat,lon“ für Orte ohne Hausnummer (Ruine, Wanderweg). Hat Vorrang vor der Adresse für die Route.
    geo: z.string().optional(),
    bild: z.string().optional(),
    // Pflicht bei Fotos mit freier Lizenz (z. B. Wikimedia): Urheber · Lizenz, dazu Link zur Quelle.
    bildnachweis: z.string().optional(),
    bildlink: z.string().optional(),
    en: z.object({ name: z.string().optional(), kurz: z.string().optional(), branche: z.string().optional() }).optional(),
    status,
  }),
});

const vereine = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/vereine' }),
  schema: z.object({
    name: z.string(),
    kurz: z.string().optional(),
    kontakt: z.string().optional(),
    web: z.string().optional(),
    webname: z.string().optional(),
    order: z.number().default(50),
    en: z.object({ name: z.string().optional(), kurz: z.string().optional(), webname: z.string().optional() }).optional(),
    status,
  }),
});

// Englische Fassungen der Fließtext-Sammlungen. Dateiname = englische URL, Feld `de` = Dateiname der deutschen Seite.
// Bereich, Reihenfolge, Bild und Datum kommen immer aus der deutschen Fassung.
const seitenEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seiten-en' }),
  schema: z.object({
    de: z.string(),
    title: z.string(),
    teaser: z.string(),
    fakten: z.array(z.string()).default([]),
    status,
  }),
});

const newsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news-en' }),
  schema: z.object({
    de: z.string(),
    title: z.string(),
    summary: z.string().optional(),
  }),
});

export const collections = { news, termine, seiten, orte, vereine, seitenEn, newsEn };
