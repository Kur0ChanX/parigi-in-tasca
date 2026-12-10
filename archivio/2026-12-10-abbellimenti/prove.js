// Prove degli abbellimenti per la DOMANDA 2 (solo foto e video, la pagina vera non cambia)
const { chromium } = require('playwright');
const OUT = process.argv[2];
const URL = 'file:///home/user/parigi-in-tasca/dicembre/index.html?ora=2026-12-11T10:00#';
const banner = (t, s) => `(()=>{const b=document.createElement('div');b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#1A7F37;color:#fff;font:700 17px/1.25 sans-serif;padding:10px 14px';b.innerHTML='${t}<br><span style="font-weight:400;font-size:13px">${s}</span>';document.body.append(b)})()`;
const POLVERE = `(()=>{const st=document.createElement('style');st.textContent='.pt{position:fixed;z-index:99998;pointer-events:none;font-size:14px;color:#FFE3A1;text-shadow:0 0 6px #F4C35A,0 0 12px #fff;animation:pt .9s ease-out forwards}@keyframes pt{to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}';document.head.append(st);
addEventListener('pointerdown',e=>{for(let i=0;i<16;i++){const s=document.createElement('span');s.className='pt';s.textContent=i%3?'✦':'✧';const a=Math.random()*6.28,r=30+Math.random()*50;s.style.left=e.clientX-7+'px';s.style.top=e.clientY-9+'px';s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+25+'px');document.body.append(s);setTimeout(()=>s.remove(),950)}})})()`;
const SALUTO = (img, frase) => `(()=>{const st=document.createElement('style');st.textContent='.sal{position:absolute;z-index:5;right:10px;bottom:10px;display:flex;align-items:flex-end;gap:4px;animation:entra .7s ease-out both}.sal img{width:64px;height:64px;object-fit:contain;transform-origin:50% 90%;animation:ciao 1s ease-in-out .7s 3}.sal b{background:#fff;color:#111A44;font:700 13px Figtree;padding:5px 9px;border-radius:14px 14px 2px 14px;margin-bottom:44px}@keyframes entra{from{transform:translateX(120px);opacity:0}}@keyframes ciao{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}';document.head.append(st);
const h=document.querySelector('section.on .sec-h')||document.querySelector('section.on h2');h.style.position='relative';const d=document.createElement('div');d.className='sal';d.innerHTML='<b>${frase}</b><img src="foto/${img}" alt="">';h.append(d)})()`;
const CONTO = `(()=>{const c=document.createElement('div');c.style.cssText='margin:12px 0;border-radius:20px;overflow:hidden;position:relative;height:190px;background:url(foto/disney-parata.webp) center/cover;box-shadow:0 8px 24px rgb(0 0 0/.5)';c.innerHTML='<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 20%,rgb(10 16 45/.9))"></div><div style="position:absolute;left:0;right:0;bottom:14px;text-align:center;color:#fff"><div style="font:600 14px Figtree;opacity:.9">🏰 Disneyland fra</div><div style="font:800 46px/1 Bricolage Grotesque,Figtree;color:#FFE3A1;text-shadow:0 0 14px #F4C35A">3 giorni</div><div style="font:600 13px Figtree;opacity:.85">e 2 ore · domenica 14 dicembre</div></div>';const s=document.querySelector('section.on');s.insertBefore(c,s.children[1])})()`;
const FUOCHI = `(()=>{const c=document.querySelector('section.on .sec-h');c.style.position='relative';const k=document.createElement('canvas');k.width=360;k.height=240;k.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none';c.append(k);
const x=k.getContext('2d');let P=[];const col=['#FFE3A1','#ff6fb5','#7fd6ff','#b28cff','#fff'];setInterval(()=>{const cx=40+Math.random()*280,cy=30+Math.random()*90,cc=col[Math.random()*5|0];for(let i=0;i<60;i++){const a=i/46*6.28,v=1.2+Math.random()*1.6;P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:60,c:cc})}},420);
(function f(){x.clearRect(0,0,360,240);x.globalCompositeOperation='lighter';P=P.filter(p=>p.l-->0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.vx*=.98;x.globalAlpha=p.l/60;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.6,0,6.3);x.fill()}requestAnimationFrame(f)})()})()`;
const FONT = `(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=Berkshire+Swash&display=swap';document.head.append(l)})()`;
(async () => {
  const b = await chromium.launch();
  const nuova = async (video) => { const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: video ? 1 : 2, hasTouch: false, ...(video ? { recordVideo: { dir: OUT, size: { width: 390, height: 844 } } } : {}) })).newPage(); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => m.type() === 'error' && console.log('CON', m.text())); return pg; };
  const apri = async (p, sez) => { await p.goto(URL + sez, { waitUntil: 'load' }).catch(() => {}); await p.waitForTimeout(2500); };
  const fine = async (p, nome) => { const v = p.video(); await p.context().close(); if (v) require('fs').renameSync(await v.path(), `${OUT}/${nome}.webm`); };
  // 1 · scritte stile Disney (foto: due caratteri a confronto)
  for (const [n, fam] of [['1a', '"Mountains of Christmas"'], ['1b', '"Berkshire Swash"']]) {
    const p = await nuova(false); await apri(p, 'domenica'); await p.evaluate(FONT); await p.waitForTimeout(2500);
    await p.evaluate(`document.querySelectorAll('h1,h2,h3').forEach(h=>{h.style.fontFamily='${fam.replace(/"/g, "\\'")}';h.style.fontWeight='700';h.style.fontSize='1.9rem'})`);
    await p.evaluate(banner(`${n === '1a' ? '1A' : '1B'} · scritte stile Disney`, `titoli col carattere ${fam.replace(/"/g, '')}`)); await p.waitForTimeout(1500);
    console.log(n, await p.evaluate(`document.fonts.check('20px ${fam.replace(/"/g, "\\'")}')`));
    await p.screenshot({ path: `${OUT}/${n}.png` }); await p.context().close();
  }
  // 2 · polvere di Trilli (video: tocchi in più punti)
  { const p = await nuova(true); await apri(p, 'adesso'); await p.evaluate(POLVERE); await p.evaluate(banner('2 · polvere di Trilli', 'a ogni tocco escono stelline d’oro'));
    for (const [x, y] of [[200, 300], [100, 500], [300, 650], [195, 805], [80, 805], [250, 420]]) { await p.mouse.click(x, y); await p.waitForTimeout(1100); }
    await fine(p, '2'); }
  // 3 · personaggio che saluta (video: Domenica con Jack, Mangiare con Rémy)
  { const p = await nuova(true); await apri(p, 'domenica'); await p.evaluate(banner('3 · un personaggio saluta in cima', 'qui Jack su Domenica, poi Rémy su Mangiare'));
    await p.evaluate(SALUTO('nav-domenica.webp', 'Bonjour!')); await p.waitForTimeout(3800);
    await p.evaluate("location.hash='#mangiare'"); await p.waitForTimeout(900); await p.evaluate(SALUTO('nav-mangiare.webp', 'Bon appétit!')); await p.waitForTimeout(3800);
    await fine(p, '3'); }
  // 4 · conto alla rovescia col castello (foto)
  { const p = await nuova(false); await apri(p, 'adesso'); await p.evaluate(CONTO); await p.evaluate(banner('4 · conto alla rovescia', 'il castello col tempo che manca a Disneyland')); await p.waitForTimeout(1200);
    await p.screenshot({ path: `${OUT}/4.png` }); await p.context().close(); }
  // 5 · fuochi sul castello (video)
  { const p = await nuova(true); await apri(p, 'disney'); await p.evaluate(FUOCHI); await p.evaluate(banner('5 · fuochi sul castello', 'solo la sera dei giorni Disney')); await p.waitForTimeout(7000);
    await fine(p, '5'); }
  await b.close();
})();
