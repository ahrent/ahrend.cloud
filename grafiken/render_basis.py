#!/usr/bin/env python3
"""Erzeugt die festen Grafiken der Seite neu (Pillow nötig: pip install pillow).

  - static/favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
  - assets/og/og-base.png  (Grundbild 1200 × 630 für die Open-Graph-Bilder)
  - Musterabbildung "ablauf" (hell/dunkel) für die Entwurfs-Artikel

Aufruf aus dem Repo-Stamm:  python3 grafiken/render_basis.py
Farben = Werte aus assets/css/tokens.css.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG = ROOT / "assets" / "og"
STATIC = ROOT / "static"

DARK = dict(bg="#16181C", card="#1E2126", line="#2A2F36", text="#EEF0F3", muted="#A3AAB5", dim="#737B88", acc="#4C8DFF", fail="#FF6B6B", grid=(255, 255, 255, 7))
LIGHT = dict(bg="#F7F8FA", card="#FFFFFF", line="#E1E4E9", text="#16181C", muted="#4F5663", dim="#6B7280", acc="#1D4ED8", fail="#DC2626", grid=(22, 24, 28, 9))

def font(name, size):
    return ImageFont.truetype(str(OG / name), size)

HEAD = "SpaceGrotesk-Bold.ttf"
MONO = "JetBrainsMono-Medium.ttf"


def grid(img, c, step=32):
    over = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(over)
    for x in range(0, img.width, step):
        d.line([(x, 0), (x, img.height)], fill=c["grid"])
    for y in range(0, img.height, step):
        d.line([(0, y), (img.width, y)], fill=c["grid"])
    img.alpha_composite(over)


def wordmark(d, x, y, size, c):
    f1, f2 = font(HEAD, size), font(MONO, int(size * 0.86))
    d.text((x, y), "ahrend", font=f1, fill=c["text"], anchor="ls")
    w = d.textlength("ahrend", font=f1)
    s = int(size * 0.3)
    dx = x + w + size * 0.1
    d.rectangle([dx, y - s, dx + s, y], fill=c["acc"])
    d.text((dx + s + size * 0.12, y), "cloud", font=f2, fill=c["acc"], anchor="ls")


def favicons():
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        f'<rect width="64" height="64" rx="12" fill="{DARK["bg"]}"/>'
        f'<rect x="22" y="22" width="20" height="20" rx="2" fill="{DARK["acc"]}"/></svg>\n'
    )
    (STATIC / "favicon.svg").write_text(svg)
    for size, name, radius in [(32, "favicon-32.png", 6), (180, "apple-touch-icon.png", 0), (192, "icon-192.png", 0), (512, "icon-512.png", 0)]:
        img = Image.new("RGBA", (size * 4, size * 4), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=radius * 4, fill=DARK["bg"])
        q = size * 4 * 20 // 64
        o = (size * 4 - q) // 2
        d.rounded_rectangle([o, o, o + q, o + q], radius=max(2, q // 10), fill=DARK["acc"])
        img.resize((size, size), Image.LANCZOS).save(STATIC / name)


def og_base():
    c = DARK
    img = Image.new("RGBA", (1200, 630), c["bg"])
    grid(img, c, 40)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 1200, 6], fill=c["acc"])
    d.line([(80, 470), (1120, 470)], fill=c["line"], width=2)
    wordmark(d, 80, 585, 40, c)
    img.convert("RGB").save(OG / "og-base.png", optimize=True)


def diagram(c, path):
    W, H = 1520, 700
    img = Image.new("RGBA", (W, H), c["card"])
    grid(img, c, 38)
    d = ImageDraw.Draw(img)
    fm, fh, fs = font(MONO, 26), font(HEAD, 34), font(MONO, 22)
    d.text((60, 70), "// abb. 01", font=fm, fill=c["acc"])
    d.text((60, 130), "Verbindungsablauf (Muster)", font=fh, fill=c["text"])
    boxes = [("Client", "Workspace App", 60), ("Gateway", "NetScaler", 590), ("VDA", "ctx-vda01", 1120)]
    for name, sub, x in boxes:
        d.rounded_rectangle([x, 250, x + 340, 420], radius=16, fill=c["bg"], outline=c["line"], width=3)
        d.text((x + 30, 300), name, font=fh, fill=c["text"])
        d.text((x + 30, 360), sub, font=fs, fill=c["muted"])
    d.line([(400, 335), (590, 335)], fill=c["acc"], width=6)
    d.polygon([(590, 335), (570, 323), (570, 347)], fill=c["acc"])
    d.text((420, 290), "443/tcp", font=fs, fill=c["acc"])
    d.line([(930, 335), (1120, 335)], fill=c["fail"], width=6)
    d.text((950, 290), "1494/tcp", font=fs, fill=c["fail"])
    for a, b in [((1005, 365), (1035, 395)), ((1035, 365), (1005, 395))]:
        d.line([a, b], fill=c["fail"], width=6)
    # Fuß: Linie, Bildunterschrift links, ahrend.cloud rechts (wie Abb. 01–05)
    d.line([(60, H - 110), (W - 60, H - 110)], fill=c["line"], width=2)
    fb = font("Inter-Regular.ttf", 26)
    d.text((60, H - 55), "Blau ist der entscheidende Pfad, Rot der Fehler.", font=fb, fill=c["muted"], anchor="ls")
    fw = font(HEAD, 28)
    wc = d.textlength("cloud", font=fw)
    d.text((W - 60, H - 55), "cloud", font=fw, fill=c["acc"], anchor="rs")
    d.text((W - 60 - wc, H - 55), "ahrend.", font=fw, fill=c["dim"], anchor="rs")
    img.convert("RGB").save(path, optimize=True)


if __name__ == "__main__":
    favicons()
    og_base()
    for bundle in ["content/de/artikel/musterartikel", "content/en/articles/sample-article"]:
        diagram(LIGHT, ROOT / bundle / "ablauf-hell.png")
        diagram(DARK, ROOT / bundle / "ablauf-dunkel.png")
    print("fertig")
