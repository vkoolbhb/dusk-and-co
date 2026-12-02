#!/usr/bin/env python3
"""Dusk & Co. product pages (spray, flakes, evening-set in EN/NL/DE).

- Turns the old accordion layout (<div class="pdp-sections"> with <details>) into
  info blocks in a grid (one-off migration; skipped when a page is already migrated).
- (Re)renders the "How to use" step-by-step section: big numbers 1 · 2 · 3, a static
  line drawing with the figure per step, and a short text (no looping animation).
  Safe to run again after changing the drawings or step texts below.

Texts in the blocks are taken over unchanged from the approved pages. The step texts are
the approved usage sentences from kennis/merk.md, split per step.
"""
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / 'docs'
LANGS = {'en': DOCS, 'nl': DOCS / 'nl', 'de': DOCS / 'de'}
PAGES = ['spray.html', 'flakes.html', 'evening-set.html']

T = {
    'en': dict(info='Product information', inside="What's inside", facts='Facts',
               made='Made in the Netherlands.', eyebrow='In 3 steps', howto='How to use <em>it</em>',
               step='Step', spray='Magnesium Spray', flakes='Magnesium Bath Flakes'),
    'nl': dict(info='Productinformatie', inside='Wat zit erin', facts='Feiten',
               made='Gemaakt in Nederland.', eyebrow='In 3 stappen', howto='Zo gebruik je <em>het</em>',
               step='Stap', spray='Magnesiumspray', flakes='Magnesium-badvlokken'),
    'de': dict(info='Produktinformationen', inside='Was drin ist', facts='Fakten',
               made='Hergestellt in den Niederlanden.', eyebrow='In 3 Schritten', howto='So wendest du <em>es</em> an',
               step='Schritt', spray='Magnesiumspray', flakes='Magnesium-Badeflocken'),
}

STEPS = {
    'spray': {
        'en': [('Spray', '3–5 sprays on the skin, for example on the soles of your feet or your legs.'),
               ('Switch', 'Switch spots.'),
               ('Let it absorb', 'Let it absorb; rinse off after 20 minutes if you like.')],
        'nl': [('Spray', '3–5 sprays op de huid, bijvoorbeeld op je voetzolen of benen.'),
               ('Wissel', 'Wissel van plek.'),
               ('Laat intrekken', 'Laat intrekken; eventueel na 20 minuten afspoelen.')],
        'de': [('Sprühen', '3–5 Sprühstöße auf die Haut, zum Beispiel auf die Fußsohlen oder Beine.'),
               ('Wechseln', 'Wechsle die Stelle.'),
               ('Einziehen lassen', 'Einziehen lassen; bei Bedarf nach 20 Minuten abspülen.')],
    },
    'flakes': {
        'en': [('Add', 'Add 250–500 g to a warm bath, or 50–100 g to a foot bath.'),
               ('Swirl', 'Swirl until the flakes have dissolved.'),
               ('Take your time', 'Soak for 20–30 minutes.')],
        'nl': [('Strooi', 'Doe 250–500 g in een warm bad, of 50–100 g in een voetenbad.'),
               ('Roer', 'Roer tot de vlokken zijn opgelost.'),
               ('Neem de tijd', 'Neem er 20–30 minuten de tijd voor.')],
        'de': [('Hineingeben', '250–500 g in ein warmes Vollbad oder 50–100 g in ein Fußbad geben.'),
               ('Umrühren', 'Umrühren, bis sich die Flocken aufgelöst haben.'),
               ('Zeit nehmen', '20–30 Minuten baden.')],
    },
}

# ---------------------------------------------------------------- drawings
# Own line drawings (viewBox 240x180). A simple figure seated on a chair; never in bed.
# Static drawings; classes are styled in site.css (section "How to use").
FLOOR = '<path class="hw-floor" d="M14 166H226"/>'
CHAIR = '<path class="hw-chair" d="M46 52v114M46 110h62M104 110v56"/>'
HEAD = '<circle class="hw-skin" cx="78" cy="40" r="13"/><path class="hw-ln" d="M68 34c3-9 15-12 21-3"/>'
TORSO = '<path class="hw-ln" d="M79 53c-3 18-1 38 5 55"/>'
LEG_DOWN = '<path class="hw-ln" d="M84 108l40 2 2 54h16"/>'


def bottle(x, y):
    """Amber spray bottle, nozzle to the left, at (x, y) = top-left of the body."""
    return (f'<rect class="hw-amber" x="{x}" y="{y}" width="14" height="26" rx="3"/>'
            f'<rect class="hw-cap" x="{x + 3}" y="{y - 7}" width="8" height="7" rx="1"/>'
            f'<path class="hw-ln thin" d="M{x + 3} {y - 4}h-6"/>')


def mist(x, y):
    return (f'<g class="hw-mist"><circle cx="{x}" cy="{y}" r="3"/><circle cx="{x - 6}" cy="{y - 4}" r="2.4"/>'
            f'<circle cx="{x - 6}" cy="{y + 5}" r="2.4"/><circle cx="{x - 11}" cy="{y + 1}" r="1.8"/></g>')


def clock(cx, cy, r=19):
    ticks = ''.join(f'<path class="hw-ln thin" d="M{cx} {cy - r + 3}v4" transform="rotate({a} {cx} {cy})"/>'
                    for a in range(0, 360, 90))
    return (f'<g class="hw-clock"><circle class="hw-face" cx="{cx}" cy="{cy}" r="{r}"/>{ticks}'
            f'<path class="hw-ln thin" d="M{cx} {cy}l6 4"/>'
            f'<path class="hw-hand" d="M{cx} {cy}V{cy - r + 6}"/><circle class="hw-dot" cx="{cx}" cy="{cy}" r="2.2"/></g>')


# Raised leg: thigh forward, shin down, foot turned up so the sole faces the spray.
LEG_UP = '<path class="hw-ln" d="M84 105l36-9 20 20"/><path class="hw-skin" d="M137 117c-3-2-3-6-1-10l5-10c2-4 7-4 9-1 2 2 1 5 0 7l-6 13c-2 3-5 3-7 1z"/>'

SPRAY_1 = (FLOOR + CHAIR + LEG_DOWN + LEG_UP + TORSO + HEAD
           + '<g class="hw-arm-press"><path class="hw-ln" d="M81 66l38 22 39 10"/>'
           + bottle(158, 90) + '<circle class="hw-skin" cx="159" cy="100" r="4.5"/></g>'
           + mist(152, 87))

SPRAY_2 = (FLOOR + CHAIR + LEG_DOWN + LEG_UP + TORSO + HEAD
           + '<circle class="hw-target" cx="146" cy="106" r="11"/><circle class="hw-target" cx="128" cy="140" r="11"/>'
           + '<path class="hw-ln thin hw-arrow" d="M170 120c10 10 6 24-8 30m3-8-3 8 8 2"/>'
           + '<g class="hw-arm-swap"><path class="hw-ln" d="M81 66l38 22 39 10"/>'
           + bottle(158, 90) + '<circle class="hw-skin" cx="159" cy="100" r="4.5"/></g>')

SPRAY_3 = (FLOOR + CHAIR + LEG_DOWN + '<path class="hw-ln" d="M84 106l38 2 4 56h16"/>' + TORSO + HEAD
           + '<path class="hw-ln" d="M81 66l22 26 22 10"/>'
           + bottle(160, 140) + clock(186, 52)
           + '')

# Basin (foot bath) with water.
BASIN = ('<path class="hw-water" d="M131 140h78"/>'
         '<path class="hw-basin" d="M122 132h96l-10 34h-76z"/>')
STOOL = '<path class="hw-chair" d="M40 120h52M46 120v46M86 120v46"/>'
SIT_LOW = ('<circle class="hw-skin" cx="70" cy="52" r="13"/><path class="hw-ln" d="M60 46c3-9 15-12 21-3"/>'
           '<path class="hw-ln" d="M71 65c-2 18 0 36 4 53"/>'
           '<path class="hw-ln" d="M75 118l32 0 2 46h14"/>')


def flakes(cls):
    return (f'<g class="{cls}"><rect x="182" y="112" width="4" height="4" rx="1"/><rect x="176" y="120" width="3.5" height="3.5" rx="1"/>'
            f'<rect x="186" y="124" width="3" height="3" rx="1"/><rect x="180" y="130" width="3.5" height="3.5" rx="1"/></g>')


FLAKES_1 = (FLOOR + STOOL + SIT_LOW + BASIN
            + '<g class="hw-arm-scoop"><path class="hw-ln" d="M72 78l34 14 46 2"/>'
            + '<path class="hw-scoop" d="M156 86h26c0 10-6 16-13 16s-13-6-13-16z"/>'
            + '<path class="hw-ln thin" d="M152 94h4"/><circle class="hw-skin" cx="152" cy="94" r="4.5"/></g>'
            + flakes('hw-fall'))

FLAKES_2 = (FLOOR + STOOL + SIT_LOW + BASIN
            + '<g class="hw-ripples"><ellipse cx="172" cy="140" rx="10" ry="2.6"/><ellipse cx="172" cy="140" rx="20" ry="4.6"/></g>'
            + '<g class="hw-arm-stir"><path class="hw-ln" d="M72 78l36 22 40 12"/>'
            + '<path class="hw-spoon" d="M150 112l22 28"/><circle class="hw-skin" cx="149" cy="112" r="4.5"/></g>'
            + '<g class="hw-dissolve"><rect x="190" y="134" width="3.5" height="3.5" rx="1"/><rect x="198" y="137" width="3" height="3" rx="1"/></g>')

FLAKES_3 = (FLOOR + CHAIR + TORSO + HEAD
            + '<path class="hw-water" d="M117 150h62"/><path class="hw-basin" d="M110 142h76l-8 24h-60z"/>'
            + '<path class="hw-ln" d="M84 108l42 2 6 46h12"/>'
            + '<path class="hw-ln" d="M81 66l26 24 16-8"/>'
            + '<g class="hw-book"><path class="hw-page" d="M118 66l16 8v20l-16-8z"/><path class="hw-page" d="M134 74l16-8v20l-16 8z"/></g>'
            + clock(196, 48))

DRAW = {'spray': [SPRAY_1, SPRAY_2, SPRAY_3], 'flakes': [FLAKES_1, FLAKES_2, FLAKES_3]}

BLOCK_ICONS = '''<symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9.5v5m0 2.8v.2"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2.5 6.5h11v10h-11zM13.5 9.5h4.3l3.2 3.6v3.4h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>
<symbol id="i-house" viewBox="0 0 24 24"><path d="M4.5 20.5V9.5L12 4l7.5 5.5v11M9.5 20.5v-6h5v6M3 20.5h18"/></symbol>
'''


def steps_list(kind, lang, label_id):
    t = T[lang]
    items = []
    for i, ((title, body), art) in enumerate(zip(STEPS[kind][lang], DRAW[kind]), 1):
        items.append(
            f'<li class="howto-step">'
            f'<div class="howto-art"><svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">{art}</svg></div>'
            f'<div class="howto-text"><span class="howto-no" aria-hidden="true">{i}</span><h3>{title}</h3><p>{body}</p></div></li>')
    return f'<ol class="howto-steps" aria-labelledby="{label_id}">{"".join(items)}</ol>'


def howto_section(page, lang):
    t = T[lang]
    head = (f'<div class="howto-head"><p class="eyebrow">{t["eyebrow"]}</p>'
            f'<h2 id="howto-title"><span class="bar">{t["howto"]}</span></h2></div>')
    if page == 'evening-set.html':
        body = (f'<h3 class="howto-sub" id="howto-spray">{t["spray"]}</h3>{steps_list("spray", lang, "howto-spray")}'
                f'<h3 class="howto-sub" id="howto-flakes">{t["flakes"]}</h3>{steps_list("flakes", lang, "howto-flakes")}')
    else:
        kind = 'spray' if page == 'spray.html' else 'flakes'
        body = steps_list(kind, lang, 'howto-title')
    return f'<section class="howto" aria-labelledby="howto-title"><div class="wrap">{head}{body}</div></section>'


def block(cls, icon, title, body, label=''):
    lab = f'<p class="block-label">{label}</p>' if label else ''
    return (f'<article class="info-block {cls}"><div class="block-icon"><svg class="ui-icon" aria-hidden="true"><use href="#{icon}"/></svg></div>'
            f'<h3>{title}</h3>{lab}<div class="pdp-body">{body}</div></article>')


def migrate(html, lang):
    t = T[lang]
    m = re.search(r'<main id="main" class="pdp">\n(.*?)</main>', html, re.S)
    assert m, 'old layout not found'
    inner = m.group(1)
    gallery = re.search(r'<div class="pdp-gallery[^"]*">.*?</div>', inner, re.S).group(0)
    info = re.search(r'<div class="pdp-info">\n(.*?)<div class="pdp-sections">', inner, re.S).group(1)
    info = info.replace('\n\n', '\n')
    details = re.findall(r'<details[^>]*><summary>(.*?)</summary><div class="pdp-body">(.*?)</div></details>', inner, re.S)
    assert len(details) == 6, len(details)
    (_, facts), _use, (inci_label, inci), (warn_t, warn), (ship_t, ship), (resp_t, resp) = details
    facts = facts.replace('</ul>', f'<li>{t["made"]}</li></ul>', 1)
    blocks = ''.join([
        block('block-inside', 'i-drop', t['inside'], inci, inci_label),
        block('block-facts', 'i-box', t['facts'], facts),
        block('block-warn', 'i-alert', warn_t, warn),
        block('block-ship', 'i-truck', ship_t, ship),
        block('block-resp', 'i-house', resp_t, resp),
    ])
    new_main = (f'<main id="main" class="pdp-page">\n<div class="pdp">\n{gallery}\n<div class="pdp-info">\n{info}</div>\n</div>\n'
                f'<section class="pdp-blocks wrap" aria-labelledby="info-title"><h2 id="info-title" class="sr-only">{t["info"]}</h2>'
                f'<div class="block-grid">{blocks}</div></section>\n<section class="howto"></section>\n</main>')
    html = html[:m.start()] + new_main + html[m.end():]
    if 'id="i-alert"' not in html:
        html = re.sub(r'(<svg aria-hidden="true" class="symbols"[^>]*>.*?)(</svg>)', lambda mm: mm.group(1) + BLOCK_ICONS + mm.group(2), html, count=1, flags=re.S)
    return html


def main():
    for lang, d in LANGS.items():
        for page in PAGES:
            p = d / page
            html = p.read_text()
            if 'class="pdp-sections"' in html:
                html = migrate(html, lang)
            html, n = re.subn(r'<section class="howto"[^>]*>.*?</section>', lambda m: howto_section(page, lang), html, count=1, flags=re.S)
            assert n == 1, p
            p.write_text(html)
            print('built', p.relative_to(DOCS.parent))


if __name__ == '__main__':
    main()
