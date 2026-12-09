#!/usr/bin/env node
/* Disegna l'icona della web app di dicembre («Lumière», Mario 9/12/2026 ~11:05: «falla in modo professionale, ma stile Parigi
   e Disneyland… inventati qualcosa di carino») e l'immagine dell'anteprima del link (WhatsApp, Telegram).
   Notte blu della guida: Torre Eiffel dorata davanti, castello da fiaba dietro (generico, non quello di Disneyland),
   luna, stelle e una stella grande «magica». Tutto disegnato qui (niente immagini prese da internet): si rifà uguale.
   La luna di Topolino della testata (prima anche nell'icona) resta nella pagina: la disegna ancora questo strumento.
   Uso:  node tools/fai-icone-dicembre.js            scrive dicembre/icona-*.png e dicembre/anteprima.jpg, e la luna della testata
                                                     dentro dicembre/parigi-disney-natale.html (<image id="lunaT">, WebP nella pagina)
         node tools/fai-icone-dicembre.js <cartella>  scrive solo icone e anteprima in quella cartella (la pagina non la tocca)
   Immagini nuove: alza ?v= in tools/fai-dicembre.py e in dicembre/manifest.webmanifest (lo controlla tools/prova-web-app.js). */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const RADICE = path.resolve(__dirname, '..');
const USCITA = path.resolve(process.argv[2] || path.join(RADICE, 'dicembre'));
const { lunaFoto } = require('./luna-topolino.js');

const NOME = 'Lumière';

// Torre Eiffel: lato sinistro dall'alto in basso [x rispetto al centro, y] o ['Q', controllo x, y, punto x, y]; il destro è lo specchio
const LATO = [[-2.5, 64], [-2.5, 92], [-9, 92], [-9, 104], [-6, 104], ['Q', -10, 230, -21, 300], [-34, 300], [-34, 312], [-26, 312], ['Q', -33, 350, -50, 368], [-72, 368], [-72, 383], [-58, 383], ['Q', -62, 418, -78, 440], [-48, 440]];
function torre(cx) {
  const d = [`M${cx},58`];
  for (const p of LATO) d.push(p[0] === 'Q' ? `Q${cx + p[1]},${p[2]} ${cx + p[3]},${p[4]}` : `L${cx + p[0]},${p[1]}`);
  d.push(`C${cx - 40},410 ${cx - 26},394 ${cx},393 C${cx + 26},394 ${cx + 40},410 ${cx + 48},440`);
  const g = [...LATO].reverse();
  for (let i = 1; i < g.length; i++) {
    const a = g[i - 1], b = g[i], bx = b[0] === 'Q' ? b[3] : b[0], by = b[0] === 'Q' ? b[4] : b[1];
    d.push(a[0] === 'Q' ? `Q${cx - a[1]},${a[2]} ${cx - bx},${by}` : `L${cx - bx},${by}`);
  }
  const p = d.join(' ') + 'Z';
  // metà destra un po' più scura: dà volume
  return `<path d="${p}" fill="url(#oro)"/><clipPath id="mezza${cx}"><rect x="${cx}" y="0" width="200" height="512"/></clipPath>
  <path d="${p}" fill="#7A4A08" opacity=".22" clip-path="url(#mezza${cx})"/>`;
}

function stella(x, y, r, o = 1) {
  const k = r * 0.18;
  return `<path d="M${x},${y - r} Q${x + k},${y - k} ${x + r},${y} Q${x + k},${y + k} ${x},${y + r} Q${x - k},${y + k} ${x - r},${y} Q${x - k},${y - k} ${x},${y - r}Z" fill="#FFF4D6" opacity="${o}"/>`;
}

function castello(dx) {
  const merli = (x0, y, n, passo) => Array.from({ length: n }, (_, i) => `<rect x="${x0 + i * passo}" y="${y}" width="9" height="10"/>`).join('');
  const fin = [[357, 232], [357, 262], [332, 330], [352, 330], [372, 330], [390, 330], [309, 312], [405, 300], [437, 345]]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="9" rx="2.5" fill="#FFD98A" opacity=".95"/>`).join('');
  return `<g transform="translate(${dx} 0)">
  <g fill="url(#cast)"><rect x="282" y="372" width="178" height="70"/>${merli(284, 364, 12, 15)}
   <rect x="318" y="300" width="88" height="142"/>${merli(318, 292, 6, 16)}
   <rect x="344" y="206" width="34" height="100"/><rect x="340" y="200" width="42" height="9" rx="2"/>
   <rect x="300" y="282" width="26" height="160"/><rect x="297" y="278" width="32" height="7" rx="2"/>
   <rect x="396" y="270" width="26" height="172"/><rect x="393" y="266" width="32" height="7" rx="2"/>
   <rect x="430" y="322" width="20" height="120"/><rect x="427" y="318" width="26" height="6" rx="2"/></g>
  <g fill="url(#tetto)"><path d="M338,202 L361,128 L384,202Z"/><path d="M295,280 L313,226 L331,280Z"/>
   <path d="M391,268 L409,208 L427,268Z"/><path d="M426,320 L440,284 L454,320Z"/></g>
  <rect x="360" y="100" width="2.4" height="30" fill="#8EA0F0"/><path d="M362.4,102 L378,107 L362.4,112Z" fill="#F4C35A"/>
  <path d="M350,442 L350,410 Q362,394 374,410 L374,442Z" fill="#0E1840"/>${fin}</g>`;
}

function defs() {
  return `<defs>
  <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26388A"/><stop offset=".55" stop-color="#131E4E"/><stop offset="1" stop-color="#0A1230"/></linearGradient>
  <radialGradient id="alone" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F4C35A" stop-opacity=".42"/><stop offset=".45" stop-color="#F4C35A" stop-opacity=".1"/><stop offset="1" stop-color="#F4C35A" stop-opacity="0"/></radialGradient>
  <linearGradient id="oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0C2"/><stop offset=".45" stop-color="#F6C85F"/><stop offset="1" stop-color="#D4952A"/></linearGradient>
  <linearGradient id="cast" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A5EC0"/><stop offset="1" stop-color="#25337A"/></linearGradient>
  <linearGradient id="tetto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AAAF5"/><stop offset="1" stop-color="#5A6ED0"/></linearGradient>
  <mask id="falce"><rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff"/><circle cx="128" cy="100" r="34" fill="#000"/></mask>
 </defs>`;
}

/* Soggetti nel quadrato 512×512 (senza cielo né terra): luna, stelle, castello, torre. */
function soggetti() {
  const puntini = [[60, 60, 2.4, .7], [178, 48, 2, .6], [380, 170, 2.2, .6], [470, 60, 2, .6], [52, 180, 2, .5], [150, 190, 1.8, .5],
    [330, 120, 2, .55], [486, 140, 1.8, .5], [40, 330, 1.8, .4], [480, 300, 1.8, .4]]
    .map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF4D6" opacity="${o}"/>`).join('');
  return `<circle cx="108" cy="114" r="38" fill="#FFF1C9" mask="url(#falce)"/>
  ${stella(430, 96, 30)}${stella(300, 70, 11, .9)}${stella(472, 206, 9, .8)}${stella(96, 250, 9, .75)}${stella(246, 150, 7, .7)}${puntini}
  ${castello(-18)}${torre(200)}`;
}
const terra = (x, l) => `<path d="M${x},452 Q${x + l / 2},424 ${x + l},452 L${x + l},700 L${x},700Z" fill="#0A1230"/>
  <path d="M${x},452 Q${x + l / 2},424 ${x + l},452" fill="none" stroke="#3A4C9E" stroke-width="2" opacity=".7"/>`;

function svgIcona(lato, protetta) {
  // «protetta» (maskable): Android può ritagliare l'icona a cerchio, quindi il disegno sta nell'80 % centrale
  const k = protetta ? 0.8 : 1, sp = 256 * (1 - k);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${lato}" height="${lato}" viewBox="0 0 512 512">${defs()}
  <rect width="512" height="512" fill="url(#cielo)"/><ellipse cx="215" cy="410" rx="310" ry="250" fill="url(#alone)"/>
  <g transform="translate(${sp} ${sp}) scale(${k})">${soggetti()}${terra(-400, 1312)}</g></svg>`;
}

/* Anteprima del link: 1200×630, scritte a sinistra, la stessa scena dell'icona a destra. */
function svgAnteprima() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${defs()}
  <rect width="1200" height="630" fill="url(#cielo)"/><ellipse cx="860" cy="560" rx="560" ry="330" fill="url(#alone)"/>
  ${[[90, 70, 2.2], [300, 50, 2], [520, 90, 2.4], [610, 40, 1.8], [40, 520, 1.8], [560, 520, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF4D6" opacity=".55"/>`).join('')}
  <g transform="translate(640 22) scale(1.13)">${soggetti()}</g>
  <g transform="translate(0 89) scale(2.344 1.13)">${terra(0, 512)}</g>
  <g font-family="'Bricolage Grotesque', Figtree, sans-serif">
   <text x="64" y="168" font-family="Figtree, sans-serif" font-weight="700" font-size="34" fill="#F6C85F" letter-spacing="1">13 – 17 dicembre 2026</text>
   <text x="58" y="300" font-weight="800" font-size="128" fill="#F1F5FF">${NOME}</text>
   <text x="64" y="378" font-family="Figtree, sans-serif" font-weight="700" font-size="40" fill="#F6C85F">Parigi e Disneyland</text>
   <text x="64" y="436" font-family="Figtree, sans-serif" font-weight="600" font-size="31" fill="#C9D4F0">Mercatini, Disney e giorno per giorno</text>
  </g></svg>`;
}

async function main() {
  fs.mkdirSync(USCITA, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const disegna = async (svg, l, a, file, tipo) => {
    await page.setViewportSize({ width: l, height: a });
    await page.setContent(`<!doctype html><html><head><meta charset="utf-8">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Figtree:wght@600;700&display=block">
      <style>html,body{margin:0;background:#0A1230}svg{display:block}</style></head><body>${svg}</body></html>`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const opz = { path: path.join(USCITA, file), clip: { x: 0, y: 0, width: l, height: a } };
    if (tipo === 'jpeg') Object.assign(opz, { type: 'jpeg', quality: 86 });
    await page.screenshot(opz);
    console.log(`Scritto ${path.relative(RADICE, opz.path)} (${l}×${a}, ${Math.round(fs.statSync(opz.path).size / 1024)} KB)`);
  };
  for (const lato of [512, 192, 180]) await disegna(svgIcona(lato, false), lato, lato, `icona-${lato}.png`);
  await disegna(svgIcona(512, true), 512, 512, 'icona-maskable-512.png');
  await disegna(svgAnteprima(), 1200, 630, 'anteprima.jpg', 'jpeg');
  if (!process.argv[2]) await lunaTestata(page);
  await browser.close();
}

/* Luna della testata della pagina: solo la luna (niente alone né stelline), disegnata grande (r 72) e salvata come WebP
   dentro la pagina; nella testata è larga 42 unità (6 volte più piccola): nitida anche su schermi grandi. */
async function lunaTestata(page) {
  const r = 72, l = 252, a = 186;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${a}" viewBox="0 0 ${l} ${a}">${lunaFoto(l / 2, 3 + 1.525 * r, r, { id: 'lt', alone: false, stelle: false })}</svg>`;
  await page.setViewportSize({ width: l, height: a });
  await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;background:transparent}svg{display:block}</style></head><body>${svg}</body></html>`);
  const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: l, height: a } });
  const dati = await page.evaluate(async (b64) => {
    const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    c.getContext('2d').drawImage(img, 0, 0);
    return c.toDataURL('image/webp', 0.9);
  }, png.toString('base64'));
  if (!dati.startsWith('data:image/webp;base64,')) throw new Error('WebP non riuscito');
  const PAGINA = path.join(RADICE, 'dicembre', 'parigi-disney-natale.html');
  const html = fs.readFileSync(PAGINA, 'utf8');
  const cerca = /(<image id="lunaT"[^>]*? href=")data:image\/webp;base64,[^"]*(")/;
  if (!cerca.test(html)) throw new Error('Nella pagina manca <image id="lunaT" … href="data:image/webp;base64,…">');
  fs.writeFileSync(PAGINA, html.replace(cerca, `$1${dati}$2`));
  console.log(`Scritta la luna della testata in ${path.relative(RADICE, PAGINA)} (${Math.round(dati.length / 1024)} KB di testo)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
