export const AnalysisView = (selectedReportId, isAnalyzing) => {
    const recentReports = [
        { id: 1, title: 'Vendas Janeiro 2025', date: '17/03/2026 22:39', status: 'Analisado' },
        { id: 2, title: 'Estoque Produtos', date: '18/03/2026 11:08', status: '' },
        { id: 3, title: 'Inadimplência 90 dias', date: '18/03/2026 11:07', status: 'Analisado' }
    ];

    const renderSidebar = () => `
        <div class="ia-analysis-sidebar" style="width: 280px; border-right: 1px solid var(--surface-container-highest); display: flex; flex-direction: column; overflow-y: auto; background: rgba(255,255,255,0.02);">
            <div style="padding: 1.5rem;">
                <h3 style="margin-bottom: 0.5rem; font-size: 1.1rem; font-weight: 700;">Análise de Relatórios</h3>
                <p style="color: var(--text-secondary); font-size: 0.8rem; margin-bottom: 1.5rem;">Selecione um relatório para diagnóstico por IA</p>
                
                <div class="ia-upload-box" style="border: 2px dashed var(--surface-container-highest); border-radius: var(--radius-lg); padding: 2rem 1.5rem; text-align: center; cursor: pointer; transition: all 0.2s; background: rgba(255,255,255,0.03);"
                     onmouseover="this.style.borderColor='var(--accent)'; this.style.background='rgba(200, 0, 0, 0.05)'"
                     onmouseout="this.style.borderColor='var(--surface-container-highest)'; this.style.background='rgba(255,255,255,0.03)'">
                    <div class="material-symbols-outlined" style="font-size: 2.2rem; margin-bottom: 0.75rem; color: var(--accent);">upload_file</div>
                    <div style="font-weight: 600; font-size: 0.85rem; color: var(--text-main);">Carregar arquivo</div>
                    <div style="color: var(--text-secondary); font-size: 0.70rem; margin-top: 0.4rem;">Excel, PDF ou CSV</div>
                </div>
            </div>
            
            <div style="padding: 0 1.5rem;">
                <h4 style="font-size: 0.70rem; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 1.25rem; letter-spacing: 0.1em; font-weight: 700;">RECENTES</h4>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    ${recentReports.map(rep => `
                        <div class="ia-report-item ${selectedReportId === rep.id ? 'active' : ''}" data-id="${rep.id}" 
                             style="padding: 1rem; border-radius: 12px; cursor: pointer; border: 1px solid ${selectedReportId === rep.id ? 'var(--accent)' : 'var(--surface-container-highest)'}; 
                             background-color: ${selectedReportId === rep.id ? 'rgba(200, 0, 0, 0.15)' : 'transparent'}; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);">
                            <div style="display: flex; gap: 0.75rem; align-items: flex-start;">
                                <div class="material-symbols-outlined" style="color: ${selectedReportId === rep.id ? 'var(--accent)' : 'var(--text-secondary)'}; font-size: 1.3rem;">description</div>
                                <div style="flex: 1; min-width: 0;">
                                    <div style="font-weight: 600; font-size: 0.85rem; margin-bottom: 0.25rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: ${selectedReportId === rep.id ? 'var(--text-main)' : 'var(--text-med)'}">${rep.title}</div>
                                    <div style="font-size: 0.70rem; color: var(--text-secondary); display: flex; justify-content: space-between;">
                                        <span>${rep.date.split(' ')[0]}</span>
                                        ${rep.status ? `<span style="color: #4ade80;">✓ ${rep.status}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div style="flex: 1;"></div>
            ${selectedReportId ? `
            <div style="padding: 1.5rem;">
                <button id="btn-start-analysis" style="width: 100%; border: none; background: linear-gradient(135deg, #14146e, #1a1a8c); color: #fff; padding: 1rem; border-radius: 12px; font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: all 0.3s; box-shadow: 0 8px 16px rgba(20, 20, 110, 0.3); display: flex; align-items: center; justify-content: center; gap: 0.5rem;"
                        onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 12px 20px rgba(20, 20, 110, 0.4)'"
                        onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 16px rgba(20, 20, 110, 0.3)'">
                    <span class="material-symbols-outlined" style="font-size: 1.2rem;">psychology</span>
                    Analisar com IA
                </button>
            </div>
            ` : ''}
        </div>
    `;

    const renderEmptyState = () => `
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; animation: fadeIn 0.6s ease-out;">
            <div style="width: 100px; height: 100px; border-radius: 50%; background-color: rgba(200, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; margin-bottom: 2rem; color: var(--accent); box-shadow: 0 0 40px rgba(200, 0, 0, 0.1); border: 1px solid rgba(200, 0, 0, 0.2);">
                <span class="material-symbols-outlined" style="font-size: 3rem; animation: float 3s infinite ease-in-out;">analytics</span>
            </div>
            <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.75rem; letter-spacing: -0.02em;">${selectedReportId ? 'Relatório Pronto' : 'Inteligência de Dados'}</h2>
            <p style="color: var(--text-secondary); text-align: center; max-width: 420px; font-size: 0.9rem; line-height: 1.6;">${selectedReportId ? 'Clique no botão <strong>Analisar com IA</strong> para iniciar o diagnóstico avançado deste relatório.' : 'Selecione um dos relatórios recentes para que a IA da Sistec possa gerar insights estratégicos para o seu negócio.'}</p>
        </div>
    `;

    const selectedReport = recentReports.find(r => r.id === selectedReportId);

    const renderActiveReport = () => `
        <div style="flex: 1; display: flex; flex-direction: column; overflow: hidden; animation: fadeIn 0.4s ease-out;">
            <div style="display: flex; align-items: center; gap: 1rem; padding: 1.25rem 2rem; background: rgba(255,255,255,0.03); border-bottom: 1px solid var(--surface-container-highest); flex-shrink: 0; backdrop-filter: blur(10px);">
                <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(200, 0, 0, 0.2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1px solid rgba(200, 0, 0, 0.3);">
                    <span class="material-symbols-outlined" style="font-size: 1.4rem; color: var(--accent);">description</span>
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 700; font-size: 1rem; letter-spacing: -0.01em;">Análise: ${selectedReport ? selectedReport.title : ''}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 500;">Diagnóstico gerado pela Sistec IA v3.2</div>
                </div>
                <div style="display: flex; gap: 0.75rem;">
                    <button id="btn-analysis-pdf" class="btn-export" style="display: inline-flex; align-items: center; gap: 0.5rem; background: linear-gradient(135deg, #14146e, #1a1a8c); color: #fff; border: none; padding: 0.6rem 1.25rem; border-radius: 8px; font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(20, 20, 110, 0.2);">
                        <span class="material-symbols-outlined" style="font-size: 1.1rem;">download</span> PDF
                    </button>
                    <button id="btn-analysis-close" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--text-secondary); cursor: pointer; width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; transition: all 0.2s;"
                            onmouseover="this.style.color='var(--text-main)'; this.style.background='rgba(255,255,255,0.1)'"
                            onmouseout="this.style.color='var(--text-secondary)'; this.style.background='rgba(255,255,255,0.05)'">
                        <span class="material-symbols-outlined" style="font-size: 1.3rem;">close</span>
                    </button>
                </div>
            </div>
            
            <div style="flex: 1; overflow-y: auto; padding: 3rem 4rem; scroll-behavior: smooth;">
                <div style="max-width: 1000px; margin: 0 auto;">
                    <!-- EXECUTIVO -->
                    <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 20px; padding: 2rem; margin-bottom: 2rem; animation: slideUp 0.5s ease-out forwards; box-shadow: var(--shadow-ambient);">
                        <h3 style="font-size: 1.1rem; margin-bottom: 1.25rem; font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 0.75rem;">
                             <span class="material-symbols-outlined" style="color: var(--accent);">summarize</span> Resumo Executivo
                        </h3>
                        <p style="color: var(--text-med); font-size: 0.9rem; line-height: 1.7; margin-bottom: 1rem;">Olá, Toninho! Analisei os dados de vendas referentes a janeiro de 2025 e preparei um diagnóstico estratégico para auxiliar na sua tomada de decisão.</p>
                        <p style="color: var(--text-med); font-size: 0.9rem; line-height: 1.7;">Temos um cenário de alta concentração em poucos clientes, o que demonstra uma base sólida no topo, mas também uma oportunidade de expansão nos clientes de médio porte.</p>
                    </div>

                    <!-- STATS -->
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
                        <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 16px; padding: 1.5rem; animation: slideUp 0.6s ease-out forwards; opacity: 0;">
                            <div class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem; margin-bottom: 1rem;">inventory_2</div>
                            <div style="color: var(--text-secondary); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Volume Total</div>
                            <div style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">1.9M</div>
                            <div style="font-size: 0.7rem; color: #4ade80; font-weight: 600; margin-top: 0.25rem;">+12.4% vs dez/24</div>
                        </div>
                        <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 16px; padding: 1.5rem; animation: slideUp 0.7s ease-out forwards; opacity: 0;">
                            <div class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem; margin-bottom: 1rem;">attach_money</div>
                            <div style="color: var(--text-secondary); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Faturamento</div>
                            <div style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">R$ 8.54M</div>
                            <div style="font-size: 0.7rem; color: #4ade80; font-weight: 600; margin-top: 0.25rem;">+8.2% vs dez/24</div>
                        </div>
                        <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 16px; padding: 1.5rem; animation: slideUp 0.8s ease-out forwards; opacity: 0;">
                            <div class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem; margin-bottom: 1rem;">groups</div>
                            <div style="color: var(--text-secondary); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Concentração</div>
                            <div style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">65.4%</div>
                            <div style="font-size: 0.7rem; color: #f87171; font-weight: 600; margin-top: 0.25rem;">Risco moderado</div>
                        </div>
                        <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 16px; padding: 1.5rem; animation: slideUp 0.9s ease-out forwards; opacity: 0;">
                            <div class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem; margin-bottom: 1rem;">trending_up</div>
                            <div style="color: var(--text-secondary); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Profitabilidade</div>
                            <div style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">22.8%</div>
                            <div style="font-size: 0.7rem; color: #4ade80; font-weight: 600; margin-top: 0.25rem;">Acima da meta</div>
                        </div>
                    </div>

                    <!-- TABELA -->
                    <div style="background-color: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: 20px; padding: 2rem; margin-bottom: 2rem; animation: slideUp 1s ease-out forwards; opacity: 0;">
                        <h3 style="font-size: 1rem; margin-bottom: 1.5rem; font-weight: 700; display: flex; align-items: center; gap: 0.75rem;">
                            <span class="material-symbols-outlined" style="color: var(--accent);">leaderboard</span> Ranking de Clientes (Valor Líquido)
                        </h3>
                        
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid var(--surface-container-highest); color: var(--text-secondary);">
                                    <th style="padding: 1rem; font-weight: 700; text-transform: uppercase; font-size: 0.7rem;">Pos.</th>
                                    <th style="padding: 1rem; font-weight: 700; text-transform: uppercase; font-size: 0.7rem;">Cliente</th>
                                    <th style="padding: 1rem; font-weight: 700; text-transform: uppercase; font-size: 0.7rem;">Valor (R$)</th>
                                    <th style="padding: 1rem; font-weight: 700; text-transform: uppercase; font-size: 0.7rem; width: 200px;">Share</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid var(--surface-container-highest);">
                                    <td style="padding: 1.25rem 1rem; font-weight: 800; color: var(--accent);">01</td>
                                    <td style="padding: 1.25rem 1rem; font-weight: 600;">Cliente Premium A</td>
                                    <td style="padding: 1.25rem 1rem;">2.921.632,00</td>
                                    <td style="padding: 1.25rem 1rem;">
                                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                                            <div style="flex: 1; height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden;">
                                                <div style="width: 34.2%; height: 100%; background: var(--accent); border-radius: 4px;"></div>
                                            </div>
                                            <span style="font-size: 0.75rem; font-weight: 700;">34.2%</span>
                                        </div>
                                    </td>
                                </tr>
                                <tr style="border-bottom: 1px solid var(--surface-container-highest);">
                                    <td style="padding: 1.25rem 1rem; font-weight: 800; color: var(--text-muted);">02</td>
                                    <td style="padding: 1.25rem 1rem; font-weight: 600;">Cliente Premium B</td>
                                    <td style="padding: 1.25rem 1rem;">1.256.686,00</td>
                                    <td style="padding: 1.25rem 1rem;">
                                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                                            <div style="flex: 1; height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden;">
                                                <div style="width: 14.7%; height: 100%; background: var(--accent); border-radius: 4px;"></div>
                                            </div>
                                            <span style="font-size: 0.75rem; font-weight: 700;">14.7%</span>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 1.25rem 1rem; font-weight: 800; color: var(--text-muted);">03</td>
                                    <td style="padding: 1.25rem 1rem; font-weight: 600;">Cliente Premium C</td>
                                    <td style="padding: 1.25rem 1rem;">950.646,00</td>
                                    <td style="padding: 1.25rem 1rem;">
                                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                                            <div style="flex: 1; height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden;">
                                                <div style="width: 11.1%; height: 100%; background: var(--accent); border-radius: 4px;"></div>
                                            </div>
                                            <span style="font-size: 0.75rem; font-weight: 700;">11.1%</span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- INSIGHTS -->
                    <div style="background-color: rgba(200, 0, 0, 0.1); border: 1px solid rgba(200, 0, 0, 0.3); border-radius: 20px; padding: 2rem; display: flex; gap: 1.5rem; align-items: flex-start; animation: slideUp 1.1s ease-out forwards; opacity: 0;">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 8px 16px rgba(200, 0, 0, 0.4);">
                            <span class="material-symbols-outlined" style="font-size: 1.8rem; color: #fff; animation: pulse 2s infinite;">lightbulb</span>
                        </div>
                        <div>
                            <h4 style="font-size: 1rem; margin-bottom: 0.75rem; font-weight: 700; color: var(--text-main);">Insights Estratégicos</h4>
                            <ul style="color: var(--text-med); font-size: 0.9rem; line-height: 1.8; padding-left: 1.25rem; margin: 0;">
                                <li>Considere programas de fidelização para os clientes do topo, garantindo a retenção dessa base estratégica.</li>
                                <li>Explore oportunidades de expansão nos clientes de médio porte (posições 6-10), que têm potencial de crescimento.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <style>
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            @keyframes pulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.1); opacity: 0.8; }
                100% { transform: scale(1); opacity: 1; }
            }
            </style>
        </div>
    `;

    return `
        <div style="display: flex; height: 100%; width: 100%; background: var(--surface);">
            ${renderSidebar()}
            <div id="analysis-main-content" style="flex: 1; display: flex; flex-direction: column;">
                ${(selectedReportId && isAnalyzing) ? renderActiveReport() : renderEmptyState()}
            </div>
        </div>
    `;
};
