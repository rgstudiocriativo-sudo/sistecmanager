export const DesignSystem = (onBack) => {
    const isLight = localStorage.getItem('sistec-theme') === 'light';
    const categories = [
        { id: 'intro', label: 'Introdução', icon: 'info' },
        { id: 'colors', label: 'Cores & Tokens', icon: 'palette' },
        { id: 'themes', label: 'Temas: Light & Dark', icon: 'contrast' },
        { id: 'typography', label: 'Tipografia', icon: 'title' },
        { id: 'buttons', label: 'Componentes: Botões', icon: 'smart_button' },
        { id: 'components', label: 'Componentes Base', icon: 'widgets' },
        { id: 'data-forms', label: 'Dados & FormulÃ¡rios', icon: 'view_list' },
        { id: 'pdv-components', label: 'Componentes: PDV', icon: 'point_of_sale' },
        { id: 'logo', label: 'Logo Manager', icon: 'image' },
        { id: 'borders', label: 'Utilidades: Bordas', icon: 'border_outer' },
        { id: 'glow-borders', label: 'Efeito: Glow borders', icon: 'auto_awesome' },
        { id: 'entry-flow', label: 'Fluxo: Entrada Dark', icon: 'sensor_door' },
        { id: 'glass', label: 'Efeito Glass', icon: 'blur_on' }
    ];

    const renderCodeBlock = (code) => `
        <div class="ds-code-block">
            <div class="ds-code-header">
                <span>HTML / CSS</span>
                <button class="ds-copy-btn">Copiar</button>
            </div>
            <pre><code>${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
        </div>
    `;

    return `
        <div class="ds-container ${isLight ? '' : 'dark-mode'}">
            <style>
                .ds-container {
                    display: grid;
                    grid-template-columns: 280px 1fr;
                    height: 100vh;
                    background: #f8f9fa;
                    color: #212529;
                    font-family: 'Inter', system-ui, -apple-system, sans-serif;
                    overflow: hidden;
                    transition: background 0.3s ease, color 0.3s ease;
                }

                /* Dark Mode Support for DS */
                .ds-container.dark-mode {
                    background: #0f172a;
                    color: #f1f5f9;
                }
                .ds-container.dark-mode .ds-sidebar { background: #1e293b; border-color: #334155; }
                .ds-container.dark-mode .ds-sidebar-brand h2 { color: #f1f5f9; }
                .ds-container.dark-mode .ds-nav-link { color: #94a3b8; }
                .ds-container.dark-mode .ds-nav-link:hover { background: #1e293b; color: #fff; }
                .ds-container.dark-mode .ds-nav-link.active { background: #334155; color: #38bdf8; }
                .ds-container.dark-mode .ds-main { background: #0f172a; }
                .ds-container.dark-mode .ds-h1 { color: #f1f5f9; border-color: #334155; }
                .ds-container.dark-mode .ds-h2 { color: #f1f5f9; }
                .ds-container.dark-mode .ds-lead { color: #94a3b8; }
                .ds-container.dark-mode .ds-example { background: #1e293b; border-color: #334155; }
                .ds-container.dark-mode .ds-table th { background: #1e293b; color: #f1f5f9; border-color: #334155; }
                .ds-container.dark-mode .ds-table td { border-color: #334155; }
                .ds-container.dark-mode .ia-card { background: #1e293b !important; border-color: #334155 !important; color: #f1f5f9 !important; }
                .ds-container.dark-mode .ds-sidebar-brand img { filter: drop-shadow(0 2px 8px rgba(0,0,0,0.25)); }

                /* Sidebar Estilo Bootstrap */
                .ds-sidebar {
                    background: #ffffff;
                    border-right: 1px solid #dee2e6;
                    padding: 2rem 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                    overflow-y: auto;
                }
                .ds-sidebar-brand {
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                    margin-bottom: 2rem;
                    padding: 0 0.5rem;
                }
                .ds-sidebar-brand img { width: 48px; height: 64px; object-fit: contain; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.08)); }
                .ds-sidebar-brand h2 { font-size: 1.1rem; font-weight: 700; color: #14146e; margin: 0; }

                .ds-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.65rem 1rem;
                    color: #495057;
                    text-decoration: none;
                    border-radius: 6px;
                    font-size: 0.9rem;
                    font-weight: 500;
                    transition: all 0.2s;
                    cursor: pointer;
                }
                .ds-nav-link:hover { background: #f1f3f5; color: #14146e; }
                .ds-nav-link.active { background: #e7f1ff; color: #0d6efd; }
                .ds-nav-link .material-symbols-outlined { font-size: 1.25rem; opacity: 0.7; }

                /* Main Content Area */
                .ds-main {
                    padding: 4rem 6rem;
                    overflow-y: auto;
                    scroll-behavior: smooth;
                }
                .ds-section { margin-bottom: 5rem; max-width: 900px; }
                
                .ds-lead { font-size: 1.25rem; font-weight: 300; color: #6c757d; margin-bottom: 2rem; }
                .ds-h1 { font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; color: #14146e; border-bottom: 1px solid #dee2e6; padding-bottom: 1rem; }
                .ds-h2 { font-size: 1.75rem; font-weight: 700; margin-top: 3rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; }
                
                /* Component Showcase Card */
                .ds-example {
                    border: 1px solid #dee2e6;
                    border-radius: 8px 8px 0 0;
                    padding: 2.5rem;
                    background: #ffffff;
                    margin-top: 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1.5rem;
                }
                .ds-code-block {
                    background: #212529;
                    color: #f8f9fa;
                    border-radius: 0 0 8px 8px;
                    margin-bottom: 2rem;
                    position: relative;
                }
                .ds-code-header {
                    background: #343a40;
                    padding: 0.5rem 1rem;
                    font-size: 0.75rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-radius: 0;
                    color: #adb5bd;
                }
                .ds-copy-btn {
                    background: transparent;
                    border: 1px solid #495057;
                    color: #f8f9fa;
                    border-radius: 4px;
                    padding: 0.2rem 0.5rem;
                    cursor: pointer;
                    font-size: 0.7rem;
                }
                .ds-code-block pre { margin: 0; padding: 1.5rem; overflow-x: auto; font-family: 'Fira Code', monospace; font-size: 0.85rem; }

                /* Tables */
                .ds-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 1.5rem 0;
                    font-size: 0.9rem;
                }
                .ds-table th { background: #f8f9fa; text-align: left; padding: 12px; border-bottom: 2px solid #dee2e6; color: #495057; }
                .ds-table td { padding: 12px; border-bottom: 1px solid #dee2e6; }
                .ds-token-preview { width: 32px; height: 32px; border-radius: 4px; border: 1px solid #dee2e6; }

                .ds-back-action {
                    margin-top: auto;
                    padding-top: 1rem;
                    border-top: 1px solid #dee2e6;
                }
            </style>

            <aside class="ds-sidebar">
                <div class="ds-sidebar-brand">
                    <img class="w-full" src="logo_manager.svg" alt="Sistec Manager" />
                    
                </div>
                
                ${categories.map(cat => `
                    <a href="#${cat.id}" class="ds-nav-link" data-id="${cat.id}">
                        <span class="material-symbols-outlined">${cat.icon}</span>
                        ${cat.label}
                    </a>
                `).join('')}

                <button id="ds-theme-toggle" class="ds-nav-link" style="margin-top: 2rem; width: 100%; border: 1px solid #dee2e6; background: transparent;">
                    <span class="material-symbols-outlined theme-icon">${isLight ? 'dark_mode' : 'light_mode'}</span>
                    Alternar Tema
                </button>

                <div class="ds-back-action">
                    <a id="ds-back" class="ds-nav-link" style="color: #c80000">
                        <span class="material-symbols-outlined">arrow_back</span>
                        Sair da Documentação
                    </a>
                </div>
            </aside>

            <main class="ds-main">
                <!-- INTRODUÇÃO -->
                <section id="intro" class="ds-section">
                    <h1 class="ds-h1">Iniciando</h1>
                    <p class="ds-lead">Bem-vindo ao Design System do Sistec Manager. Este guia centraliza os padrões visuais e especificações técnicas para garantir a consistência da experiência Sistec em todos os módulos.</p>
                    
                    <div class="ia-card" style="background: #ffffff; color: #212529; border: 1px solid #dee2e6; padding: 1.5rem;">
                        <h4 style="margin-top:0">Princípios de Design</h4>
                        <ul style="color: #495057; font-size: 0.95rem; line-height: 1.6;">
                            <li><strong>Identidade Corporativa</strong>: Uso rigoroso da paleta Navy/Red/Orange.</li>
                            <li><strong>Modernidade (Glassmorphism)</strong>: Interfaces leves com profundidade via blur.</li>
                            <li><strong>Consistência Técnica</strong>: Uso obrigatório de tokens CSS definidos no <code>index.css</code>.</li>
                        </ul>
                    </div>
                </section>

                <!-- CORES -->
                <section id="colors" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">palette</span> Cores & Design Tokens</h2>
                    <p>Nossa paleta baseia-se na tríade institucional da Sistec. As cores de fundo são otimizadas para o efeito de transparência do Glassmorphism.</p>
                    
                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Preview</th>
                                <th>Token (CSS Variable)</th>
                                <th>Hex Code</th>
                                <th>Uso Recomendado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #14146e"></div></td>
                                <td><code>--primary</code></td>
                                <td><code>#14146e</code></td>
                                <td>Brand principal, Headers, Ícones.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #c80000"></div></td>
                                <td><code>--accent-line</code></td>
                                <td><code>#c80000</code></td>
                                <td>Vermelho Institucional Sistec. Usado para linhas de topo (3px), indicadores de foco e detalhes "intense-red".</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: rgba(200, 0, 0, 0.4); box-shadow: 0 0 15px rgba(200, 0, 0, 0.4)"></div></td>
                                <td><code>--accent-glow</code></td>
                                <td><code>rgba(200,0,0,0.4)</code></td>
                                <td>Glow institucional para estados de hover e interações premium.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #ff6a14"></div></td>
                                <td><code>--orange</code></td>
                                <td><code>#ff6a14</code></td>
                                <td>Sistec IA, destaques, sparkles.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #000814"></div></td>
                                <td><code>--surface</code></td>
                                <td><code>#000814</code></td>
                                <td>Fundo principal (Canvas) no Dark Mode.</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">Fonte: Material Theme Builder</h3>
                    <p>O arquivo <code>SistecManager_color.json</code> foi gerado a partir do seed <code>#14146E</code>. Ele confirma as cores puras da marca e tambem entrega escalas Material para contraste, estados e superficies.</p>

                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Preview</th>
                                <th>Origem no JSON</th>
                                <th>Valor</th>
                                <th>Como aproveitar</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #14146e"></div></td>
                                <td><code>coreColors.primary</code></td>
                                <td><code>#14146E</code></td>
                                <td>Cor principal da marca. Deve continuar sendo a base de assinatura, headers, icones e botoes primarios.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #141132"></div></td>
                                <td><code>coreColors.secondary</code></td>
                                <td><code>#141132</code></td>
                                <td>Azul profundo para texto forte, fundos premium, login e apoio ao modo escuro.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #c80000"></div></td>
                                <td><code>coreColors.tertiary</code></td>
                                <td><code>#C80000</code></td>
                                <td>Vermelho institucional para linhas de destaque, foco, alertas de marca e glow controlado.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #ff6a14"></div></td>
                                <td><code>extendedColors.Accent</code></td>
                                <td><code>#FF6A14</code></td>
                                <td>Accent quente para Sistec IA, microdestaques, sparkles e acoes especiais.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #444651"></div></td>
                                <td><code>coreColors.neutral</code></td>
                                <td><code>#444651</code></td>
                                <td>Texto secundario, labels, metadados e informacoes de menor hierarquia.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #f2f4f6"></div></td>
                                <td><code>coreColors.neutralVariant</code></td>
                                <td><code>#F2F4F6</code></td>
                                <td>Superficies claras, agrupamentos suaves e separacao tonal sem bordas pesadas.</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">Escalas derivadas que valem a pena</h3>
                    <p>As cores abaixo nao substituem a paleta de marca. Elas servem como apoio tecnico para hover, focus, containers, outlines e telas que precisam de uma hierarquia cromatica mais completa.</p>

                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Preview</th>
                                <th>Token Material</th>
                                <th>Valor</th>
                                <th>Uso recomendado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #575992"></div></td>
                                <td><code>schemes.light.primary</code></td>
                                <td><code>#575992</code></td>
                                <td>Versao suavizada do azul para componentes Material-like no tema claro.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #e1e0ff"></div></td>
                                <td><code>schemes.light.primaryContainer</code></td>
                                <td><code>#E1E0FF</code></td>
                                <td>Chips, selecoes, badges e fundos de destaque com baixo ruido visual.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #904b40"></div></td>
                                <td><code>schemes.light.tertiary</code></td>
                                <td><code>#904B40</code></td>
                                <td>Vermelho suavizado para estados semanticos menos agressivos.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #faf8ff; border: 1px solid #e3e1e9"></div></td>
                                <td><code>schemes.light.surface</code></td>
                                <td><code>#FAF8FF</code></td>
                                <td>Base clara alternativa quando a tela precisar seguir o Material Theme completo.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #c0c1ff"></div></td>
                                <td><code>schemes.dark.primary</code></td>
                                <td><code>#C0C1FF</code></td>
                                <td>Texto, icones e acoes primarias sobre fundos escuros neutros.</td>
                            </tr>
                            <tr>
                                <td><div class="ds-token-preview" style="background: #1a1b21"></div></td>
                                <td><code>schemes.dark.surfaceContainerLow</code></td>
                                <td><code>#1A1B21</code></td>
                                <td>Cards escuros neutros quando o navy atual competir com o conteudo.</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">Cores semanticas</h3>
                    <p>O Material Theme Builder fornece uma escala completa para <code>error</code>, mas nao cria automaticamente <code>success</code>, <code>warning</code> e <code>info</code>. Para o Manager, usamos uma camada semantica propria com tokens base para o Light Mode e overrides especificos para o Dark Mode.</p>

                    <h4 style="margin-top: 1.5rem; font-size: 0.95rem; font-weight: 700;">Light Mode</h4>
                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Estado</th>
                                <th>Preview</th>
                                <th>Token</th>
                                <th>Valor / Texto</th>
                                <th>Uso recomendado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Success</td>
                                <td><div class="ds-token-preview" style="background: #22c55e"></div></td>
                                <td><code>--success</code></td>
                                <td><code>#22C55E</code></td>
                                <td>Confirmacoes, caixa livre, operacoes concluidas e indicadores positivos.</td>
                            </tr>
                            <tr>
                                <td>Success container</td>
                                <td><div class="ds-token-preview" style="background: #dcfce7; border: 1px solid #86efac"></div></td>
                                <td><code>--success-container</code></td>
                                <td><code>#DCFCE7</code> / <code>#166534</code></td>
                                <td>Badges e cards claros de sucesso, com texto <code>#166534</code>.</td>
                            </tr>
                            <tr>
                                <td>Error</td>
                                <td><div class="ds-token-preview" style="background: #ba1a1a"></div></td>
                                <td><code>--error</code></td>
                                <td><code>#BA1A1A</code></td>
                                <td>Erros de formulario, validacoes bloqueantes e mensagens criticas.</td>
                            </tr>
                            <tr>
                                <td>Error container</td>
                                <td><div class="ds-token-preview" style="background: #ffdad6; border: 1px solid #ffb4ab"></div></td>
                                <td><code>--error-container</code></td>
                                <td><code>#FFDAD6</code> / <code>#93000A</code></td>
                                <td>Alertas claros de erro, com texto <code>#93000A</code>.</td>
                            </tr>
                            <tr>
                                <td>Warning</td>
                                <td><div class="ds-token-preview" style="background: #facc15"></div></td>
                                <td><code>--warning</code></td>
                                <td><code>#FACC15</code></td>
                                <td>Avisos operacionais, atencao, venda em andamento e pendencias.</td>
                            </tr>
                            <tr>
                                <td>Warning container</td>
                                <td><div class="ds-token-preview" style="background: #fef3c7; border: 1px solid #fcd34d"></div></td>
                                <td><code>--warning-container</code></td>
                                <td><code>#FEF3C7</code> / <code>#92400E</code></td>
                                <td>Badges e banners claros de aviso, com texto <code>#92400E</code>.</td>
                            </tr>
                            <tr>
                                <td>Info</td>
                                <td><div class="ds-token-preview" style="background: #3b82f6"></div></td>
                                <td><code>--info</code></td>
                                <td><code>#3B82F6</code></td>
                                <td>Mensagens informativas, links de acao, filtros ativos e estados de sincronizacao.</td>
                            </tr>
                            <tr>
                                <td>Info container</td>
                                <td><div class="ds-token-preview" style="background: #dbeafe; border: 1px solid #93c5fd"></div></td>
                                <td><code>--info-container</code></td>
                                <td><code>#DBEAFE</code> / <code>#1E40AF</code></td>
                                <td>Callouts informativos claros, com texto <code>#1E40AF</code>.</td>
                            </tr>
                        </tbody>
                    </table>

                    <h4 style="margin-top: 1.5rem; font-size: 0.95rem; font-weight: 700;">Dark Mode</h4>
                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Estado</th>
                                <th>Preview</th>
                                <th>Token</th>
                                <th>Valor / Texto</th>
                                <th>Uso recomendado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Success</td>
                                <td><div class="ds-token-preview" style="background: #22c55e"></div></td>
                                <td><code>--success</code></td>
                                <td><code>#22C55E</code></td>
                                <td>Mantem reconhecimento rapido em KPIs positivos e status ativos.</td>
                            </tr>
                            <tr>
                                <td>Success container</td>
                                <td><div class="ds-token-preview" style="background: rgba(34,197,94,0.16); border: 1px solid rgba(34,197,94,0.34)"></div></td>
                                <td><code>--success-container</code></td>
                                <td><code>rgba(34,197,94,0.16)</code> / <code>#BBF7D0</code></td>
                                <td>Badges escuros sem criar blocos verdes pesados.</td>
                            </tr>
                            <tr>
                                <td>Error</td>
                                <td><div class="ds-token-preview" style="background: #ef4444"></div></td>
                                <td><code>--error</code></td>
                                <td><code>#EF4444</code></td>
                                <td>Erros e acoes destrutivas com leitura melhor em fundo escuro.</td>
                            </tr>
                            <tr>
                                <td>Error container</td>
                                <td><div class="ds-token-preview" style="background: rgba(239,68,68,0.16); border: 1px solid rgba(239,68,68,0.34)"></div></td>
                                <td><code>--error-container</code></td>
                                <td><code>rgba(239,68,68,0.16)</code> / <code>#FECACA</code></td>
                                <td>Alertas escuros de erro, mantendo contraste sem estourar saturacao.</td>
                            </tr>
                            <tr>
                                <td>Warning</td>
                                <td><div class="ds-token-preview" style="background: #facc15"></div></td>
                                <td><code>--warning</code></td>
                                <td><code>#FACC15</code></td>
                                <td>Avisos de atencao, pendencias e estados intermediarios.</td>
                            </tr>
                            <tr>
                                <td>Warning container</td>
                                <td><div class="ds-token-preview" style="background: rgba(250,204,21,0.16); border: 1px solid rgba(250,204,21,0.34)"></div></td>
                                <td><code>--warning-container</code></td>
                                <td><code>rgba(250,204,21,0.16)</code> / <code>#FDE68A</code></td>
                                <td>Badges e banners escuros de aviso com brilho controlado.</td>
                            </tr>
                            <tr>
                                <td>Info</td>
                                <td><div class="ds-token-preview" style="background: #3b82f6"></div></td>
                                <td><code>--info</code></td>
                                <td><code>#3B82F6</code></td>
                                <td>Mensagens informativas, filtros ativos e sincronizacao.</td>
                            </tr>
                            <tr>
                                <td>Info container</td>
                                <td><div class="ds-token-preview" style="background: rgba(59,130,246,0.16); border: 1px solid rgba(59,130,246,0.34)"></div></td>
                                <td><code>--info-container</code></td>
                                <td><code>rgba(59,130,246,0.16)</code> / <code>#BFDBFE</code></td>
                                <td>Callouts escuros informativos e estados de navegacao ativa.</td>
                            </tr>
                        </tbody>
                    </table>

                    ${renderCodeBlock(`:root {
  --success: #22c55e;
  --success-container: #dcfce7;
  --on-success-container: #166534;

  --error: #ba1a1a;
  --error-container: #ffdad6;
  --on-error-container: #93000a;

  --warning: #facc15;
  --warning-container: #fef3c7;
  --on-warning-container: #92400e;

  --info: #3b82f6;
  --info-container: #dbeafe;
  --on-info-container: #1e40af;
}

[data-theme="dark"] {
  --success: #22c55e;
  --success-container: rgba(34, 197, 94, 0.16);
  --on-success-container: #bbf7d0;

  --error: #ef4444;
  --error-container: rgba(239, 68, 68, 0.16);
  --on-error-container: #fecaca;

  --warning: #facc15;
  --warning-container: rgba(250, 204, 21, 0.16);
  --on-warning-container: #fde68a;

  --info: #3b82f6;
  --info-container: rgba(59, 130, 246, 0.16);
  --on-info-container: #bfdbfe;
}`)}

                    <div class="ia-card" style="background: #ffffff; color: #212529; border: 1px solid #dee2e6; padding: 1.5rem;">
                        <h4 style="margin-top:0">Regra pratica</h4>
                        <p style="margin-bottom:0; color: #495057; font-size: 0.95rem; line-height: 1.6;">Preserve <code>#14146E</code>, <code>#141132</code>, <code>#C80000</code> e <code>#FF6A14</code> como cores de marca. Use os tons Material derivados para hover, focus, containers, outlines, estados de contraste e telas que precisam de uma hierarquia cromatica mais extensa.</p>
                    </div>
                </section>

                <!-- TEMAS -->
                <section id="themes" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">contrast</span> Temas: Light & Dark Mode</h2>
                    <p>O sistema suporta dois modos visuais com alternância automática via <code>localStorage</code>. A chave <code>'sistec-theme'</code> persiste a preferência do usuário. Todos os componentes devem respeitar os tokens de cada tema.</p>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">🌙 Dark Mode (Padrão)</h3>
                    <table class="ds-table">
                        <thead><tr><th>Preview</th><th>Uso</th><th>Valor</th></tr></thead>
                        <tbody>
                            <tr><td><div class="ds-token-preview" style="background: #000814"></div></td><td>Fundo Canvas (Root)</td><td><code>#000814</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: rgba(20,20,110,0.2); border: 1px solid #444"></div></td><td>Header (Glass)</td><td><code>rgba(20,20,110,0.2) + blur(20px)</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: rgba(255,255,255,0.03); border: 1px solid #444"></div></td><td>Paineis / Cards</td><td><code>rgba(255,255,255,0.03)</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: rgba(255,255,255,0.06); border: 1px solid #555"></div></td><td>Bordas / Dividers</td><td><code>rgba(255,255,255,0.06)</code></td></tr>
                        </tbody>
                    </table>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">☀️ Light Mode</h3>
                    <table class="ds-table">
                        <thead><tr><th>Preview</th><th>Uso</th><th>Valor</th></tr></thead>
                        <tbody>
                            <tr><td><div class="ds-token-preview" style="background: #f8fafc; border: 1px solid #ddd"></div></td><td>Fundo Canvas (Root)</td><td><code>#f8fafc</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: #ffffff; border: 1px solid #e2e8f0"></div></td><td>Header</td><td><code>#ffffff + border #e2e8f0</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: #ffffff; border: 1px solid #cbd5e1"></div></td><td>Inputs / Cards</td><td><code>#ffffff, border #cbd5e1</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: #1e293b"></div></td><td>Texto Principal</td><td><code>#1e293b</code></td></tr>
                            <tr><td><div class="ds-token-preview" style="background: #64748b"></div></td><td>Texto Secundário / Labels</td><td><code>#64748b</code></td></tr>
                        </tbody>
                    </table>

                    ${renderCodeBlock(`/* Ativar Light Mode: adicionar classe ao root */
doc.getElementById('pdv-root').classList.add('light-mode');

/* Persistência */
localStorage.setItem('sistec-theme', 'light'); // ou 'dark'

/* Recuperar */
const theme = localStorage.getItem('sistec-theme') || 'dark';`)}
                </section>

                <!-- TIPOGRAFIA -->
                <section id="typography" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">title</span> Tipografia</h2>
                    <p>Utilizamos a família de fontes <strong>Inter</strong> para máxima legibilidade em dashboards complexos de ERP.</p>
                    
                    <div class="ds-example">
                        <div style="width: 100%">
                            <h1 style="margin:0; font-size: 2.5rem;">H1 - Heading 2.5rem</h1>
                            <h2 style="margin: 0.5rem 0; font-size: 1.75rem;">H2 - Heading 1.75rem</h2>
                            <p style="margin: 0; font-size: 1rem;">Corpo de texto padrão - 1rem.</p>
                        </div>
                    </div>
                    ${renderCodeBlock(`h1 { font-size: 2.5rem; font-weight: 800; }\np { font-size: 1rem; line-height: 1.5; }`)}
                </section>

                <!-- BOTÕES -->
                <section id="buttons" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">smart_button</span> Componentes: Botões</h2>
                    <p>Botões de ação seguem estados de hover e transições suaves de 0.2s.</p>
                    
                    <div class="ds-example">
                        <button style="background: #14146e; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; font-weight: 600;">Primary Action</button>
                        <button style="background: transparent; color: #14146e; border: 1.5px solid #14146e; padding: 0.6rem 1.2rem; border-radius: 6px; font-weight: 600;">Ghost Button</button>
                        <div style="width: 48px; height: 48px; background: #ff6a14; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <span class="material-symbols-outlined">auto_awesome</span>
                        </div>
                    </div>
                    ${renderCodeBlock(`<button class="btn-primary">Ação</button>\n<button class="btn-ghost">Secundário</button>\n<button class="btn-fab-ia">...</button>`)}
                </section>

                <!-- COMPONENTES BASE -->
                <section id="components" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">widgets</span> Componentes Base</h2>
                    <p>Os modulos Administrativo, Industria e Financeiro usam uma camada comum de componentes em <code>PrototypeHelpers.js</code>. Quando criar novas telas operacionais, priorize estes padroes antes de inventar markup novo.</p>

                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Componente</th>
                                <th>Classe / helper</th>
                                <th>Uso</th>
                                <th>Regra visual</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Pagina de modulo</td>
                                <td><code>.proto-page</code></td>
                                <td>Container raiz de telas internas de modulo.</td>
                                <td>Centralizar em <code>min(1600px, 100%)</code>, manter padding inferior e usar <code>--proto-accent</code>.</td>
                            </tr>
                            <tr>
                                <td>Cabecalho operacional</td>
                                <td><code>.proto-head</code></td>
                                <td>Titulo, subtitulo, icone do modulo e acoes principais.</td>
                                <td>Acoes ficam a direita no desktop e quebram abaixo no mobile.</td>
                            </tr>
                            <tr>
                                <td>KPI</td>
                                <td><code>renderKpi()</code> / <code>.proto-kpi</code></td>
                                <td>Metricas de resumo no topo das telas.</td>
                                <td>Usar quatro colunas no desktop, duas em tablet e uma no mobile.</td>
                            </tr>
                            <tr>
                                <td>Painel</td>
                                <td><code>.proto-panel</code></td>
                                <td>Blocos de conteudo, formularios, listas e detalhes.</td>
                                <td>Glass escuro com borda gradiente; no light mode vira card branco com sombra suave.</td>
                            </tr>
                            <tr>
                                <td>Lista/Card clicavel</td>
                                <td><code>.proto-list-item</code></td>
                                <td>Navegacao lateral, selecao de registros e cards de cadastro.</td>
                                <td>Estados <code>:hover</code> e <code>.active</code> devem alterar fundo, borda e indicador lateral.</td>
                            </tr>
                            <tr>
                                <td>Badge de status</td>
                                <td><code>renderBadge()</code> / <code>.proto-badge</code></td>
                                <td>Status como Ativo, Pendente, Bloqueado, Pago e Concluido.</td>
                                <td>Usar tons semanticos <code>ok</code>, <code>warn</code>, <code>danger</code> e <code>info</code>.</td>
                            </tr>
                            <tr>
                                <td>Tabs</td>
                                <td><code>.proto-tabs</code> / <code>.proto-tab</code></td>
                                <td>Alternancia entre secoes de cadastro e detalhes.</td>
                                <td>Scroll horizontal sem barra; aba ativa encosta na linha base.</td>
                            </tr>
                            <tr>
                                <td>Empty state</td>
                                <td><code>renderEmpty()</code> / <code>.proto-empty</code></td>
                                <td>Resultados vazios em buscas, filtros e listas.</td>
                                <td>Icone Material grande, texto curto e sem acao secundaria desnecessaria.</td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="ds-example" style="align-items: stretch; justify-content: stretch; gap: 1rem; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 220px; background: rgba(20,26,108,0.7); color: #fff; border-radius: 12px; padding: 1rem; border: 1px solid rgba(96,165,250,0.16);">
                            <div style="display:flex; align-items:center; gap:0.75rem;">
                                <span class="material-symbols-outlined" style="color:#60a5fa;">monitoring</span>
                                <div>
                                    <span style="display:block; color:rgba(255,255,255,0.48); font-size:0.66rem; text-transform:uppercase;">KPI</span>
                                    <strong style="font-size:1.35rem;">128</strong>
                                    <small style="display:block; color:rgba(255,255,255,0.42);">registros ativos</small>
                                </div>
                            </div>
                        </div>
                        <div style="flex: 1; min-width: 220px; background: rgba(20,26,108,0.52); color:#fff; border-radius: 10px; padding: 1rem; border: 1px solid rgba(96,165,250,0.16);">
                            <span style="display:flex; justify-content:space-between; gap:1rem;">
                                <strong>Produto industrial</strong>
                                <span style="background:rgba(52,211,153,0.1); color:#34d399; border-radius:999px; padding:0.22rem 0.6rem; font-size:0.62rem; text-transform:uppercase;">Ativo</span>
                            </span>
                            <p style="margin:0.5rem 0 0; color:rgba(255,255,255,0.48); font-size:0.78rem;">Ficha, rendimento, embalagem e regras operacionais.</p>
                        </div>
                    </div>

                    ${renderCodeBlock(`import { commonPrototypeStyles, renderBadge, renderKpi } from './PrototypeHelpers.js';

const kpi = renderKpi({
  label: 'Produtos ativos',
  value: '128',
  detail: 'fichas produtivas',
  icon: 'precision_manufacturing',
  tone: 'ok'
});

const status = renderBadge('Ativo');`)}
                </section>

                <!-- DADOS E FORMULARIOS -->
                <section id="data-forms" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">view_list</span> Dados & FormulÃ¡rios</h2>
                    <p>As telas de ERP precisam priorizar leitura rapida, densidade organizada e edicao previsivel. Estes padroes cobrem grids, campos, tabelas, fluxo, timeline, progresso e feedback.</p>

                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Padrao</th>
                                <th>Classe</th>
                                <th>Uso</th>
                                <th>Responsivo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Grid de formulario</td>
                                <td><code>.proto-grid</code></td>
                                <td>Layouts de 12 colunas com spans de <code>2</code> a <code>12</code>.</td>
                                <td>Em <code>760px</code>, todos os campos ocupam uma coluna.</td>
                            </tr>
                            <tr>
                                <td>Campo</td>
                                <td><code>.proto-field</code></td>
                                <td>Inputs, selects e textareas com label superior.</td>
                                <td>Altura minima de 40px dentro de paineis compactos.</td>
                            </tr>
                            <tr>
                                <td>Checks</td>
                                <td><code>.proto-checks</code></td>
                                <td>Conjuntos de permissoes, flags e configuracoes booleanas.</td>
                                <td>Tres colunas no desktop, uma no mobile.</td>
                            </tr>
                            <tr>
                                <td>Tabela</td>
                                <td><code>.proto-table-wrap</code> / <code>.proto-table</code></td>
                                <td>Listagens densas de pedidos, lotes, produtos e financeiro.</td>
                                <td>Sempre envolver com scroll horizontal para preservar colunas.</td>
                            </tr>
                            <tr>
                                <td>Split view</td>
                                <td><code>.proto-split</code></td>
                                <td>Lista + detalhe, formulario + resumo, workspace operacional.</td>
                                <td>Quebra para uma coluna abaixo de <code>1180px</code>.</td>
                            </tr>
                            <tr>
                                <td>Fluxo</td>
                                <td><code>.proto-flow</code> / <code>.proto-flow-step</code></td>
                                <td>Etapas de cadastro, producao, fiscal, impressao e sincronizacao.</td>
                                <td>Manter icone, texto e badge em uma linha quando possivel.</td>
                            </tr>
                            <tr>
                                <td>Progresso</td>
                                <td><code>.proto-progress</code></td>
                                <td>Andamento de OP, lote, sync ou preenchimento.</td>
                                <td>Usar <code>--progress</code> como porcentagem, sem texto dentro da barra.</td>
                            </tr>
                            <tr>
                                <td>Timeline</td>
                                <td><code>.proto-timeline</code></td>
                                <td>Historico operacional, auditoria, eventos e agenda.</td>
                                <td>Horario fixo a esquerda e conteudo a direita no desktop.</td>
                            </tr>
                            <tr>
                                <td>Toast</td>
                                <td><code>notify()</code></td>
                                <td>Feedback curto de salvar, excluir, sincronizar ou erro.</td>
                                <td>Mensagem curta; tipo deve mapear para semantica <code>success</code>, <code>error</code>, <code>warning</code> ou <code>info</code>.</td>
                            </tr>
                        </tbody>
                    </table>

                    ${renderCodeBlock(`<div class="proto-grid">
  <label class="proto-field span-6">
    <span>Descricao</span>
    <input value="Produto industrial" />
  </label>
  <label class="proto-field span-3">
    <span>Status</span>
    <select><option>Ativo</option></select>
  </label>
  <label class="proto-field span-3">
    <span>Rendimento</span>
    <input value="42,4%" />
  </label>
</div>

<div class="proto-table-wrap">
  <table class="proto-table">...</table>
</div>`)}
                </section>

                <!-- COMPONENTES PDV -->
                <section id="pdv-components" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">point_of_sale</span> Componentes: PDV</h2>
                    <p>Componentes específicos do módulo de Ponto de Venda. Devem seguir o sistema de temas e usar os tokens de cores definidos acima.</p>

                    <h3 style="margin-top: 2rem; font-size: 1.1rem; font-weight: 600;">Status do Caixa</h3>
                    <p>Badge de status usado no cabeçalho e na tela de espera. Transmite o estado operacional com cor semântica.</p>
                    <div class="ds-example" style="gap: 1rem; flex-wrap: wrap;">
                        <span style="background: #dcfce7; color: #166534; border: 2px solid #86efac; font-weight: 700; padding: 0.25rem 0.85rem; border-radius: 999px; font-size: 0.8rem;">● CAIXA LIVRE</span>
                        <span style="background: #fef3c7; color: #92400e; border: 2px solid #fcd34d; font-weight: 700; padding: 0.25rem 0.85rem; border-radius: 999px; font-size: 0.8rem;">● EM VENDA</span>
                        <span style="background: rgba(148,163,184,0.15); color: #94a3b8; border: 2px solid rgba(148,163,184,0.2); font-weight: 700; padding: 0.25rem 0.85rem; border-radius: 999px; font-size: 0.8rem;">● FECHADO</span>
                    </div>
                    ${renderCodeBlock(`.pdv-status.livre { background: #dcfce7; color: #166534; border: 2px solid #86efac; }
.pdv-status.venda { background: #fef3c7; color: #92400e; border: 2px solid #fcd34d; }
.pdv-status.fechado { background: rgba(148,163,184,0.15); color: #94a3b8; }`)}

                    <h3 style="margin-top: 2.5rem; font-size: 1.1rem; font-weight: 600;">Tela de Caixa Livre</h3>
                    <p>Estado visual exibido quando não há nenhum item na venda. O texto "CAIXA LIVRE" deve ter destaque máximo (verde, fonte grande).</p>
                    <div class="ds-example" style="background: #0a0a1a; border-radius: 8px; flex-direction: column; padding: 3rem;">
                        <div style="text-align: center;">
                            <div style="font-size: 3rem; font-weight: 900; color: #22c55e; letter-spacing: -0.02em; line-height: 1;">CAIXA LIVRE</div>
                            <div style="font-size: 0.85rem; color: rgba(255,255,255,0.3); margin-top: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase;">Aguardando Venda</div>
                        </div>
                    </div>
                    ${renderCodeBlock(`.pdv-livre-screen {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  height: 100%; gap: 0.75rem;
}
.pdv-livre-title {
  font-size: 3.5rem; font-weight: 900;
  color: #22c55e; letter-spacing: -0.02em;
}`)}

                    <h3 style="margin-top: 2.5rem; font-size: 1.1rem; font-weight: 600;">Sumário Financeiro</h3>
                    <p>Seção de rodapé do painel de itens. Exibe subtotal e descontos calculados em tempo real a cada adição/remoção de item.</p>
                    ${renderCodeBlock(`// Cálculo em tempo real
const subtotal = state.items.reduce((s, i) => s + i.preco * i.qty, 0);
const desconto = state.desconto || 0;
const total = subtotal - desconto;

// Atualizar DOM sem re-render completo
document.getElementById('pdv-subtotal').textContent = fmt(subtotal);
document.getElementById('pdv-desconto').textContent = fmt(desconto);
document.getElementById('pdv-total').textContent = fmt(total);`)}
                </section>
                <!-- LOGO DINAMICO -->
                <section id="logo" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">image</span> Logo do Produto</h2>
                    <p>O Sistec Manager usa o arquivo <code>logo_manager.svg</code> como assinatura principal do produto. O mesmo arquivo deve ser usado em telas de sistema, módulos, splash, login e documentação.</p>

                    <table class="ds-table">
                        <thead><tr><th>Arquivo</th><th>Tema</th><th>Descrição</th></tr></thead>
                        <tbody>
                            <tr>
                                <td><code>logo_manager.svg</code></td>
                                <td>Light e Dark Mode</td>
                                <td>Assinatura oficial do produto Manager, servida sem troca por tema.</td>
                            </tr>
                        </tbody>
                    </table>

                    ${renderCodeBlock(`// Convenção de uso no render:
const logoSrc = 'logo_manager.svg';

// HTML:
// <img src="\${logoSrc}" alt="Sistec Manager" style="height: 64px; object-fit: contain;" />`)}

                    <div style="margin-top: 1.5rem; background: #fef9c3; border: 1px solid #fde68a; border-radius: 8px; padding: 1rem 1.25rem;">
                        <strong style="color: #92400e;">⚠️ Regra:</strong>
                        <span style="color: #78350f; font-size: 0.9rem;"> Evite substituir o logo do Manager por assinaturas institucionais genéricas nas telas do produto. Use filtros apenas para sombra, não para recolorir a marca.</span>
                    </div>
                </section>

                <!-- BORDAS -->
                <section id="borders" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">border_outer</span> Utilidades: Bordas</h2>
                    <p>O arredondamento é fundamental para suavizar a interface corporativa.</p>
                    
                    <table class="ds-table">
                        <thead>
                            <tr>
                                <th>Token</th>
                                <th>Valor</th>
                                <th>Uso</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><code>--radius-sm</code></td>
                                <td><code>4px</code></td>
                                <td>Checkboxes, pequenos inputs.</td>
                            </tr>
                            <tr>
                                <td><code>--radius-md</code></td>
                                <td><code>8px</code></td>
                                <td>Cards padrão, botões.</td>
                            </tr>
                            <tr>
                                <td><code>--radius-lg</code></td>
                                <td><code>12px</code></td>
                                <td>Modais, containers principais.</td>
                            </tr>
                            <tr>
                                <td><code>--radius-xl</code></td>
                                <td><code>20px</code></td>
                                <td>Dashboard Cards (Figma style).</td>
                            </tr>
                        </tbody>
                    </table>
                </section>

                <!-- GLOW BORDERS -->
                <section id="glow-borders" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">auto_awesome</span> Efeito: Premium Glowing Borders</h2>
                    <p>O efeito de borda dos cards de módulos é composto por três camadas sobrepostas que criam profundidade e uma estética tecnológica robusta.</p>
                    
                    <div class="ds-example" style="background: #000814; padding: 4rem;">
                        <div style="
                            width: 240px; height: 160px; 
                            background: rgba(255,255,255,0.03); 
                            border-radius: 12px;
                            position: relative;
                            display: flex; align-items: center; justify-content: center;
                            box-shadow: 0 0 0 1px rgba(200, 0, 0, 0.4), 0 0 25px rgba(200, 0, 0, 0.2);
                            cursor: pointer;
                        ">
                            <!-- Borda Gradiente (Simulando ::before) -->
                            <div style="position: absolute; inset: -1px; border-radius: 12px; padding: 1px; background: linear-gradient(135deg, #c80000, #14146e); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; z-index: 2;"></div>
                            <!-- Linha de Topo (Simulando ::after) -->
                            <div style="position: absolute; top: 0; left: 15%; right: 15%; height: 2px; background: linear-gradient(90deg, transparent, #c80000, transparent); z-index: 3;"></div>
                            
                            <span style="color: white; font-weight: 800; font-size: 0.75rem; letter-spacing: 0.1em;">MODULE PREVIEW</span>
                        </div>
                    </div>

                    <table class="ds-table">
                        <thead><tr><th>Camada</th><th>CSS Selector</th><th>Função</th></tr></thead>
                        <tbody>
                            <tr><td>Fundo & Base</td><td><code>.launch-card</code></td><td>Define o Glassmorphism principal e a sombra externa base em vermelho institucional.</td></tr>
                            <tr><td>Borda Gradiente</td><td><code>::before</code></td><td>Borda externa de 1px a 2px (hover) com gradiente Sistec e <code>mask-composite</code>.</td></tr>
                            <tr><td>Top Highlight</td><td><code>::after</code></td><td>Brilho horizontal no topo para simular iluminação direcional.</td></tr>
                        </tbody>
                    </table>

                    ${renderCodeBlock(`.launch-card {
  position: relative;
  background: var(--card-bg);
  box-shadow: 0 0 0 1px rgba(200, 0, 0, 0.18), 0 0 15px rgba(200, 0, 0, 0.1);
}

.launch-card::before {
  content: ''; position: absolute; inset: 0;
  padding: 1px;
  background: linear-gradient(160deg, #c80000, #14146e);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}`)}
                </section>

                <!-- ENTRY FLOW DARK -->
                <section id="entry-flow" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">sensor_door</span> Fluxo: Entrada Dark Permanente</h2>
                    <p>Para manter uma identidade visual robusta e tecnológica, as telas de <strong>Boot Splash</strong> e <strong>Login</strong> são forçadas para o Dark Mode, independente da preferência global de tema.</p>
                    
                    <div style="margin: 1.5rem 0; padding: 1.5rem; background: rgba(56, 189, 248, 0.1); border-left: 4px solid #38bdf8; border-radius: 4px;">
                        <ul style="margin: 0; padding-left: 1.2rem; color: #38bdf8; font-size: 0.9rem;">
                            <li><strong>Boot Splash:</strong> Fundo Dark Navy, tipografia branca.</li>
                            <li><strong>Login Overlay:</strong> Glassmorphism escuro forçado (<code>rgba(0, 24, 56, 0.4)</code>).</li>
                            <li><strong>Transição:</strong> O tema do usuário (Light ou Dark) só é aplicado após a autenticação bem-sucedida.</li>
                        </ul>
                    </div>
                </section>

                <!-- EFFECT GLASS -->
                <section id="glass" class="ds-section">
                    <h2 class="ds-h2"><span class="material-symbols-outlined">blur_on</span> Efeito Glassmorphism</h2>
                    <p>A textura de "vidro jateado" é obtida através de uma combinação de cores semi-transparentes e filtros de desfoque.</p>
                    
                    <div class="ds-example" style="background: url('bg_frigo_sistec.webp') center/cover; padding: 4rem;">
                        <div style="background: rgba(20, 17, 50, 0.4); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 2rem; color: white; width: 300px;">
                            <h4 style="margin:0">Glass Card</h4>
                            <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.7;">Blur(24px) + saturate(130%)</p>
                        </div>
                    </div>
                    ${renderCodeBlock(`.glass-card {\n  background: rgba(20, 17, 50, 0.4);\n  backdrop-filter: blur(24px) saturate(130%);\n  border: 1px solid rgba(255,255,255,0.1);\n}`)}
                </section>

                <footer style="margin-top: 8rem; opacity: 0.5; font-size: 0.75rem; color: #6c757d;">
                    Design System v1.5 - Atualizado em Abril de 2026: Institutional Red, Glow Borders, Dark Entry Flow.
                </footer>
            </main>
        </div>
    `;
};

export const initDesignSystem = (onBack) => {
    const backBtn = document.getElementById('ds-back');
    if (backBtn) backBtn.addEventListener('click', onBack);

    // Theme toggle handling
    const container = document.querySelector('.ds-container');
    const themeBtn = document.getElementById('ds-theme-toggle');
    const themeIcon = themeBtn?.querySelector('.theme-icon');

    themeBtn?.addEventListener('click', () => {
        const isNowDark = container.classList.toggle('dark-mode');
        localStorage.setItem('sistec-theme', isNowDark ? 'dark' : 'light');
        if (themeIcon) themeIcon.textContent = isNowDark ? 'light_mode' : 'dark_mode';
    });

    // Sidebar navigation active state handling
    const main = document.querySelector('.ds-main');
    const sections = document.querySelectorAll('.ds-section');
    const navLinks = document.querySelectorAll('.ds-nav-link');

    main.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (main.scrollTop >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-id') === current) {
                link.classList.add('active');
            }
        });
    });

    // Handle clicks on nav links for smooth scroll inside the main container
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('data-id');
            if (!id) return;
            e.preventDefault();
            const target = document.getElementById(id);
            if (target) {
                main.scrollTo({
                    top: target.offsetTop - 40,
                    behavior: 'smooth'
                });
            }
        });
    });
};
