// Pausar precisa calar de verdade, mesmo com voz que demora a começar e ignora o primeiro cancel(). Uso: node testes/pausa.js [index.html]
const {chromium} = require('playwright'), path = require('path');
const U = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, '../index.html'));
(async () => { const b = await chromium.launch(); let mal = 0; const confere = (ok, n) => { if (!ok) mal++; console.log(ok ? '  ok ' : '  ERRO', n); };
await Promise.all([[1366, 768], [390, 844]].map(async ([w, h]) => {
  const p = await b.newPage({viewport: {width: w, height: h}}); p.on('pageerror', e => confere(0, e.message));
  await p.addInitScript(() => { window.SpeechSynthesisUtterance = class { constructor(s) { this.text = s; } }; window.dura = 2500; let a = null, preso = false;
    const fim = (u, n) => { clearTimeout(u.t1); clearTimeout(u.t2); if (a === u) a = null; setTimeout(() => n === 'end' ? u.onend?.({}) : u.onerror?.({error: 'interrupted'}), 5); };
    const inicia = u => { u.t1 = setTimeout(() => { u.som = 1; u.onstart?.({}); u.t2 = setTimeout(() => fim(u, 'end'), dura); }, 250); };
    Object.defineProperty(window, 'speechSynthesis', {value: {getVoices: () => [{name: 'Luciana', lang: 'pt-BR'}], addEventListener() {}, get speaking() { return !!a; }, get pending() { return false; }, get paused() { return preso; },
      pause() { preso = true; }, resume() { preso = false; if (a && !a.t1) inicia(a); }, cancel() { if (a && Date.now() - a.em > 400) fim(a, 'x'); }, speak(u) { if (a) { clearTimeout(a.t1); clearTimeout(a.t2); } a = u; u.em = Date.now(); if (!preso) inicia(u); }}}); });
  await p.goto(U + '#animacao-1', {waitUntil: 'domcontentloaded'}); const c = () => p.click('.ouvir [data-voz=toca]'), som = () => p.evaluate(() => speechSynthesis.speaking), rot = () => p.$eval('.ouvir [data-voz=toca]', e => e.textContent);
  await c(); await p.waitForTimeout(100); await c(); await p.waitForTimeout(700); confere(!await som() && /^Continuar/.test(await rot()), `${w}: pausa logo no começo cala`);
  await c(); await p.waitForTimeout(700); confere(await som(), `${w}: continuar volta a falar`); await c(); await p.waitForTimeout(500); confere(!await som(), `${w}: pausa no meio cala`);
  await p.evaluate(() => { dura = 30; }); await c(); await p.waitForFunction(() => /-2$/.test(location.hash)); await p.waitForTimeout(150); const r = await rot(); await c(); await p.waitForTimeout(1500); confere(/^Pausar/.test(r) && !await som() && /-2$/.test(await p.evaluate(() => location.hash)), `${w}: pausa entre uma aula e outra`);
  await p.click('.tempo [data-tp=toca]'); await p.waitForTimeout(1000); const q = () => p.$eval('.palco svg', e => e.innerHTML), x = await q(); await p.waitForTimeout(600); confere(x === await q(), `${w}: pausar animação congela a cena`);
})); await b.close(); process.exit(mal ? 1 : 0); })();
