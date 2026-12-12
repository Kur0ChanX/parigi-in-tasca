/* Prova della web app di dicembre e della guida di novembre sullo stesso sito, anche senza rete.
   Uso: node tools/prova-web-app.js   (esce con 1 se una riga è FALSO)
   Accende da sola un sito di prova su localhost con il percorso /parigi-in-tasca/, come GitHub Pages. */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const os = require('os'); const path = require('path');
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sito-'));
fs.symlinkSync(path.resolve(__dirname, '..'), path.join(DIR, 'parigi-in-tasca'));
const PORTA = 8800 + Math.floor(Math.random() * 100);
const server = spawn('python3', ['-m', 'http.server', String(PORTA), '--bind', '127.0.0.1'], { cwd: DIR, stdio: 'ignore' });
const B = `http://localhost:${PORTA}/parigi-in-tasca/`;
let falsi = 0;
const ok = (n, v) => { if (!v) falsi++; console.log((v ? 'VERO  ' : 'FALSO ') + n); };
const sw = (p) => p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 10000 }).catch(() => {});
(async () => {
  // ERRORI 09/12 (Controllo 41): `waitForFunction` con una funzione async non aspetta (la promessa vale «vero»)
  { const cerca = 'waitForFunction(' + 'async'; const dove = fs.readdirSync(__dirname).filter((n) => /\.m?js$/.test(n) && fs.readFileSync(path.join(__dirname, n), 'utf8').includes(cerca));
    ok('prove: nessuna attesa con funzione async (non aspetterebbe)', dove.length === 0); if (dove.length) console.log('  in:', dove.join(', ')); }
  await new Promise((r) => setTimeout(r, 800));
  const b = await chromium.launch({ executablePath: fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined });
  // Mario: ha già la guida di novembre, poi apre dicembre
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => { errs.push(e.message); console.log('ERRORE NELLA PAGINA: ' + e.message); });
  await p.goto(B); await sw(p); await p.reload(); await p.waitForTimeout(800);
  const nov = await p.title();
  await p.goto(B + 'dicembre/'); await sw(p);
  // la pagina può essere già comandata da quello di novembre (scope /): si aspetta che quello di dicembre sia attivo, poi si ricarica
  // niente funzione async qui: Playwright 1.63 prende la promessa per «vero» e non aspetta (ERRORI 09/12, Controllo 41)
  await p.waitForFunction(() => { navigator.serviceWorker.getRegistration('./').then((r) => { window.__swDic = !!(r && r.active && r.active.state === 'activated' && r.active.scriptURL.endsWith('/dicembre/sw.js')); }); return window.__swDic === true; }, null, { timeout: 10000, polling: 200 }).catch(() => {});
  await p.reload(); await p.waitForTimeout(1200);
  ok('dicembre: titolo giusto', (await p.title()) === 'Lumière · Parigi e Disneyland');
  await p.waitForFunction(() => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith('/dicembre/sw.js'), null, { timeout: 8000 }).catch(() => {}); // primo avvio lento (E del 21/11)
  { const c = await p.evaluate(() => (navigator.serviceWorker.controller || {}).scriptURL || 'nessuno'); ok('dicembre: service worker suo', c.endsWith('/dicembre/sw.js')); if (!c.endsWith('/dicembre/sw.js')) console.log('  comanda:', c, '· pagina:', p.url()); }
  const cassetti = await p.evaluate(async () => {
    const o = {};
    for (const k of await caches.keys()) {
      const c = await caches.open(k);
      const url = location.origin + (k.includes('natale') ? '/parigi-in-tasca/dicembre/' : '/parigi-in-tasca/');
      const r = await c.match(url);
      o[k] = r ? ((await r.text()).match(/<title>([^<]*)/) || [, '?'])[1] : null;
    }
    return o;
  });
  console.log('   cassetti:', JSON.stringify(cassetti), '· novembre:', nov);
  ok('cassetto di novembre ha ancora novembre', cassetti['parigi-in-tasca-v1'] === nov);
  await ctx.setOffline(true);
  await p.goto(B); ok('senza rete: novembre apre novembre', (await p.title()) === nov);
  await p.goto(B + 'dicembre/'); ok('senza rete: dicembre apre dicembre', (await p.title()) === 'Lumière · Parigi e Disneyland');
  ok('senza rete: la guida nuova si apre con «Adesso»', !!(await p.$('#nowCard .lbl')));
  await ctx.close();
  // L'amico: apre solo dicembre
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 } }); const q = await c2.newPage();
  q.on('pageerror', (e) => { errs.push(e.message); console.log('ERRORE NELLA PAGINA: ' + e.message); });
  await q.goto(B + 'dicembre/'); await sw(q);
  ok('amico: manifest letto', await q.evaluate(async () => (await (await fetch('manifest.webmanifest')).json()).name === 'Lumière · Parigi e Disneyland'));
  ok('amico: noindex', await q.evaluate(() => document.querySelector('meta[name=robots]').content.includes('noindex')));
  // Icone e anteprima del link (WhatsApp vuole og:title, og:description, og:url non vuoti e og:image assoluta sotto 600 KB)
  const icone = await q.evaluate(async () => {
    const misura = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => ok('rotta'); i.src = src; });
    const m = await (await fetch('manifest.webmanifest')).json();
    const out = {};
    for (const ic of m.icons) out[ic.src + ' ' + ic.purpose] = (await misura(ic.src)) === ic.sizes;
    out['apple-touch-icon 180'] = (await misura(document.querySelector('link[rel=apple-touch-icon]').href)) === '180x180';
    out['maskable c\'è'] = m.icons.some((ic) => ic.purpose === 'maskable');
    return out;
  });
  ok('amico: icone giuste (' + Object.keys(icone).length + ')', Object.values(icone).every(Boolean)); if (!Object.values(icone).every(Boolean)) console.log(icone);
  // Icone cambiate → ?v= alzato in tutti e due i posti (pagina e manifest), sennò il telefono tiene l'icona vecchia
  const versioni = await q.evaluate(async () => {
    const v = (src) => (String(src).match(/\?v=(\d+)/) || [])[1] || 'manca';
    const m = await (await fetch('manifest.webmanifest')).json();
    return [...[...document.querySelectorAll('link[rel=icon],link[rel=apple-touch-icon]')].map((l) => v(l.getAttribute('href'))), ...m.icons.map((ic) => v(ic.src))];
  });
  ok('icone: stesso ?v= nella pagina e nel manifest (' + versioni[0] + ')', versioni.length === 5 && versioni[0] !== 'manca' && new Set(versioni).size === 1); if (new Set(versioni).size !== 1) console.log(versioni);
  const og = await q.evaluate(() => Object.fromEntries([...document.querySelectorAll('meta[property^="og:"],meta[name="twitter:card"]')].map((m) => [m.getAttribute('property') || m.name, m.content])));
  ok('anteprima: titolo, descrizione e indirizzo pieni', !!(og['og:title'] && og['og:description'] && og['og:url'] === 'https://kur0chanx.github.io/parigi-in-tasca/dicembre/'));
  ok('anteprima: descrizione ≤ 80 lettere', og['og:description'].length <= 80);
  ok('anteprima: immagine grande su Telegram', og['twitter:card'] === 'summary_large_image');
  const img = (og['og:image'] || '').match(/^https:\/\/kur0chanx\.github\.io\/parigi-in-tasca\/dicembre\/([\w-]+\.jpg)(\?v=\d+)?$/);
  ok('anteprima: immagine con indirizzo intero', !!img);
  const fileImg = img && path.join(__dirname, '..', 'dicembre', img[1]);
  ok('anteprima: file sotto 300 KB', !!fileImg && fs.existsSync(fileImg) && fs.statSync(fileImg).size < 300 * 1024);
  ok('anteprima: 1200×630', !!img && await q.evaluate((src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth === 1200 && i.naturalHeight === 630); i.onerror = () => ok(false); i.src = src; }), img[1]));
  ok('anteprima: in testa alla pagina (primi 300 KB)', fs.readFileSync(path.join(__dirname, '..', 'dicembre', 'index.html'), 'utf8').indexOf('og:image') < 4000);
  ok('service worker di novembre: cancella solo i suoi cassetti', /k\.filter\(\(n\) => n\.startsWith\('parigi-in-tasca-'\) && n !== CASSETTO\)/.test(fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8')));
  // C33 (9/12): guida nuova per il viaggio, una schermata per volta
  const nuova = async (q0, ora, hash) => { await q0.goto(B + 'dicembre/' + (ora ? '?ora=' + ora : '') + (hash || '')); await q0.waitForTimeout(500); };
  await nuova(q, '2026-12-10T21:00', '#adesso');
  const prima = await q.evaluate(() => ({ s: [...document.querySelectorAll('main>section')].filter((s) => s.classList.contains('on')).map((s) => s.id), cnt: !!document.querySelector('#nowCard .cnt'), check: document.querySelectorAll('#prima li').length, nav: document.querySelectorAll('nav.bar a').length }));
  ok('C33: prima del viaggio «Adesso» col conto alla rovescia, 6 cose da fare, 6 schede in basso (C34: + Mangiare)', prima.s.join() === 'adesso' && prima.cnt && prima.check === 6 && prima.nav === 6); if (!prima.cnt) console.log(prima);
  await nuova(q, '2026-12-13T12:40', '#adesso');
  const dom = await q.evaluate(() => ({ big: document.querySelector('#nowCard .big').textContent, nx: (document.querySelector('#nowCard .cd, #nowCard .next') || {}).textContent || '', go: !!document.querySelector('#nowCard a.btn.pri') }));
  ok('C33: domenica 12:40 «Adesso» = mercatino di Notre-Dame, dopo Saint-Michel alle 13:20 (C34: mattina +10 minuti), «Portami lì»', /Mercatino di Notre-Dame/.test(dom.big) && /13:20/.test(dom.nx) && /Saint-Michel/.test(dom.nx) && dom.go); if (!/Notre-Dame/.test(dom.big)) console.log(dom);
  // C34: conto alla rovescia (Citymapper), barra della giornata, scheda del portafoglio del momento
  const c34 = await q.evaluate(() => ({ cd: (document.querySelector('#cdN') || {}).textContent || '', dots: document.querySelectorAll('#nowCard .dbar .dot').length, cur: document.querySelectorAll('#nowCard .dbar .dot.c').length, wal: (document.querySelector('#walNow .wc') || {}).dataset || {}, top: getComputedStyle(document.querySelector('header.top')).position }));
  ok('C34: domenica 12:40 conto alla rovescia «40 min» (C34: mattina +10), barra con 18 tappe e quella di adesso, scheda «Appartamento», testata che scorre via (Mario 11/12: niente banda vuota in alto)', c34.cd === '40 min' && c34.dots === 18 && c34.cur === 1 && c34.wal.w === 'casa' && c34.top === 'relative'); if (c34.cd !== '40 min' || c34.top !== 'relative' || c34.dots !== 18 || c34.wal.w !== 'casa') console.log(c34);
  await nuova(q, '2026-12-17T08:07', '#adesso');
  const c34b = await q.evaluate(() => ({ cd: (document.querySelector('#cdN') || {}).textContent || '', urg: !!document.querySelector('#cd.urg'), wal: ((document.querySelector('#walNow .wc') || {}).dataset || {}).w }));
  ok('C34: giovedì 8:07 «3 min 0 s» in rosso, scheda «Volo di ritorno»', c34b.cd === '3 min 0 s' && c34b.urg && c34b.wal === 'rit'); if (!c34b.urg || c34b.wal !== 'rit') console.log(c34b);
  await nuova(q, '2026-12-13T12:40', '#info');
  const c34c = await q.evaluate(async () => { const n = document.querySelectorAll('#wal .wc').length; document.querySelector('#wal .wc[data-w="casa"]>button').click(); await new Promise((r) => setTimeout(r, 300)); const a = document.querySelector('#wal .wc.op'); const casa = a && a.dataset.w === 'casa' && /Charbonni/.test(a.textContent) && !!a.querySelector('a[href*="google.com/maps"]') && !!a.querySelector('[data-copy]'); document.querySelector('#wal .wc[data-w="rit"]>button').click(); await new Promise((r) => setTimeout(r, 300)); return { n, casa, una: document.querySelectorAll('#wal .wc.op').length, rit: (document.querySelector('#wal .wc.op') || {}).dataset.w }; });
  ok('C34: portafoglio con 5 schede; se ne apre una alla volta (casa con Maps e «Copia», poi ritorno)', c34c.n === 5 && c34c.casa && c34c.una === 1 && c34c.rit === 'rit'); if (!c34c.casa || c34c.una !== 1) console.log(c34c);
  { // v64 (Mario 10/12 08:44–08:45): conto alla rovescia, Malefica intera che saluta, polvere ai tocchi, neve spegnibile e ricordata, fuochi in Disney
    await nuova(q, '2026-12-11T10:00', '#adesso'); await q.waitForTimeout(900);
    const ab = await q.evaluate(async () => { const z = (ms) => new Promise((x) => setTimeout(x, ms)); const r = { conto: !document.getElementById('conto').hidden && document.querySelector('#conto .c2').textContent, sal: (document.querySelector('#adesso .sal img') || {}).src || '' };
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 300 })); r.polvere = document.querySelectorAll('.pt').length;
      const b = document.getElementById('neveBtn'); b.click(); r.spenta = localStorage.getItem('pdn-neve') === '0' && /spenta/.test(b.textContent); b.click(); r.riaccesa = localStorage.getItem('pdn-neve') === '1';
      location.hash = '#disney'; await z(400); r.fuochi = !!document.querySelector('#disney .ft canvas.fuochi'); r.salDis = !!document.querySelector('#disney .sal'); return r; });
    await nuova(q, '2026-12-14T10:00', '#adesso'); await q.waitForTimeout(300); const dopo = await q.evaluate(() => document.getElementById('conto').hidden);
    ok('v64: conto alla rovescia (2 giorni), Malefica intera saluta, polvere al tocco, neve spenta e riaccesa e ricordata, fuochi e saluto in Disney; il 14 dopo le 9 il conto sparisce', ab.conto === '2 giorni' && /sal-malefica\.webp$/.test(ab.sal) && ab.polvere === 14 && ab.spenta && ab.riaccesa && ab.fuochi && ab.salDis && dopo); if (!(ab.conto === '2 giorni' && ab.fuochi && dopo)) console.log(ab, dopo);
  }
  { // meteo ora per ora con dati finti (Open-Meteo, due posti): la domenica pioggia dalle 15, freddo
    // Mario 10/12: 3 fonti. mf = Météo-France (solo 12 e 13, pioggia in mm, niente %), ec = Centro europeo (tutti i giorni, %), de = tedesco
    const H = (d0, mf) => { const t = [], te = [], ap = [], pp = [], pr = [], wc = [], ws = []; for (let d = 0; d < 6; d++) for (let h = 0; h < 24; h++) { const day = '2026-12-1' + (2 + d), fuori = mf && d > 1; t.push(day + 'T' + String(h).padStart(2, '0') + ':00'); te.push(fuori ? null : 5); ap.push(fuori ? null : d0 && day === '2026-12-13' ? 1 : 4); pp.push(mf ? null : day === '2026-12-13' && h >= 15 ? 70 : 10); pr.push(fuori ? null : day === '2026-12-13' && h >= 15 ? 1.2 : 0); wc.push(fuori ? null : 3); ws.push(fuori ? null : 10); } return { time: t, temperature_2m: te, apparent_temperature: ap, precipitation_probability: pp, precipitation: pr, weather_code: wc, wind_speed_10m: ws }; };
    const D = (mf) => ({ time: ['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17'], weather_code: mf ? [3, 61, null, null, null, null] : [3, 61, 3, 3, 3, 3], temperature_2m_max: [8, 8, 8, 8, 8, 8], temperature_2m_min: [2, 2, 2, 2, 2, 2], precipitation_probability_max: mf ? [null, null, null, null, null, null] : [10, 70, 10, 10, 10, 10], precipitation_sum: [0, 4.8, 0, 0, 0, 0] });
    const finto = (mf) => JSON.stringify([{ daily: D(mf), hourly: H(true, mf) }, { daily: D(mf), hourly: H(false, mf) }]);
    const chiesti = [];
    const qm = await c2.newPage(); await qm.route('https://api.open-meteo.com/**', (r) => { const m = new URL(r.request().url()).searchParams.get('models'); chiesti.push(m); r.fulfill({ status: 200, contentType: 'application/json', body: finto(m === 'meteofrance_seamless') }); });
    await qm.goto(B + 'dicembre/?ora=2026-12-13T12:40#adesso'); await qm.waitForTimeout(900);
    const mt = await qm.evaluate(async () => { const q = (s) => document.querySelector(s); const r = { giorni: document.querySelectorAll('#meteo button').length, stelle: document.querySelectorAll('#meteo sup').length, ore: document.querySelectorAll('#ore div').length, ora: (q('#ore .now') || {}).textContent || '', tip: q('#tip').textContent, tit: q('#oreTit').textContent, nota: q('#meteoNota').textContent, on: (q('#fonti button.on') || {}).dataset?.f }; q('#meteo button[data-md="2026-12-15"]').click(); await new Promise((x) => setTimeout(x, 200)); r.tit2 = q('#oreTit').textContent; r.tip2 = q('#tip').textContent;
      q('#fonti button[data-f="ec"]').click(); await new Promise((x) => setTimeout(x, 300)); r.stelleEc = document.querySelectorAll('#meteo sup').length; r.titEc = q('#oreTit').textContent; r.goccia = q('#meteo button[data-md="2026-12-13"] .muted').textContent;
      q('#fonti button[data-f="de"]').click(); await new Promise((x) => setTimeout(x, 400)); r.titDe = q('#oreTit').textContent; r.salvata = localStorage.getItem('pdn-meteo-fonte'); return r; });
    ok('C34: meteo ora per ora (domenica a Parigi dalle 7: ombrello dalle 15, guanti; martedì a Disney senza pioggia)', mt.giorni === 5 && mt.ore === 17 && /^ora/.test(mt.ora) && /Ombrello.*dalle 15/.test(mt.tip) && /guanti/.test(mt.tip) && /Parigi/.test(mt.tit) && /Mar 15.*Disney/.test(mt.tit2) && /poco probabile/.test(mt.tip2)); if (!/dalle 15/.test(mt.tip) || mt.ore !== 17) console.log(mt);
    ok('meteo 3 fonti: Météo-France di base (pioggia in mm, giorni oltre i 4 dal Centro europeo con «*»), Centro europeo con le %, tedesco, scelta ricordata, una chiamata per fonte', mt.on === 'mf' && mt.stelle === 4 && /Météo-France/.test(mt.tit) && /\* = giorni oltre/.test(mt.nota) && /Centro europeo/.test(mt.tit2) && mt.stelleEc === 0 && /Centro europeo/.test(mt.titEc) && /70%/.test(mt.goccia) && /Servizio tedesco/.test(mt.titDe) && mt.salvata === 'de' && chiesti.filter((m) => m === 'ecmwf_ifs025').length === 1 && chiesti.filter((m) => m === 'meteofrance_seamless').length === 1 && chiesti.includes('icon_seamless')); if (mt.stelle !== 4 || mt.salvata !== 'de') console.log(mt, chiesti);
    await qm.close();
  }
  await nuova(q, '2026-12-13T09:00', '#domenica');
  const dl = await q.evaluate(() => ({ n: document.querySelectorAll('#tlDom>li').length, cur: (document.querySelector('#tlDom li.cur .tt') || {}).textContent || '', val: [...document.querySelectorAll('#tlDom .tt')].some((t) => /Valigie all'appartamento/.test(t.textContent)), arm: /armadiett/i.test(document.querySelector('#domenica').textContent) }));
  ok('C33: domenica 18 tappe, alle 9:00 si è sulla metro 14, valigie all\'appartamento, niente armadietti', dl.n === 18 && /Metro 14/.test(dl.cur) && dl.val && !dl.arm); if (dl.n !== 18 || dl.arm) console.log(dl);
  await q.click('.seg button[data-g="short"]'); await q.waitForTimeout(200);
  const corto = await q.evaluate(() => [...document.querySelectorAll('#tlDom .tt')].map((t) => t.firstChild.textContent));
  ok('C33: giro corto (pioggia) con Galeries e Tuileries, senza Saint-Michel', corto.length === 11 && corto.some((t) => /Galeries/.test(t)) && !corto.some((t) => /Saint-Michel/.test(t))); if (corto.length !== 11) console.log(corto);
  await q.click('.seg button[data-g="full"]');
  await q.waitForFunction(() => document.querySelectorAll('#map .leaflet-tile-loaded').length > 3, null, { timeout: 15000 }).catch(() => {});
  const mp = await q.evaluate(() => ({ t: document.querySelectorAll('#map .leaflet-tile-loaded').length, pins: document.querySelectorAll('#map .pin').length, linee: document.querySelectorAll('#map path.leaflet-interactive').length }));
  ok('C33: mappa della domenica con pezzi IGN, 10 tappe numerate e le linee del giro', mp.t > 3 && mp.pins === 10 && mp.linee >= 4); if (mp.pins !== 10 || mp.t <= 3) console.log(mp);
  { let v = ''; try { v = require('child_process').execSync('python3 -I ' + path.join(__dirname, 'fai-strade.py') + ' --controlla').toString(); } catch (e) { v = String(e.stdout || e); }
    const st = await q.evaluate(() => VISTE.giro.segs.filter((s) => s[0] === 'w').map(([m, pp]) => linea(m, pp).length));
    ok('C34: strade a piedi vere sulla mappa del giro (fai-strade.py --controlla; le linee seguono le vie, non dritte)', /VERO/.test(v) && st.length === 3 && st.every((n) => n > 15)); if (!/VERO/.test(v) || !st.every((n) => n > 15)) console.log(v, st); }
  await q.click('.tabs button[data-v="mattina"]'); await q.waitForTimeout(400);
  { const cas = await q.evaluate(async () => { await new Promise((r) => setTimeout(r, 1500)); const c = await caches.open('mappa-natale-v1'); const k = await c.keys(); return { salvati: k.filter((x) => /geopf/.test(x.url)).length, lista: pezzi().length, bagni: BAGNI.length }; });
    ok('C34: i pezzi della mappa guardati si salvano nel telefono (senza rete), «Mappa senza rete» ne scarica 150–400, 84 bagni ufficiali', cas.salvati > 0 && cas.lista >= 150 && cas.lista <= 400 && cas.bagni === 84); if (!cas.salvati || cas.lista < 150 || cas.lista > 400) console.log(cas); }
  { const sv = await q.evaluate(() => ({ tasti: document.querySelectorAll('.salvaMappa').length, info: !!document.querySelector('#info .salvaMappa'), wifi: /col wifi/.test(document.body.textContent), dati: /dati del telefono/.test(document.querySelector('#info').textContent) }));
    ok('C34: «📥 Mappa senza rete» anche in Info, con wifi o dati del telefono (niente più «col wifi»)', sv.tasti === 2 && sv.info && !sv.wifi && sv.dati); if (sv.tasti !== 2 || !sv.info || sv.wifi || !sv.dati) console.log(sv); }
  ok('C33: vista «Mattina» con Orly, Gare de Lyon, Val d\'Europe, casa e Châtelet', (await q.$$('#map .pin')).length === 5);
  await nuova(q, '2026-12-17T08:20', '#ritorno');
  const rit = await q.evaluate(() => ({ cur: (document.querySelector('#tlRit li.cur .tt') || {}).textContent || '', sc: /Sciopero/.test(document.querySelector('#ritorno').textContent) }));
  ok('C33: giovedì 8:20 si sta uscendo di casa, avviso dello sciopero', /Uscite di casa/.test(rit.cur) && rit.sc); if (!rit.sc || !rit.cur) console.log(rit);
  await nuova(q, '2026-12-14T08:10', '#adesso');
  ok('C33: lunedì 8:10 «Adesso» = uscita per Disney, poi il treno delle 8:16', await q.evaluate(() => /Uscite di casa/.test(document.querySelector('#nowCard .big').textContent) && /8:16/.test(document.querySelector('#nowCard .cd, #nowCard .next').textContent)));
  await nuova(q, null, '#info');
  ok('C33: Info con indirizzo, messaggio in francese e 8 ristoranti', await q.evaluate(() => /Charbonnière/.test(document.querySelector('#info').textContent) && /10h00–10h30/.test(document.getElementById('msgFr').textContent) && document.querySelectorAll('#info .eat li').length === 8));
  ok('C33: niente prezzi né confronti degli alloggi (Mangiare a parte: un bistrot è nell\'hotel Moxy)', await q.evaluate(() => !/Moxy|35 alloggi|Questo o quello|Hotel Disney: conviene/.test([...document.querySelectorAll('header, main>section:not(#mangiare)')].map((x) => x.textContent).join(' '))));
  ok('C33: link alla guida di prima e file presente', await q.evaluate(() => !!document.querySelector('a[href="completa.html"]')) && fs.existsSync(path.join(__dirname, '..', 'dicembre', 'completa.html')));
  // C34: Mangiare (Mario 9/12: ristoranti per tipo, voti, «carica la posizione… la distanza… ti manda a maps»)
  { const { execSync } = require('child_process'); let v = ''; try { v = execSync('python3 -I ' + path.join(__dirname, 'fai-mangiare.py') + ' --controlla').toString(); } catch (e) { v = String(e.stdout || e); }
    ok('C34: lista dei ristoranti nella pagina uguale alle ricerche (fai-mangiare.py --controlla)', /^VERO/.test(v)); if (!/^VERO/.test(v)) console.log(v); }
  const qe = await c2.newPage(); await c2.grantPermissions(['geolocation']); await c2.setGeolocation({ latitude: 48.8546, longitude: 2.3477 });
  await qe.goto(B + 'dicembre/?ora=2026-12-13T12:40#mangiare'); await qe.waitForTimeout(700);
  const me1 = await qe.evaluate(() => { const tipi = new Set(MANGIARE.map((r) => r.c)); return { n: MANGIARE.length, tipi: tipi.size, sez: [...document.querySelectorAll('main>section.on')].map((x) => x.id).join(), schede: document.querySelectorAll('#eatList .rc').length, d13: document.querySelector('#eatFil button[data-f="d13"]').classList.contains('on'), chiusi: [...document.querySelectorAll('#eatList .rc')].filter((x) => /Chiuso dom 13/.test(x.textContent)).length, info: document.querySelector('#eatInfo').textContent, maps: [...document.querySelectorAll('#eatList .rc')].every((x) => x.querySelector('a[href*="google.com/maps"]')) }; });
  ok('C34: Mangiare con 150+ posti di 8 tipi, domenica 12:40 prima quelli aperti dom 13 e da pranzo, 20 schede tutte con Maps', me1.n >= 150 && me1.tipi === 8 && me1.sez === 'mangiare' && me1.schede === 20 && me1.d13 && me1.chiusi === 0 && /il pranzo/.test(me1.info) && me1.maps); if (me1.schede !== 20 || !me1.d13 || me1.tipi !== 8) console.log(me1);
  { const sp = await qe.evaluate(async () => { const r = { sp: [...document.querySelectorAll('#eatList .rc')].every((x) => x.querySelector('.rh + .sp')), parola: /Francese|Carne|Pesce|Sushi|Orientale|Aperitivo|Dolci|Di strada/.test((document.querySelector('#eatList .rc .rn small') || {}).textContent || '') };
      document.querySelector('#eatCat button[data-c="sf"]').click(); await new Promise((ok) => setTimeout(ok, 100)); r.sf = [...document.querySelectorAll('#eatList .rc')].every((x) => /Dolci|Di strada/.test(x.querySelector('.rn small').textContent));
      document.querySelector('#eatCat button[data-c=""]').click(); document.querySelector('#eatFil button[data-f="k"]').click(); await new Promise((ok) => setTimeout(ok, 100)); r.k = document.querySelectorAll('#eatList .rc').length; document.querySelector('#eatFil button[data-f="k"]').click();
      r.frasi = document.querySelectorAll('#frasiL .fr').length; return r; });
    ok('C34 v57: specialità «🍴» sotto il nome in ogni scheda, tipo a parole, «😋 Sfiziosità» = dolci e di strada, filtro «☕ Colazione», 15 frasi utili', sp.sp && sp.parola && sp.sf && sp.k > 0 && sp.frasi === 15); if (!(sp.sp && sp.parola && sp.sf && sp.k > 0 && sp.frasi === 15)) console.log(sp); }
  await qe.click('#eatCat button[data-c="sushi"]'); await qe.waitForTimeout(200);
  const me2 = await qe.evaluate(() => [...document.querySelectorAll('#eatList .rc .ce')].every((x) => x.textContent === '🍣') && document.querySelectorAll('#eatList .rc').length > 0);
  ok('C34: filtro «Sushi» mostra solo sushi', me2);
  await qe.click('#eatCat button[data-c=""]'); await qe.click('#eatLoc'); await qe.waitForTimeout(800);
  const me3 = await qe.evaluate(() => { const km = [...document.querySelectorAll('#eatList .rc .km')].map((x) => { const m = x.textContent.match(/([\d,]+) (m|km)/); return m ? parseFloat(m[1].replace(',', '.')) * (m[2] === 'km' ? 1000 : 1) : -1; }); return { km: km.slice(0, 5), ord: document.querySelector('#eatOrd').value, ok: km.length === 20 && km.every((v, i) => v >= 0 && (i === 0 || v >= km[i - 1] - 10)), porta: (document.querySelector('#eatList .rc a.btn.pri') || {}).href || '' }; });
  ok('C34: «📍 Dove sono» → posti dal più vicino con i metri, «Portami» a piedi da dove siete', me3.ok && me3.ord === 'd' && /origin=48\.8546,2\.3477/.test(me3.porta) && /walking/.test(me3.porta)); if (!me3.ok) console.log(me3);
  await qe.goto(B + 'dicembre/?ora=2026-12-15T19:30#mangiare'); await qe.waitForTimeout(700);
  const me4 = await qe.evaluate(() => ({ z: document.querySelector('#mangiare .seg button.on').dataset.z, sera: (document.querySelector('#eatFil button.on') || {}).dataset || {}, n: document.querySelectorAll('#eatList .rc').length, casa: /da casa/.test(document.querySelector('#eatInfo').textContent) }));
  ok('C34: martedì sera Mangiare parte da «Vicino a casa», aperti mar 15, distanze da casa', me4.z === 'v' && me4.sera.f === 'mar15' && me4.n > 5 && me4.casa); if (me4.z !== 'v' || me4.n <= 5) console.log(me4);
  // v59 (Mario 9/12 19:33): neve sulle schede, lucine, fiocchi che cadono senza bloccare i tocchi; Disney senza «cosa vedere»
  await qe.goto(B + 'dicembre/?ora=2026-12-14T10:00#disney'); await qe.waitForTimeout(900);
  const v59a = await qe.evaluate(() => { const cv = document.getElementById('neve'); const k = document.querySelector('#disney .card'); const b = getComputedStyle(k, '::before'), a = getComputedStyle(k, '::after');
    const r = document.querySelector('.card.rc'), rb = r ? getComputedStyle(r, '::before').content : 'none'; const t = document.getElementById('disney').textContent;
    return { cv: !!cv && cv.width > 0 && getComputedStyle(cv).pointerEvents === 'none' && +getComputedStyle(cv).zIndex < 0, img: cv ? cv.toDataURL() : '', neve: /svg/.test(b.backgroundImage) && b.top === '-1px' && b.left === '-1px' && b.borderTopLeftRadius === getComputedStyle(k).borderTopLeftRadius, luci: /svg/.test(a.backgroundImage), rc: rb === 'none' || rb === 'normal',
      facce: performance.getEntriesByType('resource').some((e) => /foto\/jack-facce\.webp$/.test(e.name)) && document.getElementById('neve').width > 0,
      dis: !/Spettacoli della sera|Galerie/.test(t) && /Mercoledì non fate tardi/.test(t) && !!document.querySelector('#disney .malf img') }; });
  await qe.waitForTimeout(500);
  const v59b = await qe.evaluate(() => document.getElementById('neve').toDataURL());
  ok('v59: neve attaccata al bordo delle schede e lucine sotto (non sui ristoranti), fiocchi e facce di Jack che cadono dietro le schede senza bloccare i tocchi, Disney senza spettacoli né castello', v59a.cv && v59a.neve && v59a.luci && v59a.rc && v59a.facce && v59a.dis && v59a.img !== v59b); if (!(v59a.cv && v59a.neve && v59a.luci && v59a.rc && v59a.facce && v59a.dis && v59a.img !== v59b)) console.log({ ...v59a, img: v59a.img.length, cambia: v59a.img !== v59b });
  // Controllo 42: un nome di classe usato per due cose («tt» = titolo delle tappe e di «Da assaggiare») spostava l'icona di 3 px e faceva i titoli oro
  await qe.goto(B + 'dicembre/?ora=2026-12-13T08:00&tt=1#domenica'); await qe.waitForTimeout(700);
  const tt = await qe.evaluate(() => [...document.querySelectorAll('#domenica .tl summary')].map((s) => { const a = s.querySelector('.ic').getBoundingClientRect(), t = s.querySelector('.tt'), r = t.getBoundingClientRect(); return { d: Math.abs((a.top + a.height / 2) - (r.top + r.height / 2)), mb: getComputedStyle(t).marginBottom, h: a.height }; }).filter((x) => x.h));
  ok('tappe: icona e titolo sulla stessa riga (scarto < 1 px, titolo senza margine di «Da assaggiare»)', tt.length > 5 && tt.every((x) => x.d < 1 && x.mb === '0px')); if (!tt.every((x) => x.d < 1)) console.log(tt.slice(0, 3));
  // v61 (Mario 10/12): niente neve attraverso tasti e barre. In ogni sezione: nessun elemento con sfondo semitrasparente che non stia su un antenato pieno (le scritte sulle foto, .chi, sono su un'immagine piena)
  const v61 = [];
  for (const z of ['adesso', 'domenica', 'mangiare', 'disney', 'ritorno', 'info']) {
    await qe.goto(B + 'dicembre/?ora=2026-12-14T10:00&z=' + z + '#' + z); await qe.waitForTimeout(500);
    v61.push(...await qe.evaluate((z) => { scrollTo(0, 300); document.querySelector('header.top').classList.add('sc');
      const alfa = (s) => { const m = [...(s || '').matchAll(/rgba?\(([^)]*)\)/g)].map((x) => { const v = x[1].split(/[ ,\/]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) : 1; }); return m.length ? Math.min(...m) : -1; };
      const pieno = (e) => { const c = getComputedStyle(e); return alfa(c.backgroundColor) >= 1 || (!c.backgroundImage.includes('url(') && alfa(c.backgroundImage) >= 1); };
      const out = [];
      for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.width * r.height < 300 || e.closest('.chi,.vpan,[hidden]')) continue;
        const sec = e.closest('section'); if (sec && sec.id !== z) continue; const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden') continue;
        const a = Math.max(alfa(c.backgroundColor), alfa(c.backgroundImage)); if (a <= 0 || a >= 1) continue;
        let x = e.parentElement, ok = false; while (x && x !== document.body) { if (pieno(x)) { ok = true; break; } x = x.parentElement; }
        if (!ok) out.push(z + ': ' + e.tagName + '.' + e.className + ' «' + (e.textContent || '').trim().slice(0, 20) + '»'); }
      return out; }, z)); }
  ok('v61: tasti, barra in basso e barra in alto pieni (fiocchi e facce non si vedono attraverso)', v61.length === 0); if (v61.length) console.log(v61.slice(0, 8));
  // C44: «Intorno a te» (Mario 10/12: tasto sempre presente che non copre, mappa dei posti belli vicini, scheda con foto e descrizione)
  { const { execSync } = require('child_process'); let v = ''; try { v = execSync('python3 -I ' + path.join(__dirname, 'fai-intorno.py') + ' --controlla').toString(); } catch (e) { v = String(e.stdout || e); }
    ok('C44: posti di «Intorno a te» nella pagina uguali alle ricerche, foto presenti (fai-intorno.py --controlla)', /^VERO /m.test(v)); if (!/^VERO /m.test(v)) console.log(v); }
  await qe.goto(B + 'dicembre/?ora=2026-12-13T12:40#adesso'); await qe.waitForTimeout(900);
  const i0 = await qe.evaluate(() => { const b = document.getElementById('intBtn').getBoundingClientRect(), n = document.querySelector('nav.bar').getBoundingClientRect(); return b.width >= 44 && b.bottom <= n.top - 4 && b.right <= innerWidth - 8; });
  ok('C44: tasto «Intorno» visibile sopra la barra in basso, senza toccarla', i0);
  await qe.click('#intBtn'); await qe.waitForFunction(() => document.querySelectorAll('.int-row').length > 4, null, { timeout: 15000 }).catch(() => {});
  const i1 = await qe.evaluate(() => ({ aperta: !document.getElementById('intorno').hidden, righe: document.querySelectorAll('.int-row').length, curati: [...document.querySelectorAll('.int-row')].filter((r) => INTORNO.some((x) => x.id === r.dataset.id)).length }));
  ok('C44: si apre la mappa con i posti vicini in lista (anche quelli curati)', i1.aperta && i1.righe >= 5 && i1.curati >= 3); if (!i1.righe) console.log(i1);
  await qe.waitForTimeout(2500); // eventi del Comune (con internet) e GPS arrivano dopo: la scheda aperta deve restare
  const conFoto = await qe.$('.int-row img[src^="foto/intorno/"]'); await (conFoto || await qe.$('.int-row')).click(); await qe.waitForTimeout(2500);
  const i2 = await qe.evaluate(() => { const im = document.querySelector('.int-foto img'); return { h: !!document.querySelector('.int-sk h3'), foto: !!im && im.complete && im.naturalWidth > 0, fonte: !!document.querySelector('.int-fonti a[href^="https://"]'), via: !!document.querySelector('.int-bt a.pri[href*="travelmode=walking"]') }; });
  ok('C44: tocco su un posto → scheda con foto caricata, fonte e «Portami»', i2.h && i2.foto && i2.fonte && i2.via); if (!(i2.h && i2.foto)) console.log(i2);
  await qe.click('#intBack'); await qe.click('#intChips [data-f="vedere"]'); await qe.waitForTimeout(300);
  ok('C44: filtro «Da vedere» mostra solo cose da vedere', await qe.evaluate(() => { const r = [...document.querySelectorAll('.int-row')]; return r.length > 0 && r.every((x) => (INTORNO.find((y) => y.id === x.dataset.id) || {}).cat === 'vedere'); }));
  await qe.click('#intChiudi'); await qe.waitForTimeout(400);
  ok('C44: ✕ chiude e lascia la pagina dov\'era', await qe.evaluate(() => document.getElementById('intorno').hidden && location.hash === '#adesso' && document.documentElement.style.overflow === ''));
  await qe.close();
  // C45 (Mario 11/12 16:46): lontani da Parigi i punti di «Intorno a te» sparivano al secondo segnale del GPS
  { const cg = await b.newContext({ viewport: { width: 390, height: 844 } }); const qg = await cg.newPage();
    await qg.addInitScript(() => { navigator.geolocation.watchPosition = (f) => { window.__gps = f; setTimeout(() => f({ coords: { latitude: 39.2238, longitude: 9.1217 } }), 300); return 1; }; navigator.geolocation.clearWatch = () => {}; });
    await qg.goto(B + 'dicembre/?ora=2026-12-11T16:00#adesso'); await qg.waitForTimeout(700); await qg.click('#intBtn');
    await qg.waitForFunction(() => document.querySelectorAll('.int-pin').length > 4, null, { timeout: 15000 }).catch(() => {});
    const pin = () => qg.evaluate(() => document.querySelectorAll('.int-pin').length);
    const g1 = await pin(); await qg.evaluate(() => window.__gps({ coords: { latitude: 39.2245, longitude: 9.123 } })); await qg.waitForTimeout(800); const g2 = await pin();
    ok('C45: lontani da Parigi i punti restano anche al secondo segnale del GPS', g1 > 4 && g2 > 4); if (!(g1 > 4 && g2 > 4)) console.log({ g1, g2 });
    await qg.evaluate(() => window.__gps({ coords: { latitude: 48.8546, longitude: 2.3477 } })); await qg.waitForTimeout(800);
    ok('C45: arrivati a Parigi la mappa segue il GPS', await qg.evaluate(() => document.getElementById('intSub').textContent === 'Da dove siete adesso' && document.querySelectorAll('.int-pin').length > 4));
    // C46 (Mario 12/12 09:04): «non si vede di nuovo nulla… togliere cerca qui… non riesco a cercare nella mappa»: dopo «Cerca qui» lontano dai posti 0 punti e 0 righe
    const st = () => qg.evaluate(() => ({ qui: !!document.getElementById('intQui'), pin: document.querySelectorAll('.int-pin:not(.ev)').length, righe: document.querySelectorAll('.int-row').length, sub: document.getElementById('intSub').textContent, cerchio: document.querySelector('.int-map').classList.contains('qui') }));
    const trascina = async (n) => { const r = await qg.locator('#intMap').boundingBox(); for (let i = 0; i < n; i++) { await qg.mouse.move(r.x + r.width - 30, r.y + r.height / 2); await qg.mouse.down(); await qg.mouse.move(r.x + 30, r.y + r.height / 2 + 20, { steps: 10 }); await qg.mouse.up(); await qg.waitForTimeout(700); } };
    const s0 = await st(); await trascina(2); const s1 = await st(); await trascina(8); const s2 = await st();
    ok('C46: niente tasto «Cerca qui»', !s0.qui);
    ok('C46: spostata la mappa col dito la lista segue il centro, col cerchietto', s1.sub.startsWith('Dal centro della mappa') && s1.cerchio && s1.righe > 0); if (!(s1.sub.startsWith('Dal centro') && s1.righe > 0)) console.log(s1);
    ok('C46: anche lontano dai posti la mappa non resta vuota (punti e lista)', s2.pin >= s0.pin && s2.pin > 30 && s2.righe > 0); if (!(s2.pin >= s0.pin && s2.pin > 30 && s2.righe > 0)) console.log(s0, s2);
    await qg.click('#intIo'); await qg.waitForTimeout(800); const s3 = await st();
    ok('C46: «📍 Io» riporta su di voi e toglie il cerchietto', s3.sub === 'Da dove siete adesso' && !s3.cerchio && s3.righe > 0); if (s3.cerchio) console.log(s3);
    await cg.close(); }
  ok('nessun errore nella pagina', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); server.kill(); fs.unlinkSync(path.join(DIR, 'parigi-in-tasca')); fs.rmdirSync(DIR);
  process.exit(falsi ? 1 : 0);
})().catch((e) => { console.error(e); server.kill(); process.exit(1); });
