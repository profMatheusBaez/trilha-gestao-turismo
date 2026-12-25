// Fotografa cada passo de cada cena e aponta letra pequena, texto fora do quadro e etiquetas sobrepostas.
const MODS = process.argv.slice(2).length ? process.argv.slice(2) : ['fundamentos'];
const {chromium} = require('playwright'), path = require('path'), fs = require('fs'), D = __dirname + '/prints/'; fs.mkdirSync(D, {recursive: true});
(async () => { const b = await chromium.launch({args: ['--no-sandbox']});
for (const [n, w, h] of [['pc', 1366, 768], ['cel', 390, 844]]) { const p = await b.newPage({viewport: {width: w, height: h}}); p.on('pageerror', e => console.log('ERRO', e.message));
  await p.goto('file://' + path.join(__dirname, '../index.html'), {waitUntil: 'domcontentloaded'}); await p.waitForTimeout(900); await p.screenshot({path: D + n + '-capa.png'});
  for (const M of MODS) { await p.click(`[data-teoria="${M}"]`);
  for (let i = 0; i < 8; i++) { await p.evaluate(([M, i]) => document.querySelector(`[data-cena="${M}:${i}"]`).scrollIntoView({block: 'start'}), [M, i]); await p.waitForFunction(([M, i]) => document.querySelector(`[data-cena="${M}:${i}"]`).cena, [M, i]);
    for (let s = 0; s < 4; s++) { const bad = await p.evaluate(([M, i, s]) => { const c = document.querySelector(`[data-cena="${M}:${i}"]`).cena, S = c.def.passos[s]; c.toca = false; c.vai(s, true); const out = new Set(), R = c.palco.getBoundingClientRect(); const ops = (S.ctl || []).flatMap(k => (k.op ? k.op.map(o => o[0]) : [k.min, k.max]).map(v => [k.k, v])); 
      for (const o of [null, ...ops]) { c.dentro = {...S.ini}; if (o) c.dentro[o[0]] = o[1]; for (const f of [.02, .2, .4, .6, .8, .97]) { c.t = S.d * f; c.quadro(); const T = [...c.cima.querySelectorAll('g rect')].map(r => r.getBoundingClientRect()); T.forEach((a, x) => { if (a.left < R.left - 1 || a.right > R.right + 1 || a.top < R.top - 1 || a.bottom > R.bottom + 1) out.add('fora do quadro'); T.slice(x + 1).forEach(q => { if (a.left < q.right - 1 && a.right > q.left + 1 && a.top < q.bottom - 1 && a.bottom > q.top + 1) out.add('sobrepostas t=' + f + ' ' + JSON.stringify(o)); }); }); } }
      c.dentro = {...S.ini}; c.t = S.q; c.quadro(); return [...out]; }, [M, i, s]); if (bad.length) console.log(n, M, i + 1, s + 1, bad.join('; '));
      await (await p.$(`[data-cena="${M}:${i}"]`)).screenshot({path: `${D}${n}-${M}-${i + 1}-${s + 1}.png`}); } }
  await p.click('#marca'); }
  await p.close(); } await b.close(); })();
