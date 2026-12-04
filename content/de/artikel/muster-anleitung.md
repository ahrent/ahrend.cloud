---
title: "Musteranleitung: So ist eine Anleitung aufgebaut"
description: "Entwurf zum Testen des Formats Anleitung – freie Kapitel, Befehle, Konfig-Tabs. Wird nicht veröffentlicht."
date: 2026-12-01
lastmod: 2026-12-01
draft: true
format: anleitung
tags: ["citrix", "powershell"]
getestet: "Beispielumgebung (Muster)"
translationKey: "muster-anleitung"
toc: auto
---

Dieser Artikel ist ein **Entwurf** (`draft: true`). Er zeigt das Format „Anleitung“: `format: anleitung` im Artikelkopf, keine Nummer, freie Kapitel statt Fehlerbild → Diagnose → Ursache → Lösung. Die Kapitel werden trotzdem nummeriert.

## Worum es geht

Zwei, drei Sätze: Was richtest du ein, und warum lohnt sich die Anleitung?

## Vorbereitung

Was vorher da sein muss, zum Beispiel Rechte, Module oder Dateien.

## Schritt für Schritt

{{< terminal shell="PowerShell" >}}
> Get-Service -Name Spooler | Select-Object Status, Name
[ OK ] Dienst läuft
{{< /terminal >}}

{{< konfig richtlinie="Computer"
    gpo="Computerkonfiguration > Richtlinien > Administrative Vorlagen > … (Platzhalter)"
    intune="Settings Catalog > … (Platzhalter)"
    pruefen="gpresult /scope computer /h C:\Temp\gpo.html" >}}
**Einstellung:** Beispiel-Einstellung · **Wert:** Aktiviert
{{< /konfig >}}

## Prüfen

Wie du siehst, dass alles funktioniert.

{{< lesson >}}
Ein bis zwei Sätze, die man sich merken sollte.
{{< /lesson >}}
