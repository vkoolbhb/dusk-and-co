#!/usr/bin/env node
// Dusk & Co. Instagram-beelden renderen (feed 1080x1350, stories/covers 1080x1920, profiel 1080x1080).
// Gebruik:  node content/instagram/templates/render.js            (alles)
//           node content/instagram/templates/render.js 2026-12-07  (alleen bestanden met deze tekst in de naam)
// Teksten in beeld komen letterlijk uit content/instagram/week-1.md en week-2.md.
// Captions en hashtags voor manifest.json worden uit die bestanden gelezen.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const TPL = __dirname;
const IG = path.resolve(TPL, '..');
const MEDIA = path.join(IG, 'media');
const FILTER = process.argv[2] || '';

// ---------- hulpjes ----------
const A = (s) => s.startsWith('media:') ? '../media/' + s.slice(6)
  : s.startsWith('bron:') ? 'bron/' + s.slice(5)
  : '../../../docs/assets/' + s;
const BRAND = (size, color = '') => `<div class="brand" style="font-size:${size}px;${color ? 'color:' + color : ''}">dusk <span>&amp;</span> co<i>.</i></div>`;
const MOON = (size, style = '') => `<img class="moon" src="${A('moon.svg')}" alt="" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * .22)}px;${style}">`;
const img = (src, { fx = 50, fy = 50, z = 1 } = {}) =>
  `<img src="${A(src)}" alt="" style="object-position:${fx}% ${fy}%;transform:scale(${z});transform-origin:${fx}% ${fy}%">`;
const ph = (src, b, o = {}) =>
  `<div class="ph${o.r ? ' r' : ''}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;${o.extra || ''}">${img(src, o)}</div>`;
const DOT = (t) => String(t).replace(/ · /g, ' <span class="dot">·</span> ');
const nlde = (nl, de, ns = 64, ds = 50, color = '') =>
  `<p class="nl" style="font-size:${ns}px;${color ? 'color:' + color : ''}">${DOT(nl)}</p>${de ? `<p class="de" style="font-size:${ds}px">${DOT(de)}</p>` : ''}`;

const W = 1080, FH = 1350, SH = 1920;
const page = (w, h, cls, inner) => `<!doctype html><html lang="nl"><head><meta charset="utf-8"><link rel="stylesheet" href="style.css"></head>
<body><div class="c ${cls}" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

// ---------- feed-layouts (1080x1350) ----------
// Tekst bovenaan op effen kleur, foto eronder die zacht in de achtergrond overloopt.
function photoBelow({ theme = 'plum', src, fx, fy, z, photoY = 420, fade = 240, html }) {
  const mask = `-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 ${fade}px);mask-image:linear-gradient(to bottom,transparent 0,#000 ${fade}px)`;
  return page(W, FH, theme, ph(src, { x: 0, y: photoY, w: W, h: FH - photoY }, { fx, fy, z, extra: mask }) +
    `<div style="position:absolute;left:90px;right:90px;top:96px">${html}</div>`);
}
// Foto bovenaan, effen band onderaan met tekst.
function band({ theme = 'plum', src, fx, fy, z, photoH = 1040, html }) {
  return page(W, FH, theme, ph(src, { x: 0, y: 0, w: W, h: photoH }, { fx, fy, z }) +
    `<div style="position:absolute;left:90px;right:90px;top:${photoH}px;bottom:0;display:flex;flex-direction:column;justify-content:center">${html}</div>`);
}
// Volle foto met donkere verloop-laag en tekst boven of onder.
function full({ src, fx, fy, z, pos = 'bottom', shade = 640, html }) {
  const g = pos === 'bottom'
    ? `bottom:0;height:${shade}px;background:linear-gradient(to top,rgba(30,12,20,.9),rgba(30,12,20,.55) 55%,rgba(30,12,20,0))`
    : `top:0;height:${shade}px;background:linear-gradient(to bottom,rgba(30,12,20,.85),rgba(30,12,20,.45) 55%,rgba(30,12,20,0))`;
  const t = pos === 'bottom' ? 'bottom:96px' : 'top:96px';
  return page(W, FH, 'plum dark', ph(src, { x: 0, y: 0, w: W, h: FH }, { fx, fy, z }) +
    `<div class="shade" style="${g}"></div><div style="position:absolute;left:90px;right:90px;${t}">${html}</div>`);
}
// Uitsnede in een kader bovenaan, tekst eronder (vervangt een telefoonfoto die er nog niet is).
function detail({ theme = 'cream', src, fx, fy, z, html, photoH = 720 }) {
  return page(W, FH, theme, ph(src, { x: 80, y: 80, w: 920, h: photoH }, { fx, fy, z, r: true }) +
    `<div style="position:absolute;left:90px;right:90px;top:${80 + photoH + 70}px;bottom:150px">${html}</div>` +
    `<div style="position:absolute;right:90px;bottom:80px">${BRAND(40, theme === 'cream' ? 'var(--plum)' : '#fbf3e9')}</div>`);
}
// Effen vlak, tekst gecentreerd.
function solid({ theme = 'plum', html, align = 'center' }) {
  return page(W, FH, theme, `<div style="position:absolute;inset:0;padding:110px 96px;display:flex;flex-direction:column;justify-content:center;align-items:${align === 'center' ? 'center' : 'flex-start'};text-align:${align}">${html}</div>`);
}
// Twee productfoto's naast elkaar (set).
function duo({ theme = 'plum', html, top = 560, h = 620, footer = '' }) {
  return page(W, FH, theme,
    `<div style="position:absolute;left:90px;right:90px;top:100px">${html}</div>` +
    ph('spray.webp', { x: 80, y: top, w: 450, h }, { fx: 50, fy: 50, z: 1.12, r: true }) +
    ph('flakes.webp', { x: 550, y: top, w: 450, h }, { fx: 50, fy: 50, z: 1.12, r: true }) +
    `<div style="position:absolute;left:90px;right:90px;bottom:70px;display:flex;justify-content:space-between;align-items:flex-end">${footer}</div>`);
}

// ---------- story-layout (1080x1920) ----------
const STICKER = { poll: [820, 250], quiz: [820, 470], vraag: [780, 380], emoji: [780, 250], link: [520, 130] };
function story({ theme = 'plum', nl, de, ns = 74, ds = 54, extra = '', photo, card, sticker, moon = false }) {
  const st = sticker ? STICKER[sticker] : null;
  const media = photo
    ? `<div class="card" style="flex:1 1 0;min-height:320px;position:relative">${img(photo.src, photo)}</div>`
    : card
      ? `<div class="card" style="flex:1 1 0;min-height:0;align-self:center;aspect-ratio:${card.ratio};max-width:100%">${`<img src="${A(card.src)}" alt="">`}</div>`
      : '';
  const body = `
  <div style="position:absolute;left:80px;right:80px;top:260px;bottom:430px;display:flex;flex-direction:column;gap:56px;${media ? '' : 'justify-content:center;'}">
    <div style="text-align:center">${moon ? MOON(96, 'margin:0 auto 44px') : ''}${nlde(nl, de, ns, ds)}${extra}</div>
    ${media}
    ${st ? `<div class="sticker" style="width:${st[0]}px;height:${st[1]}px"><span class="lbl">plek voor<br>${sticker === 'vraag' ? 'vraag' : sticker === 'emoji' ? 'emoji-slider' : sticker}-sticker</span></div>` : ''}
  </div>
  <div style="position:absolute;left:0;right:0;bottom:330px;display:flex;justify-content:center">${BRAND(44, theme === 'cream' ? 'var(--plum)' : '#fbf3e9')}</div>`;
  return (guide) => page(W, SH, theme + (guide ? ' guide' : ''), body);
}

// ---------- inhoud ----------
const SHOP = 'vkoolbhb.github.io/dusk-and-co';
const LEGAL = 'vkoolbhb.github.io/dusk-and-co/legal.html';
const AI = 'AI-label gebruiken; etiket in beeld (dusk & co / dusk & co.) verschilt — echte etiket bevestigen. Controleer ook dat het beeld het echte product eerlijk toont (kleur zak nog bevestigen).';
const ECHT = 'Vervangen door echte foto\'s vóór publicatie (AI-packshot bij procesbeschrijving).';
const STOF = 'hero.webp is bijgesneden zonder de paarse stof (templates/bron/hero-fles.jpg of hero-lamp.jpg).';
const GRAFISCH = 'Grafisch alternatief (uitsnede van bestaande foto): het plan vraagt hier een telefoonfoto/-video. Vervang dit beeld als die er is.';
const INCI = 'INCI eerst bevestigen tegen etiket en PIF (Aqua, Magnesium Chloride). Niet bevestigd: gebruik de variant zonder INCI.';
const REPOST = 'Repost-frame: deel bij voorkeur de post zelf via "Toevoegen aan story" (dan is hij klikbaar) en typ de tekst erbij. Dit frame is een niet-klikbaar alternatief.';

const items = [];   // {file, w, h, html | htmlFn, guide}
const manifest = [];
const add = (file, w, h, html) => { items.push({ file, w, h, html }); return file; };
function addStory(day, n, def, { dir = 'stories', prefix = '' } = {}) {
  const fn = story(def);
  const base = `${day}_${prefix}story-${n}`;
  const file = add(`${dir}/${base}.jpg`, W, SH, fn(false));
  if (def.sticker) add(`${dir === 'stories' ? 'stories/sticker-plek' : dir + '/sticker-plek'}/${base}_sticker-plek.jpg`, W, SH, fn(true));
  return file;
}

// Uit het plan lezen
const md = fs.readFileSync(path.join(IG, 'week-1.md'), 'utf8') + '\n' + fs.readFileSync(path.join(IG, 'week-2.md'), 'utf8');
function section(re) {
  const parts = md.split(/^(?=#{2,3} )/m);
  const s = parts.find(p => re.test(p.split('\n')[0]));
  if (!s) throw new Error('Sectie niet gevonden: ' + re);
  return s;
}
function caption(re) {
  const s = section(re);
  const m = s.match(/\*\*Caption\*\*[^\n]*\n+```\n([\s\S]*?)\n```/);
  const full = m ? m[1].trim() : null;
  const [nl, de] = full ? full.split(/\n— DE —\n/) : [null, null];
  const h = s.match(/\*\*Hashtags:\*\* `([^`]+)`/);
  return { caption: full, caption_nl: nl ? nl.trim() : null, caption_de: de ? de.trim() : null, hashtags: h ? h[1].split(/\s+/) : [] };
}
const rel = (f) => 'media/' + f;
const stickerInfo = (type, data) => ({ type, ...data });

// ======================= WEEK 1 =======================

// ---- ma 7 dec: launch-carrousel ----
{
  const d = '2026-12-07_ma';
  const f = [];
  f.push(add(`${d}_post-1.jpg`, W, FH, photoBelow({
    src: 'bron:hero-fles.jpg', fx: 70, fy: 50, photoY: 400, fade: 260,
    html: `${BRAND(44, '#efdfc6')}<h1 class="h" style="font-size:116px;margin-top:46px">The art of<br><em>winding down.</em></h1>`
  })));
  f.push(add(`${d}_post-2.jpg`, W, FH, band({
    src: 'spray.webp', fx: 50, fy: 46, z: 1, photoH: 1050,
    html: `<p class="nl" style="font-size:66px">Magnesium Spray</p><p class="sub" style="font-size:40px;margin-top:14px;color:#efdfc6">100 ml · €19,95</p>`
  })));
  f.push(add(`${d}_post-3.jpg`, W, FH, band({
    src: 'flakes.webp', fx: 50, fy: 50, z: 1, photoH: 1050,
    html: `<p class="nl" style="font-size:66px">Magnesium Bath Flakes</p><p class="sub" style="font-size:40px;margin-top:14px;color:#efdfc6">1 kg · €24,95</p>`
  })));
  f.push(add(`${d}_post-4.jpg`, W, FH, photoBelow({
    src: 'ritual.webp', fx: 62, fy: 40, photoY: 380, fade: 240,
    html: nlde('Zechstein-magnesiumchloride uit Nederland', 'aus den Niederlanden', 70, 56)
  })));
  f.push(add(`${d}_post-5.jpg`, W, FH, solid({
    theme: 'plum',
    html: MOON(96, 'margin-bottom:64px') + [
      ['Parfumvrij', 'Parfümfrei'],
      ['Spray met de hand afgevuld', 'von Hand abgefüllt'],
      ['Zelf ingepakt in NL', 'Selbst verpackt in NL']
    ].map(([n, g], i) => `${i ? '<hr class="rule" style="margin:52px auto">' : ''}${nlde(n, g, 66, 52)}`).join('')
  })));
  f.push(add(`${d}_post-6.jpg`, W, FH, solid({
    theme: 'cream',
    html: MOON(120, 'margin-bottom:70px') +
      `<h2 class="h" style="font-size:120px;color:var(--plum)">Link in bio</h2><hr class="rule" style="margin:64px auto">` +
      `<p class="sub" style="font-size:42px;color:var(--ink)">NL gratis verzending vanaf €35</p>` +
      `<p class="sub" style="font-size:42px;color:var(--ink);margin-top:22px">BE/DE gratis vanaf €49,95</p>` +
      `<div style="margin-top:110px">${BRAND(54, 'var(--plum)')}</div>`
  })));
  manifest.push({
    datum: '2026-12-07', dag: 'maandag', tijd: '20:00', type: 'carrousel', titel: 'Launch-carrousel: welkom',
    bestanden: f.map(rel), ...caption(/Maandag 7 december 2026/),
    opmerkingen: [AI, 'Slide 1: ' + STOF + ' Alleen fles en schaaltje in beeld (lamp valt weg).',
      '[ALLEEN BIJ LAUNCH-AANBOD] extra regel onder de prijzen in de caption: zie launch-aanbod.md (geen apart beeld; aanbod nog niet gekozen).',
      'Pas posten als de shop echt kan verkopen (zie strategie.md "Vóór de eerste post").']
  });
}

// ---- di 8 dec: reel 1 (cover) ----
{
  const cover = add('2026-12-08_reel-1_cover.jpg', W, SH, page(W, SH, 'plum',
    `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 62%,#5a2b38 0%,#441f2b 45%,#30141f 100%)"></div>` +
    `<div class="ph" style="left:0;top:720px;width:1080px;height:960px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 120px,#000 840px,transparent 960px)"><img src="${A('bron:spray-packshot.jpg')}" alt=""></div>` +
    `<div style="position:absolute;left:90px;right:90px;top:360px;text-align:center"><h1 class="h" style="font-size:96px">Your evening ritual,<br><em>in amber glass.</em></h1></div>` +
    `<div style="position:absolute;left:0;right:0;bottom:200px;display:flex;justify-content:center">${BRAND(52, '#efdfc6')}</div>`));
  manifest.push({
    datum: '2026-12-08', dag: 'dinsdag', tijd: '20:30', type: 'reel', titel: 'Reel 1: de spray',
    bestanden: ['reels/2026-12-08_reel-1.mp4'], cover: rel(cover), ...caption(/Dinsdag 8 december 2026/),
    opmerkingen: ['Reel wordt door de andere bouwer gemaakt (content/instagram/reels/).',
      'Cover: fles uit het eind-packshot van docs/assets/spray-reel.mp4 (zonder ingebrande tekst), tekst "Your evening ritual, in amber glass." Tekst staat binnen het 4:5-raster.',
      INCI + ' Caption: zin "Twee ingrediënten..." / "Zwei Zutaten..." dan weghalen.', AI]
  });
}

// ======== Stories week 1 (feed-beelden moeten eerst bestaan voor repost-kaarten) ========
const storiesW1 = () => {
  // 7 dec
  let day = '2026-12-07', s = [];
  s.push({ f: addStory(day, 1, { theme: 'plum', nl: 'Welkom bij dusk &amp; co.', de: 'Willkommen', photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 50, z: 1 } }), sticker: null, opm: 'Plan: hero.webp langzaam inzoomen. Wil je beweging: maak in Instagram een korte zoom of gebruik dit stilstaande frame.' });
  s.push({ f: addStory(day, 2, { theme: 'plum', nl: 'Nieuw: onze eerste post', de: 'Unser erster Post', card: { src: 'media:2026-12-07_ma_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 3, { theme: 'plum', nl: 'Magnesium Spray · 100 ml · €19,95', de: '', ns: 62, photo: { src: 'spray.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  s.push({ f: addStory(day, 4, { theme: 'plum', nl: 'Jouw avond?', de: 'Dein Abend?', photo: { src: 'ritual.webp', fx: 60, fy: 40 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Bad / Badewanne', 'Nachtkastje / Nachttisch'] }) });
  s.push({ f: addStory(day, 5, { theme: 'plum', nl: 'Volg ons voor meer avondrituelen', de: 'Folge uns', moon: true, sticker: 'vraag' }), sticker: stickerInfo('vraag', { tekst: 'Wat hoort bij jouw avond? / Was gehört zu deinem Abend?' }), opm: 'Alleen antwoorden zonder claims delen (zie moderatie in strategie.md).' });
  pushStories(day, 'maandag', s);

  // 8 dec
  day = '2026-12-08'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Nieuwe reel', de: 'Neues Reel', card: { src: 'media:2026-12-08_reel-1_cover.jpg', ratio: '9/16' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Voetzolen of benen?', de: 'Fußsohlen oder Beine?', photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 40, z: 1.05 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Voetzolen / Fußsohlen', 'Benen / Beine'] }), opm: 'Plan: telefoonfoto fles op nachtkastje met lamp. Nu: uitsnede van hero.webp (fles + schaaltje, zonder stof). ' + AI });
  s.push({ f: addStory(day, 3, { theme: 'cream', nl: 'Hoeveel ingrediënten zitten er in de spray?', de: 'Wie viele Zutaten?', ns: 70, moon: true, sticker: 'quiz' }), sticker: stickerInfo('quiz', { vraag: '(de vraag staat al in beeld; sticker-vraag mag leeg of kort)', opties: ['1', '2', '5'], juist: '2' }), opm: INCI });
  s.push({ f: addStory(day, 4, { nl: '2: Aqua, Magnesium Chloride', de: '', ns: 66, photo: { src: 'spray.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop de spray', url: SHOP }), opm: INCI });
  pushStories(day, 'dinsdag', s);

  // 9 dec
  day = '2026-12-09'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Waar komt het vandaan?', de: 'Woher kommt es?', card: { src: 'media:2026-12-09_wo_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Waar komt ons magnesiumchloride vandaan?', de: 'Woher kommt unser Magnesiumchlorid?', ns: 70, moon: true, sticker: 'quiz' }), sticker: stickerInfo('quiz', { opties: ['Zechstein-bron in Nederland', 'Uit de zee', 'Uit de bergen'], juist: 'Zechstein-bron in Nederland' }) });
  s.push({ f: addStory(day, 3, { nl: 'Met de hand afgevuld', de: 'Von Hand abgefüllt', photo: { src: 'spray.webp', fx: 50, fy: 30, z: 1.25 }, sticker: 'emoji' }), sticker: stickerInfo('emoji-slider', { emoji: 'maan (🌙)', tekst: 'Benieuwd naar het afvullen? / Neugierig?' }), opm: 'Plan: telefoonvideo 5 s van een rij amberkleurige flessen. ' + GRAFISCH });
  s.push({ f: addStory(day, 4, { nl: 'Ook in de badvlokken: Zechstein-magnesiumchloride', de: '', ns: 62, photo: { src: 'flakes.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  pushStories(day, 'woensdag', s);

  // 10 dec
  day = '2026-12-10'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Hoe ziet jouw avond eruit?', de: 'Wie sieht dein Abend aus?', photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 50, z: 1 } }), sticker: null, opm: 'Plan: telefoonfoto lamp, thee, boek, fles. Nu: uitsnede hero.webp. ' + AI });
  s.push({ f: addStory(day, 2, { nl: 'Lamp of kaars?', de: 'Lampe oder Kerze?', photo: { src: 'bron:hero-lamp.jpg', fx: 60, fy: 60, z: 1 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Lamp / Lampe', 'Kaars / Kerze'] }), opm: 'Uitsnede hero.webp (lamp + kaarslicht). ' + AI });
  s.push({ f: addStory(day, 3, { theme: 'cream', nl: 'Hoe laat begint jouw avondritueel?', de: 'Wann beginnt dein Abendritual?', moon: true, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Voor 21:00 / Vor 21 Uhr', 'Na 21:00 / Nach 21 Uhr'] }) });
  s.push({ f: addStory(day, 4, { nl: 'Stel je vraag over dusk &amp; co.', de: 'Frag uns etwas', moon: true, sticker: 'vraag' }), sticker: stickerInfo('vraag', { tekst: 'Wat wil je weten? / Was möchtest du wissen?' }), opm: 'Vragen over gezondheid, slapen, kramp enz.: niet in een story beantwoorden; privé het standaardantwoord sturen.' });
  s.push({ f: addStory(day, 5, { nl: 'Spray €19,95 · Flakes €24,95', de: '', ns: 64, extra: `<div style="display:flex;gap:24px;margin-top:56px;height:520px">${['spray.webp', 'flakes.webp'].map(x => `<div class="card" style="flex:1;position:relative">${img(x, { z: 1.1 })}</div>`).join('')}</div>`, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  pushStories(day, 'donderdag', s);

  // 11 dec
  day = '2026-12-11'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Badavond?', de: 'Badeabend?', card: { src: 'media:2026-12-11_reel-2_cover.jpg', ratio: '9/16' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Hoe graag wil jij nu in bad?', de: 'Wie gern würdest du jetzt baden?', photo: { src: 'ritual.webp', fx: 58, fy: 45 }, sticker: 'emoji' }), sticker: stickerInfo('emoji-slider', { emoji: 'bad (🛁)', tekst: '(optioneel, vraag staat al in beeld)' }) });
  s.push({ f: addStory(day, 3, { theme: 'cream', nl: 'Hoeveel gram vlokken voor een voetenbad?', de: 'Wie viel Gramm für ein Fußbad?', ns: 70, moon: true, sticker: 'quiz' }), sticker: stickerInfo('quiz', { opties: ['10–20 g', '50–100 g', '1 kg'], juist: '50–100 g' }) });
  s.push({ f: addStory(day, 4, { nl: '1 kg · €24,95', de: '', photo: { src: 'flakes.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop de vlokken', url: SHOP }) });
  pushStories(day, 'vrijdag', s);

  // 12 dec
  day = '2026-12-12'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Bewaar voor je volgende badavond', de: 'Speichern', card: { src: 'media:2026-12-12_za_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Bad of voetenbad?', de: 'Bad oder Fußbad?', photo: { src: 'ritual.webp', fx: 85, fy: 80, z: 1.4 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Bad / Bad', 'Voetenbad / Fußbad'] }), opm: 'Plan: telefoonfoto van een teil met water. ' + GRAFISCH });
  s.push({ f: addStory(day, 3, { nl: 'Magnesium Bath Flakes · €24,95', de: '', ns: 62, photo: { src: 'flakes.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  pushStories(day, 'zaterdag', s);

  // 13 dec
  day = '2026-12-13'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Even voorstellen', de: 'Kurz vorgestellt', card: { src: 'media:2026-12-13_zo_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Zelf ingepakt in Nederland', de: 'Selbst verpackt in den Niederlanden', photo: { src: 'flakes.webp', fx: 50, fy: 30, z: 1.5 } }), sticker: null, opm: 'Plan: telefoonvideo van het dichtplakken van een doos. ' + GRAFISCH });
  s.push({ f: addStory(day, 3, { theme: 'cream', nl: 'Week 1: dank je wel!', de: 'Danke!', moon: true, sticker: 'vraag' }), sticker: stickerInfo('vraag', { tekst: 'Waar wil je volgende week meer van zien? / Was möchtest du nächste Woche sehen?' }) });
  s.push({ f: addStory(day, 4, { nl: 'Shop', de: '', extra: `<p class="sub" style="font-size:40px;margin-top:22px;color:#efdfc6">NL gratis vanaf €35 · BE/DE gratis vanaf €49,95</p>`, photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 50, z: 1 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }), opm: AI });
  pushStories(day, 'zondag', s);
};

function pushStories(datum, dag, s, extra = {}) {
  manifest.push({
    datum, dag, type: 'story', titel: extra.titel || `Stories ${datum}`, ...(extra.optioneel ? { optioneel: extra.optioneel } : {}),
    bestanden: s.map(x => rel(x.f)),
    frames: s.map((x, i) => ({ frame: i + 1, bestand: rel(x.f), sticker: x.sticker, ...(x.sticker ? { hulpversie_met_stickerplek: rel(x.f.replace(/^(optioneel\/)?stories\//, (m, o) => (o || '') + 'stories/sticker-plek/').replace('.jpg', '_sticker-plek.jpg')) } : {}), ...(x.opm ? { opmerking: x.opm } : {}) })),
    caption_nl: null, caption_de: null, hashtags: [],
    stickers: s.filter(x => x.sticker).map(x => ({ bestand: rel(x.f), ...x.sticker })),
    opmerkingen: ['Stickers niet ingebrand: plaats ze in Instagram in het vak dat in de sticker-plek-versie gestippeld is.', 'Frames met productfoto (spray.webp, flakes.webp, ritual.webp, hero.webp-uitsnede): ' + AI].concat(extra.opm || [])
  });
}

// ---- wo 9 dec: herkomst ----
{
  const d = '2026-12-09_wo', f = [];
  const step = (n, txt) => `<p class="nl" style="font-size:62px;color:var(--plum)"><span style="color:var(--amber)">${n}.</span> ${txt}</p>`;
  f.push(add(`${d}_post-1.jpg`, W, FH, photoBelow({
    src: 'ritual.webp', fx: 58, fy: 45, photoY: 400, fade: 260,
    html: `<h1 class="h" style="font-size:96px">From the Zechstein source<br><em>to your nightstand.</em></h1>`
  })));
  f.push(add(`${d}_post-2.jpg`, W, FH, detail({ src: 'flakes.webp', fx: 97, fy: 96, z: 2.3, html: step(1, 'Magnesiumchloride, rechtstreeks van de Zechstein-bron in Nederland') })));
  f.push(add(`${d}_post-3.jpg`, W, FH, detail({ src: 'spray.webp', fx: 50, fy: 62, z: 1.35, html: step(2, 'Gemengd met Nederlands bronwater (spray)') })));
  f.push(add(`${d}_post-4.jpg`, W, FH, detail({ src: 'bron:hero-fles.jpg', fx: 85, fy: 0, z: 1.35, html: step(3, 'Met de hand afgevuld, in kleine batches') })));
  f.push(add(`${d}_post-5.jpg`, W, FH, detail({ src: 'flakes.webp', fx: 50, fy: 30, z: 1.25, html: step(4, 'Zelf ingepakt in Nederland') })));
  manifest.push({
    datum: '2026-12-09', dag: 'woensdag', tijd: '20:00', type: 'carrousel', titel: 'Herkomst',
    bestanden: f.map(rel), ...caption(/Woensdag 9 december 2026/),
    opmerkingen: ['Slides 2–5: ' + ECHT, 'Slides 2–5: ' + GRAFISCH + ' (plan: schaaltje vlokken, bronwater naast flessen, afvullen, ingepakte bestelling).', STOF, AI]
  });
}

// ---- vr 11 dec: reel 2 (cover) ----
{
  const cover = add('2026-12-11_reel-2_cover.jpg', W, SH, page(W, SH, 'plum',
    ph('ritual.webp', { x: 0, y: 760, w: W, h: SH - 760 }, { fx: 58, fy: 40, extra: '-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 260px)' }) +
    `<div style="position:absolute;left:90px;right:90px;top:360px">${BRAND(46, '#efdfc6')}<h1 class="h" style="font-size:124px;margin-top:40px">My kind<br><em>of nightlife.</em></h1></div>`));
  manifest.push({
    datum: '2026-12-11', dag: 'vrijdag', tijd: '20:00', type: 'reel', titel: 'Reel 2: het bad',
    bestanden: ['reels/2026-12-11_reel-2.mp4'], cover: rel(cover), ...caption(/Vrijdag 11 december 2026/),
    opmerkingen: ['Reel wordt door de andere bouwer gemaakt.', 'Cover: plan noemt frame 0–3 s ("My kind of nightlife."). Deze cover gebruikt ritual.webp met dezelfde tekst, binnen het 4:5-raster. Wil je liever het videoframe: kies dat in Instagram als cover.', AI]
  });
}

// ---- za 12 dec: badvlokken gebruiken ----
{
  const d = '2026-12-12_za', f = [];
  const t = (nl, de) => nlde(nl, de, 62, 50, 'var(--plum)');
  f.push(add(`${d}_post-1.jpg`, W, FH, band({
    src: 'flakes.webp', fx: 50, fy: 45, photoH: 990,
    html: nlde('Zo gebruik je de badvlokken', 'So verwendest du die Badeflocken', 66, 52)
  })));
  f.push(add(`${d}_post-2.jpg`, W, FH, detail({ src: 'ritual.webp', fx: 50, fy: 40, z: 1.35, html: t('Bad: 250–500 g in warm water', 'Bad: 250–500 g in warmes Wasser') })));
  f.push(add(`${d}_post-3.jpg`, W, FH, detail({ src: 'flakes.webp', fx: 100, fy: 100, z: 2.5, html: t('Voetenbad: 50–100 g', 'Fußbad: 50–100 g') })));
  f.push(add(`${d}_post-4.jpg`, W, FH, photoBelow({
    src: 'ritual.webp', fx: 55, fy: 60, photoY: 420, fade: 240,
    html: nlde('Roeren tot opgelost · 20–30 minuten', 'Umrühren bis aufgelöst · 20–30 Minuten', 68, 54)
  })));
  f.push(add(`${d}_post-5.jpg`, W, FH, detail({ src: 'flakes.webp', fx: 50, fy: 32, z: 1.3, photoH: 640, html: t('Daarna de zak weer goed sluiten · Lees altijd het etiket', 'Beutel wieder verschließen · Etikett beachten') })));
  manifest.push({
    datum: '2026-12-12', dag: 'zaterdag', tijd: '19:30', type: 'carrousel', titel: 'Badvlokken gebruiken',
    bestanden: f.map(rel), ...caption(/Zaterdag 12 december 2026/),
    opmerkingen: ['Slides 2, 3 en 5: ' + GRAFISCH + ' (plan: weegschaal met vlokken, teil met water, dichtgedrukte zak).', 'Waarschuwingen badvlokken van etiket/CPSR nog aanvullen (merk.md).', AI]
  });
}

// ---- zo 13 dec: Gia & Virgil ----
{
  const f = [add('2026-12-13_zo_post-1.jpg', W, FH, solid({
    theme: 'plum',
    html: MOON(140, 'margin-bottom:80px') + `<p class="h" style="font-size:132px"><em>Gia &amp; Virgil</em></p><hr class="rule" style="margin:80px auto 70px">${BRAND(56, '#efdfc6')}`
  }))];
  manifest.push({
    datum: '2026-12-13', dag: 'zondag', tijd: '20:00', type: 'post', titel: 'Gia & Virgil',
    bestanden: f.map(rel), ...caption(/Zondag 13 december 2026/),
    opmerkingen: ['Plan: telefoonfoto van Gia & Virgil (of hun handen) aan de inpaktafel. Die foto bestaat nog niet; dit is een typografisch alternatief met alleen "Gia & Virgil". Liever vervangen door de echte foto.', 'Reacties modereren: zie strategie.md.']
  });
}

// ======================= WEEK 2 =======================

// ---- ma 14 dec: zo gebruik je de spray ----
{
  const d = '2026-12-14_ma', f = [];
  const step = (n, nl, de) => `<p class="nl" style="font-size:62px;color:var(--plum)"><span style="color:var(--amber)">${n}.</span> ${nl}</p><p class="de" style="font-size:50px">${de}</p>`;
  f.push(add(`${d}_post-1.jpg`, W, FH, photoBelow({
    src: 'spray.webp', fx: 58, fy: 30, z: 1.3, photoY: 420, fade: 260,
    html: nlde('Zo gebruik je de spray', 'So verwendest du das Spray', 84, 62)
  })));
  f.push(add(`${d}_post-2.jpg`, W, FH, detail({ src: 'spray.webp', fx: 50, fy: 8, z: 1.75, html: step(1, 'Spray 3–5 keer op je voetzolen of benen', '3–5 Mal auf Fußsohlen oder Beine sprühen') })));
  f.push(add(`${d}_post-3.jpg`, W, FH, solid({ theme: 'cream', html: MOON(110, 'margin-bottom:80px') + `<div style="text-align:center">${step(2, 'Masseer zachtjes in', 'Sanft einmassieren').replace(/font-size:62px/, 'font-size:84px').replace(/font-size:50px/, 'font-size:64px')}</div><div style="margin-top:120px">${BRAND(54, 'var(--plum)')}</div>` })));
  f.push(add(`${d}_post-4.jpg`, W, FH, detail({ src: 'bron:hero-lamp.jpg', fx: 60, fy: 50, z: 1, html: step(3, 'Laat intrekken', 'Einziehen lassen') })));
  const s5 = (inci) => band({
    src: 'spray.webp', fx: 50, fy: 46, photoH: 1030,
    html: inci ? `<p class="nl" style="font-size:62px">Aqua, Magnesium Chloride</p><p class="sub" style="font-size:40px;margin-top:16px;color:#efdfc6">Parfumvrij · <em>Parfümfrei</em></p>`
      : nlde('Parfumvrij', 'Parfümfrei', 70, 56)
  });
  f.push(add(`${d}_post-5.jpg`, W, FH, s5(true)));
  const v5 = add(`varianten/${d}_post-5_zonder-inci.jpg`, W, FH, s5(false));
  f.push(add(`${d}_post-6.jpg`, W, FH, solid({
    theme: 'cream',
    html: MOON(110, 'margin-bottom:70px') + `<h2 class="h" style="font-size:120px;color:var(--plum)">100 ml · €19,95</h2><hr class="rule" style="margin:64px auto">` +
      nlde('Lees altijd het etiket', 'Etikett beachten', 60, 50, 'var(--plum)') +
      `<div style="margin-top:110px">${BRAND(54, 'var(--plum)')}</div>`
  })));
  manifest.push({
    datum: '2026-12-14', dag: 'maandag', tijd: '20:00 (19:30 als de winactie loopt)', type: 'carrousel', titel: 'Zo gebruik je de spray',
    bestanden: f.map(rel), varianten: { 'slide 5 zonder INCI': rel(v5) }, ...caption(/Maandag 14 december 2026: zo gebruik/),
    opmerkingen: [INCI + ' Slide 5 dan vervangen door de variant en de zin "Twee ingrediënten..." / "Zwei Zutaten..." uit de caption halen.',
      'Slides 2–4: ' + GRAFISCH + ' (plan: voeten/handen met plaid en sokken, geen bed). Slide 3 is bewust een effen vlak.', 'Slide 1 gebruikt spray.webp; slide 4 ' + STOF, AI]
  });
}

// ---- [ALLEEN BIJ WINACTIE] ma 14 dec ----
{
  const f = [add('optioneel/2026-12-14_ma_winactie_post-1.jpg', W, FH, duo({
    theme: 'plum', top: 640, h: 560,
    html: `<div style="text-align:center">${MOON(84, 'margin:0 auto 40px')}<h1 class="h" style="font-size:104px">Win The Evening Set</h1><p class="de" style="font-size:60px">Gewinne The Evening Set</p><p class="sub" style="font-size:38px;margin-top:30px;color:#efdfc6;letter-spacing:.04em">Alleen NL · 18+ <span style="opacity:.6">/</span> <em>Nur NL · ab 18</em></p></div>`,
    footer: `<span></span>${BRAND(44, '#efdfc6')}<span></span>`
  }))];
  manifest.push({
    datum: '2026-12-14', dag: 'maandag', tijd: '20:00', type: 'post', titel: '[ALLEEN BIJ WINACTIE] Win The Evening Set', optioneel: 'ALLEEN BIJ WINACTIE',
    bestanden: f.map(rel), ...caption(/ALLEEN BIJ WINACTIE\] Maandag 14 december/),
    opmerkingen: ['Alleen als de eigenaar optie C uit launch-aanbod.md kiest, The Evening Set in de shop staat en de actievoorwaarden bereikbaar zijn.', 'Actievoorwaarden als eerste reactie vastzetten.', 'Plan: set-foto; nu spray.webp en flakes.webp naast elkaar.', AI]
  });
}

// ---- di 15 dec: reel 3 (cover) ----
{
  const cover = add('2026-12-15_reel-3_cover.jpg', W, SH, page(W, SH, 'plum',
    ph('bron:hero-fles.jpg', { x: 80, y: 800, w: 920, h: 820 }, { fx: 85, fy: 50, r: true }) +
    `<div style="position:absolute;left:90px;right:90px;top:380px">${BRAND(46, '#efdfc6')}<h1 class="h" style="font-size:124px;margin-top:40px">Small batch,<br><em>by hand.</em></h1></div>`));
  manifest.push({
    datum: '2026-12-15', dag: 'dinsdag', tijd: '20:30', type: 'reel', titel: 'Reel 3: met de hand afgevuld',
    bestanden: ['reels/2026-12-15_reel-3.mp4'], cover: rel(cover), ...caption(/Dinsdag 15 december 2026/),
    opmerkingen: ['Reel wordt door de andere bouwer gemaakt.', ECHT, 'Plan-cover: rij amberkleurige flessen (telefoonfoto). Die is er nog niet; deze cover gebruikt een uitsnede van hero.webp. ' + STOF, 'Etiket in beeld moet het echte etiket zijn.', AI]
  });
}

// ---- wo 16 dec: The Evening Set ----
{
  const setHtml = `<div style="text-align:center"><h1 class="h" style="font-size:118px">The Evening Set</h1><p class="sub" style="font-size:44px;margin-top:26px;color:#efdfc6">Spray + Bath Flakes · €39,95</p></div>`;
  const f = [add('2026-12-16_wo_post-1.jpg', W, FH, duo({ theme: 'plum', top: 470, h: 700, html: setHtml, footer: `<span></span>${BRAND(44, '#efdfc6')}<span></span>` }))];
  manifest.push({
    datum: '2026-12-16', dag: 'woensdag', tijd: '20:00', type: 'post', titel: 'The Evening Set',
    bestanden: f.map(rel), ...caption(/Woensdag 16 december 2026/),
    opmerkingen: ['Pas publiceren als The Evening Set (€39,95) op de site en in Shopify staat.', '"Los €44,90" alleen in de caption als gewone vergelijking; niet doorstrepen, geen "korting".',
      '[ALLEEN BIJ LAUNCH-AANBOD] bij optie A of B: verzendzin in de caption vervangen door de tekst uit launch-aanbod.md (geen ander beeld nodig).', AI]
  });
}

// ---- vr 18 dec: reel 4 (cover) ----
{
  const cover = add('2026-12-18_reel-4_cover.jpg', W, SH, page(W, SH, 'cream',
    ph('flakes.webp', { x: 0, y: 760, w: W, h: SH - 760 }, { fx: 50, fy: 45, extra: '-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 220px)' }) +
    `<div style="position:absolute;left:90px;right:90px;top:380px;text-align:center"><h1 class="h" style="font-size:124px;color:var(--plum)">Geen bad?</h1><p class="de" style="font-size:84px">Keine Badewanne?</p></div>`));
  manifest.push({
    datum: '2026-12-18', dag: 'vrijdag', tijd: '20:00', type: 'reel', titel: 'Reel 4: voetenbad',
    bestanden: ['reels/2026-12-18_reel-4.mp4'], cover: rel(cover), ...caption(/Vrijdag 18 december 2026/),
    opmerkingen: ['Reel wordt door de andere bouwer gemaakt.', 'Plan-cover: voeten in de teil met plaid. Die opname is er nog niet; deze cover gebruikt flakes.webp met "Geen bad? / Keine Badewanne?". Vervangen door een frame uit de echte opname als je wilt.', AI]
  });
}

// ---- za 19 dec: FAQ ----
{
  const d = '2026-12-19_za', f = [];
  f.push(add(`${d}_post-1.jpg`, W, FH, duo({
    theme: 'cream', top: 480, h: 700,
    html: `<div style="text-align:center">${MOON(84, 'margin:0 auto 36px')}<h1 class="h" style="font-size:112px;color:var(--plum)">Jullie vragen</h1><p class="de" style="font-size:66px">Eure Fragen</p></div>`,
    footer: `<span></span>${BRAND(44, 'var(--plum)')}<span></span>`
  })));
  const qa = [
    ['Waar komt het magnesiumchloride vandaan?', 'Woher kommt das Magnesiumchlorid?', 'Rechtstreeks van de Zechstein-bron in Nederland.', 'Direkt von der Zechstein-Quelle in den Niederlanden.'],
    ['Wat zit er in de spray?', 'Was ist im Spray?', 'Aqua en Magnesium Chloride. Parfumvrij.', 'Aqua und Magnesium Chloride. Parfümfrei.'],
    ['Hoe gebruik ik de spray?', 'Wie verwende ich das Spray?', '3–5 keer op voetzolen of benen, inmasseren, laten intrekken. Afspoelen na 20 minuten mag.', '3–5 Mal auf Fußsohlen oder Beine, einmassieren, einziehen lassen. Abspülen nach 20 Minuten ist möglich.'],
    ['Hoeveel badvlokken gebruik ik?', 'Wie viele Badeflocken?', 'Bad 250–500 g, voetenbad 50–100 g, 20–30 minuten.', 'Bad 250–500 g, Fußbad 50–100 g, 20–30 Minuten.'],
    ['Verzenden jullie naar België en Duitsland?', 'Versendet ihr nach Belgien und Deutschland?', 'Ja: €9,95, gratis vanaf €49,95, 3–7 werkdagen. NL: €6,95, gratis vanaf €35, 3–5 werkdagen.', 'Ja: 9,95 €, kostenlos ab 49,95 €, 3–7 Werktage.'],
    ['Kan ik retourneren?', 'Kann ich zurückgeben?', 'Ja, je hebt 14 dagen bedenktijd na ontvangst. Voorwaarden en uitzonderingen: link in bio.', 'Ja, 14 Tage Widerrufsfrist ab Erhalt. Bedingungen und Ausnahmen über den Link in der Bio.']
  ];
  qa.forEach(([q, qd, a, ad], i) => f.push(add(`${d}_post-${i + 2}.jpg`, W, FH, page(W, FH, 'cream',
    `<div style="position:absolute;left:96px;right:96px;top:110px;bottom:170px;display:flex;flex-direction:column;justify-content:center">
      ${MOON(72, 'margin-bottom:50px')}
      <p class="nl" style="font-size:72px;color:var(--plum)">${q}</p><p class="de" style="font-size:52px">${qd}</p>
      <hr class="rule" style="margin:60px 0">
      <p class="sub" style="font-size:42px;line-height:1.38;color:var(--ink)">${a}</p>
      <p class="sub" style="font-size:36px;line-height:1.38;color:var(--muted);font-style:italic;margin-top:26px">${ad}</p>
    </div><div style="position:absolute;right:96px;bottom:80px">${BRAND(40, 'var(--plum)')}</div>`))));
  manifest.push({
    datum: '2026-12-19', dag: 'zaterdag', tijd: '19:30', type: 'carrousel', titel: 'Jullie vragen (FAQ)',
    bestanden: f.map(rel), ...caption(/Zaterdag 19 december 2026: jullie vragen/),
    opmerkingen: ['Slide 3 (2026-12-19_za_post-3.jpg, "Aqua en Magnesium Chloride"): weglaten als INCI niet bevestigd (tegen etiket en PIF).',
      'Standaardset vragen uit het plan. Komen er echte vragen binnen: nieuwe slides laten maken en opnieuw laten controleren.', 'Slide 1: ' + AI]
  });
}

// ---- zo 20 dec: call it a day ----
{
  const f = [add('2026-12-20_zo_post-1.jpg', W, FH, photoBelow({
    src: 'bron:hero-fles.jpg', fx: 70, fy: 50, photoY: 360, fade: 260,
    html: `<h1 class="h" style="font-size:132px">Call it <em>a day.</em></h1>`
  }))];
  manifest.push({
    datum: '2026-12-20', dag: 'zondag', tijd: '20:00', type: 'post', titel: 'Call it a day',
    bestanden: f.map(rel), ...caption(/Zondag 20 december 2026/),
    opmerkingen: ['Plan: eigen telefoonfoto van het nachtkastje; nu hero.webp (zelfde sfeer). ' + STOF, AI,
      '"eerste bestellingen" / "ersten Bestellungen" alleen laten staan als er echt al bestellingen zijn.',
      '[ALLEEN BIJ LAUNCH-AANBOD] laatste-kans-zin uit launch-aanbod.md alleen in de caption (geen ander beeld).']
  });
}

const storiesW2 = () => {
  // 14 dec
  let day = '2026-12-14', s = [];
  s.push({ f: addStory(day, 1, { nl: '3 stappen', de: '3 Schritte', card: { src: 'media:2026-12-14_ma_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Hoeveel sprays gebruik je?', de: 'Wie viele Sprühstöße nimmst du?', moon: true, sticker: 'quiz' }), sticker: stickerInfo('quiz', { opties: ['1–2 keer', '3–5 keer', '30 keer'], juist: '3–5 keer' }) });
  s.push({ f: addStory(day, 3, { nl: 'Waar staat jouw fles?', de: 'Wo steht deine Flasche?', photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 40, z: 1.05 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Nachtkastje / Nachttisch', 'Badkamer / Badezimmer'] }), opm: 'Plan: telefoonfoto fles op nachtkastje. Nu: uitsnede hero.webp. ' + AI });
  s.push({ f: addStory(day, 4, { nl: '€19,95', de: '', ns: 96, photo: { src: 'spray.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop de spray', url: SHOP }) });
  pushStories(day, 'maandag', s);

  // 15 dec
  day = '2026-12-15'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Nieuwe reel', de: 'Neues Reel', card: { src: 'media:2026-12-15_reel-3_cover.jpg', ratio: '9/16' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Hoeveel ml zit er in een fles?', de: 'Wie viel ml?', photo: { src: 'spray.webp', fx: 50, fy: 20, z: 1.6 }, sticker: 'quiz' }), sticker: stickerInfo('quiz', { opties: ['50 ml', '100 ml', '250 ml'], juist: '100 ml' }), opm: 'Plan: telefoonfoto rij flessen. Nu: uitsnede van de dop (zonder etiket, zodat het antwoord niet in beeld staat). ' + GRAFISCH });
  s.push({ f: addStory(day, 3, { nl: 'Wat wil je nog meer zien?', de: 'Was möchtest du noch sehen?', moon: true, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Afvullen / Abfüllen', 'Inpakken / Verpacken'] }), opm: 'Plan: telefoonvideo doos dichtmaken. Nu: effen pruim. ' + GRAFISCH });
  s.push({ f: addStory(day, 4, { nl: 'Met de hand afgevuld · €19,95', de: '', ns: 62, photo: { src: 'spray.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  pushStories(day, 'dinsdag', s);

  // 16 dec
  day = '2026-12-16'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'The Evening Set', de: '', card: { src: 'media:2026-12-16_wo_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { theme: 'cream', nl: 'Voor wie zou jij The Evening Set kopen?', de: 'Für wen würdest du das Set kaufen?', ns: 70, moon: true, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Voor mezelf / Für mich', 'Als cadeau / Als Geschenk'] }) });
  s.push({ f: addStory(day, 3, { nl: 'Verzending NL €6,95, gratis vanaf €35, <span style="white-space:nowrap">3–5 werkdagen</span><br><br>BE/DE €9,95, gratis vanaf €49,95, <span style="white-space:nowrap">3–7 werkdagen</span>', de: 'Versand NL 6,95 €, kostenlos ab 35 €, <span style="white-space:nowrap">3–5 Werktage</span><br>BE/DE 9,95 €, kostenlos ab 49,95 €, <span style="white-space:nowrap">3–7 Werktage</span>', ns: 58, ds: 46, moon: true, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Verzending', url: LEGAL }) });
  s.push({ f: addStory(day, 4, { nl: 'The Evening Set · Spray + Bath Flakes · €39,95', de: '', ns: 62, extra: `<div style="display:flex;gap:24px;margin-top:56px;height:640px">${['spray.webp', 'flakes.webp'].map(x => `<div class="card" style="flex:1;position:relative">${img(x, { z: 1.1 })}</div>`).join('')}</div>`, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }), opm: 'Plan: set-foto; nu spray.webp en flakes.webp naast elkaar. ' + AI });
  pushStories(day, 'woensdag', s, { opm: ['Pas publiceren als The Evening Set op de site en in Shopify staat.'] });

  // 17 dec
  day = '2026-12-17'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Donderdagavond', de: 'Donnerstagabend', photo: { src: 'bron:hero-lamp.jpg', fx: 100, fy: 50, z: 1.3 } }), sticker: null, opm: 'Plan: telefoonvideo 5 s, lamp gaat aan. Nu: uitsnede lamp uit hero.webp. ' + GRAFISCH });
  s.push({ f: addStory(day, 2, { theme: 'cream', nl: 'Thee of niks?', de: 'Tee oder nichts?', moon: true, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Thee / Tee', 'Niks / Nichts'] }) });
  s.push({ f: addStory(day, 3, { nl: 'Wat is jouw avondritueel in één woord?', de: 'Dein Abendritual in einem Wort?', ns: 70, moon: true, sticker: 'vraag' }), sticker: stickerInfo('vraag', { tekst: 'Jouw woord / Dein Wort' }), opm: 'Antwoorden met claims niet delen; privé het standaardantwoord sturen.' });
  s.push({ f: addStory(day, 4, { theme: 'cream', nl: 'Nog vragen voor onze FAQ van zaterdag?', de: 'Noch Fragen für unsere FAQ am Samstag?', ns: 70, moon: true, sticker: 'vraag' }), sticker: stickerInfo('vraag', { tekst: 'Jouw vraag / Deine Frage' }), opm: 'Vragen over gezondheid, slapen, kramp, stress enz.: niet in een story of de FAQ opnemen; privé het standaardantwoord sturen (zie strategie.md).' });
  s.push({ f: addStory(day, 5, { nl: 'Badvlokken · 1 kg · €24,95', de: '', ns: 64, photo: { src: 'flakes.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }) });
  pushStories(day, 'donderdag', s);

  // 18 dec
  day = '2026-12-18'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Voetenbad-avond', de: 'Fußbad-Abend', card: { src: 'media:2026-12-18_reel-4_cover.jpg', ratio: '9/16' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { nl: 'Wat doe jij tijdens een voetenbad?', de: 'Was machst du dabei?', photo: { src: 'flakes.webp', fx: 92, fy: 96, z: 2.1 }, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Boek / Buch', 'Serie / Serie'] }), opm: 'Plan: telefoonfoto teil en plaid. Nu: uitsnede vlokken uit flakes.webp. ' + GRAFISCH });
  s.push({ f: addStory(day, 3, { nl: '1 kg · €24,95', de: '', photo: { src: 'flakes.webp', fx: 50, fy: 50 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop de vlokken', url: SHOP }) });
  pushStories(day, 'vrijdag', s);

  // 19 dec
  day = '2026-12-19'; s = [];
  s.push({ f: addStory(day, 1, { theme: 'cream', nl: 'FAQ staat online', de: 'FAQ ist online', card: { src: 'media:2026-12-19_za_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { theme: 'cream', nl: 'Wist je het? Hoeveel dagen bedenktijd heb je?', de: 'Wie viele Tage Widerrufsfrist?', ns: 70, moon: true, sticker: 'quiz' }), sticker: stickerInfo('quiz', { opties: ['7', '14', '30'], juist: '14' }) });
  s.push({ f: addStory(day, 3, { nl: 'Verzending &amp; retour', de: 'Versand &amp; Rückgabe', moon: true, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Verzending & retour', url: LEGAL }) });
  pushStories(day, 'zaterdag', s, { opm: ['Daarna de FAQ-slides in de highlight FAQ en de verzendinfo in Shipping zetten.'] });

  // [ALLEEN BIJ WINACTIE] 19 dec winnaars
  s = [];
  const o = { dir: 'optioneel/stories', prefix: 'winnaars_' };
  s.push({ f: addStory(day, 1, { nl: 'De winnaars van The Evening Set zijn gekozen!', de: 'Die Gewinner:innen stehen fest!', ns: 66, extra: `<div style="display:flex;gap:24px;margin-top:56px;height:700px">${['spray.webp', 'flakes.webp'].map(x => `<div class="card" style="flex:1;position:relative">${img(x, { z: 1.1 })}</div>`).join('')}</div>` }, o), sticker: null, opm: 'Plan: set-foto; nu spray.webp en flakes.webp. ' + AI });
  s.push({ f: addStory(day, 2, { theme: 'cream', nl: '3 winnaars hebben een bericht van ons gekregen.', de: '', ns: 70, moon: true }, o), sticker: null, opm: 'Versie ZONDER namen (zonder toestemming). Met toestemming: tekst uit het plan "Gefeliciteerd [@naam 1], [@naam 2], [@naam 3]. Jullie krijgen een bericht van @duskandcoeu." in Instagram typen (met @-vermeldingen) op een effen crème achtergrond, bijvoorbeeld frame 4 zonder tekst.' });
  s.push({ f: addStory(day, 3, { nl: 'Let op: wij vragen nooit om betaalgegevens. Alleen berichten van @duskandcoeu zijn echt.', de: 'Wir fragen nie nach Zahlungsdaten.', ns: 64, ds: 50, moon: true }, o), sticker: null });
  s.push({ f: addStory(day, 4, { theme: 'cream', nl: 'Dank je wel voor het meedoen!', de: 'Danke fürs Mitmachen!', moon: true }, o), sticker: null });
  pushStories(day, 'zaterdag', s, { titel: '[ALLEEN BIJ WINACTIE] Winnaarsstory', optioneel: 'ALLEEN BIJ WINACTIE', opm: ['Alleen als de winactie echt heeft gelopen. Winnaars eerst willekeurig kiezen en een bericht sturen.'] });

  // 20 dec
  day = '2026-12-20'; s = [];
  s.push({ f: addStory(day, 1, { nl: 'Call it a day.', de: '', card: { src: 'media:2026-12-20_zo_post-1.jpg', ratio: '4/5' } }), sticker: null, opm: REPOST });
  s.push({ f: addStory(day, 2, { theme: 'cream', nl: 'Wat vond je van onze eerste 2 weken?', de: 'Wie fandest du unsere ersten 2 Wochen?', ns: 70, moon: true, sticker: 'emoji' }), sticker: stickerInfo('emoji-slider', { emoji: 'maan (🌙)', tekst: '(optioneel, vraag staat al in beeld)' }) });
  s.push({ f: addStory(day, 3, { nl: 'Wat wil je in januari zien?', de: 'Was möchtest du im Januar sehen?', moon: true, sticker: 'poll' }), sticker: stickerInfo('poll', { opties: ['Meer bad / Mehr Bad', 'Meer achter de schermen / Mehr Hinter den Kulissen'] }) });
  s.push({ f: addStory(day, 4, { nl: 'Shop', de: '', extra: `<p class="sub" style="font-size:40px;margin-top:22px;color:#efdfc6">NL gratis vanaf €35 · BE/DE gratis vanaf €49,95</p>`, photo: { src: 'bron:hero-fles.jpg', fx: 85, fy: 50, z: 1 }, sticker: 'link' }), sticker: stickerInfo('link', { tekst: 'Shop', url: SHOP }), opm: AI });
  pushStories(day, 'zondag', s);
};

// ---- varianten 8 dec (INCI niet bevestigd) ----
const variants8 = () => {
  const a = story({ theme: 'cream', nl: 'Hoeveel ml zit er in een fles?', de: 'Wie viel ml?', moon: true, sticker: 'quiz' });
  const b = story({ nl: 'Magnesium Spray · 100 ml · €19,95', de: '', ns: 62, photo: { src: 'spray.webp', fx: 50, fy: 50 }, sticker: 'link' });
  const fa = add('varianten/2026-12-08_story-3_zonder-inci.jpg', W, SH, a(false));
  const fb = add('varianten/2026-12-08_story-4_zonder-inci.jpg', W, SH, b(false));
  return [fa, fb];
};

// ---- profielfoto ----
add('profiel.jpg', 1080, 1080, page(1080, 1080, 'plum',
  `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">${MOON(110, 'margin-bottom:46px;margin-top:-30px')}${BRAND(178, '#fbf3e9')}</div>`));

// Volgorde: eerst feed + covers (nodig voor repost-kaarten), dan stories.
const feedCount = items.length;
storiesW1(); storiesW2();
const [va, vb] = variants8();

// Manifest sorteren op datum en type-volgorde
const order = { post: 0, carrousel: 0, reel: 1, story: 2 };
manifest.sort((a, b) => a.datum.localeCompare(b.datum) || (a.optioneel ? 1 : 0) - (b.optioneel ? 1 : 0) || order[a.type] - order[b.type]);
const st8 = manifest.find(m => m.datum === '2026-12-08' && m.type === 'story');
st8.varianten = { 'frame 3 zonder INCI (quiz 50 / 100 / 250 ml, juist: 100 ml)': rel(va), 'frame 4 zonder INCI': rel(vb) };

// ---------- renderen ----------
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  const tmp = path.join(TPL, '_render.html');
  let n = 0;
  for (const it of items) {
    if (FILTER && !it.file.includes(FILTER)) continue;
    await pg.setViewportSize({ width: it.w, height: it.h });
    fs.writeFileSync(tmp, it.html);
    await pg.goto('file://' + tmp, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    const out = path.join(MEDIA, it.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await pg.screenshot({ path: out, type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: it.w, height: it.h } });
    n++;
  }
  fs.unlinkSync(tmp);
  await browser.close();
  const doc = {
    account: '@duskandcoeu',
    paden_relatief_aan: 'content/instagram/',
    status: 'concept, ronde 2: punten van de regelgeving-controleur (afkeuring ronde 1) verwerkt; wacht op nieuwe controle',
    formaten: { feed: '1080x1350 (4:5)', story_en_cover: '1080x1920 (9:16)', profiel: '1080x1080' },
    profielfoto: 'media/profiel.jpg',
    uitleg: {
      sticker_plek: 'media/stories/sticker-plek/ (en media/optioneel/stories/sticker-plek/) bevat hulpversies met een gestippeld vak waar de sticker hoort. Upload de versie uit media/stories/ (zonder stippellijn).',
      optioneel: 'media/optioneel/ = blokken [ALLEEN BIJ WINACTIE]; alleen gebruiken als de eigenaar daarvoor kiest.',
      varianten: 'media/varianten/ = vervangers als de INCI (Aqua, Magnesium Chloride) nog niet bevestigd is.',
      reels: 'reels/*.mp4 maakt de andere bouwer; de covers staan in media/.'
    },
    posts: manifest
  };
  fs.writeFileSync(path.join(MEDIA, 'manifest.json'), JSON.stringify(doc, null, 2) + '\n');
  console.log(`Gerenderd: ${n} beelden (feed/covers/profiel: ${feedCount + 0}, totaal gedefinieerd: ${items.length}). Manifest: ${manifest.length} items.`);
})().catch(e => { console.error(e); process.exit(1); });
