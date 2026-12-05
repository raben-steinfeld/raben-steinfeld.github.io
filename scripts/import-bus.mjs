// Abfahrten an den Haltestellen von Raben Steinfeld aus den offenen GTFS-Daten (gtfs.de, DELFI e.V., CC BY 4.0).
// Schreibt src/data/bus.json. Fehlt die Datei oder schlägt etwas fehl, bleibt die alte bus.json stehen.
// Aufruf: GTFS_ZIP=pfad/zu/latest.zip node scripts/import-bus.mjs
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { existsSync, writeFileSync } from 'node:fs';

const ZIP = process.env.GTFS_ZIP;
const OUT = new URL('../src/data/bus.json', import.meta.url);
const TAGE = 14;

// Einfacher CSV-Zeilenparser (Felder mit Anführungszeichen, Kommas darin).
function csv(line) {
  const out = []; let cur = ''; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

async function lesen(datei, zeile) {
  const p = spawn('unzip', ['-p', ZIP, datei]);
  const rl = createInterface({ input: p.stdout, crlfDelay: Infinity });
  let kopf;
  for await (const l of rl) {
    if (!kopf) { kopf = csv(l.replace(/^\uFEFF/, '')); continue; }
    zeile(l, kopf);
  }
}
const obj = (kopf, werte) => Object.fromEntries(kopf.map((k, i) => [k, werte[i]]));

try {
  if (!ZIP || !existsSync(ZIP)) throw new Error('GTFS_ZIP fehlt');

  // 1. Haltestellen (Bahnsteige) von Raben Steinfeld.
  const stops = new Map();
  await lesen('stops.txt', (l, k) => {
    if (!l.includes('Raben Steinfeld')) return;
    const s = obj(k, csv(l));
    if (s.stop_name.startsWith('Raben Steinfeld') && s.location_type !== '1') stops.set(s.stop_id, s.stop_name);
  });

  // 2. Haltezeiten an diesen Bahnsteigen. Schneller Vorfilter per includes, dann genau prüfen.
  const ids = [...stops.keys()];
  const halte = [];
  await lesen('stop_times.txt', (l, k) => {
    if (!ids.some((id) => l.includes(',' + id + ','))) return;
    const r = obj(k, csv(l));
    if (!stops.has(r.stop_id) || r.pickup_type === '1') return; // nur Abfahrten, an denen man einsteigen kann
    halte.push(r);
  });
  const tripIds = new Set(halte.map((h) => h.trip_id));

  // 3. Fahrten → Linie und Verkehrstage.
  const trips = new Map();
  await lesen('trips.txt', (l, k) => { const t = obj(k, csv(l)); if (tripIds.has(t.trip_id)) trips.set(t.trip_id, t); });
  const routeIds = new Set([...trips.values()].map((t) => t.route_id));
  const serviceIds = new Set([...trips.values()].map((t) => t.service_id));
  const routes = new Map();
  await lesen('routes.txt', (l, k) => { const r = obj(k, csv(l)); if (routeIds.has(r.route_id)) routes.set(r.route_id, r.route_short_name || r.route_long_name); });
  const kalender = new Map(); const ausnahmen = new Map();
  await lesen('calendar.txt', (l, k) => { const c = obj(k, csv(l)); if (serviceIds.has(c.service_id)) kalender.set(c.service_id, c); });
  await lesen('calendar_dates.txt', (l, k) => {
    const c = obj(k, csv(l)); if (!serviceIds.has(c.service_id)) return;
    ausnahmen.set(c.service_id + '|' + c.date, c.exception_type);
  });

  const wtage = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const faehrt = (sid, d) => {
    const ymd = d.toISOString().slice(0, 10).replace(/-/g, '');
    const a = ausnahmen.get(sid + '|' + ymd);
    if (a === '1') return true;
    if (a === '2') return false;
    const c = kalender.get(sid);
    return !!c && c.start_date <= ymd && ymd <= c.end_date && c[wtage[d.getUTCDay()]] === '1';
  };

  // 4. Abfahrten je Haltestelle (Name) für die nächsten TAGE Tage.
  const heute = new Date(); heute.setUTCHours(12, 0, 0, 0);
  const haltestellen = {};
  for (let i = 0; i < TAGE; i++) {
    const d = new Date(heute.valueOf() + i * 864e5);
    const datum = d.toISOString().slice(0, 10);
    for (const h of halte) {
      const t = trips.get(h.trip_id); if (!t || !faehrt(t.service_id, d)) continue;
      const name = stops.get(h.stop_id);
      const ziel = h.stop_headsign || '';
      if (ziel.startsWith('Raben Steinfeld') && ziel.includes(name.replace('Raben Steinfeld', '').trim() || '\u0000')) continue;
      ((haltestellen[name] ??= {})[datum] ??= []).push([h.departure_time.slice(0, 5), routes.get(t.route_id) || '', ziel]);
    }
  }
  // Sortieren, Doppelte (gleiche Zeit, Linie, Ziel an zwei Bahnsteigen) entfernen.
  for (const tage of Object.values(haltestellen))
    for (const [datum, l] of Object.entries(tage)) {
      const seen = new Set();
      tage[datum] = l.sort((a, b) => a[0].localeCompare(b[0])).filter((x) => { const key = x.join('|'); if (seen.has(key)) return false; seen.add(key); return true; });
    }

  const n = Object.values(haltestellen).reduce((s, t) => s + Object.values(t).reduce((a, l) => a + l.length, 0), 0);
  if (n === 0) throw new Error('keine Abfahrten gefunden');
  writeFileSync(OUT, JSON.stringify({ stand: new Date().toISOString(), quelle: 'gtfs.de · DELFI e.V. · CC BY 4.0', haltestellen }, null, 1) + '\n');
  console.log(`Bus: ${n} Abfahrten an ${Object.keys(haltestellen).length} Haltestellen`);
} catch (e) {
  console.warn('Bus-Import übersprungen, alte Daten bleiben:', e.message);
}
