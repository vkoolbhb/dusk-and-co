#!/usr/bin/env node
// PLNS CHNGD (Plans Changed) Instagram-beelden, versie 2 (formats uit kennis/concept-blauwdruk.md).
// Feed 1080x1350, stories en reel-covers 1080x1920. Font: Anton (templates/fonts), watermerk in serif.
//
// Gebruik:  node content/instagram/templates/render-v2.js              (alles + manifest-v2.json)
//           node content/instagram/templates/render-v2.js 2026-12-07   (alleen bestanden met deze tekst in de naam)
//
// Teksten in beeld staan hieronder en komen letterlijk uit week-1.md en week-2.md.
// Captions en hashtags voor manifest-v2.json worden uit die markdown-bestanden gelezen.
// Foto's: content/instagram/foto/ (licenties in foto/LICENTIES.md); productfoto's uit docs/assets/.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const TPL = __dirname;
const IG = path.resolve(TPL, '..');
const ROOT = path.resolve(IG, '..', '..');
const OUT = path.join(IG, 'media-v2');
const FILTER = process.argv[2] || '';
const BUILD = fs.mkdtempSync(path.join(os.tmpdir(), 'plnschngd-render-v2-'));

const W = 1080, FH = 1350, SH = 1920;
const HANDLE = '@plnschngd';
const NAME = 'PLNS CHNGD';

// ---------- bronnen ----------
const url = (p) => pathToFileURL(p).href;
function src(s) {
  if (s.startsWith('docs:')) return url(path.join(ROOT, 'docs', 'assets', s.slice(5)));
  if (s.startsWith('bron:')) return url(path.join(TPL, 'bron', s.slice(5)));
  if (s.startsWith('out:')) return url(path.join(OUT, s.slice(4)));
  return url(path.join(IG, 'foto', s));
}
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `
@font-face{font-family:Anton;src:url(${url(path.join(TPL, 'fonts', 'anton-latin-400-normal.woff2'))}) format('woff2')}
@font-face{font-family:Anton;src:url(${url(path.join(TPL, 'fonts', 'anton-latin-ext-400-normal.woff2'))}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20CF}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#16100f}
.c{position:relative;overflow:hidden;background:#fff;font-family:'Helvetica Neue',Arial,'Liberation Sans',sans-serif;color:#16100f}
.ph{position:absolute;overflow:hidden;background:#16100f}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.anton{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.4px}
.bar{position:absolute;left:0;right:0;top:0;background:#fff;display:flex;align-items:center;justify-content:center;text-align:center}
.bar .t{line-height:1.1;color:#16100f}
.lines{position:absolute;display:flex;flex-direction:column;gap:12px}
.lines span{background:#fff;color:#16100f;padding:10px 20px 4px;line-height:1.04;white-space:nowrap;width:max-content}
.label{position:absolute;left:56px;right:56px;background:#fff;color:#16100f;font-weight:700;font-size:31px;line-height:1.3;padding:18px 26px;text-align:center}
.wm{position:absolute;right:32px;bottom:26px;color:#fff;font:400 30px Georgia,'Liberation Serif','Times New Roman',serif;text-shadow:0 1px 4px rgba(0,0,0,.55);letter-spacing:.2px}
.shade{position:absolute;inset:0}
.card{position:absolute;left:80px;right:80px;background:#fff;border-radius:28px;padding:44px 50px 46px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.who{display:flex;align-items:center;gap:22px;margin-bottom:28px}
.av{width:92px;height:92px;border-radius:50%;background:#38212e;display:grid;place-items:center;flex:none}
.av img{width:56px;height:56px}
.nm{font-weight:700;font-size:34px;line-height:1.15}
.hd{color:#6e6461;font-size:29px}
.tw{font-size:44px;line-height:1.32;color:#16100f}
.tw p+p{margin-top:24px}
.tw ul{list-style:none;margin:20px 0 22px}
.tw li{padding-left:42px;text-indent:-42px}
.tw li::before{content:'– ';display:inline-block;width:42px;text-indent:0}
.sub{position:absolute;left:70px;right:70px;color:#fff;font-size:40px;line-height:1.3;font-weight:700;text-align:center;text-shadow:0 2px 10px rgba(0,0,0,.7)}
`;

const page = (w, h, inner) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${CSS}</style></head>
<body><div class="c" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

const photo = (p, box, extra = '') => {
  const { f, x = 50, y = 50, z = 1, filter = '' } = p;
  if (f === 'plain') // effen pruim vlak met maan-icoon (geen foto)
    return `<div class="ph" style="left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;background:#38212e;display:grid;place-items:center;${extra}">` +
      `<img src="${src('docs:moon.svg')}" alt="" style="width:240px;height:240px;object-fit:contain;transform:translateY(${p.dy || 0}px)"></div>`;
  return `<div class="ph" style="left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;${extra}">` +
    `<img src="${src(f)}" alt="" style="object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%;${filter ? 'filter:' + filter : ''}"></div>`;
};
const wm = (style = '') => `<div class="wm" style="${style}">${HANDLE}</div>`;

// ---------- format 1: witte balk met stelling, foto eronder ----------
// bar = hoogte witte balk (px); tekst wordt automatisch kleiner gemaakt tot hij past.
function stelling({ text, ph, bar = 330, size = 64, label, h = FH }) {
  return page(W, h,
    `<div class="bar" style="height:${bar}px;padding:34px 56px"><div class="t anton fit" data-maxh="${bar - 72}" style="font-size:${size}px">${esc(text)}</div></div>` +
    photo(ph, { x: 0, y: bar, w: W, h: h - bar }) +
    (label ? `<div class="label" style="bottom:${h === FH ? 92 : 300}px">${esc(label)}</div>` : '') + wm());
}

// ---------- format 2: witte-balk-koppen op full-bleed foto ----------
function koppen({ lines, ph, size = 92, label, top = 70, h = FH, center = false }) {
  const pos = center ? `left:56px;right:56px;top:${top}px;align-items:center` : `left:56px;right:56px;top:${top}px;align-items:flex-start`;
  return page(W, h, photo(ph, { x: 0, y: 0, w: W, h }) +
    `<div class="lines anton fitw" data-maxw="968" style="${pos};font-size:${size}px">${lines.map((l) => `<span>${esc(l)}</span>`).join('')}</div>` +
    (label ? `<div class="label" style="bottom:${h === FH ? 92 : 300}px">${esc(label)}</div>` : '') + wm());
}

// ---------- format 3/4: tweet-kaart op foto ----------
// body = array van blokken: string (alinea) of {list:[...]}
function tweet({ body, ph, dim = .45, size = 44, maxh = 1060 }) {
  const html = body.map((b) => typeof b === 'string' ? `<p>${esc(b)}</p>` : `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`).join('');
  return page(W, FH, photo(ph, { x: 0, y: 0, w: W, h: FH }) +
    `<div class="shade" style="background:rgba(22,16,15,${dim})"></div>` +
    `<div class="card vcenter" data-h="${FH}"><div class="who"><div class="av"><img src="${src('docs:moon.svg')}" alt=""></div>` +
    `<div><div class="nm">${esc(NAME)}</div><div class="hd">${HANDLE}</div></div></div>` +
    `<div class="tw fit" data-maxh="${maxh}" style="font-size:${size}px">${html}</div></div>` + wm());
}

// ---------- uitleg: product naast elkaar (set) ----------
function duo({ text, label }) {
  const bar = 250;
  return page(W, FH,
    `<div class="bar" style="height:${bar}px;padding:34px 56px"><div class="t anton fit" data-maxh="${bar - 72}" style="font-size:84px">${esc(text)}</div></div>` +
    photo({ f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */, { x: 0, y: bar, w: 540, h: FH - bar }) +
    photo({ f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */, { x: 540, y: bar, w: 540, h: FH - bar }) +
    `<div class="label" style="bottom:92px">${esc(label)}</div>` + wm());
}

// ---------- stories ----------
// Repost: het feedbeeld in het midden, witte kop erboven, onder ruimte voor een link-sticker.
function storyRepost({ img, head, sub, reel = false }) {
  const w = reel ? 700 : 880, h = reel ? Math.round(700 * 16 / 9) : 1100;
  const y = reel ? 290 : 330;
  return page(W, SH,
    `<div class="shade" style="background:#16100f"></div>` +
    `<div class="lines anton" style="left:0;right:0;top:120px;align-items:center;font-size:84px"><span>${esc(head)}</span></div>` +
    `<div style="position:absolute;left:${(W - w) / 2}px;top:${y}px;width:${w}px;height:${h}px;box-shadow:0 20px 60px rgba(0,0,0,.6)">` +
    `<img src="${src(img)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>` +
    (sub ? `<div class="sub" style="top:${y + h + 40}px;font-weight:400;font-size:36px">${esc(sub)}</div>` : '') +
    wm('bottom:40px;right:40px'));
}
// Vraag/poll/quiz: foto, witte kop boven, NL/DE eronder, midden vrij voor de sticker.
function storyAsk({ ph, q, sub, dim = .4 }) {
  return page(W, SH, photo(ph, { x: 0, y: 0, w: W, h: SH }) +
    `<div class="shade" style="background:rgba(22,16,15,${dim})"></div>` +
    `<div class="lines anton fitw" data-maxw="960" style="left:60px;right:60px;top:250px;align-items:center;font-size:88px">${q.map((l) => `<span>${esc(l)}</span>`).join('')}</div>` +
    `<div class="sub subq">${esc(sub)}</div>` + wm('bottom:40px;right:40px'));
}
// Reel-cover: koppen in witte kaders, gecentreerd binnen het veilige 4:5/3:4-gebied.
function cover({ lines, ph, size = 96 }) {
  return page(W, SH, photo(ph, { x: 0, y: 0, w: W, h: SH }) +
    `<div class="shade" style="background:rgba(22,16,15,.18)"></div>` +
    `<div class="lines anton fitw cover" data-maxw="968" style="left:56px;right:56px;top:0;align-items:center;font-size:${size}px">${lines.map((l) => `<span>${esc(l)}</span>`).join('')}</div>` +
    wm('bottom:40px;right:40px'));
}

// In de pagina: tekst kleiner maken tot hij past, kaart verticaal centreren.
const FIT = () => {
  for (const el of document.querySelectorAll('.fit')) {
    let s = parseFloat(el.style.fontSize); const max = +el.dataset.maxh;
    while (el.scrollHeight > max && s > 24) { s -= 1; el.style.fontSize = s + 'px'; }
  }
  for (const el of document.querySelectorAll('.fitw')) {
    let s = parseFloat(el.style.fontSize); const max = +el.dataset.maxw;
    const widest = () => Math.max(...[...el.children].map((c) => c.getBoundingClientRect().width));
    while (widest() > max && s > 24) { s -= 1; el.style.fontSize = s + 'px'; }
  }
  for (const el of document.querySelectorAll('.vcenter')) {
    el.style.top = Math.round((+el.dataset.h - el.offsetHeight) / 2) + 'px';
  }
  for (const el of document.querySelectorAll('.cover')) {
    el.style.top = Math.round(760 - el.offsetHeight / 2) + 'px';
  }
  const l = document.querySelector('.subq'); const q = l && l.previousElementSibling;
  if (l && q) l.style.top = (q.offsetTop + q.offsetHeight + 34) + 'px';
};

// ---------- inhoud (letterlijk uit week-1.md / week-2.md) ----------
const NEWPOST = 'nieuwe post / neuer Post';
const NEWREEL = 'nieuwe reel / neues Reel';
const jobs = []; // {file, html, w, h}
const add = (file, html, h = FH) => jobs.push({ file, html, h });

// Week 1 -------------------------------------------------------------
add('2026-12-07_ma_post-1.jpg', stelling({ text: 'The evening is the only part of the day nobody else has booked. Guard it.', size: 100, bar: 360, ph: { f: 'avondlucht-meer.jpg', y: 55 } }));
add('2026-12-07_ma_post-2.jpg', stelling({ text: 'Meet the evening shift.', size: 96, bar: 230, ph: { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */, label: 'Magnesium Spray · 100 ml · fragrance-free · €19,95' }));
add('2026-12-07_ma_post-3.jpg', stelling({ text: 'And its bath-night colleague.', size: 96, bar: 230, ph: { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */, label: 'Magnesium Bath Flakes · 1 kg · bath or foot bath · €24,95' }));

const w9 = [
  ['Where your evening ritual comes from. Spoiler: not very far.', { f: 'molen-meer.jpg', x: 30, y: 50 }],
  ['1. Magnesium chloride from Dutch soil.', { f: 'docs:ritual.webp', x: 55, y: 50 }],
  ['2. For the spray: mixed with Dutch spring water.', { f: 'plain' }],
  ['3. Filled by hand, in small batches, into amber glass.', { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */],
  ['4. The bath flakes: 1 kg in a resealable bag. Fragrance-free, like the spray.', { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */],
  ['5. Packed by us. In the Netherlands.', { f: 'plain' }],
];
w9.forEach(([t, ph], i) => add(`2026-12-09_wo_post-${i + 1}.jpg`, stelling({ text: t, ph, bar: 340, size: 100 })));

add('2026-12-10_do_post-1.jpg', tweet({ ph: { f: 'regen-raam-nacht.jpg', y: 40 }, size: 54,
  body: ['my evening routine is 10% ritual and 90% negotiating with myself about "one more episode".'] }));

add('2026-12-12_za_post-1.jpg', tweet({ ph: { f: 'sokken-hout.jpg', x: 45, y: 50, filter: 'blur(3px)' }, dim: .35, size: 42,
  body: ['green flags in an evening routine:', { list: ['the big light is off', 'phone in a drawer (it lives there now)', "socks that don't match (and don't need to)", "a book you're actually reading", '3–5 sprays on the soles of your feet', 'a candle you actually light'] }, 'what did we miss?'] }));

add('2026-12-13_zo_post-1.jpg', koppen({ lines: ['The only meeting', 'I attend after 9pm.'], ph: { f: 'antiek-badkamer.jpg', x: 40, y: 60 },
  label: 'Warm bath · 250–500 g Magnesium Bath Flakes · 20–30 minutes for yourself' }));

// Week 2 -------------------------------------------------------------
const w14 = [
  ['3–5 sprays. That\'s the whole tutorial.', { f: 'gebreide-sokken.jpg', x: 50, y: 55 }],
  ['1. Spray 3–5 times on the soles of your feet or your legs. Switch spots.', { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */],
  ['2. Let it sink in. Then socks.', { f: 'sokken-hout.jpg', x: 45, y: 50 }],
  ['3. Want to rinse it off? After 20 minutes, go ahead.', { f: 'waxinelichtjes.jpg', x: 50, y: 40 }],
  ['Not on dry skin or small wounds. Keep out of reach of children.', { f: 'kaars-tafel.jpg', x: 50, y: 75 }],
  ['Fragrance-free. 100 ml. Amber glass. €19,95.', { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */],
];
w14.forEach(([t, ph], i) => add(`2026-12-14_ma_post-${i + 1}.jpg`, stelling({ text: t, ph, bar: 340, size: 100 })));

add('2026-12-16_wo_post-1.jpg', stelling({ text: 'Our grandparents ended the day with a warm bath and a book. We end it with three hours of scrolling and wonder why evenings feel so short.', size: 58, bar: 330, ph: { f: 'vintage-badkamer.jpg', x: 50, y: 55 } }));
add('optioneel/2026-12-16_wo_post-1_met-persoon.jpg', stelling({ text: 'Our grandparents ended the day with a warm bath and a book. We end it with three hours of scrolling and wonder why evenings feel so short.', size: 58, bar: 330, ph: { f: 'vrouw-in-bad.jpg', x: 68, y: 50 } }));
add('optioneel/2026-12-16_wo_post-2_evening-set.jpg', duo({ text: 'The Evening Set.', label: 'Magnesium Spray + Magnesium Bath Flakes · €39,95 · separately €44,90' }));

add('2026-12-17_do_post-1.jpg', tweet({ ph: { f: 'kaars-tafel.jpg', y: 70 }, dim: .4, size: 42,
  body: ['red flags in an evening routine:', { list: ['"one more episode" (said four episodes ago)', 'answering work emails in the bath', 'the big light. at 10pm. why.', 'scrolling past the same video three times', 'an empty bag of bath flakes'] }, 'what did we miss?'] }));

add('2026-12-19_za_post-1.jpg', tweet({ ph: { f: 'kamer-lichtjes-december.jpg', x: 60, y: 50 }, dim: .35, size: 48,
  body: ['december be like: 6 parties, 4 secret santas, 1 group chat with 400 unread messages.', "we'd like to RSVP to a warm bath instead."] }));

add('2026-12-20_zo_post-1.jpg', koppen({ lines: ['Everyone has a', 'morning routine.', 'Nobody talks about', 'the evening one.'], size: 88, ph: { f: 'regen-raam-nacht.jpg', x: 50, y: 50 },
  label: "PLNS CHNGD · for the part of the day that's yours" }));

// Reel-covers (voorlopig; liefst een still uit de eigen video) --------
add('2026-12-08_reel-1_cover.jpg', cover({ lines: ['Things I stopped', 'doing after 9pm'], ph: { f: 'waxinelichtjes.jpg', x: 50, y: 50 } }), SH);
add('2026-12-11_reel-2_cover.jpg', cover({ lines: ['Friday night plans:', 'cancelled.', 'Bath: running.'], ph: { f: 'antiek-badkamer.jpg', x: 40, y: 50 } }), SH);
add('2026-12-15_reel-3_cover.jpg', cover({ lines: ['Every bottle', 'filled by hand.'], ph: { f: 'plain', dy: 420 } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */ }), SH);
add('2026-12-18_reel-4_cover.jpg', cover({ lines: ['No bathtub?', 'A tub of warm', 'water counts.'], ph: { f: 'gebreide-sokken.jpg', x: 50, y: 50 } }), SH);

// Stories ------------------------------------------------------------
const STORIES = [
  ['2026-12-07', 'post', '2026-12-07_ma_post-1.jpg', { f: 'antiek-badkamer.jpg', y: 62 }, ['Bath or', 'nightstand?'], 'Bad of nachtkastje? / Badewanne oder Nachttisch?', 'poll'],
  ['2026-12-08', 'reel', '2026-12-08_reel-1_cover.jpg', { f: 'waxinelichtjes.jpg' }, ['What did you stop', 'doing after 9pm?'], 'Wat doe jij niet meer na 21:00? / Was machst du nach 21 Uhr nicht mehr?', 'vraag'],
  ['2026-12-09', 'post', '2026-12-09_wo_post-1.jpg', { f: 'molen-meer.jpg', x: 30, filter: 'blur(5px)' }, ['Quiz: where does our', 'magnesium chloride', 'come from?'], 'Waar komt het vandaan? / Woher kommt es?', 'quiz'],
  ['2026-12-10', 'post', '2026-12-10_do_post-1.jpg', { f: 'regen-raam-nacht.jpg' }, ['One more', 'episode?'], 'Nog eentje? / Noch eine Folge?', 'poll'],
  ['2026-12-11', 'reel', '2026-12-11_reel-2_cover.jpg', { f: 'antiek-badkamer.jpg', x: 40 }, ['How badly do you', 'want a bath', 'right now?'], 'Hoe graag wil jij nu in bad? / Wie gern würdest du jetzt baden?', 'emoji-slider'],
  ['2026-12-12', 'post', '2026-12-12_za_post-1.jpg', { f: 'waxinelichtjes.jpg' }, ['One green flag', 'we missed?'], 'Welke missen we? / Was fehlt?', 'vraag'],
  ['2026-12-13', 'post', '2026-12-13_zo_post-1.jpg', { f: 'vintage-badkamer.jpg', x: 45, filter: 'blur(5px)' }, ['Quiz: how many', 'grams for', 'a full bath?'], 'Hoeveel gram voor een bad? / Wie viel Gramm für ein Bad?', 'quiz'],
  ['2026-12-14', 'post', '2026-12-14_ma_post-1.jpg', { f: 'sokken-hout.jpg', x: 45, filter: 'blur(5px)' }, ['Quiz: how', 'many sprays?'], 'Hoeveel sprays? / Wie viele Sprühstöße?', 'quiz'],
  ['2026-12-15', 'reel', '2026-12-15_reel-3_cover.jpg', { f: 'plain' } /* LABEL: vervangen door echte foto met PLNS CHNGD-etiket */, ['More behind', 'the scenes?'], 'Wat wil je zien? / Was möchtest du sehen?', 'poll'],
  ['2026-12-16', 'post', '2026-12-16_wo_post-1.jpg', { f: 'gebreide-sokken.jpg', filter: 'blur(5px)' }, ['Bath person or', 'foot-bath person?'], 'Bad of voetenbad? / Bad oder Fußbad?', 'poll'],
  ['2026-12-17', 'post', '2026-12-17_do_post-1.jpg', { f: 'kaars-tafel.jpg', y: 70 }, ['Your biggest', 'evening red flag?'], 'Jouw grootste red flag? / Deine größte Red Flag?', 'vraag'],
  ['2026-12-18', 'reel', '2026-12-18_reel-4_cover.jpg', { f: 'gebreide-sokken.jpg', filter: 'blur(5px)' }, ['Foot bath:', 'book or series?'], 'Boek of serie? / Buch oder Serie?', 'poll'],
  ['2026-12-19', 'post', '2026-12-19_za_post-1.jpg', { f: 'kamer-lichtjes-december.jpg', x: 60, filter: 'blur(5px)' }, ['Quiz: how many', 'days to change', 'your mind?'], 'Hoeveel dagen bedenktijd? / Wie viele Tage Widerrufsfrist?', 'quiz'],
  ['2026-12-20', 'post', '2026-12-20_zo_post-1.jpg', { f: 'avondlucht-meer.jpg' }, ['What do you want', 'in January?'], 'Wat wil je in januari zien? / Was möchtest du im Januar sehen?', 'poll'],
];
for (const [d, kind, repost, ph, q, sub] of STORIES) {
  const reel = kind === 'reel';
  add(`stories/${d}_story-1.jpg`, storyRepost({ img: 'out:' + repost, head: reel ? 'New reel' : 'New post', sub: reel ? NEWREEL : NEWPOST, reel }), SH);
  add(`stories/${d}_story-2.jpg`, storyAsk({ ph, q, sub }), SH);
}

// ---------- manifest ----------
const md = ['week-1.md', 'week-2.md'].map((f) => fs.readFileSync(path.join(IG, f), 'utf8')).join('\n');
function section(re) {
  const i = md.search(re); if (i < 0) throw new Error('sectie niet gevonden: ' + re);
  const rest = md.slice(i + 3); const j = rest.search(/\n## /);
  return j < 0 ? rest : rest.slice(0, j);
}
function caption(re) {
  const s = section(re);
  const m = s.match(/\*\*Caption\*\*[^\n]*\n+```\n([\s\S]*?)\n```/);
  const full = m ? m[1] : null;
  const [nl, de] = full ? full.split(/\n— DE —\n/) : [null, null];
  const h = s.match(/\*\*Hashtags:\*\* `([^`]+)`/);
  return { caption: full, caption_nl: nl ? nl.trim() : null, caption_de: de ? de.trim() : null, hashtags: h ? h[1].split(/\s+/) : [] };
}
const rel = (f) => 'media-v2/' + f;
const AI = 'Productbeeld (docs/assets of templates/bron) lijkt gestileerd/AI: AI-label van Instagram aanzetten; vervangen door echte productfoto zodra beschikbaar (kleur zak nog bevestigen).';
const PLAIN = 'Effen pruim vlak met maan (voorlopig, oude productfoto toonde het oude etiket): vervangen door echte foto met PLNS CHNGD-etiket.';
const STOCK = 'Sfeerfoto CC0 via Openverse, zie foto/LICENTIES.md. Toont niet ons product.';
const COVER = 'Cover is voorlopig (sfeerfoto); liefst vervangen door een still uit de eigen video met dezelfde witte tekstkaders.';
const SHOP = 'Pas posten als de shop echt kan verkopen (zie strategie.md "Vóór de eerste post").';
const files = (prefix) => jobs.filter((j) => j.file.startsWith(prefix)).map((j) => rel(j.file));
const DAG = { ma: 'maandag', di: 'dinsdag', wo: 'woensdag', do: 'donderdag', vr: 'vrijdag', za: 'zaterdag', zo: 'zondag' };

const posts = [
  { datum: '2026-12-07', dag: DAG.ma, tijd: '20:00', type: 'carrousel', format: 'witte balk met stelling + 2 productslides', titel: 'Launch: stelling + de twee producten', bestanden: files('2026-12-07_ma'), ...caption(/## Maandag 7 december 2026/),
    opmerkingen: ['Slide 2 en 3: ' + PLAIN, 'Slide 1: ' + STOCK, '[ALLEEN BIJ LAUNCH-AANBOD] extra regel onder de prijzen in de caption: zie launch-aanbod.md.', SHOP] },
  { datum: '2026-12-08', dag: DAG.di, tijd: '20:30', type: 'reel', format: 'oprichter-reel (Gia)', titel: 'Reel 1: Things I stopped doing after 9pm', bestanden: ['(nog te filmen, zie reels-scripts.md Reel 1)'], cover: rel('2026-12-08_reel-1_cover.jpg'), ...caption(/## Dinsdag 8 december 2026/),
    opmerkingen: [COVER, 'Muziek alleen uit de Instagram-bibliotheek voor zakelijke accounts.'] },
  { datum: '2026-12-09', dag: DAG.wo, tijd: '20:00', type: 'carrousel', format: 'uitleg-carrousel (herkomst)', titel: 'Herkomst: where your evening ritual comes from', bestanden: files('2026-12-09_wo'), ...caption(/## Woensdag 9 december 2026/),
    opmerkingen: ['Slide 2: ' + AI, 'Slide 4 en 5: ' + PLAIN, 'Slide 1: ' + STOCK + ' Eigenaar: controleer dat de molenfoto Nederland is, anders vervangen.', 'Slide 3 en 6 zijn effen vlakken (nooit glas, mok of drinken bij magnesium). Slide 6 later vervangen door een foto van een eigen pakket.', 'Slide 5 pas met foto plaatsen als het beeld de echte zak eerlijk toont.'] },
  { datum: '2026-12-10', dag: DAG.do, tijd: '20:00', type: 'post', format: 'tweet-kaart', titel: 'Tweet: one more episode', bestanden: files('2026-12-10_do'), ...caption(/## Donderdag 10 december 2026/), opmerkingen: [STOCK] },
  { datum: '2026-12-11', dag: DAG.vr, tijd: '20:00', type: 'reel', format: 'oprichter-reel (Virgil)', titel: 'Reel 2: Friday night plans: cancelled', bestanden: ['(nog te filmen, zie reels-scripts.md Reel 2)'], cover: rel('2026-12-11_reel-2_cover.jpg'), ...caption(/## Vrijdag 11 december 2026/), opmerkingen: [COVER] },
  { datum: '2026-12-12', dag: DAG.za, tijd: '19:30', type: 'post', format: 'lijstje in tweet-kaart', titel: 'Green flags in an evening routine', bestanden: files('2026-12-12_za'), ...caption(/## Zaterdag 12 december 2026/), opmerkingen: [STOCK, 'Reacties met claims niet delen (strategie.md).'] },
  { datum: '2026-12-13', dag: DAG.zo, tijd: '20:00', type: 'post', format: 'witte-balk-koppen op foto', titel: 'The only meeting I attend after 9pm', bestanden: files('2026-12-13_zo'), ...caption(/## Zondag 13 december 2026/), opmerkingen: [STOCK] },
  { datum: '2026-12-14', dag: DAG.ma, tijd: '20:00', type: 'carrousel', format: 'uitleg-carrousel (gebruik spray)', titel: '3–5 sprays: the whole tutorial', bestanden: files('2026-12-14_ma'), ...caption(/## Maandag 14 december 2026/),
    opmerkingen: ['Slide 2 en 6: ' + PLAIN, 'Slide 1, 3, 4, 5: ' + STOCK, 'Waarschuwingen van het bestaande etiket; extra waarschuwingen alleen als ze in het CPSR staan.'] },
  { datum: '2026-12-15', dag: DAG.di, tijd: '20:30', type: 'reel', format: 'oprichter-reel (Gia & Virgil)', titel: 'Reel 3: every bottle filled by hand', bestanden: ['(nog te filmen, zie reels-scripts.md Reel 3)'], cover: rel('2026-12-15_reel-3_cover.jpg'), ...caption(/## Dinsdag 15 december 2026/),
    opmerkingen: [COVER, 'Cover: ' + PLAIN, 'Alleen filmen op de echte productieplek met wie echt afvult; anders wordt "PACKED BY US. IN THE NETHERLANDS." de hoofdboodschap (zie reels-scripts.md).', 'Geen leverancierszak, logo of "Zechstein" in beeld; etiket in beeld moet het echte etiket zijn.'] },
  { datum: '2026-12-16', dag: DAG.wo, tijd: '20:00', type: 'post', format: 'witte balk met stelling', titel: 'Our grandparents ended the day with a warm bath', bestanden: files('2026-12-16_wo'), varianten: { '[ALLEEN ALS THE EVENING SET LIVE IS] slide 2': rel('optioneel/2026-12-16_wo_post-2_evening-set.jpg'), '[ALLEEN MET MODEL RELEASE] slide 1 met persoon': rel('optioneel/2026-12-16_wo_post-1_met-persoon.jpg') }, ...caption(/## Woensdag 16 december 2026/),
    opmerkingen: [STOCK, 'Slide 2 (Evening Set) alleen als de set op de site en in Shopify staat; dan ook de extra alinea uit week-2.md in de caption. Slide 2: ' + PLAIN, '"Separately €44,90" alleen als gewone vergelijking; niet doorstrepen, geen "korting".'] },
  { datum: '2026-12-17', dag: DAG.do, tijd: '20:00', type: 'post', format: 'lijstje in tweet-kaart', titel: 'Red flags in an evening routine', bestanden: files('2026-12-17_do'), ...caption(/## Donderdag 17 december 2026/), opmerkingen: [STOCK, 'Reacties met claims niet delen (strategie.md).'] },
  { datum: '2026-12-18', dag: DAG.vr, tijd: '20:00', type: 'reel', format: 'oprichter-reel (Gia)', titel: 'Reel 4: no bathtub? a tub of warm water counts', bestanden: ['(nog te filmen, zie reels-scripts.md Reel 4)'], cover: rel('2026-12-18_reel-4_cover.jpg'), ...caption(/## Vrijdag 18 december 2026/), opmerkingen: [COVER] },
  { datum: '2026-12-19', dag: DAG.za, tijd: '19:30', type: 'post', format: 'tweet-kaart', titel: 'December be like', bestanden: files('2026-12-19_za'), ...caption(/## Zaterdag 19 december 2026/), opmerkingen: [STOCK, 'Zin "Levering vóór kerst kunnen we niet beloven" laten staan; geen kerstbelofte toevoegen.'] },
  { datum: '2026-12-20', dag: DAG.zo, tijd: '20:00', type: 'post', format: 'witte-balk-koppen op foto', titel: 'Everyone has a morning routine', bestanden: files('2026-12-20_zo'), ...caption(/## Zondag 20 december 2026/),
    opmerkingen: [STOCK, '[ALLEEN BIJ LAUNCH-AANBOD] laatste-kans-zin alleen in de caption.'] },
];
const STICKER = { poll: 'Poll', quiz: 'Quiz', vraag: 'Vraag-sticker', 'emoji-slider': 'Emoji-slider' };
for (const [d, kind, , , q, sub, st] of STORIES) {
  posts.push({ datum: d, type: 'stories', titel: 'Stories ' + d, bestanden: [rel(`stories/${d}_story-1.jpg`), rel(`stories/${d}_story-2.jpg`)],
    caption: null, caption_nl: null, caption_de: null, hashtags: [],
    stickers: { 'story-1': 'repost van de ' + (kind === 'reel' ? 'reel' : 'post') + '; link-sticker volgens week-md', 'story-2': STICKER[st] + ' op de lege plek midden/onder' },
    tekst_in_beeld: { 'story-2': q.join(' ') + ' · ' + sub },
    opmerkingen: ['Antwoorden met claims niet delen; privé standaardantwoord (strategie.md).'] });
}
posts.sort((a, b) => a.datum.localeCompare(b.datum) || (a.type === 'stories') - (b.type === 'stories'));

const manifest = {
  account: HANDLE,
  paden_relatief_aan: 'content/instagram/',
  status: 'concept versie 2, ronde 2: afkeuring regelgeving-controleur verwerkt; wacht op nieuwe controle',
  formaten: { feed: '1080x1350 (4:5)', story_en_cover: '1080x1920 (9:16)' },
  uitleg: {
    formats: 'kennis/concept-blauwdruk.md: witte balk met stelling, witte-balk-koppen op foto, tweet-kaart, lijstje, uitleg-carrousel, oprichter-reels',
    fotos: 'foto/ (CC0 via Openverse, zie foto/LICENTIES.md); productfoto\'s uit docs/assets en templates/bron',
    optioneel: 'media-v2/optioneel/ = alleen gebruiken als de voorwaarde in week-2.md klopt (The Evening Set live).',
    reels: 'Reels worden gefilmd door Gia & Virgil volgens reels-scripts.md; covers hier zijn voorlopig.',
    stories: 'Per dag 2 frames; sticker zelf toevoegen in Instagram op de lege plek.',
    archief: 'media/ = versie 1 (archief)',
  },
  posts,
};

// ---------- renderen ----------
(async () => {
  fs.mkdirSync(path.join(OUT, 'stories'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'optioneel'), { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  // eerst feed + covers, dan stories (die gebruiken de feedbeelden)
  const order = [...jobs.filter((j) => !j.file.startsWith('stories/')), ...jobs.filter((j) => j.file.startsWith('stories/'))];
  let n = 0;
  for (const j of order) {
    if (FILTER && !j.file.includes(FILTER)) continue;
    const html = path.join(BUILD, j.file.replace(/[\/]/g, '_') + '.html');
    fs.writeFileSync(html, j.html);
    await pg.setViewportSize({ width: W, height: j.h });
    await pg.goto(url(html));
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForLoadState('networkidle');
    await pg.evaluate(FIT);
    const out = path.join(OUT, j.file);
    await pg.locator('.c').screenshot({ path: out, type: 'jpeg', quality: 90 });
    n++;
  }
  await browser.close();
  fs.rmSync(BUILD, { recursive: true, force: true });
  if (!FILTER) fs.writeFileSync(path.join(OUT, 'manifest-v2.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${n} beelden gemaakt in ${path.relative(ROOT, OUT)}` + (FILTER ? '' : ' + manifest-v2.json'));
})().catch((e) => { console.error(e); process.exit(1); });
