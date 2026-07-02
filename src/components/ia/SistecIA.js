import { SidebarIA } from './SidebarIA.js';
import { PromptView } from './PromptView.js';
import { ChatLog } from './ChatLog.js';
import { AnalysisView } from './AnalysisView.js';

export const SistecIA = (onBack, context = {}) => {
    // Força o Dark Mode para o protótipo da IA
    document.documentElement.setAttribute('data-theme', 'dark');

    // Dados Mockados para o Protótipo
    const history = [
        { id: 1, title: 'CLIENTES_VENDEDOR', date: '18/03/2026' },
        { id: 2, title: 'VENDAS 90 DIAS', date: '18/03/2026 11:08' },
        { id: 3, title: 'CONSULTA_JAN_2025', date: '17/03/2026 22:39' },
    ];

    let messages = [];
    let activeTab = 'Consulta'; // 'Consulta' | 'Analise'
    let selectedAnalysisId = null;
    let isAnalyzing = false;
    let isTyping = false;

    const overlay = document.createElement('div');
    overlay.className = 'ia-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); z-index: 9999; display: flex; justify-content: flex-end; animation: modFadeIn 0.3s ease;';

    const container = document.createElement('div');
    container.className = 'ia-layout';
    container.style.cssText = 'width: 850px; max-width: 95vw; height: 100%; display: flex; box-shadow: -10px 0 40px rgba(0,0,0,0.5); transform: translateX(100%); transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);';
    
    // Anima a entrada
    requestAnimationFrame(() => {
        container.style.transform = 'translateX(0)';
    });

    const render = () => {
        container.innerHTML = `
            ${SidebarIA(history, activeTab === 'Analise' ? selectedAnalysisId : null)}
            <div class="ia-main-area">
                <div class="ia-top-tabs">
                    
                    <div class="ia-tab ${activeTab === 'Consulta' ? 'active' : ''}" data-tab="Consulta" style="${activeTab === 'Consulta' ? 'color: var(--accent); border-bottom: 2px solid var(--accent);' : ''}">Consulta</div>
                    <div class="ia-tab ${activeTab === 'Analise' ? 'active' : ''}" data-tab="Analise" style="${activeTab === 'Analise' ? 'color: var(--accent); border-bottom: 2px solid var(--accent);' : ''}">Análise IA</div>
                    
                    <div style="flex: 1"></div>
                    
                    <button id="btn-ia-back" style="
                        background: rgba(255,255,255,0.05); 
                        border: 1px solid rgba(255,255,255,0.1); 
                        border-left: 2px solid rgba(200,0,0,0.5);
                        color: #ffffff; 
                        cursor: pointer; 
                        padding: 0.5rem 1rem; 
                        border-radius: 8px; 
                        align-self: center; 
                        transition: all 0.2s; 
                        font-size: 0.8rem;
                        font-weight: 500;
                        display: flex;
                        align-items: center;
                        gap: 0.5rem;
                    ">
                        <span class="material-symbols-outlined" style="font-size: 1.1rem;">arrow_back</span>
                        Retornar ao ERP
                    </button>
                </div>
                
                <div id="ia-content-area" style="flex: 1; display: flex; flex-direction: column; overflow: hidden; position: relative;">
                    ${activeTab === 'Consulta'
                ? ((messages.length === 0 && !isTyping) ? PromptView(context) : ChatLog(messages, isTyping))
                : AnalysisView(selectedAnalysisId, isAnalyzing)
            }
                </div>

                ${activeTab === 'Consulta' ? `
                <div class="ia-prompt-container">
                    <div class="ia-input-wrapper">
                        <span class="material-symbols-outlined" style="padding: 0 0.5rem; cursor: pointer; color: var(--text-secondary); font-size: 1.2rem;">attach_file</span>
                        <input type="text" id="ia-prompt-input" class="ia-input" placeholder="Digite sua consulta aqui..." autocomplete="off" />
                        <button class="ia-btn-send" id="ia-btn-send">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                            </svg>
                        </button>
                    </div>
                    
                    <div class="ia-footer" style="max-width: 800px; width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; text-align: center;">
                        <div class="ia-actions" style="justify-content: center; width: 100%; gap: 1.5rem; ${messages.length === 0 ? 'opacity: 0.3; pointer-events: none;' : 'opacity: 1;'}">
                            <span style="opacity: 1; font-weight: 600; color: var(--text-main);">IA ativa: Gemini 3.0 Pro</span>
                            <span style="display: inline-flex; align-items: center; gap: 0.25rem;"><span class="material-symbols-outlined" style="font-size: 1.1rem;">picture_as_pdf</span> Gerar Relatório PDF</span>
                            <span style="display: inline-flex; align-items: center; gap: 0.25rem;"><span class="material-symbols-outlined" style="font-size: 1.1rem;">table_view</span> Exportar para Excel</span>
                        </div>
                        <div style="opacity: 0.6; font-size: 0.70rem;">O Gemini é uma IA e pode cometer erros. Verifique informações importantes.</div>
                    </div>
                </div>
                ` : ''}
            </div>
        `;

        // Anexa os eventos na próxima renderização de frame (Vanilla JS simple binding)
        setTimeout(() => {
            const input = container.querySelector('#ia-prompt-input');
            const btnSend = container.querySelector('#ia-btn-send');
            const btnNewQuery = container.querySelector('#btn-new-query');
            const btnBack = container.querySelector('#btn-ia-back');
            const btnAnalysisClose = container.querySelector('#btn-analysis-close');
            const historySearch = container.querySelector('#ia-history-search');
            const chips = container.querySelectorAll('.ia-chip');
            const tabs = container.querySelectorAll('.ia-tab');
            const analysisItems = container.querySelectorAll('.ia-report-item');

            // Tabs change
            if (tabs) {
                tabs.forEach(tab => tab.addEventListener('click', () => {
                    activeTab = tab.getAttribute('data-tab');
                    render();
                }));
            }

            // Analysis Items Change
            if (analysisItems) {
                analysisItems.forEach(item => item.addEventListener('click', () => {
                    selectedAnalysisId = parseInt(item.getAttribute('data-id'));
                    isAnalyzing = false;
                    render();
                }));
            }

            // Start Analysis interaction
            const btnStartAnalysis = container.querySelector('#btn-start-analysis');
            if (btnStartAnalysis) {
                btnStartAnalysis.addEventListener('click', () => {
                    btnStartAnalysis.innerHTML = '<span class="material-symbols-outlined" style="font-size: 1.2rem; animation: rotate 2s infinite linear;">sync</span> Processando...';
                    btnStartAnalysis.style.opacity = '0.8';
                    btnStartAnalysis.style.pointerEvents = 'none';
                    
                    setTimeout(() => {
                        isAnalyzing = true;
                        render();
                    }, 1200); // UI delay feedback
                });
            }

            // Export PDF interaction
            const btnPdf = container.querySelector('#btn-analysis-pdf');
            if (btnPdf) {
                btnPdf.addEventListener('click', () => {
                    const originalHTML = btnPdf.innerHTML;
                    btnPdf.innerHTML = '<span class="material-symbols-outlined" style="font-size: 1.1rem; animation: rotate 2s infinite linear;">sync</span> GERANDO...';
                    btnPdf.style.opacity = '0.7';
                    btnPdf.style.pointerEvents = 'none';
                    
                    setTimeout(() => {
                        btnPdf.innerHTML = '<span class="material-symbols-outlined" style="font-size: 1.1rem;">check</span> CONCLUÍDO';
                        btnPdf.style.background = '#4ade80';
                        btnPdf.style.opacity = '1';
                        
                        setTimeout(() => {
                            btnPdf.innerHTML = originalHTML;
                            btnPdf.style.background = 'var(--primary)';
                            btnPdf.style.pointerEvents = 'all';
                        }, 2000);
                    }, 1500);
                });
            }

            const sendMessage = (text) => {
                if (!text || !text.trim() || isTyping) return;
                messages.push({ role: 'user', content: text });
                isTyping = true;

                // Limpa input
                if (input) input.value = '';
                render();

                // Simula processamento da IA
                setTimeout(() => {
                    messages.push({
                        role: 'assistant',
                        content: 'Analisando sua consulta sobre os dados da Sistec. Localizei as informações solicitadas no banco de dados de vendas:',
                        table: [
                            { client: 'Cliente Premium A', val: '2.921.632,00' },
                            { client: 'Cliente Premium B', val: '1.256.686,00' },
                            { client: 'Cliente Premium C', val: '950.646,00' },
                            { client: 'Cliente Premium D', val: '861.354,50' },
                            { client: 'Cliente Premium E', val: '464.123,00' }
                        ],
                        actions: ['Ver detalhes por região', 'Exportar para Excel', 'Comparar com 2024']
                    });
                    isTyping = false;
                    render(); // Re-renderiza components com os novos dados
                }, 1800);
            };

            if (btnSend) btnSend.addEventListener('click', () => sendMessage(input.value));

            if (input) input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendMessage(input.value);
            });

            if (btnNewQuery) btnNewQuery.addEventListener('click', () => {
                messages = [];
                activeTab = 'Consulta';
                selectedAnalysisId = null;
                render();
            });

            if (chips) chips.forEach(chip => {
                chip.addEventListener('click', () => sendMessage(chip.querySelector('.chip-text').innerText.trim()));
            });

            if (btnBack) btnBack.addEventListener('click', () => {
                // Anima saída e remove
                container.style.transform = 'translateX(100%)';
                overlay.style.opacity = '0';
                setTimeout(() => {
                    document.documentElement.removeAttribute('data-theme');
                    overlay.remove();
                    if (onBack) onBack();
                }, 400);
            });

            // Fecha a análise ativa (botão X do top bar)
            if (btnAnalysisClose) btnAnalysisClose.addEventListener('click', () => {
                selectedAnalysisId = null;
                isAnalyzing = false;
                render();
            });

            // Filtro de busca no histórico da sidebar
            if (historySearch) {
                historySearch.addEventListener('input', () => {
                    const term = historySearch.value.toLowerCase();
                    const items = container.querySelectorAll('.ia-history-item');
                    items.forEach(item => {
                        const title = item.querySelector('strong').textContent.toLowerCase();
                        item.style.display = title.includes(term) ? '' : 'none';
                    });
                });
            }

            if (input) input.focus();

        }, 0);
    };

    render();

    const app = document.getElementById('app');
    overlay.appendChild(container);
    app.appendChild(overlay);
    
    // Fecha clicando fora
    overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) {
            const btnBack = container.querySelector('#btn-ia-back');
            if(btnBack) btnBack.click();
        }
    });
};
