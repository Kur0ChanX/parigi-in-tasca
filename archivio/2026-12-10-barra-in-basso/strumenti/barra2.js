// Proposta «barra Disney»: personaggi veri ritagliati, orecchie di Topolino d'oro dietro la scelta (solo prova)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const ICO = process.argv[3];
const CSS = `nav.bar{background:linear-gradient(180deg,#1A2560,#111A44)!important;border:1px solid rgb(244 195 90 / .35)!important;border-radius:28px!important;box-shadow:0 10px 30px -8px rgb(0 0 0 / .7),0 0 0 3px rgb(244 195 90 / .07),inset 0 1px 0 rgb(255 255 255 / .08)!important;padding:5px 4px 4px!important}
.bar a{position:relative;font:700 .66rem Figtree!important;color:#AEB6DA!important;padding:2px 0 3px!important;background:none!important}
.bar a i{display:block;height:38px;position:relative}
.bar a i img{position:relative;z-index:1;width:48px;height:36px;margin-top:2px;object-fit:contain;filter:drop-shadow(0 2px 2px rgb(0 0 0 / .45));opacity:.82;transition:transform .25s}
.bar a.on{color:var(--gold)!important}
.bar a.on i img{opacity:1;transform:scale(1.14) translateY(-2px)}
.bar a.on i::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-44%);
 background:radial-gradient(circle at 50% 62%,rgb(244 195 90 / .55) 0 13px,transparent 13.5px),radial-gradient(circle at 18% 22%,rgb(244 195 90 / .55) 0 8px,transparent 8.5px),radial-gradient(circle at 82% 22%,rgb(244 195 90 / .55) 0 8px,transparent 8.5px)}
.bar a.on::after{content:"✦";position:absolute;top:0;right:14%;font-size:.6rem;color:#FFE3A1;text-shadow:0 0 6px #F4C35A}`;
(async () => {
  const b = await chromium.launch();
  for (const sez of ['mangiare', 'disney']) {
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
    await p.goto('file:///home/user/parigi-in-tasca/dicembre/index.html?ora=2026-12-14T10:00#' + sez, { waitUntil: 'load' }).catch(() => {});
    await p.waitForTimeout(3000);
    await p.evaluate(([css, ico]) => { const s = document.createElement('style'); s.textContent = css; document.head.append(s);
      document.querySelectorAll('.bar a').forEach((a) => { a.querySelector('i').innerHTML = `<img alt="" src="file://${ico}/nav-${a.dataset.s}.webp">`; });
      const c = document.getElementById('neve'); if (c) c.style.display = 'none'; }, [CSS, ICO]);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${process.argv[2]}/barra-D-${sez}.png`, clip: { x: 0, y: 844 - 130, width: 390, height: 130 } });
  }
  await b.close();
})();
