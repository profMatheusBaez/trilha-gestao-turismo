# Trilha de Gestão de Turismo

Site de estudo jogável para adultos, baseado nas disciplinas do curso de Gestão de Turismo da Estácio e em ementas de outras faculdades. São 16 módulos completos, cada um com 8 aulas animadas, 5 fases, revisão e simulado. Todas as fases ficam liberadas desde o início.

Para usar, abra `index.html` no navegador. Não há etapa de compilação.

| Arquivo | O que tem |
|---|---|
| `mapa.js` | Ordem dos módulos, conceitos previstos e fonte de cada ementa |
| `modulo-*.js` | Aulas e questões de cada módulo (a primeira alternativa é sempre a certa; a tela embaralha) |
| `app.js` | Telas, fases, simulado, marca-texto e progresso |
| `cena.js` | Motor das cenas isométricas animadas e as peças (casas, pessoas, ônibus) |
| `cenas-kit.js` | Peças de cenário reutilizadas pelos módulos |
| `cenas-*.js` | As 8 cenas de cada módulo; `cenas-fundamentos.js` tem também a cidade, a capa e as miniaturas |
| `estilo.css` | Temas claro e escuro |
| `voz.js` | Leitura em voz alta com as vozes do aparelho, velocidade e barra que acompanha |
| `testes/voz.js` | Confere a leitura com vozes simuladas |
| `testes/pausa.js` | Confere se Pausar para a leitura na hora |
| `testes/livre.js` | Confere se todas as fases abrem em qualquer ordem |
| `testes/jogar.js` | Joga todas as fases de um módulo no PC e no celular simulados |
| `testes/cenas.js` | Fotografa cada passo das cenas e procura etiquetas cortadas ou sobrepostas |

Para testar: `npm install --no-save playwright`, `npx playwright install chromium` e `node testes/jogar.js fundamentos`.

O progresso fica salvo no navegador de quem estuda. A cidade de Porto das Garças é fictícia.
