---
title: "Musterartikel: So ist ein Fall aufgebaut"
description: "Entwurf zum Testen aller Bausteine – Terminal, Konfig-Tabs, Abbildung, Lesson learned. Wird nicht veröffentlicht."
date: 2026-11-30
lastmod: 2026-11-30
draft: true
nummer: 1
tags: ["citrix", "gpo"]
getestet: "Beispielumgebung (Muster)"
translationKey: "musterartikel"
toc: true
# optional: Terminal-Ausschnitt auf der Startseite (max. 3–4 Zeilen)
vorschau:
  - "[ OK ] Dienst läuft"
  - "[ OK ] Richtlinie gefunden"
  - "[FAIL] Port 1494 nicht erreichbar"
---

Dieser Artikel ist ein **Entwurf** (`draft: true`) und erscheint nicht auf der Live-Seite. Er zeigt, wie ein Fall „Aus dem Projekt“ aufgebaut ist und wie alle Bausteine aussehen. Die Pfade sind Platzhalter.

## Fehlerbild

Hier steht, was der Nutzer sieht: die Fehlermeldung im Wortlaut, wann sie auftritt und wer betroffen ist.

- Fehlermeldung: `Beispielmeldung im Wortlaut`
- Betroffen: alle Nutzer einer Delivery Group
- Seit: nach einem Image-Update

## Diagnose

Was wurde in welcher Reihenfolge geprüft? Befehle stehen im Terminal-Block, Ergebnisse mit `[ OK ]` oder `[FAIL]`.

{{< terminal shell="PowerShell" >}}
> Get-Service -Name Spooler | Select-Object Status, Name
Status  Name
------  ----
Running Spooler
[ OK ] Dienst läuft
> Test-NetConnection -ComputerName ctx-ddc01.contoso.local -Port 80
[FAIL] TcpTestSucceeded : False
{{< /terminal >}}

Kurz zusammengefasst – dieselben Zeilen wie auf der Startseiten-Karte:

{{< vorschau >}}

### Sackgasse

Sackgassen dürfen rein: „Das hat nicht geholfen, weil …“. Das spart dem Leser Zeit.

## Ursache

Ein Absatz, der die Ursache erklärt, bei Bedarf mit Abbildung. Hier nur die Fehlerzeile:

{{< vorschau nur="fail" titel="ursache" >}}

{{< abb nr="1" datei="ablauf" titel="Verbindungsablauf (Muster)" >}}Blau ist der entscheidende Pfad, Rot der Fehler.{{< /abb >}}

## Lösung

Zuerst steht, ob es eine Computer- oder Benutzerrichtlinie ist, dann der Pfad.

{{< konfig richtlinie="Computer"
    gpo="Computerkonfiguration > Richtlinien > Administrative Vorlagen > … (Platzhalter)"
    intune="Settings Catalog > … (Platzhalter)"
    pruefen="gpresult /scope computer /h C:\Temp\gpo.html" >}}
**Einstellung:** Beispiel-Einstellung · **Wert:** Aktiviert
{{< /konfig >}}

Danach prüfen:

{{< terminal shell="cmd" >}}
> gpupdate /target:computer /force
Die Computerrichtlinie wurde erfolgreich aktualisiert.
[ OK ] Richtlinie angewendet
{{< /terminal >}}

## Ergebnis

Ein, zwei Sätze, wie es nach der Lösung aussieht.

{{< lesson >}}
Beim nächsten Mal zuerst die Namensauflösung vom VDA aus prüfen – das hätte hier eine Stunde gespart.
{{< /lesson >}}
