// ============================================================
//  ModuleShell.js — Sistec Manager · Shell Reutilizável de Módulo
//  Cria o layout padrão: Sidebar + TopBar + Content + StatusBar + Avatar IA
// ============================================================

export const ModuleShell = (config) => {
    const {
        moduleId, moduleName, moduleCode, avatarSrc, avatarName, avatarRole,
        accentColor = '#14146e', menuItems = [], customerContext = {}, onExit, renderContent
    } = config;

    const isLight = localStorage.getItem('sistec-theme') === 'light';
    const themeClass = isLight ? 'mod-light' : '';
    const escapeHtml = (value) => String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');

    const companyName = customerContext.companyName || localStorage.getItem('sistec-empresa-nome') || 'JFK Agroindustrial Ltda';
    const companyCode = customerContext.companyCode || localStorage.getItem('sistec-empresa-cod') || '01';
    const branchName = customerContext.branchName || localStorage.getItem('sistec-filial-nome') || 'Matriz';
    const branchCode = customerContext.branchCode || localStorage.getItem('sistec-filial-cod') || '01';
    const companyCnpj = customerContext.companyCnpj || localStorage.getItem('sistec-empresa-cnpj') || '12.345.678/0001-90';
    const clientLogo = customerContext.logoSrc || 'logo_cliente.png';
    const userName = customerContext.userName || localStorage.getItem('sistec-usuario') || 'SISTEC_MASTER';
    const inferredTone = (() => {
        const branchKey = `${branchName} ${moduleName}`.toLowerCase();
        if (customerContext.tone) return customerContext.tone;
        if (branchKey.includes('produ') || branchKey.includes('frigor') || branchKey.includes('abate') || moduleId === 'IND') return 'production';
        if (branchKey.includes('conf') || branchKey.includes('teste') || branchKey.includes('homolog')) return 'attention';
        return 'standard';
    })();
    const toneMeta = {
        standard: {
            label: 'Ambiente operacional',
            surface: 'rgba(20, 26, 108, 0.18)',
            border: 'rgba(96, 165, 250, 0.18)',
            glow: 'rgba(59, 130, 246, 0.16)',
            badgeBg: 'rgba(59, 130, 246, 0.16)',
            badgeColor: '#dbeafe',
            cnpjBg: 'rgba(15, 23, 42, 0.52)'
        },
        attention: {
            label: 'Conferencia reforcada',
            surface: 'rgba(120, 53, 15, 0.2)',
            border: 'rgba(251, 191, 36, 0.28)',
            glow: 'rgba(245, 158, 11, 0.14)',
            badgeBg: 'rgba(245, 158, 11, 0.16)',
            badgeColor: '#fde68a',
            cnpjBg: 'rgba(120, 53, 15, 0.34)'
        },
        production: {
            label: 'Filial com producao',
            surface: 'rgba(127, 29, 29, 0.24)',
            border: 'rgba(248, 113, 113, 0.28)',
            glow: 'rgba(220, 38, 38, 0.18)',
            badgeBg: 'rgba(220, 38, 38, 0.18)',
            badgeColor: '#fecaca',
            cnpjBg: 'rgba(127, 29, 29, 0.38)'
        }
    }[inferredTone];

    const root = document.createElement('div');
    root.id = 'module-root';
    root.className = `module-shell ${themeClass} mod-context-${inferredTone}`;
    root.style.setProperty('--mod-accent', accentColor);
    root.style.setProperty('--mod-context-surface', toneMeta.surface);
    root.style.setProperty('--mod-context-border', toneMeta.border);
    root.style.setProperty('--mod-context-glow', toneMeta.glow);
    root.style.setProperty('--mod-context-badge-bg', toneMeta.badgeBg);
    root.style.setProperty('--mod-context-badge-color', toneMeta.badgeColor);
    root.style.setProperty('--mod-context-cnpj-bg', toneMeta.cnpjBg);

    const clock = () => {
        const d = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    };

    const getIconForMenuItem = (name) => {
        const n = name.toLowerCase();
        if (n.includes('dashboard') || n.includes('painel')) return 'dashboard';
        if (n.includes('produto') || n.includes('estoque')) return 'inventory_2';
        if (n.includes('conta') || n.includes('financeiro') || n.includes('pagar') || n.includes('receber') || n.includes('caixa')) return 'request_quote';
        if (n.includes('banco') || n.includes('movimento')) return 'account_balance';
        if (n.includes('relatorio') || n.includes('grafico') || n.includes('conciliacao')) return 'bar_chart';
        if (n.includes('relatório') || n.includes('grafico') || n.includes('conciliação')) return 'bar_chart';
        if (n.includes('config')) return 'settings';
        if (n.includes('cliente') || n.includes('fornecedor') || n.includes('pessoa')) return 'group';
        if (n.includes('pedido') || n.includes('venda') || n.includes('orçamento')) return 'shopping_cart';
        if (n.includes('orcamento')) return 'shopping_cart';
        if (n.includes('compra')) return 'local_mall';
        if (n.includes('ordem') || n.includes('produ')) return 'precision_manufacturing';
        if (n.includes('qualidade')) return 'fact_check';
        if (n.includes('rastreabilidade') || n.includes('consulta')) return 'route';
        if (n.includes('nota') || n.includes('fiscal') || n.includes('faturamento')) return 'receipt_long';
        return 'radio_button_unchecked';
    };

    root.innerHTML = `
        <style>
            /* === MODULE SHELL RESET === */
            *, *::before, *::after { box-sizing: border-box; }
            #module-root {
                position: fixed; inset: 0; z-index: 60;
                display: flex; flex-direction: column;
                background:
                    radial-gradient(circle at 18% 12%, rgba(37, 99, 235, 0.26), transparent 32%),
                    radial-gradient(circle at 88% 18%, rgba(200, 0, 0, 0.13), transparent 28%),
                    linear-gradient(160deg, #020817 0%, #07152f 42%, #0f1e4a 100%);
                font-family: 'Inter', system-ui, sans-serif;
                color: #fff;
                overflow: hidden;
                animation: modFadeIn 0.4s ease;
            }
            @keyframes modFadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes modSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

            .shell-body {
                display: flex; height: 100%; width: 100%; overflow: hidden;
            }

            /* === SIDEBAR === */
            .shell-sidebar {
                width: 90px;
                display: flex; flex-direction: column; align-items: center;
                background: rgba(3, 10, 27, 0.86);
                border-right: 1px solid rgba(96,165,250,0.14);
                backdrop-filter: blur(12px);
                padding: 1rem 0 0.75rem;
                gap: 0.9rem;
                z-index: 10;
                transition: all 0.4s ease;
                flex-shrink: 0;
                height: 100%;
                min-height: 0;
                overflow: hidden;
            }
            .sidebar-logo {
                display: flex; justify-content: center; width: 100%;
                flex-shrink: 0;
            }
            .sidebar-logo img {
                width: 52px; height: 68px; object-fit: contain; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                transition: filter 0.4s ease;
            }
            
            .sidebar-nav {
                display: flex; flex-direction: column; width: 100%; gap: 0.5rem;
                flex: 1;
                min-height: 0;
                overflow-y: auto;
                overflow-x: hidden;
                scrollbar-width: none;
            }
            .sidebar-nav::-webkit-scrollbar { width: 0; height: 0; }
            .sidebar-item {
                display: flex; flex-direction: column; align-items: center; gap: 0.35rem;
                color: rgba(255,255,255,0.5); cursor: pointer; padding: 0.5rem 0;
                width: 100%; position: relative; transition: all 0.2s;
                flex-shrink: 0;
            }
            .sidebar-item:hover { color: #fff; background: rgba(96,165,250,0.14); }
            .sidebar-item.active { color: #fff; background: rgba(37,99,235,0.2); }
            
            .sidebar-item::before {
                content: ''; position: absolute; left: 0; top: 10%; bottom: 10%; width: 3px;
                background: var(--mod-accent); border-radius: 0 4px 4px 0;
                transform: scaleY(0); transition: transform 0.2s;
            }
            .sidebar-item.active::before, .sidebar-item:hover::before { transform: scaleY(1); }
            
            .sidebar-icon { font-size: 1.5rem; }
            .sidebar-label { font-size: 0.6rem; font-weight: 500; text-align: center; padding: 0 4px; line-height: 1.2; }

            .sidebar-actions {
                width: 100%;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.45rem;
                flex-shrink: 0;
                padding-top: 0.55rem;
                border-top: 1px solid rgba(96,165,250,0.12);
            }

            .sidebar-exit:hover { background: rgba(239,68,68,0.1); }

            .mod-theme-btn {
                display: flex; align-items: center; justify-content: center;
                width: 36px; height: 36px; border-radius: 8px;
                background: rgba(255,255,255,0.07); border: 1px solid rgba(147,197,253,0.16);
                color: rgba(255,255,255,0.5); cursor: pointer; transition: all 0.2s;
            }
            .mod-theme-btn:hover { background: rgba(255,255,255,0.12); color: #fff; }
            .mod-theme-btn .material-symbols-outlined { font-size: 1.1rem; }

            @media (max-height: 760px) {
                .shell-sidebar { padding-top: 0.75rem; gap: 0.6rem; }
                .sidebar-logo img { width: 46px; height: 60px; }
                .sidebar-nav { gap: 0.25rem; }
                .sidebar-item { gap: 0.25rem; padding: 0.42rem 0; }
                .sidebar-icon { font-size: 1.35rem; }
                .sidebar-label { font-size: 0.56rem; }
                .sidebar-actions { gap: 0.35rem; padding-top: 0.45rem; }
            }

            @media (max-height: 620px) {
                .shell-sidebar { padding-top: 0.55rem; gap: 0.45rem; }
                .sidebar-logo img { width: 42px; height: 54px; }
                .sidebar-label { display: none; }
                .sidebar-item { min-height: 40px; justify-content: center; }
                .mod-theme-btn { width: 34px; height: 34px; }
            }

            /* === MAIN AREA & TOPBAR === */
            .shell-main {
                flex: 1; display: flex; flex-direction: column; height: 100%;
                position: relative; overflow: hidden;
            }
            
            .shell-topbar {
                height: 60px; display: flex; align-items: center; justify-content: space-between;
                padding: 0 2rem; border-bottom: 1px solid rgba(96,165,250,0.14);
                background: rgba(5, 16, 38, 0.82); backdrop-filter: blur(8px);
                flex-shrink: 0;
            }
            .shell-topbar-left { display: flex; align-items: center; gap: 0.75rem; }
            .shell-topbar-title { font-size: 1.1rem; font-weight: 700; color: rgba(255,255,255,0.9); letter-spacing: 0.02em; }
            .shell-topbar-badge { 
                background: var(--mod-accent); color: #fff; font-size: 0.6rem; 
                padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 800; letter-spacing: 0.05em; 
            }
            
            .shell-topbar-right { display: flex; align-items: center; gap: 1rem; }
            .mod-menu-search {
                display: flex; align-items: center; gap: 0.4rem;
                background: rgba(255,255,255,0.07); border: 1px solid rgba(147,197,253,0.14);
                border-radius: 8px; padding: 0.35rem 0.75rem; transition: all 0.2s;
            }
            .mod-menu-search:focus-within {
                border-color: var(--mod-accent); background: rgba(96,165,250,0.12);
            }
            .mod-menu-search input {
                background: none; border: none; color: #fff; font-size: 0.8rem;
                outline: none; width: 220px; font-family: inherit;
            }
            .mod-menu-search input::placeholder { color: rgba(255,255,255,0.3); }
            .mod-menu-search .material-symbols-outlined { font-size: 1.1rem; color: rgba(255,255,255,0.4); }

            .mod-context-strip {
                display: flex;
                align-items: center;
                gap: 0.85rem;
                padding: 0.55rem 1.25rem;
                background:
                    linear-gradient(135deg, var(--mod-context-surface), rgba(2,8,23,0.08)),
                    radial-gradient(circle at 0% 50%, var(--mod-context-glow), transparent 42%);
                border-bottom: 1px solid var(--mod-context-border);
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
                flex-shrink: 0;
            }
            .mod-context-main {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                min-width: 0;
                width: 100%;
            }
            .mod-context-logo-wrap {
                width: 64px;
                height: 40px;
                padding: 0.28rem 0.42rem;
                border-radius: 10px;
                background: rgba(255,255,255,0.96);
                border: 1px solid rgba(255,255,255,0.7);
                box-shadow: 0 8px 18px rgba(2,8,23,0.16);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .mod-context-logo-wrap img {
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
                display: block;
            }
            .mod-context-text {
                display: flex;
                align-items: center;
                gap: 0.55rem;
                min-width: 0;
                width: 100%;
                flex-wrap: wrap;
            }
            .mod-context-col {
                min-width: 0;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                padding: 0.35rem 0.65rem;
                border-radius: 999px;
                background: rgba(255,255,255,0.05);
                border: 1px solid rgba(255,255,255,0.08);
            }
            .mod-context-company,
            .mod-context-branch {
                display: flex;
                align-items: center;
                gap: 0.4rem;
                min-width: 0;
            }
            .mod-context-company strong,
            .mod-context-branch strong,
            .mod-context-cnpj strong {
                color: #fff;
            }
            .mod-context-company strong,
            .mod-context-branch strong {
                font-size: 0.78rem;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 100%;
            }
            .mod-context-chip,
            .mod-context-badge {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                min-height: 22px;
                padding: 0.05rem 0.45rem;
                border-radius: 999px;
                font-size: 0.62rem;
                font-weight: 800;
                letter-spacing: 0.04em;
                white-space: nowrap;
            }
            .mod-context-chip {
                background: rgba(255,255,255,0.08);
                border: 1px solid rgba(255,255,255,0.12);
                color: rgba(255,255,255,0.72);
            }
            .mod-context-badge {
                background: var(--mod-context-badge-bg);
                border: 1px solid var(--mod-context-border);
                color: var(--mod-context-badge-color);
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
            }
            .mod-context-cnpj {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                min-width: 0;
                padding: 0.35rem 0.7rem;
                border-radius: 999px;
                background: var(--mod-context-cnpj-bg);
                border: 1px solid var(--mod-context-border);
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
            }
            .mod-context-cnpj strong {
                font-size: 0.76rem;
                letter-spacing: 0.04em;
            }
            .mod-context-label {
                font-size: 0.58rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: rgba(255,255,255,0.45);
            }

            /* === CONTENT === */
            .mod-content {
                flex: 1; overflow-y: auto; padding: 2rem 2.5rem 6.5rem 2.5rem;
                position: relative;
                background:
                    linear-gradient(180deg, rgba(2,8,23,0.08), rgba(2,8,23,0.32)),
                    radial-gradient(circle at 50% 0%, rgba(96,165,250,0.08), transparent 36%);
            }
            .mod-content::-webkit-scrollbar { width: 6px; }
            .mod-content::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }

            /* === STATUS BAR === */
            .mod-statusbar {
                display: flex; align-items: center; justify-content: space-between;
                height: 32px; padding: 0 1.25rem; flex-shrink: 0;
                background: rgba(2,8,23,0.78);
                border-top: 1px solid rgba(96,165,250,0.12);
                font-size: 0.68rem; color: rgba(255,255,255,0.35);
            }
            .mod-statusbar-left, .mod-statusbar-right { display: flex; align-items: center; gap: 1.5rem; }
            .mod-statusbar strong { color: rgba(255,255,255,0.6); margin-left: 0.25rem; }
            .mod-statusbar .mod-statusbar-emphasis { color: #fff; }

            .module-shell.mod-context-production {
                background:
                    radial-gradient(circle at 16% 12%, rgba(220, 38, 38, 0.22), transparent 28%),
                    radial-gradient(circle at 82% 18%, rgba(251, 146, 60, 0.08), transparent 24%),
                    linear-gradient(160deg, #12060a 0%, #2a0c14 36%, #3b0f19 100%);
            }
            .module-shell.mod-context-production .mod-content {
                background:
                    linear-gradient(180deg, rgba(33,7,11,0.08), rgba(33,7,11,0.26)),
                    radial-gradient(circle at 50% 0%, rgba(248,113,113,0.08), transparent 36%);
            }
            .module-shell.mod-context-attention .mod-content {
                background:
                    linear-gradient(180deg, rgba(66,32,6,0.08), rgba(66,32,6,0.22)),
                    radial-gradient(circle at 50% 0%, rgba(251,191,36,0.08), transparent 36%);
            }

            /* === TOAST NOTIFICATIONS === */
            .mod-toast-container {
                position: fixed; bottom: 4rem; left: 50%; transform: translateX(-50%);
                display: flex; flex-direction: column; gap: 0.5rem; z-index: 9999; pointer-events: none;
            }
            .mod-toast {
                background: rgba(16, 185, 129, 0.95); color: #fff; padding: 0.75rem 1.5rem;
                border-radius: 8px; font-size: 0.85rem; font-weight: 600; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                display: flex; align-items: center; gap: 0.5rem;
                animation: toastIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            }
            .mod-toast.error { background: rgba(239, 68, 68, 0.95); }
            .mod-toast.fadeOut { animation: toastOut 0.3s ease forwards; }
            @keyframes toastIn { from { opacity: 0; transform: translateY(20px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
            @keyframes toastOut { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(10px) scale(0.9); } }

            /* === IA AVATAR FAB === */
            .mod-avatar-fab {
                position: fixed; right: 1.5rem; bottom: 3rem; z-index: 200;
                width: 72px; height: 72px; border-radius: 50%;
                overflow: visible; cursor: pointer;
                box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 3px var(--mod-accent), 0 0 20px rgba(var(--mod-accent-rgb, 20,20,110), 0.3);
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                animation: modSlideUp 0.6s 0.3s ease both;
            }
            .mod-avatar-fab:hover {
                transform: scale(1.12) translateY(-4px);
                box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 0 4px var(--mod-accent), 0 0 30px rgba(var(--mod-accent-rgb, 20,20,110), 0.5);
            }
            .mod-avatar-fab img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 50%;
                display: block;
            }
            .mod-avatar-badge {
                position: absolute;
                top: -5px;
                right: -3px;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: linear-gradient(135deg, #1d4ed8, #60a5fa);
                color: #fff;
                border: 2px solid #080822;
                box-shadow: 0 6px 16px rgba(15,23,42,0.34);
                z-index: 2;
            }
            .mod-avatar-badge .material-symbols-outlined {
                font-size: 0.72rem;
                font-variation-settings: 'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 20;
            }
            .mod-avatar-tooltip {
                position: fixed; right: 5.5rem; bottom: 4.2rem; z-index: 199;
                background: rgba(5,16,38,0.96); backdrop-filter: blur(16px);
                border: 1px solid rgba(96,165,250,0.16); border-radius: 12px; padding: 0.75rem 1rem;
                opacity: 0; transform: translateX(8px); transition: all 0.25s ease; pointer-events: none; min-width: 160px;
            }
            .mod-avatar-fab:hover ~ .mod-avatar-tooltip { opacity: 1; transform: translateX(0); }
            .mod-avatar-tooltip-name { font-size: 0.8rem; font-weight: 700; color: #fff; }
            .mod-avatar-tooltip-role { font-size: 0.65rem; color: rgba(255,255,255,0.5); margin-top: 0.15rem; }

            /* === IA SIDE CHAT === */
            .mod-ai-chat {
                position: fixed;
                top: 72px;
                right: 1rem;
                bottom: 2.75rem;
                width: min(380px, calc(100vw - 2rem));
                z-index: 260;
                display: flex;
                flex-direction: column;
                background: rgba(5, 16, 38, 0.96);
                border: 1px solid rgba(96,165,250,0.16);
                border-radius: 18px;
                box-shadow: 0 24px 80px rgba(0,0,0,0.42);
                backdrop-filter: blur(22px) saturate(135%);
                -webkit-backdrop-filter: blur(22px) saturate(135%);
                opacity: 0;
                pointer-events: none;
                transform: translateX(24px) scale(0.98);
                transition: opacity 0.22s ease, transform 0.22s ease;
                overflow: hidden;
            }
            .mod-ai-chat.open {
                opacity: 1;
                pointer-events: auto;
                transform: translateX(0) scale(1);
            }
            .mod-ai-head {
                height: 58px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 0.9rem 0 1rem;
                border-bottom: 1px solid rgba(255,255,255,0.08);
                flex-shrink: 0;
            }
            .mod-ai-title {
                display: flex;
                align-items: center;
                gap: 0.65rem;
                min-width: 0;
                font-weight: 700;
                color: #fff;
            }
            .mod-ai-title img {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                object-fit: cover;
                border: 2px solid var(--mod-accent);
            }
            .mod-ai-title span {
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 0.9rem;
            }
            .mod-ai-actions { display: flex; align-items: center; gap: 0.25rem; }
            .mod-ai-icon-btn {
                width: 34px;
                height: 34px;
                border: 0;
                border-radius: 8px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                color: rgba(255,255,255,0.72);
                background: transparent;
                cursor: pointer;
                transition: background 0.15s, color 0.15s;
            }
            .mod-ai-icon-btn:hover { background: rgba(255,255,255,0.08); color: #fff; }
            .mod-ai-icon-btn .material-symbols-outlined { font-size: 1.2rem; }
            .mod-ai-body {
                flex: 1;
                overflow-y: auto;
                padding: 1rem;
                display: flex;
                flex-direction: column;
                gap: 0.8rem;
            }
            .mod-ai-body::-webkit-scrollbar { width: 5px; }
            .mod-ai-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.14); border-radius: 999px; }
            .mod-ai-empty {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                gap: 1rem;
                color: rgba(255,255,255,0.68);
                text-align: center;
                padding: 1rem;
            }
            .mod-ai-empty strong {
                color: #fff;
                font-size: 1.15rem;
                line-height: 1.35;
            }
            .mod-ai-suggestion {
                border: 0;
                width: 100%;
                display: flex;
                align-items: center;
                gap: 0.65rem;
                text-align: left;
                background: transparent;
                color: rgba(255,255,255,0.74);
                font: inherit;
                font-size: 0.8rem;
                line-height: 1.35;
                padding: 0.35rem 0.25rem;
                cursor: pointer;
            }
            .mod-ai-suggestion .material-symbols-outlined { font-size: 1rem; color: var(--mod-accent); }
            .mod-ai-message {
                max-width: 88%;
                padding: 0.72rem 0.85rem;
                border-radius: 14px;
                font-size: 0.82rem;
                line-height: 1.48;
            }
            .mod-ai-message.assistant {
                align-self: flex-start;
                background: rgba(255,255,255,0.075);
                color: rgba(255,255,255,0.82);
                border-bottom-left-radius: 5px;
            }
            .mod-ai-message.user {
                align-self: flex-end;
                background: var(--mod-accent);
                color: #fff;
                border-bottom-right-radius: 5px;
            }
            .mod-ai-compose {
                flex-shrink: 0;
                padding: 0.85rem;
                border-top: 1px solid rgba(255,255,255,0.08);
            }
            .mod-ai-input-wrap {
                display: grid;
                grid-template-columns: 1fr 38px;
                align-items: end;
                gap: 0.55rem;
                padding: 0.65rem;
                background: rgba(255,255,255,0.07);
                border: 1px solid rgba(147,197,253,0.16);
                border-radius: 16px;
            }
            .mod-ai-input {
                width: 100%;
                max-height: 100px;
                resize: none;
                border: 0;
                outline: none;
                background: transparent;
                color: #fff;
                font: inherit;
                font-size: 0.86rem;
                line-height: 1.45;
                padding: 0.35rem 0.25rem;
            }
            .mod-ai-input::placeholder { color: rgba(255,255,255,0.45); }
            .mod-ai-send {
                width: 38px;
                height: 38px;
                border: 0;
                border-radius: 50%;
                color: #fff;
                background: var(--mod-accent);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
            .mod-ai-send .material-symbols-outlined { font-size: 1.1rem; }
            .mod-avatar-fab.chat-open { transform: scale(0.92); opacity: 0.82; }

            /* ========== LIGHT MODE ========== */
            #module-root.mod-light {
                background:
                    radial-gradient(circle at 14% 10%, rgba(96,165,250,0.07), transparent 24%),
                    linear-gradient(180deg, #fbfcfe 0%, #f4f7fb 56%, #eef3f8 100%);
                color: #1e293b;
            }
            .mod-light .shell-sidebar { background: #ffffff; border-right: 1px solid #e2e8f0; }
            .mod-light .sidebar-item { color: #64748b; }
            .mod-light .sidebar-item:hover, .mod-light .sidebar-item.active { color: #0f172a; background: #f1f5f9; }
            .mod-light .sidebar-actions { border-top-color: #e2e8f0; }
            .mod-light .mod-theme-btn { background: #f8fafc; border-color: #e2e8f0; color: #64748b; }
            .mod-light .sidebar-exit:hover { background: #fee2e2; }
            
            .mod-light .shell-topbar { background: rgba(255,255,255,0.92); border-bottom: 1px solid #dde5ef; }
            .mod-light .shell-topbar-title { color: #0f172a; }
            .mod-light .mod-menu-search { background: #f8fafc; border-color: #e2e8f0; }
            .mod-light .mod-menu-search input { color: #0f172a; }
            .mod-light .mod-menu-search input::placeholder { color: #94a3b8; }
            .mod-light .mod-menu-search .material-symbols-outlined { color: #94a3b8; }
            .mod-light .mod-context-strip {
                background:
                    linear-gradient(135deg, rgba(255,255,255,0.96), rgba(246,249,252,0.98)),
                    radial-gradient(circle at 0% 50%, var(--mod-context-glow), transparent 42%);
                border-bottom-color: rgba(203,213,225,0.42);
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.96);
            }
            .mod-light .mod-context-logo-wrap {
                background: #ffffff;
                border-color: rgba(203,213,225,0.9);
                box-shadow: 0 12px 26px rgba(148,163,184,0.16);
            }
            .mod-light .mod-context-company strong,
            .mod-light .mod-context-branch strong,
            .mod-light .mod-context-cnpj strong { color: #0f172a; }
            .mod-light .mod-context-col {
                background: rgba(255,255,255,0.72);
                border-color: rgba(203,213,225,0.72);
            }
            .mod-light .mod-context-chip {
                background: #dbe7f5;
                border-color: #c2d4eb;
                color: #1e3a5f;
            }
            .mod-light .mod-context-badge {
                background: color-mix(in srgb, var(--mod-context-badge-bg) 70%, white);
                border-color: color-mix(in srgb, var(--mod-context-border) 78%, #cbd5e1);
                color: #0f172a;
                box-shadow: inset 0 1px 0 rgba(255,255,255,0.72);
            }
            .mod-light .mod-context-cnpj {
                background: color-mix(in srgb, var(--mod-context-cnpj-bg) 32%, white);
                border-color: color-mix(in srgb, var(--mod-context-border) 52%, rgba(203,213,225,0.7));
            }
            .mod-light .mod-context-label { color: #475569; }
            
            .mod-light .mod-content {
                background:
                    linear-gradient(180deg, rgba(255,255,255,0.74), rgba(247,250,253,0.92)),
                    radial-gradient(circle at 50% 0%, rgba(37,99,235,0.05), transparent 32%);
            }
            .mod-light .mod-statusbar { background: rgba(255,255,255,0.94); border-top: 1px solid #dde5ef; color: #94a3b8; }
            .mod-light .mod-statusbar strong { color: #334155; }
            .mod-light .mod-statusbar .mod-statusbar-emphasis { color: #0f172a; }
            .mod-light .mod-avatar-fab { box-shadow: 0 8px 32px rgba(0,0,0,0.15), 0 0 0 3px var(--mod-accent), 0 0 12px rgba(0,0,0,0.1); }
            .mod-light .mod-avatar-tooltip { background: #fff; border-color: #e2e8f0; box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
            .mod-light .mod-avatar-tooltip-name { color: #0f172a; }
            .mod-light .mod-avatar-tooltip-role { color: #64748b; }
            .mod-light .mod-avatar-badge {
                border-color: #f8fbff;
                box-shadow: 0 6px 14px rgba(37,99,235,0.18);
            }
            .mod-light .mod-ai-chat {
                background: rgba(255,255,255,0.96);
                border-color: #e2e8f0;
                box-shadow: 0 24px 80px rgba(15,23,42,0.18);
            }
            .mod-light .mod-ai-head,
            .mod-light .mod-ai-compose { border-color: #e2e8f0; }
            .mod-light .mod-ai-title,
            .mod-light .mod-ai-empty strong { color: #0f172a; }
            .mod-light .mod-ai-icon-btn { color: #64748b; }
            .mod-light .mod-ai-icon-btn:hover { background: #f1f5f9; color: #0f172a; }
            .mod-light .mod-ai-empty,
            .mod-light .mod-ai-suggestion,
            .mod-light .mod-ai-message.assistant { color: #475569; }
            .mod-light .mod-ai-message.assistant { background: #f1f5f9; }
            .mod-light .mod-ai-input-wrap {
                background: #f8fafc;
                border-color: #dbe3ee;
            }
            .mod-light .mod-ai-input { color: #0f172a; }
            .mod-light .mod-ai-input::placeholder { color: #94a3b8; }

            @media (max-width: 1320px) {
                .mod-context-strip {
                    flex-direction: column;
                    align-items: stretch;
                }
                .mod-context-text { grid-template-columns: 1fr; }
                .mod-context-cnpj { min-width: 0; }
            }
            @media (max-width: 980px) {
                .shell-topbar {
                    height: auto;
                    min-height: 60px;
                    padding-top: 0.8rem;
                    padding-bottom: 0.8rem;
                    gap: 0.8rem;
                    flex-wrap: wrap;
                }
                .shell-topbar-right,
                .mod-menu-search { width: 100%; }
                .mod-menu-search input { width: 100%; }
                .mod-context-main { align-items: flex-start; }
            }
            @media (max-width: 720px) {
                .mod-context-strip,
                .shell-topbar {
                    padding-left: 1rem;
                    padding-right: 1rem;
                }
                .mod-context-main { flex-direction: column; }
                .mod-context-logo-wrap { width: 96px; }
                .mod-context-company strong,
                .mod-context-branch strong,
                .mod-context-cnpj strong { white-space: normal; }
            }
        </style>

        <div class="shell-body">
            <!-- SIDEBAR -->
            <nav class="shell-sidebar">
                <div class="sidebar-logo">
                    <img src="logo_manager.svg" alt="Sistec Manager" />
                </div>
                
                <div class="sidebar-nav">
                    ${menuItems.map((item, i) => `
                        <div class="sidebar-item ${i === 0 ? 'active' : ''}" data-menu="${item}">
                            <span class="material-symbols-outlined sidebar-icon">${getIconForMenuItem(item)}</span>
                            <span class="sidebar-label">${item}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="sidebar-actions">
                    <button class="mod-theme-btn" id="mod-theme-toggle" title="Alternar Tema">
                        <span class="material-symbols-outlined">${isLight ? 'dark_mode' : 'light_mode'}</span>
                    </button>
                    
                    <div class="sidebar-item sidebar-exit" id="mod-exit">
                        <span class="material-symbols-outlined sidebar-icon" style="color: #ef4444;">logout</span>
                        <span class="sidebar-label" style="color: #ef4444;">Sair</span>
                    </div>
                </div>
            </nav>

            <!-- MAIN AREA -->
            <div class="shell-main">
                <header class="shell-topbar">
                    <div class="shell-topbar-left">
                        <div class="shell-topbar-title">${moduleName}</div>
                        <div class="shell-topbar-badge">${moduleCode}</div>
                    </div>
                    <div class="shell-topbar-right">
                        <div class="mod-menu-search">
                            <span class="material-symbols-outlined">search</span>
                            <input type="text" placeholder="Pesquisar no módulo..." />
                        </div>
                    </div>
                </header>

                <section class="mod-context-strip" aria-label="Contexto da empresa e filial">
                    <div class="mod-context-main">
                        <div class="mod-context-logo-wrap">
                            <img src="${escapeHtml(clientLogo)}" alt="Logo do cliente" onerror="this.src='logo_manager.svg'" />
                        </div>
                        <div class="mod-context-text">
                            <div class="mod-context-col">
                                <div class="mod-context-company">
                                    <span class="mod-context-label">Empresa</span>
                                    <strong>${escapeHtml(companyName)}</strong>
                                    <span class="mod-context-chip">EMP ${escapeHtml(companyCode)}</span>
                                </div>
                            </div>
                            <div class="mod-context-cnpj">
                                <span class="mod-context-label">CNPJ</span>
                                <strong>${escapeHtml(companyCnpj)}</strong>
                            </div>
                            <div class="mod-context-col">
                                <div class="mod-context-branch">
                                    <span class="mod-context-label">Filial</span>
                                    <strong>${escapeHtml(branchCode)} - ${escapeHtml(branchName)}</strong>
                                    <span class="mod-context-badge">${escapeHtml(toneMeta.label)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <main class="mod-content" id="mod-content-area"></main>

                <!-- STATUS BAR -->
                <footer class="mod-statusbar">
                    <div class="mod-statusbar-left">
                        <span>Filial:<strong>01 — Matriz</strong></span>
                        <span>CNPJ:<strong class="mod-statusbar-emphasis">${escapeHtml(companyCnpj)}</strong></span>
                    </div>
                    <div class="mod-statusbar-right">
                        <span>Usuário:<strong>SISTEC_MASTER</strong></span>
                        <span id="mod-clock">${clock()}</span>
                        <span>v26.2.25</span>
                    </div>
                </footer>
            </div>
        </div>

        <!-- IA AVATAR -->
        <div class="mod-avatar-fab" id="mod-avatar-btn">
            <img src="${avatarSrc}" alt="${avatarName}" />
            <div class="mod-avatar-badge" aria-hidden="true">
                <span class="material-symbols-outlined">auto_awesome</span>
            </div>
        </div>
        <div class="mod-avatar-tooltip">
            <div class="mod-avatar-tooltip-name">${avatarName}</div>
            <div class="mod-avatar-tooltip-role">${avatarRole}</div>
        </div>
        <aside class="mod-ai-chat" id="mod-ai-chat" aria-label="Chat IA do modulo">
            <header class="mod-ai-head">
                <div class="mod-ai-title">
                    <img src="${avatarSrc}" alt="${avatarName}" />
                    <span>${avatarName}</span>
                </div>
                <div class="mod-ai-actions">
                    <button class="mod-ai-icon-btn" id="mod-ai-minimize" title="Minimizar chat">
                        <span class="material-symbols-outlined">right_panel_close</span>
                    </button>
                    <button class="mod-ai-icon-btn" id="mod-ai-close" title="Fechar chat">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
            </header>
            <div class="mod-ai-body" id="mod-ai-body">
                <div class="mod-ai-empty" id="mod-ai-empty">
                    <strong>Como posso ajudar em ${moduleName}?</strong>
                    <button class="mod-ai-suggestion" data-ai-prompt="Me ajude a entender esta tela.">
                        <span class="material-symbols-outlined">subdirectory_arrow_right</span>
                        Me ajude a entender esta tela
                    </button>
                    <button class="mod-ai-suggestion" data-ai-prompt="Quais campos exigem mais atencao antes de gravar?">
                        <span class="material-symbols-outlined">subdirectory_arrow_right</span>
                        Quais campos exigem mais atencao?
                    </button>
                    <button class="mod-ai-suggestion" data-ai-prompt="Resuma as proximas acoes recomendadas neste modulo.">
                        <span class="material-symbols-outlined">subdirectory_arrow_right</span>
                        Resuma as proximas acoes
                    </button>
                </div>
            </div>
            <form class="mod-ai-compose" id="mod-ai-form">
                <div class="mod-ai-input-wrap">
                    <textarea class="mod-ai-input" id="mod-ai-input" rows="1" placeholder="Pergunte sobre esta tela..."></textarea>
                    <button class="mod-ai-send" type="submit" title="Enviar">
                        <span class="material-symbols-outlined">arrow_upward</span>
                    </button>
                </div>
            </form>
        </aside>
        <!-- TOAST CONTAINER -->
        <div class="mod-toast-container" id="mod-toast-container"></div>
    `;

    // Mount
    const app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(root);

    const statusbarLeft = root.querySelector('.mod-statusbar-left');
    if (statusbarLeft) {
        statusbarLeft.innerHTML = `
            <span>Filial:<strong class="mod-statusbar-emphasis">${escapeHtml(branchCode)} - ${escapeHtml(branchName)}</strong></span>
            <span>CNPJ:<strong class="mod-statusbar-emphasis">${escapeHtml(companyCnpj)}</strong></span>
        `;
    }
    const statusbarRight = root.querySelector('.mod-statusbar-right');
    if (statusbarRight) {
        statusbarRight.innerHTML = `
            <span>Usuario:<strong>${escapeHtml(userName)}</strong></span>
            <span id="mod-clock">${clock()}</span>
            <span>v26.2.25</span>
        `;
    }

    // Toast
    window.showSistecToast = (message, type = 'success') => {
        const container = document.getElementById('mod-toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `mod-toast ${type}`;
        toast.innerHTML = `<span class="material-symbols-outlined">${type === 'success' ? 'check_circle' : 'error'}</span> ${message}`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('fadeOut');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // Clock
    const clockEl = root.querySelector('#mod-clock');
    const clockInterval = setInterval(() => {
        if (!document.getElementById('module-root')) { clearInterval(clockInterval); return; }
        clockEl.textContent = clock();
    }, 1000);

    // Theme
    const themeBtn = root.querySelector('#mod-theme-toggle');
    themeBtn.addEventListener('click', () => {
        const isNowLight = root.classList.toggle('mod-light');
        localStorage.setItem('sistec-theme', isNowLight ? 'light' : 'dark');
        themeBtn.querySelector('.material-symbols-outlined').textContent = isNowLight ? 'dark_mode' : 'light_mode';
    });

    // Exit
    root.querySelector('#mod-exit').addEventListener('click', () => {
        root.style.opacity = '0';
        root.style.transition = 'opacity 0.3s ease';
        setTimeout(() => { clearInterval(clockInterval); if (onExit) onExit(); }, 300);
    });

    // Menu clicks
    const menuItemEls = root.querySelectorAll('.sidebar-item:not(.sidebar-exit)');
    menuItemEls.forEach(el => {
        el.addEventListener('click', () => {
            menuItemEls.forEach(m => m.classList.remove('active'));
            el.classList.add('active');
        });
    });

    // IA side chat
    const avatarBtn = root.querySelector('#mod-avatar-btn');
    const aiChat = root.querySelector('#mod-ai-chat');
    const aiBody = root.querySelector('#mod-ai-body');
    const aiEmpty = root.querySelector('#mod-ai-empty');
    const aiForm = root.querySelector('#mod-ai-form');
    const aiInput = root.querySelector('#mod-ai-input');

    const setChatOpen = (open) => {
        aiChat.classList.toggle('open', open);
        avatarBtn.classList.toggle('chat-open', open);
        if (open) setTimeout(() => aiInput.focus(), 120);
    };

    const addMessage = (text, type = 'user') => {
        if (!text.trim()) return;
        if (aiEmpty) aiEmpty.style.display = 'none';
        const msg = document.createElement('div');
        msg.className = `mod-ai-message ${type}`;
        msg.textContent = text;
        aiBody.appendChild(msg);
        aiBody.scrollTop = aiBody.scrollHeight;
    };

    const sendChatMessage = (text) => {
        const value = text.trim();
        if (!value) return;
        addMessage(value, 'user');
        addMessage(`Estou olhando o contexto de ${moduleName}. Por enquanto este chat funciona como assistente lateral do modulo para duvidas rapidas e orientacoes sobre a tela atual.`, 'assistant');
    };

    avatarBtn.addEventListener('click', (event) => {
        event.stopImmediatePropagation();
        setChatOpen(!aiChat.classList.contains('open'));
    }, true);
    root.querySelector('#mod-ai-close').addEventListener('click', () => setChatOpen(false));
    root.querySelector('#mod-ai-minimize').addEventListener('click', () => setChatOpen(false));
    root.querySelectorAll('[data-ai-prompt]').forEach(btn => {
        btn.addEventListener('click', () => {
            setChatOpen(true);
            sendChatMessage(btn.dataset.aiPrompt || '');
        });
    });
    aiInput.addEventListener('input', () => {
        aiInput.style.height = 'auto';
        aiInput.style.height = `${Math.min(aiInput.scrollHeight, 100)}px`;
    });
    aiInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            aiForm.requestSubmit();
        }
    });
    aiForm.addEventListener('submit', (event) => {
        event.preventDefault();
        sendChatMessage(aiInput.value);
        aiInput.value = '';
        aiInput.style.height = 'auto';
    });

    // Render Content
    const contentArea = root.querySelector('#mod-content-area');
    if (renderContent) {
        renderContent(contentArea, root);
    }

    return root;
};
