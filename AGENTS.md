# Raben Steinfeld · Arbeitsanleitung für Jaide und Redakteure

Dorfwebseite, Astro 5, statisch. Jeder Push auf `main` geht in 1–2 Minuten live.

## Grundregeln

- Deutsch ist Standard, Englisch läuft parallel unter `/en/`. Kurz und freundlich, Du-Form nur in Aufrufen („Komm vorbei“), sonst neutral.
- Jede neue oder geänderte Seite bekommt ihre englische Fassung im selben Commit (siehe „Englisch“). Namen von Vereinen, Betrieben und Straßen bleiben deutsch.
- Keine fremden Texte wörtlich übernehmen (Zeitungen, andere Webseiten). Selbst formulieren, Quelle verlinken.
- Fotos nur mit geklärten Rechten. Fotograf als `© Name` angeben.
- Freie Fotos (z. B. Wikimedia Commons, nur CC BY, CC BY-SA oder gemeinfrei) bei Orten mit `bildnachweis: "Urheber · Lizenz"` und `bildlink:` (Seite der Quelle). Die Kachel zeigt den Nachweis auf dem Foto.
- Keine personenbezogenen Daten ohne Einverständnis (private Telefonnummern, Adressen).
- Vor jedem Push: `npm run build` muss grün sein. Das Schema in `src/content.config.ts` prüft die Felder.
- Commit-Nachricht auf Deutsch, was und warum: `Termin: Adventsnachmittag 13.12.`

## Was direkt online darf · was als Vorschlag

| Änderung | Weg |
|---|---|
| Termine, Meldungen, Einträge (Orte, Vereine, Betriebe), Textkorrekturen | direkt auf `main` |
| Neue Seiten, Struktur, Navigation, Design, Technik, Löschungen | Branch + Pull Request, Freigabe durch Stefan oder Welf |

## Rezepte

**Termin** → `src/content/termine/JJJJ-MM-TT-kurzname.md`
```md
---
title: Adventsnachmittag am Schloss
start: 2026-12-13T15:00
ende: 2026-12-13T18:00      # optional
ort: Jagdschloss            # optional
veranstalter: Heimatverein  # optional
status: fertig
---
Kurzer Text, was passiert.
```
Erscheint auf der Startseite, unter Aktuelles und im abonnierbaren Kalender `/termine.ics`.

**Meldung** → `src/content/news/JJJJ-MM-kurzname.md` mit `title`, `date`, `summary`.

**Ort** (Gastronomie, Unterkunft, Betrieb, Ausflugsziel) → `src/content/orte/<typ>-<name>.md`,
Felder siehe `orte` in `src/content.config.ts` (`typ`: `unterkunft` · `gastronomie` · `gewerbe` · `ausflug`).

**Verein** → `src/content/vereine/<name>.md`.

**Themenseite** (Müllplan, Busfahrplan, Feuerwehr, Schloss …) → `src/content/seiten/<slug>.md`,
`bereich` ist einer von `dorfleben` · `entdecken` · `zu-gast` · `buergerinfo`.

## Englisch

Deutsch an der Wurzel, Englisch unter `/en/` mit englischen Pfaden (`/en/discover/`, `/en/visit/`, `/en/village-life/`, `/en/residents/`, `/en/news/`, `/en/business/`). Der Umschalter DE/EN führt immer zur selben Seite in der anderen Sprache.

| Inhalt | Englische Fassung |
|---|---|
| Themenseite `seiten/<slug>.md` | eigene Datei `src/content/seiten-en/<englischer-slug>.md` mit `de: <slug>`, `title`, `teaser`, optional `fakten`, `status`, darunter der Text. Bereich, Reihenfolge und Bild kommen aus der deutschen Datei. Der Dateiname ist die englische URL. |
| Meldung `news/<id>.md` | optional `src/content/news-en/<englischer-slug>.md` mit `de: <id>`, `title`, `summary`. Ohne Übersetzung erscheint die Meldung nur auf Deutsch. |
| Termin, Ort, Verein | im selben Eintrag ein Block `en:` mit den übersetzten Feldern, z. B. `en: { title: …, kurz: …, ort: … }`. Fehlt ein Feld, zeigt die englische Seite das deutsche. |
| Feste Texte (Menü, Knöpfe, Startseite) | `src/i18n.ts`, `src/data/site.ts` (Bereiche, Service-Menü), `src/views/Home.astro` |

Zeigt `de:` auf eine Datei, die es nicht gibt, bricht der Build ab.

## Status

`status: fehlt` (Platzhalter) · `entwurf` (zu prüfen) · `fertig`.
Die Marken sieht man nur, solange die Seite nicht freigegeben ist (`SITE_INDEX` nicht gesetzt).

## Rollen

Stefan: Betrieb, Technik, Freigaben. Welf Wustlich: Admin. Weitere Redakteure über Jaide.

## Daten von außen (automatisch, jede Nacht)

- Müllplan: `scripts/import-muell.mjs` holt die Abfuhrtermine der ALP (Gemos WasteBox) für Ober- und Unterdorf → `src/data/muell.json`. Nicht von Hand pflegen.
- Busfahrplan: `scripts/import-bus.mjs` liest die offenen Fahrplandaten von gtfs.de (DELFI, CC BY 4.0) für die Haltestellen in Raben Steinfeld → `src/data/bus.json`. Linien und PDF-Links stehen in `src/components/Busfahrplan.astro`.
- Beide laufen vor jedem Build (`npm run build`) und nachts per GitHub Action. Schlägt ein Import fehl, bleiben die alten Daten stehen.
- Lokal Busdaten neu laden: Zip von https://download.gtfs.de/germany/nv_free/latest.zip laden, dann `GTFS_ZIP=pfad/latest.zip npm run import`.
