// Erzeugt aus public/fotos/*.jpg|png WebP-Varianten in passenden Breiten (public/fotos/w/)
// und schreibt die Maße nach src/data/fotos.json. Schon erzeugte, aktuelle Varianten werden übersprungen.
import sharp from 'sharp';
import { readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';

const SRC = 'public/fotos', OUT = 'public/fotos/w';
const BREITEN = [480, 960, 1600];
mkdirSync(OUT, { recursive: true });
const masse = {};
let neu = 0;
for (const f of readdirSync(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const quelle = `${SRC}/${f}`, base = f.replace(/\.[^.]+$/, '');
  const { width, height } = await sharp(quelle).metadata();
  const ws = BREITEN.filter((w) => w < width);
  ws.push(Math.min(width, 1600));
  const breiten = [...new Set(ws)].sort((a, b) => a - b);
  masse[`/fotos/${f}`] = { width, height, breiten };
  for (const w of breiten) {
    const ziel = `${OUT}/${base}-${w}.webp`;
    if (existsSync(ziel) && statSync(ziel).mtimeMs > statSync(quelle).mtimeMs) continue;
    await sharp(quelle).rotate().resize({ width: w }).webp({ quality: 72 }).toFile(ziel);
    neu++;
  }
}
writeFileSync('src/data/fotos.json', JSON.stringify(masse, null, 1));
console.log(`Fotos: ${Object.keys(masse).length} Bilder, ${neu} Varianten neu erzeugt`);
