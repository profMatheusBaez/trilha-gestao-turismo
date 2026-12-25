# Trilha de Gestão de Turismo

Site de estudo jogável para adultos, baseado nas disciplinas do curso de Gestão de Turismo da Estácio e em ementas de outras faculdades. São 16 módulos previstos; o módulo 1 (Fundamentos do Turismo e Hospitalidade) está pronto.

Para usar, abra `index.html` no navegador. Não há etapa de compilação.

| Arquivo | O que tem |
|---|---|
| `mapa.js` | Ordem dos módulos, conceitos previstos e fonte de cada ementa |
| `modulo-fundamentos.js` | Aulas e questões do módulo 1 (a primeira alternativa é sempre a certa; a tela embaralha) |
| `app.js` | Telas, fases, simulado, marca-texto e progresso |
| `estilo.css` | Temas claro e escuro |
| `testes/jogar.js` | Joga todas as fases no PC e no celular simulados |

Para testar: `npm install --no-save playwright`, `npx playwright install chromium` e `node testes/jogar.js`.

O progresso fica salvo no navegador de quem estuda. A cidade de Porto das Garças é fictícia.
