const ID=process.argv[2]||'fundamentos';const {chromium}=require('playwright');const fs=require('fs');
const S=require('path').join(__dirname,'..')+'/',P=__dirname+'/prints/';fs.mkdirSync(P,{recursive:true});
global.window={};require(S+'mapa.js');require(S+'modulo-'+ID+'.js');
// banco
const M=window.MODULOS[ID];let maior=0,n=0;
const lim=s=>s.replace(/\[\[[yrb]:|\]\]/g,'');
for(const [k,l,a] of [['ap',M.conceitos.map(c=>c.ap),4],['mc',M.mc,5],['du',M.duras,5]])l.forEach((q,i)=>{n++;if(q[1].length!=a||new Set(q[1]).size!=a||!q[2])console.log('BANCO',k,i);const L=q[1].map(x=>x.length);if(L[0]===Math.max(...L)&&L.filter(x=>x==L[0]).length==1){maior++;}});
console.log('conceitos',M.conceitos.length,'vf',M.vf.length,'questoes ME',n,'certa mais longa',maior,'mapa',window.MAPA.length,window.MAPA.every(m=>m.cs.length==8));
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
const run=async([w,h,tema])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<800,colorScheme:tema});const p=await c.newPage();const T=w+tema;
p.on('pageerror',e=>console.log(T,'ERRO',e.message));p.on('console',m=>{if(m.type()=='error'&&!/ERR_|fonts/.test(m.text()))console.log(T,'console',m.text())});
await p.goto('file://'+S+'index.html',{waitUntil:'domcontentloaded'});
const lar=async n=>{const x=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const o=[...document.querySelectorAll('#topo *,#tela *')].filter(e=>!e.closest('svg')&&e.getBoundingClientRect().right>W+1).slice(0,3).map(e=>e.className||e.tagName);const c=[...document.querySelectorAll('button,b,p,td,h1,h2,h3')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!='inline').slice(0,3).map(e=>e.textContent.slice(0,30));return[...o,...c]});if(x.length)console.log(T,n,'VAZA',x)};
const foto=n=>p.screenshot({path:P+T+'-'+ID+'-'+n+'.png'});
await lar('home');await foto('home');await p.screenshot({path:P+T+'-homefull.png',fullPage:true});
let q=0;for(let f=0;f<5;f++){await p.click(`.fase[data-fase="${ID}:${f}"]`);let s=0;
while(await p.evaluate(()=>!!window.__trilha.jogo())){const st=await p.evaluate(()=>{const j=window.__trilha.jogo(),x=j.passos[j.i];return x.aula?'aula':x.par?'par':'q'});await lar('f'+f+'p'+s);
if(f==0&&s==0){await foto('aula');await p.screenshot({path:P+T+'-aulafull.png',fullPage:true})}
if(st=='q'){if(q%4==1)await p.click('.op:not([data-o="0"]) [data-op]');else await p.click('[data-op="0"]');q++;await p.click('#pe .b');await lar('fb');if(q==1||q==2||f==4&&s==0)await foto('q'+q);}
if(st=='par'){if(f==0)await foto('par');for(const i of await p.$$eval('[data-a]',l=>l.map(e=>e.dataset.a))){await p.click(`[data-a="${i}"]`);await p.click(`[data-b="${i}"]`)}}
await p.click('#pe .b');if(++s>30)throw'loop'}
await lar('fim');if(f==1)await foto('fim');await p.click('[data-ir=trilha].b, .acoes [data-ir=trilha]');}
console.log(T,'fases',await p.evaluate(m=>window.__trilha.estado().fases[m],ID),'questoes jogadas',q);
await p.click('[data-rel]:not([disabled])');for(let i=0;i<10;i++){await p.click('[data-op="0"]');await p.click('#pe .b');await p.click('#pe .b')}await p.click('.acoes [data-ir=trilha]');
await p.click(`[data-sim="${ID}"]`);
// eliminar
const o=await p.$eval('.op:not([data-o="0"]) [data-corta]',e=>e.dataset.corta);await p.click(`[data-corta="${o}"]`);await p.click(`[data-op="${o}"]`);console.log(T,'eliminada nao seleciona',await p.$eval('#pe .b',e=>e.disabled),'sug no simulado',await p.$eval('#tela',e=>e.classList.contains('sug')));await foto('sim');
for(let i=0;i<10;i++){await p.click('[data-op="0"]');await p.click('#pe .b')}
console.log(T,'nota',await p.$eval('.nota',e=>e.textContent));await p.click('.acoes [data-ir=trilha]');
// grifo
await p.click(`[data-teoria="${ID}"]`);await lar('teoria');await p.click('[data-mt=livre]');await lar('teoria-cores');
const g=await p.$$(`[data-g="${ID}.0.def"] [data-w]`);await g[1].scrollIntoViewIfNeeded();const A=await g[1].boundingBox(),B=await g[3].boundingBox();
if(w<800){const s=await c.newCDPSession(p);const t=(type,x,y)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]});await t('touchStart',A.x+4,A.y+8);for(let i=1;i<=8;i++)await t('touchMove',A.x+4+(B.x-A.x)*i/8,A.y+8+(B.y-A.y)*i/8);await t('touchEnd')}
else{await p.mouse.move(A.x+4,A.y+8);await p.mouse.down();await p.mouse.move(B.x+6,B.y+8,{steps:8});await p.mouse.up()}
await p.waitForTimeout(100);const gr=()=>p.evaluate(()=>JSON.stringify(window.__trilha.estado().grifos));console.log(T,'grifo',await gr());await foto('teoria');
await p.reload({waitUntil:'domcontentloaded'});await p.click(`[data-teoria="${ID}"]`);console.log(T,'apos recarregar',await p.$$eval('.g1[data-w]',l=>l.length),await p.evaluate(m=>window.__trilha.estado().fases[m],ID));
await p.click('[data-ir=mapa]');await p.$$eval('details',l=>l.forEach(d=>d.open=true));await lar('mapa');await foto('mapa');
if(w<800){await p.click('#tema');}
await c.close()};
const r=await Promise.allSettled([[1920,1080,'light'],[390,844,'light'],[414,896,'dark'],[1366,768,'dark']].map(run));r.forEach(x=>x.reason&&console.log('FALHA',String(x.reason).slice(0,400)));await b.close()})();
