// Holt die Abfuhrtermine für Raben Steinfeld aus dem Abfallkalender der ALP (Gemos WasteBox)
// und schreibt sie nach src/data/muell.json. Läuft vor jedem Build (npm run build) und nachts per Action.
// Fällt die Quelle aus, bleibt die zuletzt gespeicherte Datei stehen: die Seite baut trotzdem.
import { writeFile } from 'node:fs/promises';

const BASE = 'https://lwl.wastebox.gemos-management.de/Gemos/WasteBox/Frontend/TourSchedule';
const ORTSTEILE = { oberdorf: 'Raben Steinfeld (Oberdorf)', unterdorf: 'Raben Steinfeld (Unterdorf)' };
const ZIEL = new URL('../src/data/muell.json', import.meta.url);

// Sammelname aus dem Kalender → fester Schlüssel für Farbe und Übersetzung.
const art = (s) =>
  /hausm/i.test(s) ? 'rest' : /bio/i.test(s) ? 'bio' : /papier/i.test(s) ? 'papier' : /gelb/i.test(s) ? 'gelb'
  : /schadstoff/i.test(s) ? 'schadstoff' : /geb(ü|u)hr/i.test(s) ? null : 'sonst';

const get = async (url) => {
  const r = await fetch(url, { headers: { 'user-agent': 'raben-steinfeld.de (Dorfwebseite)' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
};

// Knoten- und Typ-IDs wechseln jedes Jahr, daher aus der Auswahlseite lesen.
async function jahr(j) {
  const html = await get(`${BASE}/Embedded/Name/${j}/`);
  const typen = html.match(/name="selectedWasteTypes" value="([^"]*)"/)?.[1];
  const kat = html.match(/name="selectedWasteTypeCategories" value="([^"]*)"/)?.[1];
  const out = {};
  for (const [key, name] of Object.entries(ORTSTEILE)) {
    const id = [...html.matchAll(/<option[^>]*value="(\d+)"[^>]*>\s*([^<]+)/g)].find((m) => m[2].trim().startsWith(name))?.[1];
    if (!id || !typen) { out[key] = []; continue; }
    const ics = await get(`${BASE}/Raw/Name/${j}/List/${id}/${typen}${kat ? '/' + kat : ''}/Print/ics/Default/Abfuhrtermine.ics`);
    out[key] = parse(ics);
  }
  return out;
}

function parse(ics) {
  const text = ics.replace(/\r?\n[ \t]/g, '');
  return text.split('BEGIN:VEVENT').slice(1).map((ev) => {
    const summary = ev.match(/^SUMMARY:(.*)$/m)?.[1].trim() ?? '';
    const start = ev.match(/^DTSTART[^:]*:(\d{8})(T(\d{4}))?/m);
    const a = art(summary);
    if (!start || !a) return null;
    const d = start[1];
    return { datum: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`, art: a, ...(start[3] ? { zeit: `${start[3].slice(0, 2)}:${start[3].slice(2)}` } : {}) };
  }).filter(Boolean);
}

try {
  const j = new Date().getFullYear();
  const termine = { oberdorf: [], unterdorf: [] };
  for (const y of [j, j + 1]) {
    try {
      const r = await jahr(y);
      for (const k of Object.keys(termine)) termine[k].push(...r[k]);
    } catch (e) { if (y === j) throw e; console.warn(`Müll: ${y} noch nicht verfügbar (${e.message})`); }
  }
  for (const k of Object.keys(termine)) termine[k].sort((a, b) => (a.datum + (a.zeit ?? '')).localeCompare(b.datum + (b.zeit ?? '')));
  if (!termine.oberdorf.length) throw new Error('keine Termine gefunden');
  const quelle = `${BASE}/Embedded/Name/${j}/`;
  await writeFile(ZIEL, JSON.stringify({ stand: new Date().toISOString(), quelle, termine }, null, 1) + '\n');
  console.log(`Müll: ${termine.oberdorf.length} Termine Oberdorf, ${termine.unterdorf.length} Unterdorf`);
} catch (e) {
  console.warn(`Müll-Import fehlgeschlagen, alte Daten bleiben: ${e.message}`);
}
