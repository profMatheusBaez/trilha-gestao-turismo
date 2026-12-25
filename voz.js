// Leitura em voz alta com as vozes do próprio aparelho (Web Speech API).
// Lê bloco por bloco, em frases curtas, porque alguns navegadores cortam falas longas.
{
const fala = window.speechSynthesis;
const MULHER = /maria|francisca|luciana|google portugu|helo[ií]sa|fernanda|camila|vit[oó]ria|thalita|leila|let[ií]cia|manuela|yara|elza|giovanna|brenda|flo\b|sandy|shelley|grandma|female|femin/i;
const HOMEM = /daniel|ant[oô]nio|felipe|donato|f[aá]bio|humberto|j[uú]lio|nicolau|val[eé]rio|ricardo|thiago|macerio|macério|eddy|reed|rocko|grandpa|\bmale|mascul/i;
const VELS = [.75, 1, 1.25, 1.5, 2];
let vozes = [], fila = [], pos = 0, vez = 0, lendo = false, cfg = {vel: 1, voz: 'f', modo: 'modulo'}, aoMudar = () => {}, aoFim = () => false, relogio, espera, cala, atual;
const carrega = () => { vozes = (fala?.getVoices() || []).filter(v => /^pt[-_]br/i.test(v.lang)); pinta(); };
const nota = v => (/natural|enhanced|premium|neural/i.test(v.name) ? 2 : 0) + (/google|microsoft|luciana|felipe/i.test(v.name) ? 1 : 0);
// Devolve a voz e se ela é mesmo do tipo pedido. O nome é a única pista que o navegador dá.
const escolhe = () => {
  const quer = cfg.voz === 'm' ? HOMEM : MULHER, outra = cfg.voz === 'm' ? MULHER : HOMEM;
  const l = [...vozes].sort((a, b) => nota(b) - nota(a));
  const v = l.find(v => quer.test(v.name)); if (v) return {v, exata: true};
  return {v: l.find(v => !outra.test(v.name)) || l[0], exata: false};
};
const frases = s => (s.match(/[^.!?:;]+[.!?:;]*\s*/g) || [s]).reduce((l, f) => { if (l.length && (l.at(-1) + f).length < 170) l[l.length - 1] += f; else l.push(f); return l; }, []);
// Cada trecho: elemento, fala, onde a fala começa no texto do elemento e quantas letras são só da voz (nome da coluna).
const trechos = e => {
  if (e.tagName === 'TR') { const cab = [...e.closest('table').rows[0].cells].map(c => c.textContent.trim().replace(/[?:]$/, '')); return [...e.cells].map((c, i) => [c, `${cab[i]}: ${c.textContent.trim().replace(/[.?!]?$/, '.')}`, 0, cab[i].length + 2]); }
  const t = e.textContent.trimEnd(); let de = t.length - t.trimStart().length;
  return frases(t.trimStart().replace(/([^.!?:;])$/, '$1.')).map(f => { const r = [e, f, de, 0]; de += f.length; return r; });
};
// Barra que acompanha a leitura: uma faixa na linha atual e um destaque na palavra.
const faixa = document.createElement('div'), palavra = document.createElement('div');
faixa.className = 'faixa'; palavra.className = 'faixa pal'; faixa.hidden = palavra.hidden = true; document.body.append(faixa, palavra);
const local = (e, n) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let x; while (x = w.nextNode()) { if (n < x.length) return [x, n]; n -= x.length; } return null; };
const acompanha = ([e, s, de, so], c) => {
  if (!e.isConnected) return; const a = e.textContent, k = Math.max(0, de + c - so); let i = k, f; while (i < a.length && /\s/.test(a[i])) i++; while (i > 0 && !/\s/.test(a[i - 1])) i--; f = i; while (f < a.length && !/\s/.test(a[f])) f++;
  const p = local(e, i), q = local(e, Math.max(i, f - 1)); if (!p || !q) return; const r = document.createRange(); r.setStart(...p); r.setEnd(q[0], q[1] + 1);
  const b = r.getClientRects()[0], m = e.getBoundingClientRect(); if (!b) return; const poe = (d, x, w) => { d.hidden = false; d.style.cssText = `left:${x + scrollX}px;top:${b.top + scrollY - 3}px;width:${w}px;height:${b.height + 6}px`; };
  poe(faixa, m.left - 6, m.width + 12); poe(palavra, b.left - 3, b.width + 6);
  const teto = (document.querySelector('.ouvir')?.getBoundingClientRect().bottom || 80) + 20, chao = (document.querySelector('#pe')?.getBoundingClientRect().top || innerHeight) - 50;
  if (b.top < teto || b.bottom > chao) scrollTo({top: scrollY + b.top - Math.max(teto, innerHeight * .35), behavior: 'smooth'});
};
const coleta = () => {
  const r = document.querySelector('#pe.ok .fb, #pe.no .fb'); if (r) return [r];
  const l = [...document.querySelectorAll('.aula h1,.aula h2,.aula > p,.aula .tab tr:not(:first-child),.jogo > .q,.op [data-op]')];
  const topo = document.querySelector('#topo').getBoundingClientRect().bottom, i = l.findIndex(e => e.getBoundingClientRect().bottom > topo + 30);
  return l[0]?.closest('.aula') ? l.slice(Math.max(0, i)) : l;
};
const limpa = () => { clearInterval(relogio); faixa.hidden = palavra.hidden = true; };
// Alguns navegadores ignoram o cancel() quando a voz ainda está carregando, e o som continua. Por isso insiste até calar.
const silencia = () => {
  clearTimeout(espera); espera = 0; clearInterval(cala); if (!fala) return; const ate = Date.now() + 8000;
  const corta = () => { fala.pause?.(); fala.cancel(); }; corta();
  cala = setInterval(() => { if (Date.now() > ate) clearInterval(cala); else if (fala.speaking || fala.pending) corta(); }, 80);
};
const para = () => { vez++; lendo = false; fila = []; pos = 0; silencia(); limpa(); pinta(); };
const pausa = () => { vez++; lendo = false; clearInterval(relogio); silencia(); scrollTo({top: scrollY}); pinta(); };
const segue = () => {
  if (pos >= fila.length) { const seguir = fila[0] && !fila[0][0].closest('#pe'); para(); if (seguir && aoFim(cfg.modo)) { espera = setTimeout(() => { espera = 0; toca(); }, 700); pinta(); } return; }
  const minha = ++vez, item = fila[pos], [e, s] = item, {v, exata} = escolhe(), u = new SpeechSynthesisUtterance(s);
  if (!e.isConnected) return para();
  u.lang = 'pt-BR'; if (v) u.voice = v; u.rate = cfg.vel; u.pitch = exata ? 1 : cfg.voz === 'm' ? .55 : 1.25;
  // Nem toda voz avisa a palavra atual. Enquanto não chega aviso, a barra anda pelo tempo estimado.
  let avisou = false, t0 = 0; acompanha(item, 0); clearInterval(relogio);
  u.onstart = () => { if (minha !== vez) { if (!lendo) silencia(); return; } t0 = Date.now(); };
  relogio = setInterval(() => { if (minha !== vez) return; if (!avisou && t0) acompanha(item, Math.min(s.length - 2, (Date.now() - t0) / 1000 * 14 * cfg.vel)); }, 160);
  u.onboundary = b => { if (minha !== vez || b.name === 'sentence') return; avisou = true; acompanha(item, b.charIndex); };
  u.onend = () => { if (minha === vez) { pos++; segue(); } };
  u.onerror = () => { if (minha === vez) { para(); aviso('Este navegador não conseguiu ler. Tente pelo Chrome, Edge ou Safari.'); } };
  lendo = true; atual = u; clearInterval(cala); fala.cancel(); fala.resume?.(); fala.speak(u); pinta();
};
const toca = () => {
  if (!fala) return aviso('Este navegador não tem leitura em voz alta.');
  if (espera) { silencia(); return pinta(); }
  if (lendo) return pausa();
  if (!fila.length || !fila[pos]?.[0].isConnected) { fila = coleta().flatMap(trechos); pos = 0; }
  if (fila.length) segue();
};
const aviso = s => document.querySelectorAll('.ouvir .av').forEach(a => { a.textContent = s; a.hidden = !s; });
const opcoes = (k, l) => l.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
const barra = comModo => `<div class="ouvir"><button type="button" class="b" data-voz="toca">Ouvir</button><button type="button" class="t" data-voz="para" hidden>Parar</button><select data-cfg="vel" aria-label="Velocidade da leitura">${opcoes('vel', VELS.map(v => [v, String(v).replace('.', ',') + '×']))}</select><select data-cfg="voz" aria-label="Voz">${opcoes('voz', [['f', 'Voz feminina'], ['m', 'Voz masculina']])}</select>${comModo ? `<select data-cfg="modo" aria-label="Até onde ler">${opcoes('modo', [['modulo', 'Ler só este módulo'], ['tudo', 'Ler continuamente']])}</select>` : ''}<small class="av" aria-live="polite" hidden></small></div>`;
const pinta = () => document.querySelectorAll('.ouvir').forEach(o => {
  o.querySelector('[data-voz=toca]').textContent = lendo || espera ? 'Pausar leitura' : fila.length ? 'Continuar leitura' : 'Ouvir'; o.querySelector('[data-voz=para]').hidden = !fila.length; o.classList.toggle('ativo', !!fila.length);
  o.querySelectorAll('[data-cfg]').forEach(x => { x.value = cfg[x.dataset.cfg]; });
  const {exata} = escolhe(), a = o.querySelector('.av'), n = cfg.voz === 'm' ? 'masculina' : 'feminina';
  a.textContent = !fala ? 'Este navegador não tem leitura em voz alta.' : !vozes.length ? 'Não achei voz brasileira instalada neste aparelho. A leitura usa a voz padrão.' : exata ? '' : `Não achei voz ${n} brasileira neste aparelho. Uso a voz disponível, com o tom ${cfg.voz === 'm' ? 'mais grave' : 'mais agudo'}.`; a.hidden = !a.textContent || !!fila.length;
});
document.addEventListener('click', e => { const b = e.target.closest('.ouvir [data-voz]'); if (b) b.dataset.voz === 'toca' ? toca() : para(); });
document.addEventListener('change', e => {
  const k = e.target.dataset?.cfg; if (!k) return; cfg[k] = k === 'vel' ? +e.target.value : e.target.value; aoMudar({...cfg});
  if (lendo && k !== 'modo') { vez++; fala.cancel(); const v = vez; setTimeout(() => lendo && v === vez && segue(), 60); } pinta();
});
if (fala) { carrega(); fala.addEventListener?.('voiceschanged', carrega); addEventListener('pagehide', () => fala.cancel()); addEventListener('resize', () => { if (lendo) faixa.hidden = palavra.hidden = true; }); }
window.VOZ = {barra, para, pinta, inicia: (c, f, g) => { cfg = {...cfg, ...c}; aoMudar = f; aoFim = g; pinta(); }};
}
