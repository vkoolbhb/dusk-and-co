"""Zet de pdf-pagina op het exacte documentformaat en voegt TrimBox/BleedBox toe.

Chromium rondt de paginagrootte af op hele beeldpunten (bijv. 51 mm -> 51,14 mm).
Dit script snijdt de pagina bij tot exact het opgegeven formaat (bovenkant blijft staan)
en geeft de drukker de snijlijn (TrimBox, 3 mm binnen de rand) mee.
Gebruik: python3 pdf-boxen.py bestand.pdf breedte_mm hoogte_mm [afloop_mm]
"""
import sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject

path, w_mm, h_mm = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
bleed_mm = float(sys.argv[4]) if len(sys.argv) > 4 else 3.0
pt = 72 / 25.4
w, h, b = w_mm * pt, h_mm * pt, bleed_mm * pt

reader = PdfReader(path)
writer = PdfWriter()
for page in reader.pages:
    mb = page.mediabox
    left, top = float(mb.left), float(mb.top)
    box = RectangleObject([left, top - h, left + w, top])
    page.mediabox = box
    page.cropbox = box
    page.bleedbox = box
    page.trimbox = RectangleObject([left + b, top - h + b, left + w - b, top - b])
    writer.add_page(page)
with open(path, 'wb') as f:
    writer.write(f)
print(f'{path}: {w_mm} x {h_mm} mm, snijlijn {w_mm - 2*bleed_mm} x {h_mm - 2*bleed_mm} mm')
