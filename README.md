# ahrend.cloud

Persönlicher Tech-Blog: gelöste Fälle aus Citrix- und Microsoft-Projekten.
Hugo mit eigenem Theme, gehostet auf GitHub Pages. Deutsch unter `/`, Englisch unter `/en/`.

## Lokal ansehen

Voraussetzung: [Hugo extended](https://gohugo.io/installation/) ab 0.158 (getestet mit 0.170.1).

```bash
hugo server -D        # mit Entwürfen, http://localhost:1313
hugo --minify         # Live-Build nach ./public (ohne Entwürfe)
```

Unter Windows: `winget install Hugo.Hugo.Extended`.

## Ablauf

- `main` ist live. Jede Änderung auf eigenem Branch und als Pull Request.
- Der Workflow `.github/workflows/hugo.yaml` baut jeden Pull Request zur Prüfung.
- Nach dem Merge baut er die Seite und veröffentlicht sie automatisch.

## Wo was steht

| Was | Wo |
| --- | --- |
| Sprachen, Menü, LinkedIn, Serienname, TOC-Regel, Kontakt-Mail | `hugo.toml` |
| Feste Texte der Oberfläche | `i18n/de.toml`, `i18n/en.toml` |
| Farben, Schriften, Abstände | `assets/css/tokens.css` (einzige Stelle mit Farbwerten) |
| Layout und Komponenten | `assets/css/main.css`, `layouts/` |
| Bausteine im Artikel | `layouts/shortcodes/` (terminal, konfig, lesson, abb, email) |
| Favicons, Vorschaubild-Grundlage, Musterdiagramm | `grafiken/render_basis.py` |
| Anzeigenamen der Themen (Tags) | `data/themen.toml` |
| Suchindex je Sprache (ohne externe Dienste) | `layouts/index.suche.json` → `/suche.json` |
| Themenliste | `themen.md` |

## Neuer Artikel

Vorlage: `content/de/artikel/musterartikel/index.md` (Entwurf, zeigt alle Bausteine).
Englische Fassung mit gleichem `translationKey` unter `content/en/articles/`.

### Format „Anleitung“ (EN „How-to“)

Für Schritt-für-Schritt-Anleitungen statt gelöster Fälle. Liegt ebenfalls unter Artikel.
Vorlage: `content/de/artikel/muster-anleitung.md` bzw. `content/en/articles/sample-how-to.md`.

```yaml
format: anleitung     # statt Serie + Nummer: Label „// anleitung“, kein Nummer-Abzeichen
```

- Kapitel frei benennen (keine Pflicht für Fehlerbild → Diagnose → Ursache → Lösung); sie werden trotzdem nummeriert.
- Kein `nummer` im Artikelkopf.
- Terminal-Ausschnitt: Titelzeile standardmäßig „prüfen“ statt „diagnose“.
- Vorheriger/Nächster: Bei einer Anleitung als Ziel steht „Artikel“ statt „Fall“.
- Name des Formats je Sprache: `formatAnleitung` in `hugo.toml`.

### Themen und Terminal-Ausschnitt im Artikelkopf

```yaml
tags: ["cvad", "teams"]      # Schlüssel aus data/themen.toml
vorschau:                    # optional: Ausschnitt auf der Startseiten-Karte
  - "[ OK ] Client unterstützt Optimierung"
  - "[ OK ] Neues Teams installiert"
  - "[FAIL] Freigabe per GPO fehlt"
```

Ohne `vorschau` bleibt die hervorgehobene Karte einspaltig.
Im Artikel zeigt `{{< vorschau >}}` dieselben Zeilen; `{{< vorschau nur="fail" >}}` nur die Fehlerzeilen,
`titel="ursache"` ändert die Titelzeile (Standard: „diagnose“).

### Terminal-Block

```
{{< terminal shell="PowerShell" >}}
> Get-Service -Name Spooler
Running  Spooler
[ OK ] Dienst läuft
{{< /terminal >}}
```

Zeilen mit `> ` sind Befehle (nur diese kopiert der Knopf). `[ OK ]` und `[FAIL]` werden markiert.

### Konfig-Tabs

```
{{< konfig richtlinie="Computer"
    gpo="Computerkonfiguration > Richtlinien > Administrative Vorlagen > …"
    intune="Settings Catalog > …"
    pruefen="gpresult /scope computer /h C:\Temp\gpo.html" />}}
```

Fehlt ein Pflichtfeld, bricht der Build mit einer klaren Meldung ab.
