---
title: "Sample article: how a case is structured"
description: "Draft for testing all building blocks – terminal, config tabs, figure, lesson learned. Not published."
date: 2026-11-30
lastmod: 2026-11-30
draft: true
nummer: 1
tags: ["citrix", "gpo"]
getestet: "Sample environment"
translationKey: "musterartikel"
toc: true
# optional: Terminal-Ausschnitt auf der Startseite (max. 3–4 Zeilen)
vorschau:
  - "[ OK ] Service is running"
  - "[ OK ] Policy found"
  - "[FAIL] Port 1494 not reachable"
---

This article is a **draft** (`draft: true`) and doesn't appear on the live site. It shows how a case "From the field" is structured and what every building block looks like. The paths are placeholders.

## Symptom

What the user sees: the exact error message, when it happens and who is affected.

- Error: `Sample message verbatim`
- Affected: all users of one delivery group
- Since: after an image update

## Diagnosis

What did I check, in which order? Commands go into the terminal block, results with `[ OK ]` or `[FAIL]`.

{{< terminal shell="PowerShell" >}}
> Get-Service -Name Spooler | Select-Object Status, Name
Status  Name
------  ----
Running Spooler
[ OK ] Service is running
> Test-NetConnection -ComputerName ctx-ddc01.contoso.local -Port 80
[FAIL] TcpTestSucceeded : False
{{< /terminal >}}

In short – the same lines as on the home page card:

{{< vorschau >}}

### Dead end

Dead ends are welcome: "That didn't help because …". It saves the reader time.

## Cause

One paragraph explaining the cause, with a figure if needed. Only the failing line here:

{{< vorschau nur="fail" titel="cause" >}}

{{< abb nr="1" datei="ablauf" titel="Connection flow (sample)" >}}Blue is the decisive path, red the error.{{< /abb >}}

## Fix

First state whether it's a computer or user policy, then the path.

{{< konfig richtlinie="Computer"
    gpo="Computer Configuration > Policies > Administrative Templates > … (placeholder)"
    intune="Settings Catalog > … (placeholder)"
    pruefen="gpresult /scope computer /h C:\Temp\gpo.html" >}}
**Setting:** Sample setting · **Value:** Enabled
{{< /konfig >}}

Then verify:

{{< terminal shell="cmd" >}}
> gpupdate /target:computer /force
Computer Policy update has completed successfully.
[ OK ] Policy applied
{{< /terminal >}}

## Result

One or two sentences on what it looks like after the fix.

{{< lesson >}}
Next time, check name resolution from the VDA first – that would have saved an hour here.
{{< /lesson >}}
