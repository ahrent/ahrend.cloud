---
title: "Muster: Gruppenrichtlinien-Ergebnis als HTML-Bericht"
description: "Entwurf für das Format „Kurz notiert“. Wird nicht veröffentlicht."
date: 2026-11-29
draft: true
tags: ["gpo"]
translationKey: "muster-notiz"
---

Ein Satz Problem: Du willst sehen, welche Computerrichtlinien auf einem Server greifen.

{{< terminal shell="cmd" >}}
> gpresult /scope computer /h C:\Temp\gpo.html
{{< /terminal >}}

Ein Satz Ergebnis: Der Bericht zeigt alle angewendeten und gefilterten GPOs.
