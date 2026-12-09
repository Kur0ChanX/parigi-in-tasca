// Fotogrammi della neve: avanza l'animazione di 1/15 s per scatto (video fluido). Uso: node video.js <url> <sezione> <cartella> <scatti>
const { chromium } = require('playwright');
(async () => {
  const [url, sez, dir, n] = process.argv.slice(2);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const p = await c.newPage();
  await p.goto(url + '?video=1#' + sez, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(2500);
  for (let i = 0; i < 60; i++) await p.evaluate(() => window.__passo(1 / 15)); // neve già in giro
  for (let i = 0; i < +n; i++) {
    await p.evaluate(() => window.__passo(1 / 15));
    await p.screenshot({ path: `${dir}/f${String(i).padStart(3, '0')}.png` });
  }
  await b.close();
})();
