// Confere a leitura em voz alta com vozes falsas: ordem, velocidade, troca de voz, pausa e parada.
const {chromium} = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch({args: ['--no-sandbox']});
for (const [nome, lista] of [['duas vozes', [['Luciana', 'pt-BR'], ['Felipe', 'pt-BR'], ['Joana', 'pt-PT']]], ['só feminina', [['Google português do Brasil', 'pt-BR']]], ['sem voz', []]]) {
 const p = await b.newPage({viewport: {width: 390, height: 844}}); p.on('pageerror', e => console.log('ERRO', e.message));
 await p.addInitScript(l => { const V = l.map(([name, lang]) => ({name, lang})); window.dito = []; let tm; window.SpeechSynthesisUtterance = class { constructor(s) { this.text = s; } };
  Object.defineProperty(window, 'speechSynthesis', {value: {getVoices: () => V, cancel() { clearTimeout(tm); }, addEventListener() {}, speak(u) { dito.push([u.text, u.rate, u.voice?.name, u.pitch]); u.onstart?.(); u.onboundary?.({name: 'word', charIndex: Math.min(12, u.text.length - 2)}); tm = setTimeout(() => u.onend(), 25); }}}); }, lista);
 await p.goto('file://' + path.join(__dirname, '../index.html') + '#animacao-1', {waitUntil: 'domcontentloaded'});
 const c = s => p.click('.ouvir ' + s), d = () => p.evaluate(() => dito.at(-1)), n = () => p.evaluate(() => dito.length);
 await c('[data-voz=toca]'); await p.waitForTimeout(150); await p.selectOption('[data-cfg=vel]', '1.5'); await p.selectOption('[data-cfg=voz]', 'm'); await p.waitForTimeout(200); const x = await d(); await c('[data-voz=toca]'); const k = await n(); await p.waitForTimeout(200);
 console.log(nome, '| fala', x.slice(1), '| pausa parou', k === await n(), '| barra visível', await p.$$eval('.faixa', l => l.filter(e => !e.hidden && e.offsetWidth > 10).length), '| aviso', await p.$eval('.ouvir .av', e => e.textContent));
 await c('[data-voz=toca]'); await p.waitForTimeout(300); await p.screenshot({path: __dirname + '/prints/voz-' + nome.slice(0, 3) + '.png'});
 // modo módulo: passa pelas 8 aulas e para. Depois, da última aula em modo contínuo, segue para o próximo módulo, se houver.
 await p.waitForFunction(() => /-8$/.test(location.hash) && document.querySelector('[data-voz=toca]').textContent === 'Ouvir', null, {timeout: 60000}); console.log('  módulo inteiro lido, parou em', await p.evaluate(() => location.hash), '| maior trecho', await p.evaluate(() => Math.max(...dito.map(x => x[0].length))));
 await p.selectOption('[data-cfg=modo]', 'tudo'); await p.evaluate(() => scrollTo(0, 0)); await c('[data-voz=toca]'); await p.waitForTimeout(4500); console.log('  contínuo foi para', await p.evaluate(() => location.hash)); await p.click('[data-ir=trilha]'); await p.click('[data-fase="fundamentos:0"]'); await c('[data-voz=toca]'); await p.click('#pe .b'); const m = await n(); await p.waitForTimeout(200); console.log('  trocar de tela cala:', m === await n(), '| escolha guardada', await p.evaluate(() => __trilha.estado().voz)); await p.close(); }
await b.close(); })();
