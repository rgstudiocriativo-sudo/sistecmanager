// ============================================================
//  Financeiro.js — Módulo Financeiro (CONPAG) · Design Moderno
//  Lista e detalhes de Contas a Pagar
// ============================================================
import { ModuleShell } from '../ModuleShell.js';

export const Financeiro = (onExit) => {
    ModuleShell({
        moduleId: 'CONPAG',
        moduleName: 'Financeiro',
        moduleCode: 'CONPAG',
        avatarSrc: 'avatar_financeiro.png',
        avatarName: 'Ricardo — IA Financeiro',
        avatarRole: 'Gestor Financeiro',
        accentColor: '#10b981', // Emerald green
        menuItems: ['Dashboard', 'Contas a Pagar', 'Contas a Receber', 'Bancos', 'Fluxo de Caixa', 'Conciliação', 'Relatórios', 'Configurações'],
        onExit,
        renderContent: (container) => renderContasPagar(container)
    });
};

function renderContasPagar(container) {
    container.innerHTML = `
        <style>
            .pg {
                --finance-card-bg: rgba(20, 26, 108, 0.7);
                --finance-card-bg-soft: rgba(20, 26, 108, 0.52);
                --finance-card-bg-hover: rgba(24, 32, 120, 0.82);
                --finance-card-line: linear-gradient(160deg, rgba(200, 0, 0, 0.48) 0%, rgba(96, 165, 250, 0.34) 52%, rgba(200, 0, 0, 0.16) 100%);
                --finance-card-line-hover: linear-gradient(160deg, rgba(255, 0, 0, 0.58) 0%, rgba(96, 165, 250, 0.5) 50%, rgba(200, 0, 0, 0.42) 100%);
                max-width: 1600px; width: 100%; margin: 0 auto; padding-bottom: 3rem;
            }
            .pg-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
            .pg-head-left { display: flex; align-items: center; gap: 0.75rem; }
            .pg-head-left .material-symbols-outlined { font-size: 1.6rem; color: #34d399; }
            .pg-head h1 { font-size: 1.35rem; font-weight: 800; letter-spacing: -0.02em; }
            .pg-head-sub { font-size: 0.72rem; color: rgba(255,255,255,0.35); margin-top: 0.15rem; }
            .pg-head-actions { display: flex; gap: 0.5rem; }
            
            .btn { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.5rem 1.1rem; border-radius: 8px; border: none; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.15s; font-family: inherit; }
            .btn .material-symbols-outlined { font-size: 1.05rem; }
            .btn-fill { background: linear-gradient(135deg,#10b981,#34d399); color: #fff; box-shadow: 0 4px 14px rgba(16,185,129,0.25); }
            .btn-fill:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(16,185,129,0.35); }
            .btn-out { background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.6); }
            .btn-out:hover { background: rgba(255,255,255,0.1); color: #fff; }
            
            .card { background: var(--finance-card-bg); border: 1px solid rgba(96,165,250,0.12); border-radius: 14px; padding: 1.25rem 1.5rem; margin-bottom: 1rem; box-shadow: 0 18px 40px rgba(0,0,0,0.22); position: relative; overflow: hidden; isolation: isolate; }
            .card::before, .stat-box::before {
                content: '';
                position: absolute;
                inset: 0;
                border-radius: inherit;
                padding: 1px;
                background: var(--finance-card-line);
                -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                -webkit-mask-composite: xor;
                mask-composite: exclude;
                pointer-events: none;
                transition: background 0.15s;
            }
            .card:hover::before, .stat-box:hover::before { background: var(--finance-card-line-hover); }
            .card-title { font-size: 0.68rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: rgba(255,255,255,0.25); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
            
            /* Stats Grid */
            .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
            .stat-box { background: var(--finance-card-bg); border: 1px solid rgba(96,165,250,0.12); border-radius: 12px; padding: 1rem; display: flex; flex-direction: column; gap: 0.3rem; box-shadow: inset 0 1px 0 rgba(147,197,253,0.06); position: relative; overflow: hidden; isolation: isolate; }
            .stat-box-title { font-size: 0.65rem; font-weight: 700; color: rgba(255,255,255,0.4); text-transform: uppercase; }
            .stat-box-value { font-size: 1.4rem; font-weight: 800; color: #fff; display: flex; align-items: baseline; gap: 0.2rem; }
            .stat-box-value small { font-size: 0.8rem; color: rgba(255,255,255,0.4); font-weight: 600; }
            .stat-box-trend { font-size: 0.7rem; font-weight: 600; display: flex; align-items: center; gap: 0.2rem; margin-top: 0.2rem; }
            .trend-up { color: #f87171; } /* More to pay -> bad */
            .trend-down { color: #34d399; } /* Less to pay -> good */

            /* Table Styles */
            .table-wrap { width: 100%; overflow-x: auto; }
            table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 0.8rem; }
            th { text-align: left; padding: 0.75rem 1rem; font-weight: 700; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.04em; color: rgba(255,255,255,0.3); border-bottom: 1px solid rgba(255,255,255,0.08); }
            td { padding: 0.85rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.04); color: rgba(255,255,255,0.8); }
            tbody tr:nth-child(odd) td { background: rgba(255,255,255,0.03); }
            tbody tr:nth-child(even) td { background: rgba(96,165,250,0.085); }
            tr:hover td { background: rgba(96,165,250,0.12); }
            tr:last-child td { border-bottom: none; }
            
            .td-strong { font-weight: 700; color: #fff; }
            .td-money { font-family: 'Courier New', monospace; font-weight: 600; letter-spacing: -0.02em; }
            .td-icon { display: flex; align-items: center; gap: 0.5rem; }
            
            .badge { display: inline-flex; align-items: center; justify-content: center; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.65rem; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
            .badge-pending { background: rgba(245,158,11,0.15); color: #fbbf24; }
            .badge-paid { background: rgba(16,185,129,0.15); color: #34d399; }
            .badge-late { background: rgba(239,68,68,0.15); color: #f87171; }

            /* Actions Cell */
            .td-actions { display: flex; gap: 0.3rem; }
            .btn-icon { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.05); border: none; color: rgba(255,255,255,0.5); cursor: pointer; transition: all 0.15s; }
            .btn-icon:hover { background: rgba(255,255,255,0.15); color: #fff; }
            .btn-icon .material-symbols-outlined { font-size: 1.1rem; }
            .btn-icon-pay:hover { background: rgba(16,185,129,0.2); color: #34d399; }

            /* Light mode overrides */
            .mod-light .card { background: #fff; border-color: #e8ecf0; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
            .mod-light .pg { --finance-card-bg: #fff; --finance-card-bg-soft: #f8fafc; --finance-card-bg-hover: #f8fafc; }
            .mod-light .card::before, .mod-light .stat-box::before { display: none; }
            .mod-light .card-title { color: #94a3b8; }
            .mod-light .stat-box { background: #fff; border-color: #e8ecf0; }
            .mod-light .stat-box-title { color: #64748b; }
            .mod-light .stat-box-value { color: #0f172a; }
            .mod-light .stat-box-value small { color: #64748b; }
            .mod-light th { color: #64748b; border-bottom-color: #e2e8f0; }
            .mod-light td { color: #334155; border-bottom-color: #f1f5f9; }
            .mod-light tbody tr:nth-child(odd) td { background: #ffffff; }
            .mod-light tbody tr:nth-child(even) td { background: #eef4fb; }
            .mod-light tr:hover td { background: #e6eef8; }
            .mod-light .td-strong { color: #0f172a; }
            .mod-light .badge-pending { background: #fffbeb; color: #d97706; }
            .mod-light .badge-paid { background: #ecfdf5; color: #059669; }
            .mod-light .badge-late { background: #fef2f2; color: #dc2626; }
            .mod-light .btn-out { background: #f8fafc; border-color: #e2e8f0; color: #475569; }
            .mod-light .btn-out:hover { background: #e2e8f0; color: #0f172a; }
            .mod-light .btn-icon { background: #f1f5f9; color: #64748b; }
            .mod-light .btn-icon:hover { background: #e2e8f0; color: #0f172a; }
            .mod-light .btn-icon-pay:hover { background: #d1fae5; color: #059669; }
            .mod-light .pg-head h1 { color: #0f172a; }
            .mod-light .pg-head-sub { color: #94a3b8; }
        </style>

        <div class="pg">
            <!-- PAGE HEADER -->
            <div class="pg-head">
                <div class="pg-head-left">
                    <span class="material-symbols-outlined">request_quote</span>
                    <div>
                        <h1>Contas a Pagar</h1>
                        <div class="pg-head-sub">Visão Geral › Lançamentos Pendentes e Pagos</div>
                    </div>
                </div>
                <div class="pg-head-actions">
                    <button class="btn btn-out"><span class="material-symbols-outlined">filter_list</span> Filtrar</button>
                    <button class="btn btn-out"><span class="material-symbols-outlined">download</span> Exportar</button>
                    <button class="btn btn-fill"><span class="material-symbols-outlined">add</span> Novo Lançamento</button>
                </div>
            </div>

            <!-- STATS -->
            <div class="stats">
                <div class="stat-box">
                    <span class="stat-box-title">Total a Pagar (Hoje)</span>
                    <div class="stat-box-value"><small>R$</small> 14.520,00</div>
                    <div class="stat-box-trend trend-down"><span class="material-symbols-outlined" style="font-size:0.9rem;">trending_down</span> 12% vs. ontem</div>
                </div>
                <div class="stat-box">
                    <span class="stat-box-title">Vencidas</span>
                    <div class="stat-box-value" style="color:var(--mod-light ? #dc2626 : #f87171);"><small>R$</small> 2.150,50</div>
                    <div class="stat-box-trend trend-up"><span class="material-symbols-outlined" style="font-size:0.9rem;">warning</span> 3 títulos atrasados</div>
                </div>
                <div class="stat-box">
                    <span class="stat-box-title">Previsão 7 Dias</span>
                    <div class="stat-box-value"><small>R$</small> 45.890,20</div>
                    <div class="stat-box-trend trend-up"><span class="material-symbols-outlined" style="font-size:0.9rem;">trending_up</span> +5% vs. sem. passada</div>
                </div>
                <div class="stat-box">
                    <span class="stat-box-title">Pagos no Mês</span>
                    <div class="stat-box-value" style="color:var(--mod-light ? #059669 : #34d399);"><small>R$</small> 112.400,00</div>
                    <div class="stat-box-trend trend-down"><span class="material-symbols-outlined" style="font-size:0.9rem;">check_circle</span> 85% da meta atingida</div>
                </div>
            </div>

            <!-- TABLE CARD -->
            <div class="card">
                <div class="card-title"><span class="material-symbols-outlined">list_alt</span> Lançamentos Recentes</div>
                
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Status</th>
                                <th>Vencimento</th>
                                <th>Fornecedor</th>
                                <th>Documento</th>
                                <th>Categoria</th>
                                <th>Valor (R$)</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="badge badge-late">Vencido</span></td>
                                <td class="td-strong" style="color:var(--mod-light ? #dc2626 : #f87171);">10/05/2026</td>
                                <td><div class="td-icon"><span class="material-symbols-outlined" style="color:#94a3b8;font-size:1.1rem;">local_shipping</span> TRANSPORTADORA JAMEF</div></td>
                                <td>NFE-44582</td>
                                <td>Fretes e Carretos</td>
                                <td class="td-money">2.150,50</td>
                                <td>
                                    <div class="td-actions">
                                        <button class="btn-icon btn-icon-pay" title="Baixar/Pagar"><span class="material-symbols-outlined">payments</span></button>
                                        <button class="btn-icon" title="Editar"><span class="material-symbols-outlined">edit</span></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="badge badge-pending">Pendente</span></td>
                                <td class="td-strong">15/05/2026</td>
                                <td><div class="td-icon"><span class="material-symbols-outlined" style="color:#94a3b8;font-size:1.1rem;">power</span> ENERGISA S/A</div></td>
                                <td>FAT-052026</td>
                                <td>Energia Elétrica</td>
                                <td class="td-money">8.450,00</td>
                                <td>
                                    <div class="td-actions">
                                        <button class="btn-icon btn-icon-pay" title="Baixar/Pagar"><span class="material-symbols-outlined">payments</span></button>
                                        <button class="btn-icon" title="Editar"><span class="material-symbols-outlined">edit</span></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="badge badge-pending">Pendente</span></td>
                                <td class="td-strong">15/05/2026</td>
                                <td><div class="td-icon"><span class="material-symbols-outlined" style="color:#94a3b8;font-size:1.1rem;">inventory_2</span> EMBALAGENS FLEX LTDA</div></td>
                                <td>NFE-12934</td>
                                <td>Insumos</td>
                                <td class="td-money">6.070,00</td>
                                <td>
                                    <div class="td-actions">
                                        <button class="btn-icon btn-icon-pay" title="Baixar/Pagar"><span class="material-symbols-outlined">payments</span></button>
                                        <button class="btn-icon" title="Editar"><span class="material-symbols-outlined">edit</span></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="badge badge-paid">Pago</span></td>
                                <td class="td-strong">12/05/2026</td>
                                <td><div class="td-icon"><span class="material-symbols-outlined" style="color:#94a3b8;font-size:1.1rem;">wifi</span> TELECOMUNICACOES BRASIL</div></td>
                                <td>FAT-9921</td>
                                <td>Internet / Telefonia</td>
                                <td class="td-money">850,00</td>
                                <td>
                                    <div class="td-actions">
                                        <button class="btn-icon" title="Ver Recibo"><span class="material-symbols-outlined">receipt</span></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><span class="badge badge-paid">Pago</span></td>
                                <td class="td-strong">10/05/2026</td>
                                <td><div class="td-icon"><span class="material-symbols-outlined" style="color:#94a3b8;font-size:1.1rem;">water_drop</span> SANESUL</div></td>
                                <td>FAT-052026</td>
                                <td>Água / Esgoto</td>
                                <td class="td-money">1.200,00</td>
                                <td>
                                    <div class="td-actions">
                                        <button class="btn-icon" title="Ver Recibo"><span class="material-symbols-outlined">receipt</span></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    // Add interactivity to pay buttons
    setTimeout(() => {
        const payBtns = container.querySelectorAll('.btn-icon-pay');
        payBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tr = e.target.closest('tr');
                const fornecedor = tr.querySelector('td:nth-child(3)').innerText;
                const valor = tr.querySelector('td:nth-child(6)').innerText;
                if (window.showSistecToast) {
                    window.showSistecToast(`Pagamento de R$ ${valor} para ${fornecedor} realizado com sucesso!`, 'success');
                }
                
                // Visual update
                const badgeTd = tr.querySelector('td:first-child');
                badgeTd.innerHTML = '<span class="badge badge-paid">Pago</span>';
                
                const actionsTd = tr.querySelector('.td-actions');
                actionsTd.innerHTML = '<button class="btn-icon" title="Ver Recibo"><span class="material-symbols-outlined">receipt</span></button>';
            });
        });
    }, 100);
}
