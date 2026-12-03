#!/usr/bin/env python3
"""PLNS CHNGD (Plans Changed) product pages (spray, flakes, evening-set in EN/NL/DE).

- Turns the old accordion layout (<div class="pdp-sections"> with <details>) into
  info blocks in a grid (one-off migration; skipped when a page is already migrated).
- (Re)renders the "How to use" step-by-step section: big numbers 1 · 2 · 3, a drawn
  illustration per step (docs/assets/howto/*.webp) and a short text.
  Safe to run again after changing the illustrations, alt texts or step texts below.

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

# ---------------------------------------------------------------- illustrations
# Drawn illustrations per step (720x720 webp) in docs/assets/howto/. Never in bed, never asleep.
ART_ALT = {
    'spray': {
        'en': ['Illustration: a hand sprays magnesium spray onto the sole of a foot',
               'Illustration: an arrow from the foot up the leg, with the spray bottle in hand',
               'Illustration: feet in socks, the spray bottle on a side table and a clock on the wall'],
        'nl': ['Illustratie: een hand spuit magnesiumspray op een voetzool',
               'Illustratie: een pijl van de voet omhoog langs het been, met de sprayfles in de hand',
               'Illustratie: voeten in sokken, de sprayfles op een bijzettafel en een klok aan de muur'],
        'de': ['Illustration: Eine Hand sprüht Magnesiumspray auf eine Fußsohle',
               'Illustration: Ein Pfeil vom Fuß das Bein hinauf, mit der Sprayflasche in der Hand',
               'Illustration: Füße in Socken, die Sprayflasche auf einem Beistelltisch und eine Uhr an der Wand'],
    },
    'flakes': {
        'en': ['Illustration: a hand scatters magnesium flakes from a scoop into a basin of warm water',
               'Illustration: a wooden spoon stirs the flakes into the water',
               'Illustration: feet in a foot bath, with an open book on the lap'],
        'nl': ['Illustratie: een hand strooit magnesiumvlokken met een schepje in een teil warm water',
               'Illustratie: een houten lepel roert de vlokken door het water',
               'Illustratie: voeten in een voetenbad, met een open boek op schoot'],
        'de': ['Illustration: Eine Hand streut Magnesiumflocken mit einer Schaufel in eine Schüssel mit warmem Wasser',
               'Illustration: Ein Holzlöffel rührt die Flocken ins Wasser',
               'Illustration: Füße in einem Fußbad, mit einem offenen Buch auf dem Schoß'],
    },
}


def art(kind, lang, i):
    up = '' if lang == 'en' else '../'
    return (f'<img src="{up}assets/howto/{kind}-{i}.webp" alt="{ART_ALT[kind][lang][i - 1]}" '
            f'width="720" height="720" loading="lazy" decoding="async">')


BLOCK_ICONS = '''<symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9.5v5m0 2.8v.2"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2.5 6.5h11v10h-11zM13.5 9.5h4.3l3.2 3.6v3.4h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>
<symbol id="i-house" viewBox="0 0 24 24"><path d="M4.5 20.5V9.5L12 4l7.5 5.5v11M9.5 20.5v-6h5v6M3 20.5h18"/></symbol>
'''


def steps_list(kind, lang, label_id):
    t = T[lang]
    items = []
    for i, (title, body) in enumerate(STEPS[kind][lang], 1):
        items.append(
            f'<li class="howto-step">'
            f'<div class="howto-art">{art(kind, lang, i)}</div>'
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
