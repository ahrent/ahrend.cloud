---
title: "Sample how-to: how a how-to is structured"
description: "Draft for testing the how-to format – free chapters, commands, config tabs. Not published."
date: 2026-12-01
lastmod: 2026-12-01
draft: true
format: anleitung
tags: ["citrix", "powershell"]
getestet: "Sample environment"
translationKey: "muster-anleitung"
toc: auto
---

This article is a **draft** (`draft: true`). It shows the how-to format: `format: anleitung` in the front matter, no number, free chapters instead of symptom → diagnosis → cause → fix. Chapters are still numbered.

## What this is about

Two or three sentences: what you set up and why this how-to is worth it.

## Preparation

What needs to be in place first, for example permissions, modules or files.

## Step by step

{{< terminal shell="PowerShell" >}}
> Get-Service -Name Spooler | Select-Object Status, Name
[ OK ] Service running
{{< /terminal >}}

{{< konfig richtlinie="Computer"
    gpo="Computer Configuration > Policies > Administrative Templates > … (placeholder)"
    intune="Settings Catalog > … (placeholder)"
    pruefen="gpresult /scope computer /h C:\Temp\gpo.html" >}}
**Setting:** Sample setting · **Value:** Enabled
{{< /konfig >}}

## Verify

How you can tell that everything works.

{{< lesson >}}
One or two sentences worth remembering.
{{< /lesson >}}
