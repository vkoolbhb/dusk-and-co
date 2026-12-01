// Rendert de etiketten naar pdf (drukklaar) en png (voorbeeld + proef) en controleert de opmaak.
// Gebruik:  node etiket/render.mjs
// Vereist Playwright (Chromium). Pad naar Playwright via PLAYWRIGHT_MODULE of de standaard globale installatie.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { execFileSync } from 'node:child_process';

// Zet 300 dpi in de png (pHYs-blok), zodat drukkers en programma's het juiste formaat zien.
function setDpi(file, dpi = 300) {
  const buf = readFileSync(file), ppm = Math.round(dpi / 0.0254);
  const data = Buffer.alloc(9); data.writeUInt32BE(ppm, 0); data.writeUInt32BE(ppm, 4); data[8] = 1;
  const type = Buffer.from('pHYs'), len = Buffer.alloc(4), crc = Buffer.alloc(4);
  len.writeUInt32BE(9); crc.writeUInt32BE(crc32(Buffer.concat([type, data])) >>> 0);
  const ihdrEnd = 8 + 8 + 13 + 4; // handtekening + IHDR
  writeFileSync(file, Buffer.concat([buf.subarray(0, ihdrEnd), len, type, data, crc, buf.subarray(ihdrEnd)]));
}

const pwPath = process.env.PLAYWRIGHT_MODULE || '/opt/node-tools/node_modules/playwright/index.mjs';
const { chromium } = await import(pwPath);

const dir = path.dirname(fileURLToPath(import.meta.url));
const MM = 96 / 25.4;            // CSS-pixels per mm
const DPI_SCALE = 300 / 96;      // 300 dpi
const BLEED = 3, SAFE = 3;

const labels = [
  { name: 'spray-etiket', w: 146, h: 51, preview: 'spray-etiket-preview.png', proof: 'spray-etiket-proef.png' },
  { name: 'vlokken-voorkant', w: 106, h: 106, preview: 'vlokken-voorkant.png', proof: 'vlokken-voorkant-proef.png' },
  { name: 'vlokken-achterkant', w: 106, h: 106, preview: 'vlokken-achterkant.png', proof: 'vlokken-achterkant-proef.png' },
];

const browser = await chromium.launch();
let problems = 0;
for (const L of labels) {
  if (!existsSync(path.join(dir, L.name + '.html'))) continue;
  const url = pathToFileURL(path.join(dir, L.name + '.html')).href;
  const vw = Math.ceil(L.w * MM), vh = Math.ceil(L.h * MM);

  // 1. Drukklare pdf (zonder hulplijnen)
  {
    const page = await browser.newPage();
    await page.goto(url); await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(dir, L.name + '.pdf'), width: L.w + 'mm', height: L.h + 'mm', printBackground: true, pageRanges: '1' });
    // Exact formaat + TrimBox/BleedBox (Chromium rondt de paginagrootte iets af)
    process.stdout.write(execFileSync('python3', [path.join(dir, 'pdf-boxen.py'), path.join(dir, L.name + '.pdf'), String(L.w), String(L.h), String(BLEED)]).toString());
    await page.close();
  }

  // 2. Png's op 300 dpi
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: DPI_SCALE });
  const page = await ctx.newPage();
  await page.goto(url); await page.evaluate(() => document.fonts.ready);

  // Controle: tekst en vormen binnen de veilige zone, geen overlap, geen overloop, kleinste lettergrootte
  const report = await page.evaluate(({ w, h, MM, BLEED, SAFE }) => {
    const s = (BLEED + SAFE) * MM, R = w * MM - s, B = h * MM - s, tol = 0.5;
    const out = { outside: [], overlaps: [], overflow: [], minPt: 99, sizes: {} };
    const items = [];
    const walker = document.createTreeWalker(document.querySelector('.sheet'), NodeFilter.SHOW_TEXT);
    let n, id = 0;
    while ((n = walker.nextNode())) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement; if (el.closest('.guide')) continue;
      const cs = getComputedStyle(el); if (cs.display === 'none') continue;
      const pt = parseFloat(cs.fontSize) * 0.75;
      out.minPt = Math.min(out.minPt, pt); out.sizes[pt.toFixed(2)] = (out.sizes[pt.toFixed(2)] || 0) + 1;
      const r = document.createRange(); r.selectNodeContents(n);
      for (const rc of r.getClientRects()) if (rc.width > 0) items.push({ id, el: el.closest('svg') ? 'svg-tekst' : el.tagName, t: n.textContent.trim().slice(0, 30), x: rc.left, y: rc.top, r: rc.right, b: rc.bottom, glyph: true });
      id++;
    }
    for (const el of document.querySelectorAll('.sheet svg, .lot-box, .rule')) {
      const rc = el.getBoundingClientRect(); items.push({ id: id++, el: el.className.baseVal || el.className, t: '', x: rc.left, y: rc.top, r: rc.right, b: rc.bottom });
    }
    for (const it of items) {
      if (it.x < s - tol || it.y < s - tol || it.r > R + tol || it.b > B + tol)
        out.outside.push(`${it.el} "${it.t}" ${(it.x / MM).toFixed(2)},${(it.y / MM).toFixed(2)}-${(it.r / MM).toFixed(2)},${(it.b / MM).toFixed(2)} mm`);
    }
    // Overlap tussen tekstregels van verschillende tekstknopen (letterkop-hoogte, kleine marge)
    const g = items.filter(i => i.glyph);
    for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
      const a = g[i], b = g[j]; if (a.id === b.id) continue;
      const ix = Math.min(a.r, b.r) - Math.max(a.x, b.x), iy = Math.min(a.b, b.b) - Math.max(a.y, b.y);
      // regels in dezelfde alinea raken elkaar soms (regelafstand < letterkop): alleen echte overlap > 0,6 mm verticaal telt
      if (ix > 0.5 && iy > 0.6 * MM) out.overlaps.push(`"${a.t}" x "${b.t}"`);
    }
    for (const el of document.querySelectorAll('.sheet *')) {
      if (el.closest('svg') || el.classList.contains('guide')) continue;
      if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== 'visible') out.overflow.push(el.className);
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && !['SPAN', 'B'].includes(el.tagName)) out.overflow.push('breedte: ' + (el.className || el.tagName));
    }
    // Hoogte van de inhoud t.o.v. beschikbare ruimte per blok (marge in mm)
    out.room = [...document.querySelectorAll('[data-check]')].map(el => {
      const kids = [...el.children]; const last = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
      const sumH = kids.reduce((a, k) => a + k.getBoundingClientRect().height, 0);
      return `${el.dataset.check}: hoogte ${(el.clientHeight / MM).toFixed(1)} mm, inhoud ${(el.scrollHeight / MM).toFixed(1)} mm`;
    });
    return out;
  }, { w: L.w, h: L.h, MM, BLEED, SAFE });

  console.log(`\n== ${L.name} (${L.w} x ${L.h} mm) ==`);
  console.log('kleinste lettergrootte:', report.minPt.toFixed(2), 'pt; gebruikt (pt: aantal):', JSON.stringify(report.sizes));
  if (report.room.length) console.log(report.room.join('\n'));
  for (const k of ['outside', 'overlaps', 'overflow']) {
    if (report[k].length) { problems += report[k].length; console.log(`PROBLEEM ${k}:`, report[k].join('\n  ')); }
  }

  // Voorbeeld: eindformaat (afloop eraf geknipt), zonder hulplijnen
  await page.screenshot({ path: path.join(dir, L.preview), clip: { x: BLEED * MM, y: BLEED * MM, width: (L.w - 2 * BLEED) * MM, height: (L.h - 2 * BLEED) * MM } });
  // Proef: volledig document met snijlijn (magenta) en veilige zone (blauw gestreept)
  await page.evaluate(() => document.body.classList.add('proef'));
  await page.screenshot({ path: path.join(dir, L.proof), clip: { x: 0, y: 0, width: L.w * MM, height: L.h * MM } });
  setDpi(path.join(dir, L.preview)); setDpi(path.join(dir, L.proof));
  await ctx.close();
}
await browser.close();
console.log(problems ? `\n${problems} probleem/problemen gevonden` : '\nGeen problemen gevonden');
