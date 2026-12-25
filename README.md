# Trilha de Gestão de Turismo

Site de estudo jogável para adultos, baseado nas disciplinas do curso de Gestão de Turismo da Estácio e em ementas de outras faculdades. São 16 módulos previstos; o módulo 1 (Fundamentos do Turismo e Hospitalidade) está pronto.

Para usar, abra `index.html` no navegador. Não há etapa de compilação.

| Arquivo | O que tem |
|---|---|
| `mapa.js` | Ordem dos módulos, conceitos previstos e fonte de cada ementa |
| `modulo-fundamentos.js` | Aulas e questões do módulo 1 (a primeira alternativa é sempre a certa; a tela embaralha) |
| `app.js` | Telas, fases, simulado, marca-texto e progresso |
| `cena.js` | Motor das cenas isométricas animadas e as peças (casas, pessoas, ônibus) |
| `cenas-fundamentos.js` | A cidade, as 8 cenas do módulo 1, a capa e as miniaturas dos módulos |
| `estilo.css` | Temas claro e escuro |
| `voz.js` | Leitura em voz alta com as vozes do aparelho, velocidade e barra que acompanha |
| `testes/voz.js` | Confere a leitura com vozes simuladas |
| `testes/jogar.js` | Joga todas as fases no PC e no celular simulados |
| `testes/cenas.js` | Fotografa cada passo das cenas e procura etiquetas cortadas ou sobrepostas |

Para testar: `npm install --no-save playwright`, `npx playwright install chromium` e `node testes/jogar.js`.

O progresso fica salvo no navegador de quem estuda. A cidade de Porto das Garças é fictícia.
