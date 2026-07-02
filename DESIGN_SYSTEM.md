# Design System: Sistec Manager

## 1. Visao Geral

O Sistec Manager segue uma estetica operacional premium: telas densas, escaneaveis, com hierarquia clara, glassmorphism controlado e identidade institucional forte. A interface deve parecer uma ferramenta de trabalho robusta, nao uma landing page.

Principios:

- **Identidade Sistec:** preservar navy, vermelho institucional e laranja IA.
- **Densidade organizada:** priorizar leitura rapida, comparacao e acao recorrente.
- **Glass com funcao:** usar blur, sombras e bordas gradientes para profundidade, sem excesso decorativo.
- **Componentes reutilizaveis:** preferir `PrototypeHelpers.js` e tokens existentes antes de criar novos padroes.
- **Mobile de campo:** interfaces mobile devem favorecer toque, filtros rapidos, listas compactas e acoes fixas.

## 2. Cores

Fonte de referencia: `SistecManager_color.json`, exportado pelo Material Theme Builder a partir do seed `#14146E`.

### Marca

| Token | Valor | Uso |
| --- | --- | --- |
| `--sistec-blue` / `--primary` | `#14146E` | Marca, headers, botoes primarios, icones e assinatura do produto |
| `--sistec-blue-dark` | `#141132` | Texto forte, fundos premium, login e apoio ao dark mode |
| `--sistec-red` / `--accent` | `#C80000` | Linhas de destaque, foco, alertas de marca e glow |
| `--sistec-red-dark` | `#960000` | Hover/pressed de vermelho e estados intensos |
| `--sistec-orange` / `--accent-orange` | `#FF6A14` | Sistec IA, sparkles, microdestaques e acoes especiais |
| `--text-secondary` | `#444651` | Labels, metadados e texto secundario no light mode |
| `--surface-container-low` | `#F2F4F6` | Agrupamentos suaves e separacao tonal |

### Escalas Material Aproveitaveis

Use tons Material como apoio tecnico, nao como substitutos da marca.

| Origem | Valor | Uso |
| --- | --- | --- |
| `schemes.light.primary` | `#575992` | Componentes Material-like quando o azul puro ficar pesado |
| `schemes.light.primaryContainer` | `#E1E0FF` | Chips, selecoes e badges suaves |
| `schemes.light.tertiary` | `#904B40` | Vermelho suavizado para estados menos agressivos |
| `schemes.light.surface` | `#FAF8FF` | Base clara alternativa para telas Material completas |
| `schemes.dark.primary` | `#C0C1FF` | Texto, icones e acoes primarias em fundo escuro neutro |
| `schemes.dark.surfaceContainerLow` | `#1A1B21` | Cards escuros neutros quando o navy competir com o conteudo |

## 3. Cores Semanticas

O Material Theme Builder fornece `error`, mas nao gera `success`, `warning` e `info`. O Manager usa uma camada propria com tokens base para light mode e overrides para dark mode.

### Light Mode

| Estado | Token | Valor | Texto |
| --- | --- | --- | --- |
| Success | `--success` | `#22C55E` | `#FFFFFF` quando usado como fundo solido |
| Success container | `--success-container` | `#DCFCE7` | `#166534` |
| Error | `--error` | `#BA1A1A` | `#FFFFFF` |
| Error container | `--error-container` | `#FFDAD6` | `#93000A` |
| Warning | `--warning` | `#FACC15` | `#141132` |
| Warning container | `--warning-container` | `#FEF3C7` | `#92400E` |
| Info | `--info` | `#3B82F6` | `#FFFFFF` |
| Info container | `--info-container` | `#DBEAFE` | `#1E40AF` |

### Dark Mode

| Estado | Token | Valor | Texto |
| --- | --- | --- | --- |
| Success | `--success` | `#22C55E` | `#FFFFFF` |
| Success container | `--success-container` | `rgba(34, 197, 94, 0.16)` | `#BBF7D0` |
| Error | `--error` | `#EF4444` | `#FFFFFF` |
| Error container | `--error-container` | `rgba(239, 68, 68, 0.16)` | `#FECACA` |
| Warning | `--warning` | `#FACC15` | `#141132` |
| Warning container | `--warning-container` | `rgba(250, 204, 21, 0.16)` | `#FDE68A` |
| Info | `--info` | `#3B82F6` | `#FFFFFF` |
| Info container | `--info-container` | `rgba(59, 130, 246, 0.16)` | `#BFDBFE` |

## 4. Temas

### Light

- Fundo base: `#F7F9FB`
- Surface container: `#F2F4F6`
- Cards: `#FFFFFF`
- Texto principal: `#141132`
- Texto secundario: `#444651`

### Dark

- Fundo base atual: `#020817`
- Containers: `#07152F`, `#0F1E4A`, `#1E3A8A`
- Texto principal: `#F7F9FB`
- Texto secundario: `#94A3B8`
- Primary em dark mode: `#60A5FA` ou `#C0C1FF`, conforme contraste da tela

## 5. Tipografia

- Fonte principal: `Inter`, com fallback `system-ui, -apple-system, sans-serif`.
- Texto de produto deve ser funcional e curto.
- Headings em dashboards e paineis devem ser menores e mais densos que headings de hero.
- Evitar letter spacing negativo em elementos compactos; usar `letter-spacing: 0` por padrao.

Escala base:

| Uso | Tamanho |
| --- | --- |
| H1 tela | `1.75rem` a `2.5rem` |
| H2 secao | `1.25rem` a `1.75rem` |
| Body | `0.875rem` a `1rem` |
| Labels | `0.58rem` a `0.75rem`, uppercase quando for metadado |

## 6. Componentes Base

Os modulos Administrativo, Industria e Financeiro usam uma camada comum em `src/components/PrototypeHelpers.js`.

| Componente | Classe/helper | Uso |
| --- | --- | --- |
| Pagina de modulo | `.proto-page` | Container raiz de telas internas |
| Cabecalho | `.proto-head` | Titulo, subtitulo, icone e acoes |
| KPI | `renderKpi()` / `.proto-kpi` | Metricas de topo |
| Painel | `.proto-panel` | Blocos de conteudo, formularios, listas e detalhes |
| Lista/card clicavel | `.proto-list-item` | Selecao de registros e cards de cadastro |
| Badge | `renderBadge()` / `.proto-badge` | Status `ok`, `warn`, `danger`, `info` |
| Tabs | `.proto-tabs` / `.proto-tab` | Alternancia entre secoes |
| Empty state | `renderEmpty()` / `.proto-empty` | Estados vazios de busca e filtro |

Regras:

- KPIs usam quatro colunas no desktop, duas em tablet e uma no mobile.
- Paineis em dark usam glass e borda gradiente; em light viram cards brancos com sombra suave.
- Badges devem usar a camada semantica, nao cores soltas.
- Tabs devem permitir scroll horizontal sem barra.

## 7. Dados & Formularios

| Padrao | Classe | Uso |
| --- | --- | --- |
| Grid de formulario | `.proto-grid` | Layout de 12 colunas com spans de `2` a `12` |
| Campo | `.proto-field` | Inputs, selects e textareas com label superior |
| Checks | `.proto-checks` | Permissoes, flags e configuracoes booleanas |
| Tabela | `.proto-table-wrap` / `.proto-table` | Listagens densas e comparaveis |
| Split view | `.proto-split` | Lista + detalhe, formulario + resumo |
| Fluxo | `.proto-flow` / `.proto-flow-step` | Etapas de cadastro, producao ou sync |
| Progresso | `.proto-progress` | Andamento por `--progress` |
| Timeline | `.proto-timeline` | Historico operacional e auditoria |
| Toast | `notify()` | Feedback curto de acao |

Responsividade:

- Abaixo de `1180px`, split views e workspaces quebram para uma coluna.
- Abaixo de `760px`, campos e grids ocupam uma coluna.
- Tabelas sempre devem estar dentro de `.proto-table-wrap` para permitir scroll horizontal.

## 8. Componentes PDV

Padroes especificos do Ponto de Venda:

- **Status do caixa:** `livre`, `venda`, `fechado`.
- **Caixa livre:** texto grande, verde, centralizado e com alta legibilidade.
- **Resumo financeiro:** subtotal, desconto e total sempre visiveis e atualizados em tempo real.
- **Estados operacionais:** usar semantica `success`, `warning`, `info` e `error`.

Tokens atuais:

```css
.pdv-status.livre {
  background: #dcfce7;
  color: #166534;
  border: 2px solid #86efac;
}

.pdv-status.venda {
  background: #fef3c7;
  color: #92400e;
  border: 2px solid #fcd34d;
}

.pdv-status.fechado {
  background: rgba(148, 163, 184, 0.15);
  color: #94a3b8;
}
```

## 9. Logo

O Sistec Manager usa `logo_manager.svg` como assinatura principal do produto.

Regras:

- Usar o mesmo arquivo em splash, login, modulos e documentacao.
- Nao substituir por assinaturas institucionais genericas.
- Usar filtros apenas para sombra, nao para recolorir a marca.

## 10. Bordas, Glass e Profundidade

Raios base:

| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-default` | `0.5rem` | Botoes e controles comuns |
| `--radius-md` | `0.75rem` | Cards e inputs maiores |
| `--radius-lg` | `1rem` | Modais e containers principais |

Regras:

- Cards de pagina nao devem virar cards dentro de cards.
- Glass deve combinar fundo semitransparente, blur e borda sutil.
- Bordas glow devem ser usadas em cards premium e estados de destaque, nao em toda a tela.
- Evitar linhas divisorias fortes em secoes grandes; preferir mudanca tonal.

## 11. Checklist Antes de Criar Tela Nova

- A tela usa tokens do `index.css` ou de `PrototypeHelpers.js`?
- Cores de status passam pela camada semantica?
- Existe versao light e dark quando o componente aparece nos dois temas?
- Tabelas estao dentro de wrappers com scroll horizontal?
- Mobile respeita safe area, dock e footer fixo?
- Estados vazio, hover, ativo, desabilitado e loading foram considerados?
- Icones usam Material Symbols ou biblioteca ja existente no projeto?
