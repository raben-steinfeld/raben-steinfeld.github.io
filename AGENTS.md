# Raben Steinfeld · Arbeitsanleitung für Jaide und Redakteure

Dorfwebseite, Astro 5, statisch. Jeder Push auf `main` geht in 1–2 Minuten live.

## Grundregeln

- Sprache Deutsch, kurz und freundlich, Du-Form nur in Aufrufen („Komm vorbei“), sonst neutral.
- Keine fremden Texte wörtlich übernehmen (Zeitungen, andere Webseiten). Selbst formulieren, Quelle verlinken.
- Fotos nur mit geklärten Rechten. Fotograf als `© Name` angeben.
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

## Status

`status: fehlt` (Platzhalter) · `entwurf` (zu prüfen) · `fertig`.
Die Marken sieht man nur, solange die Seite nicht freigegeben ist (`SITE_INDEX` nicht gesetzt).

## Rollen

Stefan: Betrieb, Technik, Freigaben. Welf Wustlich: Admin. Weitere Redakteure über Jaide.
