// Todas as fases abertas, em qualquer ordem, sem perder o progresso antigo. Uso: node testes/livre.js [pasta para imagens]
const {chromium} = require('playwright'), path = require('path');
const U = 'file://' + path.resolve(__dirname, '../index.html'), pasta = process.argv[2];
(async () => { const b = await chromium.launch(); let mal = 0;
const confere = (ok, n) => { if (!ok) mal++; console.log(ok ? '  ok ' : '  ERRO', n); };
await Promise.all([[1920, 1080, 'light'], [390, 844, 'dark'], [414, 896, 'light']].map(async ([w, h, c]) => {
  const p = await (await b.newContext({viewport: {width: w, height: h}, colorScheme: c})).newPage(); p.on('pageerror', e => confere(0, e.message));
  await p.goto(U); const n = await p.$$eval('.fase', l => [l.length, l.filter(x => x.disabled).length, Object.keys(MODULOS).length]);
  confere(n[0] === n[2] * 5 && !n[1], `${w}: ${n[0]} fases, ${n[1]} travadas`);
  await p.click('[data-fase="lazer:4"]'); for (let i = 0; i < 12 && await p.$('.op'); i++) { await p.click('[data-op="0"]'); await p.click('#pe .b'); await p.click('#pe .b'); }
  await p.click('.acoes [data-ir=trilha]');
  confere(await p.$('.fase.feita[data-fase="lazer:4"]') && await p.$('.fase.vez[data-fase="lazer:0"]'), `${w}: Desafio concluído antes das outras fases`);
  await p.evaluate(() => { const k = Object.keys(localStorage).find(k => (localStorage[k] || '').includes('"fases"')), e = JSON.parse(localStorage[k]); e.fases = {fundamentos: 2}; localStorage[k] = JSON.stringify(e); });
  await p.reload(); confere(await p.$$eval('.fase.feita', l => l.length) === 2 && await p.$eval('.txt .b', e => e.dataset.fase) === 'fundamentos:2', `${w}: progresso antigo mantido`);
  confere(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}: sem rolagem horizontal`);
  if (pasta) { await p.evaluate(() => document.querySelector('.fases').closest('.aberto').scrollIntoView({block: 'center'})); await p.waitForTimeout(500); await p.screenshot({path: `${pasta}/livre-${w}.png`}); }
})); await b.close(); process.exit(mal ? 1 : 0); })();
