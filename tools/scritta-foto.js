/* Scritta in alto su ogni foto o video della pagina (E314: Mario vede ogni immagine che apro, anche quelle di lavoro).
   Uso negli script Playwright, PRIMA di page.screenshot():
     const { scritta } = require('/home/user/parigi-in-tasca/tools/scritta-foto.js');
     await scritta(page, 'lavoro');                       // giallo «DI LAVORO · non è da guardare»
     await scritta(page, 'nuova', '1 di 3 · il tasto');   // verde «DOPO · NUOVA · 1 di 3 · il tasto»
     await scritta(page, 'vecchia');                      // grigio «PRIMA · VECCHIA»
     await scritta(page, null);                           // toglie la scritta
   Nata il 10/12/2026 (Controllo 46): foto di lavoro aperte senza scritta, come la Controllo 38 (docs/ERRORI.md). */
const TIPI = {
  lavoro: ['DI LAVORO · non è da guardare', '#F4C35A', '#1a1300'],
  nuova: ['DOPO · NUOVA', '#1E8E4E', '#fff'],
  vecchia: ['PRIMA · VECCHIA', '#6B7280', '#fff'],
};
async function scritta(page, tipo, extra) {
  await page.evaluate(([t, x]) => {
    const vecchia = document.getElementById('__scrittaFoto'); if (vecchia) vecchia.remove();
    if (!t) return;
    const d = document.createElement('div'); d.id = '__scrittaFoto';
    d.textContent = t[0] + (x ? ' · ' + x : '');
    d.style.cssText = `position:fixed;left:0;right:0;top:0;z-index:2147483647;background:${t[1]};color:${t[2]};font:800 17px/1.25 system-ui,sans-serif;padding:9px 12px;text-align:center;pointer-events:none;box-shadow:0 2px 8px rgb(0 0 0 / .4)`;
    document.documentElement.appendChild(d);
  }, [tipo ? TIPI[tipo] : null, extra || '']);
}
module.exports = { scritta };
