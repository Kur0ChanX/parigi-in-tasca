// Video e foto della v64 per Mario (pagina vera, niente aggiunte): node archivio/2026-12-10-abbellimenti/v64-video.js <cartella>
const { chromium } = require('playwright');
const OUT = process.argv[2];
const URL = (ora, sez) => `file:///home/user/parigi-in-tasca/dicembre/index.html?ora=${ora}#${sez}`;
const banner = (t, s) => `(()=>{const b=document.createElement('div');b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#1A7F37;color:#fff;font:700 16px/1.25 sans-serif;padding:8px 14px 12px';b.innerHTML='${t}<br><span style="font-weight:400;font-size:13px">${s}</span>';document.body.append(b)})()`;
(async () => {
  const b = await chromium.launch();
  const nuova = async (video) => { const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: video ? 1 : 2, ...(video ? { recordVideo: { dir: OUT, size: { width: 390, height: 844 } } } : {}) })).newPage(); pg.on('pageerror', e => console.log('ERR', e.message)); return pg; };
  const fine = async (p, nome) => { const v = p.video(); await p.context().close(); if (v) require('fs').renameSync(await v.path(), `${OUT}/${nome}.webm`); };
  // 1 · Adesso: Malefica saluta, conto alla rovescia, polvere ai tocchi; poi Domenica con Jack
  { const p = await nuova(true); await p.goto(URL('2026-12-11T10:00', 'adesso')).catch(() => {}); await p.evaluate('scrollTo(0,0)'); await p.evaluate(banner('v64 · saluti e polvere di Trilli', 'Malefica in Adesso, Jack in Domenica; stelline a ogni tocco'));
    await p.waitForTimeout(4500);
    for (const [x, y] of [[200, 330], [110, 470], [290, 600]]) { await p.mouse.click(x, y); await p.waitForTimeout(800); }
    await p.evaluate("location.hash='#domenica'"); await p.waitForTimeout(6500); await fine(p, '21-saluti-polvere'); }
  // 2 · Disney: fuochi sulla copertina
  { const p = await nuova(true); await p.goto(URL('2026-12-11T10:00', 'disney')).catch(() => {}); await p.evaluate('scrollTo(0,0)'); await p.evaluate(banner('v64 · fuochi sul castello', '6 secondi a ogni apertura; la sera dei giorni Disney sempre'));
    await p.waitForTimeout(7500); await fine(p, '22-fuochi'); }
  // 3 · foto: conto alla rovescia e scritte natalizie in Adesso
  { const p = await nuova(false); await p.goto(URL('2026-12-11T10:00', 'adesso')).catch(() => {}); await p.evaluate('scrollTo(0,0)'); await p.waitForTimeout(9000);
    await p.evaluate(banner('v64 · conto alla rovescia e titoli natalizi', 'Adesso, giovedì 11 alle 10:00')); await p.screenshot({ path: `${OUT}/23-conto.png` }); await p.context().close(); }
  // 4 · foto: tasto per spegnere la neve in Info
  { const p = await nuova(false); await p.goto(URL('2026-12-11T10:00', 'info')).catch(() => {}); await p.evaluate('scrollTo(0,0)'); await p.waitForTimeout(7000);
    await p.evaluate("document.getElementById('neveBtn').scrollIntoView({block:'center'})"); await p.waitForTimeout(500);
    await p.evaluate(banner('v64 · Info: spegni la neve', 'il telefono si ricorda la scelta')); await p.screenshot({ path: `${OUT}/24-neve.png` }); await p.context().close(); }
  await b.close();
})();
