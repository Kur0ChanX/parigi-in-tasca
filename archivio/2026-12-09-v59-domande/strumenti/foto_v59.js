// Foto della pagina di dicembre: testata di una sezione (telefono 390×844, alta risoluzione).
// Uso: node foto_v59.js <url senza #> <sezione> <uscita.png>
const { chromium } = require('playwright');
(async () => {
  const [url, sez, out, dove] = process.argv.slice(2);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const p = await c.newPage();
  await p.goto(url + '#' + sez, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(2500);
  await p.evaluate((s) => { const e = document.getElementById(s) || document.querySelector(s); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 70); }, dove || sez);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: out });
  await b.close();
})();
