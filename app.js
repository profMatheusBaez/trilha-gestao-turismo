{
const CHAVE = 'trilha-turismo-v1';
const FASES = ['Conheça', 'Faça igual', 'Varie', 'Sem ajuda', 'Desafio'];
const FDESC = ['4 conceitos', '4 conceitos', 'Outros casos', 'Só questões', 'Nível de prova'];
const CORES = ['#00808d', '#2f7d4f', '#d9660f', '#a8443a', '#3b5fb0', '#0b7fb8', '#6a55b5', '#8a5a2b', '#b0427a', '#2d7d86', '#4a6d1f', '#c2542b', '#3f56a8', '#9a3f8f', '#b5473f', '#1f7a5a'];
const $ = s => document.querySelector(s), tela = $('#tela');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const mistura = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- progresso ---------- */
let E = {xp: 0, fases: {}, itens: {}, notas: [], grifos: {}, som: true, tema: '', sug: true, prof: false};
try { E = Object.assign(E, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) {} $('#xp').textContent = E.xp + ' XP'; };

/* ---------- desenhos ---------- */
const ICONE = {
  mala: '<rect x="8" y="17" width="32" height="23" rx="4"/><path d="M18 17v-5h12v5M16 17v23M32 17v23"/>',
  mapa: '<path d="M6 12l12-4 12 4 12-4v28l-12 4-12-4-12 4zM18 8v28M30 12v28"/>',
  sol: '<circle cx="24" cy="24" r="8"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
  igreja: '<path d="M8 41V24l8-6 8 6 8-6 8 6v17zM16 18V9M32 18V9M13 12h6M29 12h6M20 41v-9h8v9"/>',
  globo: '<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c-11 11-11 23 0 34M24 7c11 11 11 23 0 34"/>',
  aviao: '<path d="M21 7c0-4 6-4 6 0v11l15 9v5l-15-5v9l5 4v3l-8-2-8 2v-3l5-4v-9L6 32v-5l15-9z"/>',
  onibus: '<rect x="8" y="8" width="32" height="28" rx="5"/><path d="M8 24h32M24 8v16"/><circle cx="16" cy="37" r="4"/><circle cx="32" cy="37" r="4"/>',
  balanca: '<path d="M24 7v34M14 41h20M9 13h30M9 13L3 27h12zM39 13l-6 14h12z"/>',
  cama: '<path d="M5 38V12M5 32h38v6M43 32v-6c0-4-3-6-7-6H20v12"/><circle cx="12" cy="24" r="4"/>',
  grafico: '<path d="M7 7v34h34M14 34V24M23 34V16M32 34V11"/>',
  chave: '<circle cx="15" cy="17" r="9"/><path d="M21 24l18 18M33 36l5-5M27 30l4-4"/>',
  bussola: '<circle cx="24" cy="24" r="17"/><path d="M32 16l-5 11-11 5 5-11z"/>',
  celular: '<rect x="13" y="5" width="22" height="38" rx="4"/><path d="M21 37h6M18 14h12M18 21h12"/>',
  palco: '<path d="M6 8h36M9 8v14c6 0 9-6 9-14M39 8v14c-6 0-9-6-9-14M6 40h36M24 22v18M19 22h10"/>',
  mascara: '<path d="M8 10c10 4 22 4 32 0 2 18-5 30-16 32C13 40 6 28 8 10zM15 21h6M27 21h6M17 30c4 4 10 4 14 0"/>',
  bandeira: '<path d="M11 43V6M11 8c10-5 17 5 28 0v18c-11 5-18-5-28 0"/>',
  olho: '<path d="M4 24c10-17 30-17 40 0-10 17-30 17-40 0z"/><circle cx="24" cy="24" r="6"/>',
  copia: '<rect x="8" y="14" width="24" height="28" rx="3"/><path d="M16 14V6h24v28h-8"/>',
  mistura: '<path d="M6 14h8l18 20h10M6 34h8l18-20h10M37 9l5 5-5 5M37 29l5 5-5 5"/>',
  lapis: '<path d="M8 40l3-11L33 7l8 8-22 22zM28 12l8 8"/>',
  trofeu: '<path d="M14 7h20v12c0 14-20 14-20 0zM14 11H6c0 9 4 11 9 12M34 11h8c0 9-4 11-9 12M24 30v8M15 41h18"/>',
  certo: '<path d="M10 25l10 10 19-22"/>', cadeado: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6c0-11 16-11 16 0v6"/>',
  som: '<path d="M7 18v12h8l10 9V9l-10 9zM32 17c4 4 4 10 0 14M37 11c8 8 8 18 0 26"/>', mudo: '<path d="M7 18v12h8l10 9V9l-10 9zM32 18l11 12M43 18L32 30"/>',
  lua: '<path d="M39 29A17 17 0 0119 9a17 17 0 1020 20z"/>', risco: '<path d="M10 24h28"/>', volta: '<path d="M14 10L6 18l8 8M6 18h22c16 0 16 20 0 20h-8"/>'
};
const ic = (n, t = 26) => `<svg width="${t}" height="${t}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONE[n]}</svg>`;
const garca = (t = 44) => `<svg width="${t}" height="${t}" viewBox="0 0 100 100" aria-hidden="true"><path d="M46 74v21M56 74v21M40 95h10M52 95h10" stroke="#e07b12" stroke-width="4" stroke-linecap="round"/><path d="M58 45C49 30 64 27 57 15" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M58 45C49 30 64 27 57 15" fill="none" stroke="#dcebf0" stroke-width="2"/><g class="asa"><path d="M14 72c4-24 26-36 48-30 11 5 12 22 2 30-14 9-32 7-50 0z" fill="#fff" stroke="#b7d3dc" stroke-width="2"/><path d="M20 70c8-14 20-20 34-20-2 14-15 22-34 20z" fill="#cfe5ec"/></g><circle cx="57" cy="15" r="9" fill="#fff" stroke="#b7d3dc" stroke-width="2"/><path d="M64 12l28 7-28 3z" fill="#ff9d2e"/><path d="M52 7L34 5l15 8" fill="#12343d"/><circle cx="60" cy="13" r="2" fill="#12343d"/></svg>`;
const vista = `<svg class="vista" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect width="1200" height="560" fill="#9fdcf2"/><circle cx="960" cy="190" r="52" fill="#fff3b8"/>
<g class="nuvem" fill="#fff" opacity=".85"><path d="M640 120c4-32 50-34 60-8 24-12 46 4 44 24H630c-12-4-4-18 10-16zM1010 190c4-24 38-26 46-6 18-8 36 4 34 18h-90c-8-4-2-14 10-12z"/></g>
<path d="M430 400c90-120 170-150 250-90 60-90 170-120 260-20 70-70 160-60 260 20v120H400z" fill="#5fae88"/>
<path d="M620 410c80-90 180-110 270-30 90-60 200-60 310 0v60H600z" fill="#3f8f6d"/>
<g><path d="M1086 380l10-170h36l10 170z" fill="#fff"/><path d="M1093 262h42l3 44h-48zM1088 346h52l2 34h-56z" fill="#d8452e"/><rect x="1090" y="188" width="48" height="24" fill="#12343d"/><rect x="1100" y="192" width="28" height="16" fill="#ffe873"/><path d="M1086 188l28-24 28 24z" fill="#d8452e"/></g>
<g><g fill="#fff"><rect x="700" y="338" width="62" height="58"/><rect x="842" y="342" width="58" height="54"/><rect x="972" y="336" width="66" height="60"/></g><rect x="764" y="318" width="76" height="78" fill="#ffd36b"/><rect x="902" y="326" width="68" height="70" fill="#f7a48b"/><path d="M692 340l39-26 39 26zM756 320l46-30 46 30zM834 344l37-24 37 24zM894 328l42-28 42 28zM964 338l41-28 41 28z" fill="#b5503a"/><g fill="#1f6f86"><rect x="720" y="356" width="20" height="40"/><rect x="780" y="338" width="14" height="18"/><rect x="810" y="338" width="14" height="18"/><rect x="792" y="366" width="20" height="30"/><rect x="860" y="360" width="20" height="36"/><rect x="926" y="350" width="20" height="46"/><rect x="994" y="358" width="22" height="38"/></g></g>
<path d="M0 420c300-34 800-40 1200-24v164H0z" fill="#f6dda2"/>
<path class="onda" d="M-40 446c80-18 160 18 240 0s160 18 240 0 160 18 240 0 160 18 240 0 160 18 240 0 160 18 240 0v140H-40z" fill="#29a9c4"/><path class="onda" style="animation-delay:-3s" d="M-40 488c80-16 160 16 240 0s160 16 240 0 160 16 240 0 160 16 240 0 160 16 240 0 160 16 240 0v100H-40z" fill="#0f8fab"/>
<g class="barco"><path d="M770 452h150l-24 34H794z" fill="#d8452e"/><path d="M838 452V366" stroke="#5b3a1e" stroke-width="6"/><path d="M844 370l62 72h-62z" fill="#fff"/><path d="M832 384l-42 58h42z" fill="#ffe873"/></g>
<g transform="translate(548 292) scale(1.5)">${garca(100)}</g></svg>`;

/* ---------- som ---------- */
let ac;
const toca = (...ns) => { if (!E.som) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ns.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch (e) {} };

/* ---------- textos com marca-texto ---------- */
// Cada palavra vira um <span data-w>. O grifo livre guarda {índice: cor} por texto.
const limpo = s => s.replace(/\[\[[yrb]:|\]\]/g, '');
const rico = (id, s) => {
  let i = 0, out = '', cls = '';
  const gr = E.grifos[id] || {};
  s.split(/(\[\[[yrb]:|\]\])/).forEach(p => {
    const m = p.match(/^\[\[([yrb]):$/);
    if (m) { cls = 's' + m[1]; return; }
    if (p === ']]') { cls = ''; return; }
    out += p.replace(/\S+\s*/g, w => `<span data-w="${i}" class="${cls} ${gr[i] ? 'g' + gr[i] : ''}">${esc(w)}</span>${(i++, '')}`);
  });
  return `<span data-g="${id}">${out}</span>`;
};
const sugLigado = () => jogo?.sim ? !!jogo.sug : E.sug;
let cor = 0, pilha = [], mudou = null, arrastou = false;
const barraMT = () => `<div class="mt"><button type="button" data-mt="sug" aria-pressed="${sugLigado()}">Grifos sugeridos</button><button type="button" data-mt="livre" aria-pressed="${cor > 0 || cor === -1}">Grifar</button><span class="cores" ${cor ? '' : 'hidden'}>${[1, 2, 3, 4, 5].map(c => `<button type="button" class="g${c}" data-cor="${c}" aria-label="${['Amarelo', 'Rosa', 'Azul', 'Verde', 'Laranja'][c - 1]}" aria-pressed="${cor === c}"></button>`).join('')}<button type="button" class="t" data-cor="-1" aria-pressed="${cor === -1}">Borracha</button><button type="button" class="t" data-mt="desf">Desfazer</button><button type="button" class="t" data-mt="limpa">Limpar</button></span></div>`;
const pinta = w => {
  const g = w.closest('[data-g]').dataset.g, i = w.dataset.w, m = E.grifos[g] = E.grifos[g] || {};
  const antes = m[i] || 0, novo = cor === -1 ? 0 : cor;
  if (antes === novo) return;
  mudou.push([g, i, antes]); poe(g, i, novo);
};
const poe = (g, i, c) => {
  const m = E.grifos[g] = E.grifos[g] || {};
  if (c) m[i] = c; else delete m[i];
  document.querySelectorAll(`[data-g="${g}"] [data-w="${i}"]`).forEach(w => { w.className = w.className.replace(/\bg\d\b/g, '').trim() + (c ? ' g' + c : ''); });
};
const palavra = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-w]');
let ini = null;
tela.addEventListener('pointerdown', e => { arrastou = false; if (!cor) return; const w = palavra(e); if (w) { ini = {w, x: e.clientX, y: e.clientY}; mudou = []; } });
addEventListener('pointermove', e => {
  if (!ini) return;
  if (!arrastou && Math.abs(e.clientX - ini.x) < 7) return;
  arrastou = true;
  const w = palavra(e); if (!w) return;
  const g = ini.w.closest('[data-g]');
  if (w.closest('[data-g]') !== g) return;
  const [a, b] = [+ini.w.dataset.w, +w.dataset.w].sort((x, y) => x - y);
  g.querySelectorAll('[data-w]').forEach(x => { if (+x.dataset.w >= a && +x.dataset.w <= b) pinta(x); });
});
const solta = () => { if (!ini) return; ini = null; if (mudou.length) { pilha.push(mudou); salva(); } setTimeout(() => { arrastou = false; }, 0); };
addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
tela.addEventListener('click', e => { if (arrastou) { e.stopPropagation(); e.preventDefault(); arrastou = false; } }, true);
tela.addEventListener('click', e => {
  const b = e.target.closest('[data-mt],[data-cor]'); if (!b) return;
  if (b.dataset.cor) cor = +b.dataset.cor;
  else if (b.dataset.mt === 'sug') { if (jogo?.sim) jogo.sug = !jogo.sug; else E.sug = !E.sug; }
  else if (b.dataset.mt === 'livre') cor = cor ? 0 : 1;
  else if (b.dataset.mt === 'desf') (pilha.pop() || []).reverse().forEach(x => poe(...x));
  else if (b.dataset.mt === 'limpa') { const l = []; tela.querySelectorAll('[data-g]').forEach(g => Object.entries(E.grifos[g.dataset.g] || {}).forEach(([i, c]) => l.push([g.dataset.g, i, c]))); l.forEach(x => poe(x[0], x[1], 0)); if (l.length) pilha.push(l); }
  salva(); aplicaMT(); b.closest('.mt').outerHTML = barraMT();
});
const aplicaMT = (ligado = sugLigado()) => { tela.classList.toggle('sug', ligado); tela.classList.toggle('pintando', !!cor); };

/* ---------- banco de questões ---------- */
const itens = {};
const nomeMod = id => MAPA.find(m => m.id === id).curto;
Object.entries(MODULOS).forEach(([m, d]) => {
  const p = (tipo, i, q, ops, ex) => { itens[`${m}:${tipo}${i}`] = {id: `${m}:${tipo}${i}`, m, tipo, q, ops, ex}; };
  d.conceitos.forEach((c, i) => p('ap', i, ...c.ap));
  d.vf.forEach((v, i) => p('vf', i, v[0], v[1] ? ['Certo', 'Errado'] : ['Errado', 'Certo'], v[2]));
  d.mc.forEach((v, i) => p('mc', i, ...v)); d.duras.forEach((v, i) => p('du', i, ...v));
});
const feitas = m => E.fases[m] || 0;

/* ---------- telas ---------- */
const mostra = html => { pilha = []; tela.innerHTML = html; aplicaMT(); $('#pe')?.remove(); scrollTo(0, 0); };
const marcaNav = n => document.querySelectorAll('#topo nav button').forEach(b => b.dataset.ir === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));

const trilha = () => {
  marcaNav('trilha'); jogo = null; cor = 0;
  const total = Object.keys(MODULOS).length * 5, ok = Object.keys(MODULOS).reduce((s, m) => s + feitas(m), 0);
  const prox = MAPA.find(m => MODULOS[m.id] && feitas(m.id) < 5);
  mostra(`<section class="capa">${vista}<div class="txt"><h1>Gestão de Turismo</h1><p>Você acaba de assumir a secretaria de turismo de Porto das Garças. Aprenda cada matéria resolvendo os problemas da cidade.</p>
  ${prox ? `<button type="button" class="b" data-fase="${prox.id}:${feitas(prox.id)}">${ok ? 'Continuar' : 'Começar'}: ${FASES[feitas(prox.id)]}</button>` : '<button type="button" class="b" data-rel>Relembrar conceitos</button>'}
  <div class="prog">${ok} de ${total} fases prontas concluídas<div class="trilho"><i style="width:${ok / total * 100}%"></i></div></div></div></section>
  <div class="miolo">${ETAPAS.map((et, k) => {
    const ms = MAPA.map((m, i) => ({...m, i})).filter(m => m.e === k);
    return `<section class="etapa e${k}"><h2>${et.n}</h2><p>${et.d}</p>${ms.filter(m => MODULOS[m.id]).map(aberto).join('')}<div class="grade">${ms.filter(m => !MODULOS[m.id]).map(m => `<button type="button" class="mod br" style="--c:${CORES[m.i]}" data-ficha="${m.id}"><span class="fig">${ic(m.ic, 58)}</span><span class="cx"><b>${esc(m.nome)}</b><small>Em breve. Ver conteúdo</small></span></button>`).join('')}</div></section>`;
  }).join('')}
  <div class="linhaacao"><button type="button" class="b b2" id="prof">${E.prof ? 'Voltar a abrir fase por fase' : 'Sou professor: liberar todas as fases'}</button><span>A cidade de Porto das Garças e seus moradores são fictícios.</span></div></div>`);
};
const aberto = m => {
  const n = feitas(m.id), icones = ['olho', 'copia', 'mistura', 'lapis', 'trofeu'];
  const erros = Object.values(itens).some(i => i.m === m.id && E.itens[i.id]);
  return `<div class="aberto"><div class="lado">${ic(m.ic, 64)}<h3>${esc(m.nome)}</h3><p>8 conceitos, 28 questões</p><button type="button" class="b b2" data-teoria="${m.id}">Ler a teoria</button></div><div><div class="fases">${FASES.map((f, i) => {
    const st = i < n ? 'feita' : i === n ? 'vez' : '', livre = i <= n || E.prof;
    return `<button type="button" class="fase ${st}" ${livre ? `data-fase="${m.id}:${i}"` : 'disabled'}><span class="bola">${ic(i < n ? 'certo' : livre ? icones[i] : 'cadeado', 34)}</span><span>${f}<br><small>${livre ? FDESC[i] : 'Termine a anterior'}</small></span></button>`;
  }).join('')}</div><div class="extras"><button type="button" class="b b2" data-rel ${erros ? '' : 'disabled'}>Relembrar conceitos</button><button type="button" class="b b2" data-sim="${m.id}">Simulado do módulo</button>${E.notas.length ? `<span style="align-self:center">Última nota: ${E.notas.at(-1)[0]} de 10</span>` : ''}</div></div></div>`;
};

const tabela = t => `<table class="tab">${t.map((l, i) => `<tr>${l.map((c, j) => i ? `<td data-l="${esc(t[0][j])}">${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>`;
const corpo = (m, i, tag = 'h1') => {
  const c = MODULOS[m].conceitos[i], r = k => rico(`${m}.${i}.${k}`, c[k]);
  return `<div class="aula"><${tag} style="font-size:clamp(28px,4.5vw,38px);color:inherit;margin:0 0 16px">${esc(c.t)}</${tag}><div class="cena">${cenaFig(i)}<p>${r('cena')}</p></div><p class="def">${r('def')}</p>
  <h2>Entenda</h2><p>${r('entenda')}</p>${tabela(c.tabela)}<h2>Aprofunde</h2><p>${r('aprofunde')}</p><h2>Não confunda</h2><p>${r('confunda')}</p><h2>Como pode ser cobrado</h2><p>${r('cai')}</p><p class="lemb">Para lembrar: ${esc(c.lembrar)}</p></div>`;
};
// Uma figura simples por conceito, sempre com elementos da cidade.
const FIG = [
  '<path d="M2 92c18-8 34 8 52 0s34 8 52 0" fill="none" stroke="#29a9c4" stroke-width="7"/><path d="M4 64h100" stroke="#5b3a1e" stroke-width="8"/><path d="M20 66v24M54 66v24M88 66v24" stroke="#5b3a1e" stroke-width="7"/><g fill="#d8452e"><circle cx="24" cy="21" r="8"/><path d="M14 58V42c0-14 20-14 20 0v16z"/></g><g fill="#12749a"><circle cx="54" cy="21" r="8"/><path d="M44 58V42c0-14 20-14 20 0v16z"/></g><g fill="#2f9d63"><circle cx="84" cy="21" r="8"/><path d="M74 58V42c0-14 20-14 20 0v16z"/></g>',
  '<rect x="6" y="22" width="60" height="42" rx="8" fill="#00808d"/><path d="M14 32h12v12H14zM31 32h12v12H31zM48 32h12v12H48z" fill="#fff"/><circle cx="20" cy="68" r="8" fill="#12343d"/><circle cx="52" cy="68" r="8" fill="#12343d"/><path d="M98 26a16 16 0 10 0 28 20 20 0 010-28z" fill="#e39b12"/><path d="M72 92h32M72 92V74M72 84h32v8" stroke="#5b3a1e" stroke-width="5" fill="none"/>',
  '<circle cx="54" cy="52" r="26" fill="#2f9d63"/><path d="M4 52h20l-8-8m8 8l-8 8" fill="none" stroke="#d8452e" stroke-width="6"/><path d="M84 52h20l-8-8m8 8l-8 8" fill="none" stroke="#12749a" stroke-width="6"/><path d="M42 56a12 12 0 1 1 12 10l5-6m-5 6l6 5" fill="none" stroke="#fff" stroke-width="5"/>',
  '<path d="M14 36h38v34H14z" fill="#d8452e"/><path d="M52 50h40v20H52zM76 32h10v18H76z" fill="#12343d"/><path d="M22 42h20v12H22z" fill="#fff"/><circle cx="28" cy="76" r="9" fill="#5b3a1e"/><circle cx="60" cy="76" r="9" fill="#5b3a1e"/><circle cx="84" cy="76" r="9" fill="#5b3a1e"/><path d="M80 24c-4-12 12-8 8-18" stroke="#7d97a0" stroke-width="6" fill="none"/><path d="M4 88h100" stroke="#7d97a0" stroke-width="5"/>',
  '<path d="M54 30L26 76M54 30l28 46M26 76h56" stroke="#5b3a1e" stroke-width="5"/><circle cx="54" cy="26" r="18" fill="#2f9d63"/><circle cx="24" cy="78" r="18" fill="#b5503a"/><circle cx="84" cy="78" r="18" fill="#12749a"/><path d="M46 28c4-10 12-10 16-8-2 10-8 14-16 8zM16 82v-8h16v8M78 84V74h12v10" fill="none" stroke="#fff" stroke-width="4"/>',
  '<path d="M54 14v72M34 90h40M14 34l80-12" stroke="#5b3a1e" stroke-width="6"/><path d="M0 62h30a15 13 0 01-30 0zM78 50h30a15 13 0 01-30 0z" fill="#e39b12"/><path d="M14 34L3 62M14 34l12 28M94 22L81 50M94 22l12 28" stroke="#5b3a1e" stroke-width="3"/>',
  '<path d="M14 44h80L54 16z" fill="#b5503a"/><path d="M20 48h10v32H20zM40 48h10v32H40zM60 48h10v32H60zM80 48h10v32H80zM12 82h86v10H12z" fill="#00808d"/>',
  '<path d="M54 14L10 50h88z" fill="#b5503a"/><path d="M20 50h68v44H20z" fill="#fff" stroke="#b5503a" stroke-width="3"/><path d="M54 84c-34-20-10-38 0-22 10-16 34 2 0 22z" fill="#d8452e"/>'
];
const cenaFig = i => `<svg width="108" height="108" viewBox="0 0 108 100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FIG[i]}</svg>`;

const teoria = m => {
  jogo = null; marcaNav(''); const d = MAPA.find(x => x.id === m), cs = MODULOS[m].conceitos;
  mostra(`<div class="jogo"><div class="cab"><h1>${esc(d.nome)}</h1></div><div class="sumario">${cs.map((c, i) => `<button type="button" data-rola="t${i}">${esc(c.t)}</button>`).join('')}</div>${barraMT()}${cs.map((c, i) => `<section class="teo" id="t${i}">${corpo(m, i, 'h2')}</section>`).join('')}<button type="button" class="b" data-ir="trilha">Voltar para a trilha</button></div>`);
};
const mapa = foco => {
  jogo = null; marcaNav('mapa');
  const dir = MAPA.filter(m => m.casa === 'direta').length;
  mostra(`<div class="miolo"><div class="cab"><h1>As ementas por trás da trilha</h1><p>A página da Estácio lista 24 disciplinas em quatro semestres, sem ementa. Não encontrei as ementas dela em busca pública. Os módulos seguem então os nomes da Estácio, com conteúdo de cursos parecidos de outras instituições. Os textos abaixo são resumos.</p></div>
  <div class="resumo"><div><b>${dir}</b><span>disciplinas com ementa de matéria equivalente</span></div><div><b>${MAPA.length - dir}</b><span>com ementa próxima, que cobre parte do tema</span></div><div><b>8</b><span>sem ementa, usadas como prática ou revisão</span></div></div>
  ${ETAPAS.map((et, k) => `<section class="etapa"><h2>${et.n}</h2>${MAPA.map((m, i) => m.e !== k ? '' : `<details class="ficha" id="f-${m.id}" style="--c:${CORES[i]}" ${foco === m.id ? 'open' : ''}><summary><span class="qd">${ic(m.ic, 30)}</span><span><b>${esc(m.nome)}</b><small>Módulo ${i + 1}. Na Estácio, ${m.sem}º semestre</small></span><span class="tag ${m.casa === 'direta' ? '' : 'p'}">Ementa ${m.casa}</span></summary><div class="den"><div><h3>Conceitos ${MODULOS[m.id] ? 'do módulo' : 'propostos'}</h3><ol>${m.cs.map(c => `<li>${esc(c)}</li>`).join('')}</ol></div><div><h3>O que dizem as ementas</h3>${m.em.map(([f, n, t]) => `<p class="em"><b>${esc(n)}</b><br>${esc(t)}<br><a href="${FONTES[f].u}" target="_blank" rel="noopener">${esc(FONTES[f].n)}</a></p>`).join('')}<h3>Por que nesta posição</h3><p>${esc(m.porque)}</p></div></div></details>`).join('')}</section>`).join('')}
  <section class="etapa"><h2>Sem ementa encontrada</h2><p>São componentes de prática, extensão e revisão. O uso sugerido é proposta desta trilha.</p><table class="tab"><tr><th>Componente da Estácio</th><th>Uso na trilha</th></tr>${SEM_EMENTA.map(l => `<tr><td>${esc(l[0])}</td><td data-l="Uso">${esc(l[1])}</td></tr>`).join('')}</table></section>
  <section class="etapa"><h2>Fontes consultadas</h2><ul>${Object.values(FONTES).map(f => `<li><a href="${f.u}" target="_blank" rel="noopener">${esc(f.n)}</a></li>`).join('')}</ul></section></div>`);
  if (foco) $('#f-' + foco)?.scrollIntoView();
};

/* ---------- jogo ---------- */
let jogo = null;
const pares = l => ({par: l});
const relembre = m => { // uma ou duas questões de outros módulos já concluídos
  const l = Object.values(itens).filter(i => i.m !== m && feitas(i.m) >= 5);
  return mistura(l).slice(0, 2).map(i => ({q: i.id, selo: 'Relembre: ' + nomeMod(i.m)}));
};
const monta = (m, f) => {
  const q = (t, ...n) => n.map(i => ({q: `${m}:${t}${i}`})), a = i => ({aula: [m, i]});
  const novos = [
    () => [a(0), a(1), ...q('ap', 0, 1), a(2), a(3), ...q('ap', 2, 3), pares([0, 1, 2, 3].map(i => [m, i]))],
    () => [a(4), a(5), ...q('ap', 4, 5), a(6), a(7), ...q('ap', 6, 7), pares([4, 5, 6, 7].map(i => [m, i])), ...q('mc', 0)],
    () => [...q('vf', 0, 1), ...q('mc', 1, 2), pares(mistura([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4).map(i => [m, i])), ...q('vf', 2, 3), ...q('mc', 3, 4)],
    () => [...q('mc', 5, 6, 7, 0), ...mistura([0, 1, 2, 3, 4, 5, 6, 7]).sort((x, y) => (E.itens[`${m}:ap${y}`]?.e || 0) - (E.itens[`${m}:ap${x}`]?.e || 0)).slice(0, 2).map(i => ({q: `${m}:ap${i}`}))],
    () => q('du', ...mistura([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 5))
  ];
  return [...novos[f](), ...relembre(m)];
};
const inicia = (passos, extra) => { jogo = {passos, i: 0, certas: 0, total: 0, erros: [], t0: Date.now(), ...extra}; marcaNav(''); passo(); };
const passo = () => {
  const p = jogo.passos[jogo.i];
  if (!p) return fim();
  const topo = `<div class="barra"><button type="button" data-sair aria-label="Sair da fase">×</button><div class="trilho"><i style="width:${jogo.i / jogo.passos.length * 100}%"></i></div></div>`;
  if (p.aula) { mostra(`<div class="jogo">${topo}${barraMT()}<span class="selo">Conceito ${p.aula[1] + 1} de 8</span>${corpo(...p.aula)}</div>`); pe('<span class="dica">Leia no seu ritmo. As questões vêm logo depois.</span>', 'Continuar', avanca); return; }
  if (p.par) return telaPares(p.par, topo);
  const it = itens[p.q]; jogo.ord = mistura(it.ops.map((_, i) => i)); if (it.tipo === 'vf') jogo.ord = it.ops[0] === 'Certo' ? [0, 1] : [1, 0];
  jogo.sel = null; jogo.feito = false;
  const longa = limpo(it.q).length > 230;
  mostra(`<div class="jogo">${topo}${barraMT()}<span class="selo">${jogo.sim ? `Questão ${jogo.i + 1} de ${jogo.passos.length}` : p.selo || {ap: 'Aplique', vf: 'Certo ou errado?', mc: 'Escolha a resposta', du: 'Nível de prova'}[it.tipo]}</span><p class="q ${longa ? 'longa' : ''}">${rico('q.' + it.id, it.q)}</p><div class="ops">${jogo.ord.map(o => `<div class="op" data-o="${o}"><button type="button" data-op="${o}" aria-pressed="false">${rico(`q.${it.id}.${o}`, it.ops[o])}</button>${it.tipo === 'vf' ? '<span></span>' : `<button type="button" class="corta" data-corta="${o}" aria-label="Eliminar alternativa">${ic('risco', 20)}</button>`}</div>`).join('')}</div></div>`);
  pe(it.tipo === 'vf' ? '' : '<span class="dica">O traço ao lado elimina uma alternativa.</span>', jogo.sim ? 'Próxima' : 'Verificar', verifica, true);
};
const pe = (html, rot, fn, off) => {
  $('#pe')?.remove();
  const d = document.createElement('footer'); d.id = 'pe';
  d.innerHTML = `<div><div class="fb" aria-live="polite">${html}</div><button type="button" class="b" ${off ? 'disabled' : ''}>${rot}</button></div>`;
  d.querySelector('.b').onclick = fn; tela.append(d);
};
const avanca = () => { jogo.i++; passo(); };
const anota = (id, ok) => { const r = E.itens[id] = E.itens[id] || {e: 0, t: 0}; r.t = Date.now(); r.e = ok ? Math.max(0, r.e - 1) : r.e + 2; jogo.total++; if (ok) jogo.certas++; else jogo.erros.push(id); };
const verifica = () => {
  if (jogo.sel === null || jogo.feito) return;
  jogo.feito = true; const id = jogo.passos[jogo.i].q, it = itens[id], ok = jogo.sel === 0;
  anota(id, ok);
  if (jogo.sim) { salva(); return avanca(); }
  if (ok) { E.xp += it.tipo === 'du' ? 15 : 10; toca(660, 880); } else toca(260, 200);
  salva();
  tela.querySelectorAll('.op').forEach(o => { if (o.dataset.o === '0') o.classList.add('certa'); else if (+o.dataset.o === jogo.sel) o.classList.add('errada'); });
  pe(`<b>${ok ? 'Mandou bem!' : 'Ainda não.'}</b>${ok || it.tipo === 'vf' ? '' : `Resposta: ${esc(limpo(it.ops[0]))}. `}${esc(it.ex)}`, 'Continuar', avanca);
  $('#pe').className = ok ? 'ok' : 'no'; $('#pe .b').focus({preventScroll: true});
};
const telaPares = (l, topo) => {
  const dir = mistura(l); let a = null, certos = 0;
  mostra(`<div class="jogo">${topo}<span class="selo">Ligue os pares</span><p class="q">Toque em um conceito e depois no caso que combina com ele.</p><div class="pares"><div>${mistura(l).map(x => `<button type="button" class="par" data-a="${x[1]}">${esc(MODULOS[x[0]].conceitos[x[1]].t)}</button>`).join('')}</div><div>${dir.map(x => `<button type="button" class="par" data-b="${x[1]}">${esc(MODULOS[x[0]].conceitos[x[1]].par)}</button>`).join('')}</div></div></div>`);
  pe('', 'Continuar', avanca, true);
  tela.querySelector('.pares').onclick = e => {
    const b = e.target.closest('.par'); if (!b || b.classList.contains('ok')) return;
    const mesmoLado = a && ('a' in a.dataset) === ('a' in b.dataset);
    if (!a || mesmoLado) { a?.classList.remove('sel'); a = b; b.classList.add('sel'); return; }
    a.classList.remove('sel');
    if ((a.dataset.a ?? a.dataset.b) === (b.dataset.a ?? b.dataset.b)) { a.classList.add('ok'); b.classList.add('ok'); toca(700); if (++certos === l.length) { E.xp += 10; salva(); pe('<b>Mandou bem!</b>Todos os pares ligados.', 'Continuar', avanca); $('#pe').className = 'ok'; } }
    else { const x = [a, b]; x.forEach(k => k.classList.add('no')); setTimeout(() => x.forEach(k => k.classList.remove('no')), 500); toca(240); }
    a = null;
  };
};
const fim = () => {
  const j = jogo, min = Math.max(1, Math.round((Date.now() - j.t0) / 60000));
  if (j.fase) { const [m, f] = j.fase; if (f === feitas(m)) E.fases[m] = f + 1; }
  if (j.sim) { E.notas.push([j.certas, Date.now()]); E.xp += j.certas * 10; }
  salva(); toca(523, 659, 784);
  const rev = j.erros.map(id => itens[id]);
  const prox = j.fase && j.fase[1] < 4 ? `<button type="button" class="b" data-fase="${j.fase[0]}:${j.fase[1] + 1}">Próxima fase: ${FASES[j.fase[1] + 1]}</button>` : '';
  mostra(`<div class="jogo"><div class="fim">${garca(130)}<h1>${j.sim ? 'Simulado concluído' : j.fase ? `Fase "${FASES[j.fase[1]]}" concluída` : 'Revisão concluída'}</h1><div class="nota">${j.certas} de ${j.total}</div><p>${j.sim ? `Tempo usado: ${min} min. ` : ''}${rev.length ? 'O que você errou volta em "Relembrar conceitos".' : 'Nenhum erro nesta rodada.'}</p><div class="acoes">${prox}<button type="button" class="b ${prox ? 'b2' : ''}" data-ir="trilha">Voltar para a trilha</button></div></div>
  ${rev.length ? `<section class="etapa"><h2>Para rever agora</h2>${rev.map(i => `<div class="ficha" style="padding:16px 20px"><p style="white-space:pre-line;font-weight:700">${esc(limpo(i.q))}</p><p style="margin-top:8px"><b>Resposta: ${esc(limpo(i.ops[0]))}.</b> ${esc(i.ex)}</p></div>`).join('')}</section>` : ''}</div>`);
  jogo = null;
};
const relembrar = () => {
  const l = Object.values(itens).filter(i => E.itens[i.id]).sort((a, b) => (E.itens[b.id].e - E.itens[a.id].e) || (E.itens[a.id].t - E.itens[b.id].t)).slice(0, 10);
  if (l.length) inicia(l.map(i => ({q: i.id, selo: 'Relembre: ' + nomeMod(i.m)})));
};
const simulado = m => inicia(mistura([...mistura([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 6).map(i => ({q: `${m}:du${i}`})), ...mistura([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4).map(i => ({q: `${m}:mc${i}`}))]), {sim: true});

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const t = s => e.target.closest(s); let b;
  if (b = t('[data-corta]')) { if (jogo?.feito) return; const o = b.parentElement; o.classList.toggle('fora'); if (o.classList.contains('fora') && jogo.sel === +b.dataset.corta) { jogo.sel = null; o.classList.remove('sel'); $('#pe .b').disabled = true; } b.innerHTML = ic(o.classList.contains('fora') ? 'volta' : 'risco', 20); b.setAttribute('aria-label', o.classList.contains('fora') ? 'Restaurar alternativa' : 'Eliminar alternativa'); return; }
  if (b = t('[data-op]')) { if (!jogo || jogo.feito || b.parentElement.classList.contains('fora')) return; jogo.sel = +b.dataset.op; tela.querySelectorAll('.op').forEach(o => { const s = +o.dataset.o === jogo.sel; o.classList.toggle('sel', s); o.firstElementChild.setAttribute('aria-pressed', s); }); $('#pe .b').disabled = false; return; }
  if (b = t('[data-fase]')) { const [m, f] = b.dataset.fase.split(':'); return inicia(monta(m, +f), {fase: [m, +f]}); }
  if (b = t('[data-teoria]')) return teoria(b.dataset.teoria);
  if (b = t('[data-ficha]')) return mapa(b.dataset.ficha);
  if (b = t('[data-sim]')) return simulado(b.dataset.sim);
  if (b = t('[data-rola]')) return $('#' + b.dataset.rola).scrollIntoView({behavior: 'smooth'});
  if (t('[data-rel]')) return relembrar();
  if (b = t('[data-ir]')) return b.dataset.ir === 'mapa' ? mapa() : trilha();
  if (t('[data-sair]') || t('#marca')) return trilha();
  if (t('#prof')) { E.prof = !E.prof; salva(); const y = scrollY; trilha(); scrollTo(0, y); return; }
  if (t('#som')) { E.som = !E.som; salva(); botoes(); toca(660); return; }
  if (t('#tema')) { E.tema = escuro() ? 'light' : 'dark'; salva(); botoes(); }
});
const escuro = () => E.tema ? E.tema === 'dark' : (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark';
const botoes = () => {
  if (E.tema) document.documentElement.dataset.theme = E.tema;
  $('#som').innerHTML = ic(E.som ? 'som' : 'mudo', 24); $('#som').setAttribute('aria-label', E.som ? 'Desligar sons' : 'Ligar sons');
  $('#tema').innerHTML = ic(escuro() ? 'sol' : 'lua', 24); $('#tema').setAttribute('aria-label', escuro() ? 'Usar tema claro' : 'Usar tema escuro');
};
$('#marca').innerHTML = `${garca(40)}<span>Porto das Garças</span>`;
salva(); botoes(); trilha();
window.__trilha = {itens, estado: () => E, jogo: () => jogo};
}
