"""Prove degli abbellimenti natalizi (NON online): inietta CSS e JS in una copia di dicembre/index.html.
Uso: python3 -I deco.py <index.html> <uscita.html> <bordi: neve|luci|tutte|niente> <fiocchi: no|dietro|davanti>"""
import sys, pathlib

src, out, bordi, fiocchi = sys.argv[1:5]
s = pathlib.Path(src).read_text(encoding='utf-8')

NEVE_SVG = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 16' preserveAspectRatio='none'%3E"
            "%3Cpath d='M0 7C8 1 16 2 22 6S34 11 40 6 54 0 62 5 74 10 82 7 94 1 102 5 116 11 124 6 138 0 146 5 154 9 160 7V16H0Z' fill='%23fff'/%3E"
            "%3Cpath d='M0 7C8 1 16 2 22 6S34 11 40 6 54 0 62 5 74 10 82 7 94 1 102 5 116 11 124 6 138 0 146 5 154 9 160 7' fill='none' stroke='%23d9e8ff' stroke-width='1.2'/%3E"
            "%3Ccircle cx='31' cy='12' r='2' fill='%23fff'/%3E%3Ccircle cx='109' cy='12.5' r='1.6' fill='%23fff'/%3E%3C/svg%3E")
LUCI_SVG = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 24'%3E"
            "%3Cpath d='M0 4Q16 13 32 5T64 5T96 5T128 4' fill='none' stroke='%23283a2c' stroke-width='1.4'/%3E"
            "%3Cg%3E%3Crect x='14.5' y='7.5' width='3' height='3' rx='.6' fill='%23283a2c'/%3E%3Cellipse cx='16' cy='14' rx='3.2' ry='4.6' fill='%23ff5d5d'/%3E%3C/g%3E"
            "%3Cg%3E%3Crect x='46.5' y='7.5' width='3' height='3' rx='.6' fill='%23283a2c'/%3E%3Cellipse cx='48' cy='14' rx='3.2' ry='4.6' fill='%23ffd34d'/%3E%3C/g%3E"
            "%3Cg%3E%3Crect x='78.5' y='7.5' width='3' height='3' rx='.6' fill='%23283a2c'/%3E%3Cellipse cx='80' cy='14' rx='3.2' ry='4.6' fill='%235fe08a'/%3E%3C/g%3E"
            "%3Cg%3E%3Crect x='110.5' y='7.5' width='3' height='3' rx='.6' fill='%23283a2c'/%3E%3Cellipse cx='112' cy='14' rx='3.2' ry='4.6' fill='%236ab8ff'/%3E%3C/g%3E%3C/svg%3E")

css = ['/* PROVA abbellimenti (non online) */',
       '.card:not(.now){position:relative}',
       '.deco-n,.deco-l{position:absolute;left:12px;right:12px;pointer-events:none;background-repeat:repeat-x;'
       '-webkit-mask:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent);mask:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)}',
       f'.deco-n{{top:-7px;height:16px;background-image:url("{NEVE_SVG}");background-size:160px 16px;filter:drop-shadow(0 2px 2px rgb(0 0 0 / .3))}}',
       f'.deco-l{{top:-5px;height:24px;background-image:url("{LUCI_SVG}");background-size:128px 24px;filter:drop-shadow(0 0 4px rgb(255 214 120 / .55));animation:luci 2.4s ease-in-out infinite alternate}}',
       '.deco-n+.deco-l{top:auto;bottom:-12px}',
       '@keyframes luci{from{filter:drop-shadow(0 0 2px rgb(255 214 120 / .35)) brightness(.9)}to{filter:drop-shadow(0 0 6px rgb(255 214 120 / .8)) brightness(1.12)}}']
js = []
if bordi != 'niente':
    classi = {'neve': ['deco-n'], 'luci': ['deco-l'], 'tutte': ['deco-n', 'deco-l']}[bordi]
    js.append('document.querySelectorAll(".card:not(.now)").forEach(c=>{' + ''.join(
        f'{{const i=document.createElement("i");i.className="{k}";i.setAttribute("aria-hidden","true");c.prepend(i);}}' for k in reversed(classi)) + '});')
if fiocchi != 'no':
    js.append((r'''
(()=>{const ferma=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:ZETA;pointer-events:none';document.body.prepend(c);
const x=c.getContext('2d');let W=0,H=0,D=1;
function misura(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}
misura();addEventListener('resize',misura);
// fiocco a ricciolo (bracci che finiscono a spirale, come la collina di Halloween Town)
function fiocco(r,col){const n=Math.ceil(r*2.6),s=document.createElement('canvas');s.width=s.height=n*2;const g=s.getContext('2d');
 g.scale(2,2);g.translate(n/2,n/2);g.strokeStyle=col;g.lineWidth=Math.max(1.3,r/6);g.lineCap='round';g.lineJoin='round';g.shadowColor='rgba(14,24,64,.7)';g.shadowBlur=3;
 for(let k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);const L=r*.64,q=r*.19;g.beginPath();g.moveTo(0,0);g.lineTo(0,-L);
  for(let t=0;t<=1.0001;t+=.04){const a=Math.PI+t*Math.PI*3,R=q*(1-t*.78);g.lineTo(q+Math.cos(a)*R,-L+Math.sin(a)*R)}
  g.moveTo(0,-L*.42);g.lineTo(-r*.17,-L*.66);g.moveTo(0,-L*.42);g.lineTo(r*.17,-L*.66);g.stroke();g.restore()}
 g.beginPath();g.arc(0,0,Math.max(1,r*.1),0,7);g.fillStyle=col;g.fill();return{s,n}}
function punto(r,col){const n=Math.ceil(r*2+2),s=document.createElement('canvas');s.width=s.height=n*2;const g=s.getContext('2d');g.scale(2,2);
 const gr=g.createRadialGradient(n/2,n/2,0,n/2,n/2,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,n,n);return{s,n}}
const tipi=[fiocco(21,'#ffffff'),fiocco(16,'#e4efff'),fiocco(12,'#ffffff'),punto(3,'#ffffff'),punto(2.2,'#dfeaff')];
const N=Math.max(18,Math.min(40,Math.round(W*H/16000)));const f=[];
function nuovo(su){const t=Math.random()<.55?Math.floor(Math.random()*3):3+Math.floor(Math.random()*2);const z=t<3?[1,.8,.62][t]:.5;
 return{t,x:Math.random()*W,y:su?-30:Math.random()*H,v:14+z*30+Math.random()*10,a:10+Math.random()*24,p:Math.random()*6.3,w:.4+Math.random()*.7,
  r:Math.random()*6.3,rv:(Math.random()-.5)*.8,o:t<3?.55+Math.random()*.35:.35+Math.random()*.4}}
for(let i=0;i<N;i++)f.push(nuovo(false));
function passo(dt){x.clearRect(0,0,W,H);
 for(const k of f){k.y+=k.v*dt;k.p+=k.w*dt;k.r+=k.rv*dt;if(k.y>H+30)Object.assign(k,nuovo(true));
  const {s,n}=tipi[k.t];x.save();x.globalAlpha=k.o;x.translate(k.x+Math.sin(k.p)*k.a,k.y);x.rotate(k.r);x.drawImage(s,-n/2,-n/2,n,n);x.restore()}}
if(/video/.test(location.search)){window.__passo=passo;passo(0);return}
let prima=0;function giro(ora){passo(Math.min(.05,(ora-prima)/1000||0));prima=ora;if(!ferma)requestAnimationFrame(giro)}
requestAnimationFrame(giro);document.addEventListener('visibilitychange',()=>{prima=performance.now()})})();''').replace('ZETA', '-1' if fiocchi == 'dietro' else '800'))

s = s.replace('</style>', '\n'.join(css) + '\n</style>', 1)
i = s.rindex('</body>') if '</body>' in s else len(s)
s = s[:i] + '<script>\n' + '\n'.join(js) + '\n</script>\n' + s[i:]
pathlib.Path(out).write_text(s, encoding='utf-8')
print('VERO', out, bordi, fiocchi)
