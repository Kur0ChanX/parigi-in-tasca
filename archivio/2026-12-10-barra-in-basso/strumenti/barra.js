// Proposte della barra in basso (solo prova: CSS e icone messi nella pagina dal test, la pagina vera non cambia)
// Uso: node barra.js <uscita-dir>
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const S = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  adesso: S('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>'),
  domenica: S('<path d="M12 2.5 6.5 10h3L5.5 15.5h4.5L6 20.5h12l-4-5h4.5L14.5 10h3z"/><path d="M12 20.5v1.5"/>'),
  mangiare: S('<path d="M6 2.5v6a2.5 2.5 0 0 0 5 0v-6M8.5 2.5v19M17.5 21.5v-19c-2.2 1.2-3.5 3.6-3.5 7v4h3.5"/>'),
  disney: S('<path d="M3.5 21.5V11l2-2 2 2v3h2V8l2.5-3 2.5 3v6h2v-3l2-2 2 2v10.5z"/><path d="M10.5 21.5v-3.5a1.5 1.5 0 0 1 3 0v3.5"/>'),
  ritorno: S('<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>'),
  info: S('<rect x="3.5" y="7" width="17" height="13" rx="2.5"/><path d="M9 7V4.5h6V7M3.5 12.5h17"/>'),
};
const CSS = {
  B: `nav.bar{background:#121B42!important;border:1px solid rgb(255 255 255 / .09)!important;border-radius:28px!important;box-shadow:0 10px 30px -8px rgb(0 0 0 / .7),inset 0 1px 0 rgb(255 255 255 / .06)!important;padding:6px!important}
  .bar a{font:600 .66rem Figtree!important;color:#8E97BD!important;padding:6px 0 5px!important;letter-spacing:.01em}
  .bar a i{display:flex!important;justify-content:center;margin-bottom:2px}
  .bar a.on{background:none!important;color:var(--gold)!important}
  .bar a i svg{border-radius:99px;padding:3px 14px;box-sizing:content-box}
  .bar a.on i svg{background:rgb(244 195 90 / .16)}`,
  C: `nav.bar{background:#121B42!important;border:1px solid rgb(255 255 255 / .09)!important;border-radius:99px!important;box-shadow:0 10px 30px -8px rgb(0 0 0 / .7)!important;padding:7px!important}
  .bar .wrap{align-items:center;gap:0}
  .bar a{flex:0 0 auto!important;display:flex!important;align-items:center;justify-content:center;gap:6px;height:46px;padding:0 9px!important;font:700 .82rem Figtree!important;color:#8E97BD!important;border-radius:99px!important;font-size:0!important}
  .bar .wrap{justify-content:space-between}
  .bar a i{display:flex!important}
  .bar a.on{background:var(--gold)!important;color:#1a1300!important;font-size:.82rem!important;padding:0 14px 0 11px!important}`,
};
(async () => {
  const b = await chromium.launch();
  for (const v of ['A', 'B', 'C']) {
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
    await p.goto('file:///home/user/parigi-in-tasca/dicembre/index.html?ora=2026-12-14T10:00#mangiare', { waitUntil: 'load' }).catch(() => {});
    await p.waitForTimeout(3000);
    if (v !== 'A') await p.evaluate(([css, ic]) => { const s = document.createElement('style'); s.textContent = css; document.head.append(s);
      document.querySelectorAll('.bar a').forEach((a) => { a.querySelector('i').innerHTML = ic[a.dataset.s]; }); }, [CSS[v], IC]);
    await p.evaluate(() => { const c = document.getElementById('neve'); if (c) c.style.display = 'none'; });
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${process.argv[2]}/barra-${v}.png`, clip: { x: 0, y: 844 - 130, width: 390, height: 130 } });
  }
  await b.close();
})();
