// Elenca gli elementi con sfondo trasparente (alfa < 1) che NON stanno sopra un antenato pieno: lì la neve si vede attraverso.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const URL = 'file:///home/user/parigi-in-tasca/dicembre/index.html?ora=2026-12-14T10:00#' + (process.argv[2]||'adesso');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto(URL, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(2500); await p.evaluate(() => document.querySelectorAll('details').forEach((d) => d.open = true));
  const res = await p.evaluate(() => {
    const alfa = (s) => { // alfa massimo di un colore o del gradiente; -1 se niente sfondo
      if (!s || s === 'none') return -1;
      const m = [...s.matchAll(/rgba?\(([^)]*)\)/g)].map((x) => { const v = x[1].split(/[ ,\/]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) * (v[3].includes('%') ? .01 : 1) : 1; });
      return m.length ? Math.min(...m) : -1; };
    const pieno = (e) => { const cs = getComputedStyle(e); const a1 = alfa(cs.backgroundColor), a2 = alfa(cs.backgroundImage === 'none' ? '' : cs.backgroundImage);
      return a1 >= 1 || (a2 >= 1 && !cs.backgroundImage.includes('url(')); };
    const out = {};
    for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect(); if (r.width * r.height < 300) continue; if (e.closest('section') && e.closest('section').id !== location.hash.slice(1)) continue;
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      const a = Math.max(alfa(cs.backgroundColor), alfa(cs.backgroundImage)); if (a <= 0 || a >= 1) continue;
      let x = e.parentElement, ok = false; while (x && x !== document.body) { if (pieno(x)) { ok = true; break; } x = x.parentElement; }
      if (ok) continue;
      const k = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.classList.length ? '.' + [...e.classList].join('.') : '');
      const kk = k.replace(/#[\w-]+$/, '');
      out[kk] = out[kk] || { n: 0, es: (e.textContent || '').trim().slice(0, 30), bg: (cs.backgroundColor + ' ' + cs.backgroundImage).slice(0, 90) }; out[kk].n++;
    }
    return out; });
  for (const [k, v] of Object.entries(res)) console.log(v.n, k, '|', v.es, '|', v.bg);
  await b.close();
})();
