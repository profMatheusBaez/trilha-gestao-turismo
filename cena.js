// Motor das cenas isométricas. Cada cena é função pura do tempo: run(t, s) desenha o instante t.
// Mundo: x desce para a direita, y desce para a esquerda, z sobe. O chão da cidade é z = 0 e o mar é z = -16.
{
const NS = 'http://www.w3.org/2000/svg', K = Math.cos(Math.PI / 6);
const P = (x, y, z = 0) => [(x - y) * K, (x + y) / 2 - z];
const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
const seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
const lin = (t, a, b) => clamp((t - a) / (b - a));
const tom = (h, k) => (h.length === 4 && (h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]), '#' + [1, 3, 5].map(i => Math.round(clamp(parseInt(h.slice(i, i + 2), 16) * k, 0, 255)).toString(16).padStart(2, '0')).join(''));
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CORES = {tag: ['#ffffff', '#12343d'], sim: ['#1c7a43', '#ffffff'], nao: ['#b3341f', '#ffffff'], foco: ['#ffc247', '#3a2500'], azul: ['#0b5f8a', '#ffffff']};

/* ---------- peças ---------- */
const poli = (g, a, f, o = {}) => el('polygon', {points: a.map(p => P(...p).map(n => n.toFixed(1)).join()).join(' '), fill: f, stroke: f, 'stroke-width': .7, 'stroke-linejoin': 'round', ...o}, g);
const bloco = (g, x, y, z, w, d, h, c, topo) => { const X = x + w, Y = y + d, Z = z + h;
  poli(g, [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], tom(c, .88)); poli(g, [[X, Y, z], [X, y, z], [X, y, Z], [X, Y, Z]], tom(c, .72)); poli(g, [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], topo || c); };
// retângulo na face da frente esquerda (y fixo) ou direita (x fixo)
const faceE = (g, x, y, z, w, h, f) => poli(g, [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], f);
const faceD = (g, x, y, z, d, h, f) => poli(g, [[x, y, z], [x, y - d, z], [x, y - d, z + h], [x, y, z + h]], f);
const telhado = (g, x, y, z, w, d, h, c, parede) => { const b = 5, X = x + w, Y = y + d, m = y + d / 2;
  poli(g, [[x - b, y - b, z], [X + b, y - b, z], [X + b, m, z + h], [x - b, m, z + h]], tom(c, 1.12));
  poli(g, [[X, Y, z - 1], [X, y, z - 1], [X, m, z + h - 3]], tom(parede, .72));
  poli(g, [[x - b, Y + b, z - 3], [X + b, Y + b, z - 3], [X + b, m, z + h], [x - b, m, z + h]], c);
  for (let i = 1; i < 4; i++) { const k = i / 4, yy = Y + b + (m - Y - b) * k, zz = z - 3 + (h + 3) * k; poli(g, [[x - b, yy, zz], [X + b, yy, zz], [X + b, yy, zz + .5], [x - b, yy, zz + .5]], tom(c, .86)); } };
const escrito = (g, x, y, z, s, size, f = '#fff') => { const p = P(x, y, z); el('text', {transform: `matrix(${K},.5,0,1,${p})`, 'font-size': size, fill: f, 'text-anchor': 'middle', 'dominant-baseline': 'central'}, g).textContent = s; };
const noChao = (g, x, y, s, size, f) => { const p = P(x, y); el('text', {transform: `matrix(${K},.5,${-K},.5,${p})`, 'font-size': size, fill: f, 'text-anchor': 'middle', 'dominant-baseline': 'central'}, g).textContent = s; };
const sombra = (g, x, y, r, z = 0) => { const p = P(x, y, z); el('ellipse', {cx: p[0], cy: p[1], rx: r, ry: r / 2, fill: '#12343d', opacity: .18}, g); };
const casa = (g, x, y, w, d, h, c, t, o = {}) => {
  poli(g, [[x, y + d + 7, .2], [x + w + 9, y + d + 7, .2], [x + w + 9, y, .2], [x + w, y, .2], [x, y + d, .2]], '#12343d', {opacity: .13, stroke: 'none'});
  bloco(g, x, y, 0, w, d, h, c); bloco(g, x - .5, y - .5, 0, w + 1, d + 1, 4, tom(c, .8));
  const n = o.jan || 2, an = o.andares || 1, passo = w / n, luz = [];
  for (let a = 0; a < an; a++) for (let i = 0; i < n; i++) { const px = x + passo * (i + .5) - 5, pz = 10 + a * (h - 4) / an + (an > 1 ? 1 : 2);
    if (a === 0 && i === (o.porta ?? 0)) { faceE(g, px - 1, y + d + .2, 0, 12, 21, '#fff'); faceE(g, px, y + d + .4, 0, 10, 19, o.corPorta || '#0b6f7d'); }
    else { faceE(g, px - 1.5, y + d + .2, pz - 1.5, 13, 14, '#fff'); faceE(g, px, y + d + .4, pz, 10, 11, '#2b7f9b'); faceE(g, px, y + d + .5, pz + 5, 10, 1, '#fff'); luz.push(['E', px, y + d + .6, pz]); } }
  for (let a = 0; a < an; a++) for (const q of d > 45 ? [.3, .7] : [.5]) { const py = y + d * q + 5, pz = 11 + a * (h - 4) / an; faceD(g, x + w + .2, py + 1.5, pz - 1.5, 13, 14, tom('#ffffff', .85)); faceD(g, x + w + .4, py, pz, 10, 11, '#1f647c'); luz.push(['D', x + w + .6, py, pz]); }
  if (o.plano) { bloco(g, x - 3, y - 3, h, w + 6, d + 6, 5, t); } else telhado(g, x, y, h, w, d, o.alto || d * .42, t, c);
  if (o.placa) { faceE(g, x + w / 2 - o.placa.length * 3.9 - 4, y + d + 6, h - 6, o.placa.length * 7.8 + 8, 13, o.corPlaca || '#12343d'); escrito(g, x + w / 2, y + d + 6.2, h + .5, o.placa, 9.5); }
  return luz; };
const palmeira = (g, x, y, z = 0, k = 1) => { sombra(g, x, y, 13 * k, z); const p = P(x, y, z), q = el('g', {transform: `translate(${p}) scale(${k})`}, g);
  el('path', {d: 'M-3 0C-2-18 2-32 8-44l4 2C7-30 4-16 4 0z', fill: '#a9713f'}, q); el('path', {d: 'M-1-10l6 1M0-20l6 1M3-30l6 2', stroke: '#8a5a2f', 'stroke-width': 1.6}, q);
  const f = el('g', {}, q); [['M10-43C-4-60-20-54-26-40c12-6 24-6 36-3z', '#2f8f57'], ['M10-43C0-66 8-74 20-76c-6 10-6 22-10 33z', '#3aa869'], ['M10-43C26-62 42-54 48-38c-14-6-26-8-38-5z', '#2f8f57'], ['M10-43C-2-46-14-36-16-22c8-10 16-16 26-21z', '#48bd7a'], ['M10-43C24-46 36-34 36-20c-8-12-16-18-26-23z', '#48bd7a']].forEach(([d, c]) => el('path', {d, fill: c}, f));
  el('circle', {cx: 8, cy: -40, r: 3, fill: '#7a4a21'}, f); el('circle', {cx: 13, cy: -39, r: 3, fill: '#8d5829'}, f); return f; };
const arvore = (g, x, y, k = 1) => { sombra(g, x, y, 13 * k); const q = el('g', {transform: `translate(${P(x, y)}) scale(${k})`}, g); el('path', {d: 'M-2.5 0v-16h5V0z', fill: '#8a5a2f'}, q); el('circle', {cx: 0, cy: -27, r: 15, fill: '#2f8f57'}, q); el('circle', {cx: -5, cy: -32, r: 10, fill: '#45b174'}, q); el('circle', {cx: 7, cy: -21, r: 7, fill: '#277a49'}, q); };
const guardaSol = (g, x, y, c) => { const z = -6; sombra(g, x, y, 15, z); poli(g, [[x + 6, y - 6, z], [x + 30, y - 6, z], [x + 30, y + 6, z], [x + 6, y + 6, z]], '#fff'); poli(g, [[x + 6, y - 2, z + .2], [x + 30, y - 2, z + .2], [x + 30, y + 2, z + .2], [x + 6, y + 2, z + .2]], c);
  const p = P(x, y, z), q = el('g', {transform: `translate(${p})`}, g); el('path', {d: 'M0 0v-30', stroke: '#7a5a3a', 'stroke-width': 2}, q); el('path', {d: 'M-19-23C-16-39 16-39 19-23c-6 5-32 5-38 0z', fill: c}, q); el('path', {d: 'M-7-19.500C-7-34-2-36 0-36s7 2 7 16.500c-4 .6-10 .6-14 0z', fill: '#fff'}, q); };
const farol = (g, x, y) => { sombra(g, x, y, 24); const p = P(x, y), q = el('g', {transform: `translate(${p})`}, g);
  el('path', {d: 'M-16 0L-11-92H11L16 0a16 8 0 01-32 0z', fill: '#fff'}, q); el('path', {d: 'M4 8a16 8 0 0012-8L11-92H4z', fill: '#cfdde2'}, q);
  [[-22, -40], [-58, -76]].forEach(([a, b]) => { const w = v => 16 + v * 5 / 92; el('path', {d: `M${-w(a)} ${a}L${-w(b)} ${b}a${w(b)} 6 0 00${2 * w(b)} 0L${w(a)} ${a}a${w(a)} 7 0 01${-2 * w(a)} 0z`, fill: '#d8452e'}, q); });
  el('ellipse', {cx: 0, cy: -92, rx: 15, ry: 6, fill: '#12343d'}, q); const luz = el('rect', {x: -8, y: -108, width: 16, height: 15, fill: '#ffe07a'}, q); el('path', {d: 'M-11-107a11 4 0 0022 0L0-122z', fill: '#d8452e'}, q); return luz; };
const garcaIso = (g, x, y, z, k) => { sombra(g, x, y, 14 * k, z); const p = P(x, y, z), q = el('g', {transform: `translate(${p[0] - 51 * k} ${p[1] - 95 * k}) scale(${k})`}, g);
  q.innerHTML = '<path d="M46 74v21M56 74v21" stroke="#e07b12" stroke-width="4" stroke-linecap="round"/><path d="M58 45C49 30 64 27 57 15" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M14 72c4-24 26-36 48-30 11 5 12 22 2 30-14 9-32 7-50 0z" fill="#fff"/><path d="M20 70c8-14 20-20 34-20-2 14-15 22-34 20z" fill="#cfe5ec"/><circle cx="57" cy="15" r="9" fill="#fff"/><path d="M64 12l28 7-28 3z" fill="#ff9d2e"/><path d="M52 7L34 5l15 8" fill="#12343d"/><circle cx="60" cy="13" r="2" fill="#12343d"/>'; };

/* ---------- atores: desenhados na origem e movidos por translate ---------- */
const ATOR = {
  pessoa(g, o) { sombra(g, 0, 0, 7); const c = o.c || '#d8452e', pele = o.pele || '#c98a5e', cab = o.cab || '#3a2418';
    const pe = el('path', {d: 'M-1-9L-3 0', stroke: o.calca || '#28414b', 'stroke-width': 3.6, 'stroke-linecap': 'round'}, g), pd = el('path', {d: 'M2-9L3 0', stroke: o.calca || '#1d323b', 'stroke-width': 3.6, 'stroke-linecap': 'round'}, g);
    if (o.mala) { el('rect', {x: 7, y: -11, width: 9, height: 11, rx: 1.5, fill: o.mala}, g); el('path', {d: 'M9-11v-5h5v5', fill: 'none', stroke: '#28414b', 'stroke-width': 1.3}, g); }
    el('path', {d: 'M-6-9C-7-24-4-26 0-26s7 2 6 17z', fill: c}, g); el('path', {d: 'M2-26c4 0 5 3 4 17H2z', fill: tom(c, .82)}, g);
    const b = el('path', {d: 'M-5-22L-8-12', stroke: tom(c, .92), 'stroke-width': 3.4, 'stroke-linecap': 'round'}, g);
    if (o.cracha) el('rect', {x: -3, y: -19, width: 5, height: 6, fill: '#fff', stroke: '#0b5f8a', 'stroke-width': .8}, g);
    el('circle', {cx: 0, cy: -31, r: 5.8, fill: pele}, g); el('path', {d: o.longo ? 'M-6-31c-1-10 13-10 12 0l1 7-4-3c0-5-4-6-9-5z' : 'M-6-31c-1-9 12-10 12-1-3-2-8-3-12 1z', fill: cab}, g);
    if (o.bone) el('path', {d: 'M-6-33c0-7 12-7 12 0l4 1-4 1z', fill: o.bone}, g);
    return v => { pe.setAttribute('d', `M-1-9L${(-2 + v * 4).toFixed(1)} 0`); pd.setAttribute('d', `M2-9L${(3 - v * 4).toFixed(1)} 0`); b.setAttribute('d', `M-5-22L${(-8 - v * 3).toFixed(1)}-12`); }; },
  onibus(g, o) { const L = 62, c = o.c || '#ffb52e'; poli(g, [[-33, 13, 0], [34, 13, 0], [34, -12, 0], [-33, -12, 0]], '#12343d', {opacity: .2}); for (const x of [-20, 18]) { const p = P(x, 11, 5); el('ellipse', {cx: p[0], cy: p[1], rx: 5, ry: 6, fill: '#1d2b31'}, g); el('ellipse', {cx: p[0] - .5, cy: p[1], rx: 2, ry: 2.6, fill: '#c9d5d9'}, g); }
    bloco(g, -L / 2, -11, 5, L, 21, 25, c, '#fff3d8'); for (let i = 0; i < 5; i++) faceE(g, -L / 2 + 3 + i * 11.6, 10.2, 17, 9.6, 9, '#1f647c'); faceE(g, -L / 2, 10.3, 11, L, 2, '#fff'); faceD(g, L / 2 + .2, 8, 15, 17, 12, '#2b7f9b'); faceD(g, L / 2 + .3, 8, 8, 4, 3, '#fff'); faceD(g, L / 2 + .3, -5, 8, 4, 3, '#fff'); },
  barco(g, o) { const c = o.c || '#d8452e'; el('ellipse', {cx: 0, cy: 3, rx: 34, ry: 10, fill: '#fff', opacity: .35}, g); el('path', {d: 'M-30-8L30-8 22 6c-10 5-34 5-42 0z', fill: c}, g); el('path', {d: 'M-30-8h60l-3 4h-54z', fill: '#fff'}, g); if (o.vela) { el('path', {d: 'M0-8v-52', stroke: '#6b4526', 'stroke-width': 3}, g); el('path', {d: 'M3-58C22-44 27-26 27-14H3z', fill: '#fff'}, g); el('path', {d: 'M-3-50C-16-38-20-26-20-14h17z', fill: '#ffd35c'}, g); } else { el('path', {d: 'M-14-9v-15h24l6 15z', fill: '#fff'}, g); el('path', {d: 'M-10-20h8v7h-8zM1-20h7l3 7H1z', fill: '#2b7f9b'}, g); } },
  aviao(g) { el('ellipse', {cx: 0, cy: 60, rx: 34, ry: 9, fill: '#12343d', opacity: .16}, g); const q = el('g', {transform: 'rotate(-2)'}, g);
    el('path', {d: 'M-4-3L-26-34h11L14-3z', fill: '#c4d5dc'}, q); el('path', {d: 'M-42-8c-4-5-6-14-6-18h9l12 17z', fill: '#00808d'}, q); el('path', {d: 'M-44-7C-30-10 24-11 38-5c8 3 8 7 0 9-16 5-60 5-78-3z', fill: '#fff'}, q); el('path', {d: 'M-40 1c18 8 62 8 78 3 6-1 7-4 5-6-14 5-60 7-83 3z', fill: '#d3e0e5'}, q);
    el('path', {d: 'M-2 2L-20 36h12L18 2z', fill: '#e9f1f4'}, q); el('path', {d: 'M-34-1l-10 11h8l12-10z', fill: '#d3e0e5'}, q); el('path', {d: 'M30-6c5 1 8 3 9 4h-9z', fill: '#2b7f9b'}, q); for (let i = 0; i < 9; i++) el('circle', {cx: -26 + i * 6, cy: -4, r: 1.5, fill: '#2b7f9b'}, q); },
  loco(g) { poli(g, [[-24, 11, 0], [26, 11, 0], [26, -10, 0], [-24, -10, 0]], '#12343d', {opacity: .2}); for (const [x, r] of [[-14, 8], [6, 6], [18, 6]]) { const p = P(x, 10, r); el('ellipse', {cx: p[0], cy: p[1], rx: r * .86, ry: r, fill: '#7c1f17', stroke: '#1d2b31', 'stroke-width': 2}, g); }
    bloco(g, -24, -9, 7, 48, 17, 5, '#1d2b31'); bloco(g, -4, -7, 12, 28, 13, 13, '#1f7a5a'); bloco(g, 2, -7.300, 12, 2, 13.600, 13.600, '#e3b23c'); bloco(g, 14, -7.300, 12, 2, 13.600, 13.600, '#e3b23c'); bloco(g, -24, -9, 12, 18, 17, 24, '#1f7a5a', '#12343d'); faceE(g, -20, 8.300, 24, 10, 9, '#f6e7b8'); bloco(g, 15, -3, 25, 6, 6, 16, '#1d2b31'); bloco(g, 13.500, -4.500, 41, 9, 9, 3, '#e3b23c'); },
  vagao(g, o) { for (const x of [-13, 13]) { const p = P(x, 10, 5); el('ellipse', {cx: p[0], cy: p[1], rx: 4.4, ry: 5, fill: '#1d2b31'}, g); } bloco(g, -21, -9, 6, 42, 18, 3, '#1d2b31'); bloco(g, -21, -9, 9, 42, 2, 10, '#b5503a'); const gs = [];
    for (let i = 0; i < 6; i++) { const q = el('g', {transform: `translate(${P(-15 + (i % 3) * 14, i < 3 ? -3 : 3, 9)})`}, g); const c = ['#0b5f8a', '#c2542b', '#6a55b5', '#1f7a5a', '#8a5a2b', '#b0427a'][i]; el('path', {d: 'M-5 0C-6-12-3-14 0-14S6-12 5 0z', fill: c}, q); el('circle', {cx: 0, cy: -18, r: 4.600, fill: ['#e0ab85', '#c98a5e', '#f0c7a5'][i % 3]}, q); el('path', {d: 'M-6-20h12l-2-1v-6h-8v6z', fill: '#28414b'}, q); gs.push(q); }
    bloco(g, -21, 7, 9, 42, 2, 10, '#c9614a'); bloco(g, 19, -9, 9, 2, 18, 10, '#c9614a'); return (v, o2) => gs.forEach((q, i) => q.setAttribute('opacity', i < (o2.gente ?? 6) ? 1 : 0)); },
  carruagem(g) { for (const [x, r] of [[-12, 9], [9, 7]]) { const p = P(x, 9, r); el('ellipse', {cx: p[0], cy: p[1], rx: r * .86, ry: r, fill: 'none', stroke: '#5b3a1e', 'stroke-width': 2.400}, g); } bloco(g, -16, -8, 9, 30, 15, 20, '#6a2f6f', '#4b1f50'); faceE(g, -9, 7.300, 17, 13, 9, '#f6e7b8'); const q = el('g', {transform: `translate(${P(34, 0)})`}, g); el('path', {d: 'M-13-4c-1-12 3-16 10-15l12 5 4-9 8 3 2 5-6 1-4 11-2 10h-3l-1-9-9-4-4 12h-3z', fill: '#8a5a2f'}, q); el('path', {d: 'M9-15l5-9-6 4z', fill: '#4a2c14'}, q); },
  cama(g, o) { poli(g, [[-12, 11, 0], [16, 11, 0], [16, -9, 0], [-12, -9, 0]], '#12343d', {opacity: .14}); bloco(g, -13, -9, 0, 28, 18, 6, '#a9713f'); bloco(g, -13, -9, 0, 3, 18, 15, '#8a5a2f'); bloco(g, -9, -8, 6, 23, 16, 4, '#ffffff'); const cheio = el('g', {}, g); bloco(cheio, -8, -6, 10, 6, 12, 3, '#dfeaf0'); bloco(cheio, -1, -8, 9.500, 15, 16, 4, '#00808d'); const p = P(-4, 0, 16); el('circle', {cx: p[0], cy: p[1], r: 4.600, fill: '#c98a5e'}, cheio); el('path', {d: `M${p[0] - 5} ${p[1]}c0-7 9-7 9 0-3-2-6-2-9 0z`, fill: '#3a2418'}, cheio);
    return (v, o2) => cheio.setAttribute('opacity', o2.cheia ? 1 : 0); },
  fumaca(g) { el('circle', {cx: 0, cy: 0, r: 8, fill: '#fff', opacity: .8}, g); },
  coracao(g) { el('path', {d: 'M0 0C-16-10-9-22 0-14 9-22 16-10 0 0z', fill: '#d8452e', stroke: '#fff', 'stroke-width': 1.500}, g); },
  bilhete(g) { el('rect', {x: -22, y: -26, width: 44, height: 24, rx: 4, fill: '#ffd35c', stroke: '#8a5a00', 'stroke-width': 1.200}, g); el('path', {d: 'M8-26v24', stroke: '#8a5a00', 'stroke-dasharray': '3 3'}, g); el('path', {d: 'M-16-19h18M-16-13h18M-16-8h11', stroke: '#8a5a00', 'stroke-width': 2}, g); }
};

/* ---------- cena ---------- */
class Cena {
  constructor(alvo, def, o = {}) {
    this.def = def; this.o = o; this.i = 0; this.t = 0; this.amb = 0; this.toca = !calmo; this.dentro = {}; this.fixos = {}; this.at = {}; this.din = {}; this.vento = []; this.luzes = [];
    alvo.innerHTML = `<div class="palco"><svg role="img" preserveAspectRatio="xMidYMid slice"></svg>${o.capa ? '' : '<button type="button" class="b grande" data-tp="toca" hidden>Tocar animação</button>'}</div>` + (o.capa ? '' : `<div class="placar" hidden></div><div class="legenda"><p class="tit" aria-live="polite"></p><div class="ctl"></div><div class="passos"><button type="button" class="b b2 seta" data-p="-1">Voltar</button><div class="pts"></div><button type="button" class="b seta" data-p="1">Próximo</button></div><div class="tempo"><button type="button" data-tp="toca"></button><button type="button" data-tp="rep">Repetir</button><button type="button" data-tp="dev" aria-pressed="false">Devagar</button></div></div>`);
    this.alvo = alvo; this.svg = alvo.querySelector('svg'); this.palco = alvo.querySelector('.palco');
    this.chao = el('g', {}, this.svg); this.zonas = el('g', {}, this.svg); this.corpo = el('g', {}, this.svg); this.noite = el('rect', {fill: '#0a1f45', opacity: 0, x: -3000, y: -3000, width: 6000, height: 6000}, this.svg); this.lumes = el('g', {opacity: 0}, this.svg); this.cima = el('g', {}, this.svg);
    this.ondas(); def.build(this); this.ordena();
    alvo.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p) this.vai(this.i + +b.dataset.p); else if (b.dataset.i) this.vai(+b.dataset.i);
      else if (b.dataset.tp === 'toca') { this.toca = !this.toca; this.botoes(); } else if (b.dataset.tp === 'rep') { this.t = 0; this.toca = true; this.botoes(); } else if (b.dataset.tp === 'dev') { this.lento = !this.lento; b.setAttribute('aria-pressed', this.lento); }
      else if (b.dataset.v !== undefined) { this.dentro[b.dataset.k] = JSON.parse(b.dataset.v); if (!calmo) this.t = 0; this.controles(); this.quadro(); } });
    this.ro = new ResizeObserver(() => { this.mira(true); this.quadro(); }); this.ro.observe(this.palco);
    this.io = new IntersectionObserver(l => { this.visto = l.at(-1).isIntersecting; }); this.io.observe(this.palco);
    this.vai(0, true); this.raf = requestAnimationFrame(n => this.tique(n));
  }
  fim() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.io.disconnect(); }
  /* construção */
  ondas() { this.agua = []; for (let i = 0; i < 90; i++) { const x = (i * 137.500) % 1700 - 500, y = (i * 211.300) % 1500 - 450, p = P(x, y, -16); this.agua.push([el('path', {d: `M${p[0] - 15} ${p[1]}q7-5 14 0t14 0`, fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .4}, this.chao), i]); } }
  ilha(x, y, w, d, c = '#8fce8a', borda = '#e2bd7c') { const g = el('g', {}, this.chao); const q = [[x - 7, y - 7, -16], [x + w + 7, y - 7, -16], [x + w + 7, y + d + 7, -16], [x - 7, y + d + 7, -16]]; poli(g, q, '#fff', {opacity: .5, stroke: '#fff', 'stroke-width': 7}); bloco(g, x, y, -16, w, d, 16, borda, c); return g; }
  piso(x, y, w, d, c, z = .1) { poli(this.chao, [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], c); }
  fixo(id, prof, f) { const g = el('g', {}, this.corpo); g._p = prof; const r = f(g); this.fixos[id] = {g, r}; return r; }
  ator(id, tipo, o = {}) { const g = el('g', {}, this.corpo); g._p = 0; const anda = ATOR[tipo](g, o); this.at[id] = {g, anda, tipo}; return this; }
  acende(l) { l.forEach(([f, a, b, z]) => (f === 'E' ? faceE : faceD)(this.lumes, a, b, z, 10, 11, '#ffe07a')); }
  ordena() { const l = [...this.corpo.children], o = [...l].sort((a, b) => a._p - b._p); if (o.some((g, i) => g !== l[i])) this.corpo.append(...o); }
  /* por quadro */
  poe(id, x, y, z = 0, o = {}) { const a = this.at[id]; a.uso = 1; const p = P(x, y, z); let dy = 0; if (a.tipo === 'pessoa') { const v = o.anda ? Math.sin(this.t / 85) : 0; a.anda(v); dy = -Math.abs(v) * 1.600; } else a.anda?.(0, o); if (a.tipo === 'barco') dy = Math.sin(this.amb / 700 + x) * 1.800;
    a.g.setAttribute('transform', `translate(${p[0].toFixed(1)} ${(p[1] + dy).toFixed(1)})${o.k ? ` scale(${o.k})` : ''}`); a.g.setAttribute('opacity', o.op ?? 1); a.g._p = x + y + (o.p || 0); return this; }
  // anda por uma lista de pontos; k de 0 a 1
  rota(id, pts, k, o = {}) { const p = this.ponto(pts, k); return this.poe(id, p[0], p[1], p[2], {anda: k > 0 && k < 1, ...o}); }
  ponto(pts, k) { const d = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], (p[2] || 0) - (pts[i][2] || 0))); let r = clamp(k) * d.reduce((a, b) => a + b, 0), i = 0; while (i < d.length - 1 && r > d[i]) r -= d[i++]; const a = pts[i], b = pts[i + 1], q = d[i] ? Math.min(1, r / d[i]) : 0; return [0, 1, 2].map(j => (a[j] || 0) + ((b[j] || 0) - (a[j] || 0)) * q); }
  mexe(id, dy, op = 1) { const f = this.fixos[id]; f.g.setAttribute('transform', `translate(0 ${dy})`); f.g.setAttribute('opacity', op); f.uso = 1; return this; }
  sobe(id, k = 1) { return this.mexe(id, -9 * k); }
  zona(k, x, y, w, d, cor) { let q = this.din['z' + k]; if (!q) { const g = el('g', {}, this.zonas); poli(g, [[x, y, .5], [x + w, y, .5], [x + w, y + d, .5], [x, y + d, .5]], cor, {'fill-opacity': .32, stroke: cor, 'stroke-width': 3, 'stroke-dasharray': '9 6'}); q = this.din['z' + k] = {g}; } q.uso = 1; return this; }
  escuro(k) { this.nk = k; return this; }
  diz(k, x, y, z, texto, tipo = 'tag') { let q = this.din['t' + k]; if (!q) { const g = el('g', {}, this.cima); q = this.din['t' + k] = {g, r: el('rect', {rx: 9, y: -13, height: 26}, g), s: el('path', {d: 'M-6 12h12l-6 7z'}, g), x: el('text', {'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 14.500}, g)}; }
    q.uso = 1; const c = CORES[tipo]; q.r.setAttribute('fill', c[0]); q.s.setAttribute('fill', c[0]); q.x.setAttribute('fill', c[1]); if (q.v !== texto) { q.v = texto; q.x.textContent = texto; q.w = q.x.getComputedTextLength() + 20; q.r.setAttribute('width', q.w); q.r.setAttribute('x', -q.w / 2); }
    q.p = P(x, y, z); return this; }
  // aviso que viaja por um caminho pontilhado
  manda(k, pts, v, texto, tipo = 'foco') { let q = this.din['l' + k]; if (!q) { const g = el('g', {}, this.cima); el('polyline', {points: pts.map(p => P(...p).join()).join(' '), fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round'}, g); q = this.din['l' + k] = {g}; } q.uso = 1; if (v > 0 && v < 1) { const p = this.ponto(pts, v); this.diz('m' + k, p[0], p[1], p[2] || 0, texto, tipo); } return this; }
  placar(l) { this.pl = l; return this; }
  quadro() {
    const S = this.def.passos[this.i]; for (const k in this.at) this.at[k].uso = 0; for (const k in this.fixos) this.fixos[k].uso = 0; for (const k in this.din) this.din[k].uso = 0; this.nk = 0; this.pl = null;
    S.run(this.t, this);
    for (const k in this.at) this.at[k].g.style.display = this.at[k].uso ? '' : 'none';
    for (const k in this.fixos) if (!this.fixos[k].uso && this.fixos[k].g.hasAttribute('transform')) { this.fixos[k].g.removeAttribute('transform'); this.fixos[k].g.removeAttribute('opacity'); }
    this.noite.setAttribute('opacity', this.nk * .55); this.lumes.setAttribute('opacity', this.nk);
    const u = this.u || 1, v = this.cam, postos = [];
    for (const k in this.din) { const q = this.din[k]; if (!q.uso) { q.g.remove(); delete this.din[k]; continue; } if (!q.p || !v) continue;
      const m = q.w / 2 * u + 6 * u, x = clamp(q.p[0], v[0] + m, v[0] + v[2] - m); let y = clamp(q.p[1] - 19 * u, v[1] + 20 * u, v[1] + v[3] - 22 * u);
      for (let n = 0; n < 6; n++) { const c = postos.find(c => Math.abs(c[0] - x) < (c[2] + q.w) / 2 * u && Math.abs(c[1] - y) < 30 * u); if (!c) break; y = c[1] - 31 * u; } postos.push([x, y, q.w]); q.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${u.toFixed(3)})`); }
    if (!this.o.capa) { const h = this.pl ? this.pl.map(l => `<span><b>${l[1]}</b> ${l[0]}</span>`).join('') : ''; if (h !== this.plh) { this.plh = h; const p = this.alvo.querySelector('.placar'); p.innerHTML = h; p.hidden = !h; } }
    this.ordena(); this.agua.forEach(([e, i]) => { const s = Math.sin(this.amb / 1300 + i); e.setAttribute('transform', `translate(${(s * 9).toFixed(1)} 0)`); e.setAttribute('opacity', (.32 + s * .2).toFixed(2)); });
    this.vento.forEach((f, i) => f.setAttribute('transform', `rotate(${(Math.sin(this.amb / 900 + i * 1.700) * 3).toFixed(2)} 10 -43)`));
  }
  mira(ja) { const w = this.palco.clientWidth, h = this.palco.clientHeight; if (!w || !h) return; const S = this.def.passos[this.i], cel = w < 560, pts = ((cel && S.fc) || S.f).map(p => P(...p)); const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys);
    const m = this.o.capa ? this.o.capa(w, h) : {e: 14, d: 14, t: 34, b: 14}, k = Math.min(Math.max(40, w - m.e - m.d) / (b - a), Math.max(40, h - m.t - m.b) / (d - c), 2.600); const W = w / k, H = h / k; const to = [(a + b) / 2 - (m.e + (w - m.e - m.d) / 2) / k, (c + d) / 2 - (m.t + (h - m.t - m.b) / 2) / k, W, H];
    this.de = ja || calmo || !this.cam ? to : [...this.cam]; this.ate = to; this.ct = 0; if (this.de === to) { this.ver(to); this.ct = 900; } }
  ver(v) { this.cam = v; this.svg.setAttribute('viewBox', v.map(n => n.toFixed(2)).join(' ')); this.u = v[2] / this.palco.clientWidth; }
  vai(i, ja) { const n = this.def.passos.length; this.i = clamp(i, 0, n - 1); const S = this.def.passos[this.i]; this.t = calmo ? S.q || 0 : 0; for (const k in this.din) { this.din[k].g.remove(); delete this.din[k]; } this.dentro = {...S.ini};
    if (!this.o.capa) { const $ = s => this.alvo.querySelector(s); $('.tit').textContent = S.t; this.svg.setAttribute('aria-label', S.t); $('.pts').innerHTML = this.def.passos.map((p, j) => `<button type="button" data-i="${j}" aria-label="Passo ${j + 1} de ${n}" ${j === this.i ? 'aria-current="step"' : ''}><i></i></button>`).join(''); $('[data-p="-1"]').disabled = !this.i; $('[data-p="1"]').disabled = this.i === n - 1; this.controles(); this.botoes(); }
    this.mira(ja); this.quadro(); }
  controles() { const S = this.def.passos[this.i], c = this.alvo.querySelector('.ctl'); c.innerHTML = ''; (S.ctl || []).forEach(k => { const d = document.createElement('div'); d.className = 'lin'; if (k.op) d.innerHTML = `<span>${k.n}</span>` + k.op.map(([v, r]) => `<button type="button" data-k="${k.k}" data-v='${JSON.stringify(v)}' aria-pressed="${this.dentro[k.k] === v}">${r}</button>`).join('');
      else { d.innerHTML = `<label>${k.n} <output>${k.f(this.dentro[k.k])}</output><input type="range" min="${k.min}" max="${k.max}" step="${k.st || 1}" value="${this.dentro[k.k]}"></label>`; d.querySelector('input').oninput = e => { this.dentro[k.k] = +e.target.value; d.querySelector('output').textContent = k.f(+e.target.value); this.quadro(); }; } c.append(d); }); }
  botoes() { this.alvo.querySelector('.tempo [data-tp=toca]').textContent = this.toca ? 'Pausar animação' : 'Tocar animação'; this.alvo.querySelector('.grande').hidden = this.toca; }
  tique(n) { const d = Math.min(60, n - (this.n || n)); this.n = n; if (!this.alvo.isConnected) return this.fim();
    if (this.visto) { let muda = 0; if (this.ct < 900) { this.ct += d; const k = ease(clamp(this.ct / 900)); this.ver(this.ate.map((v, i) => this.de[i] + (v - this.de[i]) * k)); muda = 1; }
      if (this.toca) { const S = this.def.passos[this.i], q = d * (this.lento ? .4 : 1); this.amb += q; this.t = (this.t + q) % S.d; muda = 1; } if (muda) this.quadro(); }
    this.raf = requestAnimationFrame(x => this.tique(x)); }
}
window.ISO = {Cena, P, el, poli, bloco, faceE, faceD, telhado, escrito, noChao, sombra, casa, palmeira, arvore, guardaSol, farol, garcaIso, ATOR, seg, lin, clamp};
}
