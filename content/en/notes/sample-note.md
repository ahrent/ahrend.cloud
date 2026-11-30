---
title: "Sample: Group Policy result as an HTML report"
description: "Draft for the notes format. Not published."
date: 2026-11-29
draft: true
tags: ["gpo"]
translationKey: "muster-notiz"
---

One sentence problem: you want to see which computer policies apply on a server.

{{< terminal shell="cmd" >}}
> gpresult /scope computer /h C:\Temp\gpo.html
{{< /terminal >}}

One sentence result: the report shows all applied and filtered GPOs.
