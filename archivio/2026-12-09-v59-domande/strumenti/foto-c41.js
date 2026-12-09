// Foto e video della v59 corretta (Controllo 41). Pagina aperta da file, niente server.
// Il tempo della neve lo comando io (requestAnimationFrame finto solo in questa prova): video fluido a fotogrammi.
// Uso: node foto-c41.js <cartella uscita>
const { chromium } = require('playwright');
const OUT = process.argv[2];
const URL = 'file:///home/user/parigi-in-tasca/dicembre/index.html?ora=2026-12-14T10:00';
const finto = () => { window.__q = []; window.__t = 0; window.requestAnimationFrame = (cb) => { window.__q.push(cb); return window.__q.length; };
  window.__passo = (dt) => { window.__t += dt * 1000; const q = window.__q; window.__q = []; q.forEach((cb) => { try { cb(window.__t); } catch (e) {} }); }; };
async function apri(b, dpr, sez) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: dpr });
  const p = await c.newPage(); await p.addInitScript(finto);
  await p.goto(URL + '#' + sez, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(2500);
  for (let i = 0; i < 300; i++) await p.evaluate(() => window.__passo(0.05)); // neve già in giro su tutto lo schermo
  return p;
}
(async () => {
  const b = await chromium.launch();
  // 1. Disney dall'alto: neve sulle schede, lucine, fiocchi dietro
  let p = await apri(b, 2, 'disney');
  await p.evaluate(() => { const e = document.getElementById('disney'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 70); });
  for (let i = 0; i < 5; i++) await p.evaluate(() => window.__passo(0.05));
  await p.screenshot({ path: `${OUT}/c41-1-disney.png` });
  // 3. video: 100 fotogrammi da 1/20 s (5 secondi)
  for (let i = 0; i < 100; i++) { await p.evaluate(() => window.__passo(0.05)); await p.screenshot({ path: `${OUT}/v/f${String(i).padStart(3, '0')}.png` }); }
  await p.context().close();
  // 2. da vicino: bordo alto di una scheda (ingrandito 4 volte)
  p = await apri(b, 4, 'disney');
  const r = await p.evaluate(() => { const k = document.querySelector('#disney .card:not(.now):not(.rc)'); k.scrollIntoView({ block: 'center' }); const q = k.getBoundingClientRect(); return { y: q.top }; });
  for (let i = 0; i < 5; i++) await p.evaluate(() => window.__passo(0.05));
  await p.screenshot({ path: `${OUT}/c41-2-vicino.png`, clip: { x: 0, y: Math.max(0, r.y - 18), width: 390, height: 92 } });
  await b.close();
})();
