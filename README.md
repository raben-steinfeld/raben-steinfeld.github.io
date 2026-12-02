# Raben Steinfeld · Dorfwebseite

Webseite des Dorfs Raben Steinfeld am Schweriner See. Statische Astro-Seite, zugleich App fürs Handy (PWA).
Kein CMS, keine Datenbank. Inhalte sind Markdown-Dateien in `src/content/`.
Zweisprachig: Deutsch (Standard) an der Wurzel, Englisch unter `/en/`. Wie die Übersetzungen gepflegt werden: [AGENTS.md](AGENTS.md#englisch).

## Pflege

Über Jaide oder direkt im Repo. Regeln und Rezepte: [AGENTS.md](AGENTS.md).

## Lokal ansehen

```bash
npm install
npm run dev -- --host   # http://localhost:4321, im WLAN über die IP des Rechners
```

## Veröffentlichen

Jeder Push auf `main` baut und veröffentlicht automatisch (`.github/workflows/deploy.yml`, GitHub Pages).

Repo-Variablen (Settings › Secrets and variables › Actions › Variables):

| Variable | Wirkung |
|---|---|
| `SITE_INDEX` | `1` = für Suchmaschinen freigeben (erst zum Go-Live) |
| `MATOMO_URL`, `MATOMO_SITE_ID` | Besucherzählung, später |

## Domain www.raben-steinfeld.de (zum Go-Live)

1. Settings › Pages › Custom domain: `www.raben-steinfeld.de`, dann „Enforce HTTPS“.
2. DNS beim Domain-Anbieter: `www` CNAME → `raben-steinfeld.github.io`; Apex A-Records → 185.199.108.153, .109.153, .110.153, .111.153.
3. `SITE_INDEX=1` setzen.

## Fotos

`public/fotos/`: Fotos der alten Seite, © Stefan Sturm. Nutzung mit ihm abstimmen.
Neue Fotos ebenfalls nach `public/fotos/`, Fotograf im Footer bzw. auf der Seite nennen.
