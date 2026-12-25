// Peças e atalhos usados pelas cenas dos módulos 2 em diante.
{
const {poli, bloco, faceE, faceD, casa, telhado, sombra, arvore, palmeira, noChao, escrito, el, P, ATOR, seg, lin, clamp} = ISO;
/* ---------- atores ---------- */
const refaz = f => (g, o) => { let u = ''; return (v, n) => { const k = JSON.stringify(n); if (k === u) return; u = k; g.innerHTML = ''; f(g, {...o, ...n}); }; };
Object.assign(ATOR, {
  barra: refaz((g, o) => { const w = o.w || 26; sombra(g, 0, 0, w * .8); bloco(g, -w / 2, -w / 2, 0, w, w, Math.max(1, o.h || 1), o.c || '#0b7fb8'); }),
  ficha: refaz((g, o) => { el('ellipse', {cx: 0, cy: 0, rx: 14, ry: 5, fill: '#12343d', opacity: .18}, g); el('rect', {x: -15, y: -42, width: 30, height: 38, rx: 3, fill: '#fff', stroke: '#9fb7be', 'stroke-width': 1.2}, g); el('rect', {x: -15, y: -42, width: 30, height: 8, rx: 3, fill: o.c || '#0b7fb8'}, g); el('path', {d: 'M-10-28h20M-10-22h20M-10-16h13', stroke: '#7d959d', 'stroke-width': 2}, g); if (o.ok) { el('circle', {cx: 9, cy: -8, r: 8, fill: '#1c7a43'}, g); el('path', {d: 'M5-8l3 3 5-6', fill: 'none', stroke: '#fff', 'stroke-width': 2.2}, g); } if (o.no) { el('circle', {cx: 9, cy: -8, r: 8, fill: '#b3341f'}, g); el('path', {d: 'M6-11l6 6M12-11l-6 6', stroke: '#fff', 'stroke-width': 2.2}, g); } }),
  moeda(g) { for (let i = 0; i < 3; i++) { el('ellipse', {cx: 0, cy: -3 - i * 5, rx: 11, ry: 5.5, fill: '#c98a12'}, g); el('ellipse', {cx: 0, cy: -5 - i * 5, rx: 11, ry: 5.5, fill: '#ffd35c'}, g); } el('ellipse', {cx: 0, cy: -15, rx: 6, ry: 2.8, fill: '#e9ae2e'}, g); },
  caixa(g, o) { bloco(g, -11, -11, 0, 22, 22, 18, o.c || '#c9975b'); faceE(g, -3, 11.2, 0, 6, 18, '#f0dcc0'); },
  carro(g, o) { poli(g, [[-17, 9, 0], [17, 9, 0], [17, -9, 0], [-17, -9, 0]], '#12343d', {opacity: .2}); for (const x of [-9, 10]) { const p = P(x, 8, 4); el('ellipse', {cx: p[0], cy: p[1], rx: 3.8, ry: 4.4, fill: '#1d2b31'}, g); } bloco(g, -17, -8, 3, 34, 16, 8, o.c || '#d8452e'); bloco(g, -9, -7, 11, 18, 14, 8, '#cfe6ee', o.c || '#d8452e'); },
  navio(g) { el('ellipse', {cx: 0, cy: 6, rx: 92, ry: 20, fill: '#fff', opacity: .35}, g); el('path', {d: 'M-88-18H92L74 8c-40 9-110 9-146 0z', fill: '#fff'}, g); el('path', {d: 'M-80-2H82L74 8c-40 9-110 9-146 0z', fill: '#0b5f8a'}, g); [[-66, -34, 128], [-56, -48, 104], [-44, -62, 74]].forEach(([x, y, w]) => { el('rect', {x, y, width: w, height: 15, rx: 3, fill: '#f3f8fa', stroke: '#c4d5dc'}, g); for (let i = 6; i < w - 6; i += 10) el('rect', {x: x + i, y: y + 4, width: 6, height: 6, fill: '#2b7f9b'}, g); }); el('path', {d: 'M-24-62v-20h20l6 20z', fill: '#d8452e'}, g); },
  bike(g) { el('path', {d: 'M-10-6l6-10h10l5 10M-4-16l6 10M4-16l-2-5', fill: 'none', stroke: '#d8452e', 'stroke-width': 2.4}, g); for (const x of [-10, 11]) el('circle', {cx: x, cy: -6, r: 6, fill: 'none', stroke: '#1d2b31', 'stroke-width': 2}, g); },
  tenda(g, o) { sombra(g, 0, 0, 26); bloco(g, -20, -14, 0, 40, 28, 14, '#b98350', '#d2a06c'); for (const [x, y] of [[-20, -14], [17, -14], [-20, 11], [17, 11]]) bloco(g, x, y, 14, 3, 3, 20, '#6b4526'); telhado(g, -22, -16, 32, 44, 32, 12, o.c || '#d8452e', '#fff'); },
  celular(g, o) { el('ellipse', {cx: 0, cy: 0, rx: 16, ry: 5, fill: '#12343d', opacity: .2}, g); el('rect', {x: -19, y: -70, width: 38, height: 68, rx: 6, fill: '#1d2b31'}, g); el('rect', {x: -16, y: -64, width: 32, height: 54, rx: 2, fill: '#e5f5ff'}, g); el('rect', {x: -13, y: -61, width: 26, height: 14, rx: 2, fill: o.c || '#00808d'}, g); el('path', {d: 'M-13-42h26M-13-35h18M-13-28h22', stroke: '#7d959d', 'stroke-width': 3}, g); el('rect', {x: -13, y: -21, width: 26, height: 8, rx: 3, fill: '#ffb52e'}, g); },
  nuvem(g, o) { el('path', {d: 'M-34 0a14 14 0 012-28 20 20 0 0138-6 16 16 0 0126 14 11 11 0 01-2 20z', fill: o.c || '#fff', opacity: .95}, g); if (o.chuva) el('path', {d: 'M-24 6l-5 14M-10 6l-5 14M4 6l-5 14M18 6l-5 14', stroke: '#0b7fb8', 'stroke-width': 3, 'stroke-linecap': 'round'}, g); },
  sol(g) { el('circle', {r: 20, fill: '#ffd35c'}, g); el('circle', {r: 27, fill: 'none', stroke: '#ffb52e', 'stroke-width': 4, 'stroke-dasharray': '6 9'}, g); },
  bola(g, o) { el('circle', {r: o.r || 8, cy: -(o.r || 8), fill: o.c || '#d8452e', stroke: '#fff', 'stroke-width': 1.5}, g); }
});
/* ---------- peças fixas ---------- */
// serra com cristas: silhueta irregular, lado de sombra e base arredondada
const montanha = (g, x, y, r, h, neve, c = '#8fa3ad') => { const p = P(x, y), w = r * 1.5, q = el('g', {transform: `translate(${p[0]} ${p[1] + r * .35}) scale(${w / 100} ${h / 100})`}, g), e = tomM(c, .78), cl = tomM(c, 1.14);
  el('path', {d: 'M-100 0C-88-14-78-22-68-40-60-46-54-58-46-60-38-66-30-82-20-88-12-98-4-102 4-100 14-94 20-80 30-74 40-68 44-52 56-46 68-38 82-16 100 0 60 24-60 24-100 0z', fill: c}, q); el('path', {d: 'M4-100C14-94 20-80 30-74 40-68 44-52 56-46 68-38 82-16 100 0 74 14 44 18 20 18 26-6 10-20 16-40 22-58 4-72 4-100z', fill: e}, q);
  el('path', {d: 'M-46-60C-38-66-30-82-20-88-18-70-30-56-28-40-26-26-44-14-46 6-62 2-52-20-54-32-54-44-48-50-46-60z', fill: cl, opacity: .75}, q); el('path', {d: 'M56-46C68-38 82-16 100 0 88 8 76 11 64 13 70-6 54-18 58-28z', fill: tomM(c, .66), opacity: .7}, q);
  if (neve) { el('path', {d: 'M-34-77C-29-83-25-86-20-88-12-98-4-102 4-100 12-95 18-84 25-77 18-70 14-76 8-66 2-74-6-60-12-68-18-62-26-70-34-77z', fill: '#fff'}, q); el('path', {d: 'M4-100C12-95 18-84 25-77 18-70 14-76 8-66 10-80 2-86 4-100z', fill: '#d9e6ec'}, q); } };
const tomM = (h, k) => '#' + [1, 3, 5].map(i => Math.round(Math.min(255, parseInt(h.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('');
const morro = (g, x, y, r, h, c = '#5fae6b') => { const p = P(x, y); el('path', {d: `M${p[0] - r} ${p[1]}C${p[0] - r * .8} ${p[1] - h * 1.3} ${p[0] + r * .8} ${p[1] - h * 1.3} ${p[0] + r} ${p[1]}a${r} ${r * .42} 0 01${-2 * r} 0z`, fill: c}, g); el('path', {d: `M${p[0] + r * .1} ${p[1] + r * .4}C${p[0] + r * .5} ${p[1] - h * .6} ${p[0] + r * .4} ${p[1] - h * .9} ${p[0] + r * .15} ${p[1] - h * .97}C${p[0] + r * .7} ${p[1] - h * .9} ${p[0] + r} ${p[1] - h * .3} ${p[0] + r} ${p[1]}a${r} ${r * .42} 0 01${-r * .9} ${r * .4}z`, fill: '#12343d', opacity: .14}, g); };
const cacto = (g, x, y, k = 1) => { sombra(g, x, y, 8 * k); const q = el('g', {transform: `translate(${P(x, y)}) scale(${k})`}, g); el('path', {d: 'M0 0v-36M0-14h-10v-12M0-20h10v-10', fill: 'none', stroke: '#3f8f55', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, q); };
const araucaria = (g, x, y, k = 1) => { sombra(g, x, y, 12 * k); const q = el('g', {transform: `translate(${P(x, y)}) scale(${k})`}, g); el('path', {d: 'M0 0v-46', stroke: '#6b4526', 'stroke-width': 4.5}, q); el('path', {d: 'M-24-48c8 8 40 8 48 0-6-6-14-7-24-7s-18 1-24 7zM-17-58c6 6 28 6 34 0-5-5-10-6-17-6s-12 1-17 6z', fill: '#2f7d4f'}, q); };
const predio = (g, x, y, w, d, h, c = '#e4ecef') => { sombra(g, x + w / 2, y + d / 2, w); bloco(g, x, y, 0, w, d, h, c); for (let z = 8; z < h - 8; z += 14) { for (let i = 5; i < w - 6; i += 12) faceE(g, x + i, y + d + .3, z, 7, 8, '#2b7f9b'); for (let i = 5; i < d - 6; i += 12) faceD(g, x + w + .3, y + d - i, z, 7, 8, '#1f647c'); } };
const igreja = (g, x, y) => { casa(g, x + 6, y, 44, 60, 40, '#fff', '#b5503a', {jan: 1}); for (const a of [x, x + 42]) { bloco(g, a, y + 48, 0, 14, 14, 54, '#fff'); faceE(g, a + 3, y + 62.3, 34, 8, 11, '#2b7f9b'); poli(g, [[a - 2, y + 64, 54], [a + 16, y + 64, 54], [a + 7, y + 55, 74]], '#b5503a'); poli(g, [[a + 16, y + 64, 54], [a + 16, y + 46, 54], [a + 7, y + 55, 74]], '#8f3d2c'); } };
// uma ilha com casas em fila: cada uma é uma peça do assunto. l: [id, nome, cor da parede, cor da placa]
const fila = (s, l, o = {}) => { const passo = o.passo || 120, W = l.length * passo + 20; s.ilha(0, 0, W, o.d || 170, o.c || '#cfe3d3'); s.piso(0, 100, W, 34, '#e9e4d8');
  l.forEach(([id, nome, c, p], i) => { const w = Math.min(92, Math.max(70, nome.length * 8 + 14)), x = 14 + i * passo + (passo - 20 - w) / 2; s.fixo(id, x + 60, g => casa(g, x, 26, w, 48, 38, c || '#fff', p || '#0b7fb8', {plano: 1, jan: 3, porta: 1, placa: nome, corPlaca: p || '#0b5f8a'})); });
  return {x: i => 14 + i * passo + (passo - 20) / 2, f: [[0, 0, 80], [W, 0, 70], [0, o.d || 170, 0], [W, o.d || 170, 0]]}; };
// etiquetas em ordem: [instante, x, y, z, texto, tipo]
const seq = (s, t, l) => { l.forEach((a, i) => t > a[0] && s.diz('q' + i, a[1], a[2], a[3], a[4], a[5] || 'tag')); return s; };
// barras lado a lado: [valor, cor, texto]; máx dá a altura cheia
const barras = (s, l, k, o) => l.forEach(([v, c, n, tp], i) => { const x = o.x + i * (o.passo || 60), h = v / o.max * (o.h || 110) * k; s.poe('b' + i, x, o.y, 0, {h: Math.round(h), c}); if (n) s.diz('b' + i, x, o.y, h + 6, n, tp || 'tag'); });
const real = v => 'R$ ' + v.toLocaleString('pt-BR', {maximumFractionDigits: 2});
window.KIT = {montanha, morro, cacto, araucaria, predio, igreja, fila, seq, barras, real, num: v => v.toLocaleString('pt-BR', {maximumFractionDigits: 1})};
}
// Interiores: usados em legislação, hotelaria, gestão, operações, agências, tecnologias e eventos.
{
const {bloco, faceE, faceD, el, P, ATOR, noChao} = ISO;
KIT.sala = (s, x, y, w, d, c = '#f3dcc0', chao = '#e8d3b0', h = 62) => { s.ilha(x, y, w, d, chao); s.fixo('sala' + x + '_' + y, x + y - 20, g => { bloco(g, x, y, 0, w, 5, h, c); bloco(g, x, y, 0, 5, d, h, c); }); };
KIT.nome = (s, x, y, w, d, n, cor = '#12343d', t = 13) => noChao(s.chao, x + w / 2, y + d - 12, n, t, cor);
KIT.balcao = (g, x, y, w = 70) => { bloco(g, x, y, 0, w, 16, 24, '#8a5a2b', '#b98350'); bloco(g, x - 2, y - 2, 24, w + 4, 20, 3, '#6b4526', '#d2a06c'); };
KIT.mesa = (g, x, y, w = 44, d = 30, c = '#b98350') => { for (const [a, b] of [[2, 2], [w - 6, 2], [2, d - 6], [w - 6, d - 6]]) bloco(g, x + a, y + b, 0, 4, 4, 16, '#6b4526'); bloco(g, x, y, 16, w, d, 4, '#8a5a2b', c); };
KIT.leito = (g, x, y, c = '#0b7fb8') => { bloco(g, x, y, 0, 34, 58, 9, '#8a5a2b'); bloco(g, x + 1, y + 3, 9, 32, 54, 7, '#ffffff'); bloco(g, x + 1, y + 20, 10, 33, 38, 7.5, c); bloco(g, x + 6, y + 5, 16, 22, 11, 4, '#eef4f6'); bloco(g, x - 1, y - 3, 0, 36, 4, 28, '#6b4526'); };
KIT.quadro = (g, x, y, w = 60, z = 26, h = 28, linhas = 3) => { faceE(g, x, y + 5.3, z, w, h, '#ffffff'); faceE(g, x + 4, y + 5.6, z + h - 7, w * .7, 3.5, '#12343d'); for (let i = 1; i < linhas; i++) faceE(g, x + 4, y + 5.6, z + h - 7 - i * 7, w * (.85 - i * .15), 2.6, '#8fa6ae'); };
KIT.armario = (g, x, y, w = 30, h = 50, c = '#d9c5a0') => { bloco(g, x, y, 0, w, 18, h, c); faceE(g, x + w / 2 - .8, y + 18.2, 4, 1.6, h - 8, '#8a6a40'); };
KIT.fogao = (g, x, y) => { bloco(g, x, y, 0, 34, 24, 24, '#c9d6dc', '#5b6b73'); faceE(g, x + 5, y + 24.2, 5, 24, 12, '#28414b'); [[9, 7], [25, 7], [9, 17], [25, 17]].forEach(([a, b]) => { const p = P(x + a, y + b, 24.4); el('ellipse', {cx: p[0], cy: p[1], rx: 5.5, ry: 2.8, fill: '#1c2b32'}, g); }); };
Object.assign(ATOR, {
  vaso(g, o) { el('ellipse', {cx: 0, cy: 1, rx: 11, ry: 4, fill: '#12343d', opacity: .16}, g); el('path', {d: 'M-5-24h10l-1 5c9 4 9 15 1 20h-10c-8-5-8-16 1-20z', fill: o.c || '#c2754a'}, g); el('path', {d: 'M-9-12c5 3 13 3 18 0M-8-8c5 3 11 3 16 0', fill: 'none', stroke: '#7a4426', 'stroke-width': 1.6}, g); el('ellipse', {cx: 0, cy: -24, rx: 5.500, ry: 2, fill: '#7a4426'}, g); return null; },
  carrinho(g) { el('ellipse', {cx: 0, cy: 3, rx: 22, ry: 8, fill: '#12343d', opacity: .16}, g); bloco(g, -12, -8, 4, 26, 18, 22, '#e4ecf0', '#ffffff'); bloco(g, -10, -6, 26, 10, 14, 6, '#ffffff'); bloco(g, 2, -6, 26, 9, 14, 9, '#8fd0e6'); bloco(g, 14, -7, 8, 8, 16, 16, '#0b7fb8'); return null; },
  prato(g, o) { el('ellipse', {cx: 0, cy: 0, rx: 13, ry: 6.500, fill: '#fff', stroke: '#c3d2d8', 'stroke-width': 1}, g); el('ellipse', {cx: 0, cy: -2, rx: 8, ry: 4, fill: o.c || '#e2904a'}, g); el('ellipse', {cx: -3, cy: -4, rx: 3.500, ry: 2, fill: '#5fae57'}, g); return null; },
  toalha(g, o) { bloco(g, -8, -6, 0, 16, 12, 4, o.c || '#ffffff'); bloco(g, -8, -6, 4, 16, 12, 4, '#d8eef6'); return null; }
});
}
