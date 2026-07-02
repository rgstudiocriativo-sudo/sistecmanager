export const LaunchPage = (onSelectApp) => {
    const legacyCategories = [
        {
            title: 'Aplicativo Sistec',
            apps: [
                { id: 'PDV', name: 'PDV', desc: 'Sistec PDV', icon: 'point_of_sale' },
                { id: 'ADM', name: 'Administrativo', desc: 'Administrativo', icon: 'domain' },
                { id: 'IND', name: 'Indústria', desc: 'Indústria', icon: 'factory' }
            ]
        },
        {
            title: 'Comercial',
            apps: [
                { id: 'COMPRAS', name: 'Compras', desc: 'Controle de Compras', icon: 'inventory_2' },
                { id: 'CONFAT', name: 'Faturamento', desc: 'Faturamento', icon: 'receipt_long' },
                { id: 'GMP', name: 'Manutenção', desc: 'Manutenção', icon: 'build_circle' }
            ]
        },
        {
            title: 'Escrituração / RH',
            apps: [
                { id: 'CONATI', name: 'Ativo Imob.', desc: 'Ativo Imobilizado', icon: 'home_work' },
                { id: 'CONTAB', name: 'Contab. Geral', desc: 'Contab. Geral', icon: 'account_balance' },
                { id: 'FOLHA', name: 'Folha Pag.', desc: 'Folha de Pagamento', icon: 'groups' },
                { id: 'LIVROS', name: 'Escrita Fiscal', desc: 'Escrita Fiscal', icon: 'menu_book' },
                { id: 'NFE', name: 'Manifesto NFE', desc: 'Manifesto NFE', icon: 'description' }
            ]
        },
        {
            title: 'Financeiro',
            apps: [
                { id: 'CONCOR', name: 'Contas Correntes', desc: 'Contas Correntes', icon: 'account_balance_wallet' },
                { id: 'CONPAG', name: 'Contas a Pagar', desc: 'Contas a Pagar', icon: 'request_quote' },
                { id: 'CONREC', name: 'Contas a Receber', desc: 'Contas a Receber', icon: 'price_check' }
            ]
        }
    ];

    const categories = [
        {
            title: 'Operacional',
            apps: [
                { id: 'PDV', route: 'PDV', code: 'PDV', desc: 'Ponto de Venda', icon: 'point_of_sale', search: 'pdv ponto de venda operacional caixa' }
            ]
        },
        {
            title: 'Ind&uacute;stria',
            apps: [
                { id: 'CONFRI', route: 'IND', code: 'CONFRI', desc: 'Controle de Frigor&iacute;ficos', icon: 'factory', search: 'confri controle de frigorificos industria' },
                { id: 'PESO', route: 'IND', code: 'PESO', desc: 'Controle de Pesagem', icon: 'scale', search: 'peso controle de pesagem industria' },
                { id: 'ARMAZENAGEM', route: 'IND', code: 'ARMAZENAGEM', desc: 'Controle de Armaz&eacute;m', icon: 'warehouse', search: 'armazenagem controle de armazem industria' },
                { id: 'CONTEN', route: 'IND', code: 'CONTEN', desc: 'Controle de Tendal', icon: 'view_in_ar', search: 'conten controle de tendal industria' }
            ]
        },
        {
            title: 'Administrativo',
            apps: [
                { id: 'CONFAT', route: 'ADM', code: 'CONFAT', desc: 'Controle de Faturamento', icon: 'receipt_long', search: 'confat controle de faturamento administrativo' },
                { id: 'CONREC', route: 'CONREC', code: 'CONREC', desc: 'Controle de Recebimentos', icon: 'price_check', search: 'conrec controle de recebimentos administrativo financeiro' },
                { id: 'CONPAG', route: 'CONPAG', code: 'CONPAG', desc: 'Controle de Pagamentos', icon: 'request_quote', search: 'conpag controle de pagamentos administrativo financeiro' },
                { id: 'COMPRAS', route: 'ADM', code: 'COMPRAS', desc: 'Controle de Compras', icon: 'inventory_2', search: 'compras controle de compras administrativo' },
                { id: 'CONEST', route: 'ADM', code: 'CONEST', desc: 'Controle de Estoque', icon: 'inventory', search: 'conest controle de estoque administrativo' },
                { id: 'CONCOR', route: 'CONCOR', code: 'CONCOR', desc: 'Controle de Contas Correntes', icon: 'account_balance_wallet', search: 'concor controle de contas correntes administrativo financeiro' }
            ]
        },
        {
            title: 'Frota',
            apps: [
                { id: 'FROTA', route: 'FROTA', code: 'FROTA', desc: 'Controle de Frotas', icon: 'local_shipping', search: 'frota controle de frotas logistica' },
                { id: 'LOGISTIC', route: 'LOGISTIC', code: 'LOGISTIC', desc: 'Log&iacute;stica', icon: 'route', search: 'logistic logistica frota transporte' }
            ]
        },
        {
            title: 'Cont&aacute;bil',
            apps: [
                { id: 'CONSIST', route: 'CONSIST', code: 'CONSIST', desc: 'Controle Cont&aacute;bil', icon: 'account_balance', search: 'consist controle contabil contabil' }
            ]
        },
        {
            title: 'Fiscal',
            apps: [
                { id: 'LIVROS', route: 'LIVROS', code: 'LIVROS FISCAIS', desc: 'Controle Fiscal', icon: 'menu_book', search: 'livros fiscais controle fiscal' }
            ]
        },
        {
            title: 'Folha',
            apps: [
                { id: 'FOLHA', route: 'FOLHA', code: 'FOLHA', desc: 'Controle de Folha de Pagamento', icon: 'groups', search: 'folha controle de folha de pagamento rh' }
            ]
        },
        {
            title: 'Outros',
            apps: [
                { id: 'GMP', route: 'GMP', code: 'GMP', desc: 'Gest&atilde;o de Manuten&ccedil;&otilde;es Produtivas', icon: 'build_circle', search: 'gmp gestao de manutencoes produtivas manutencao' },
                { id: 'CONFINAMENTO', route: 'CONFINAMENTO', code: 'CONFINAMENTO', desc: 'Controle de Confinamento', icon: 'agriculture', search: 'confinamento controle de confinamento' }
            ]
        }
    ];

    const pickCategory = (title) => categories.find((category) => category.title === title);
    const categoryColumns = [
        { items: [pickCategory('Administrativo')].filter(Boolean) },
        { items: [pickCategory('Ind&uacute;stria'), pickCategory('Folha')].filter(Boolean) },
        { items: [pickCategory('Frota'), pickCategory('Operacional'), pickCategory('Fiscal')].filter(Boolean) },
        { items: [pickCategory('Outros'), pickCategory('Cont&aacute;bil')].filter(Boolean) }
    ];
    const desktopGridSections = categoryColumns.flatMap((column, columnIndex) => {
        let currentRow = 1;
        return column.items.map((category) => {
            const section = {
                ...category,
                desktopCol: columnIndex + 1,
                titleRow: currentRow,
                cardRows: category.apps.map((_, appIndex) => currentRow + appIndex + 1)
            };
            currentRow += category.apps.length + 1;
            return section;
        });
    });

    const container = document.createElement('div');
    container.className = 'app-shell';

    // Check initial theme from localStorage
    const isLight = localStorage.getItem('sistec-theme') === 'light';
    if (isLight) container.classList.add('light-theme');

    let html = `
        <style>
            :root {
                /* DARK THEME (DEFAULT) - Sistec Official Navy */
                --bg-overlay: transparent;
                --window-bg: rgba(2, 8, 23, 0.97);
                --window-image-overlay: rgba(2, 8, 23, 0.88);
                --window-border: rgba(86, 120, 190, 0.18);
                --window-shadow: 0 34px 90px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(200, 0, 0, 0.16);
                --sidebar-bg: rgba(2, 8, 23, 0.9);
                --sidebar-hover: rgba(30, 64, 175, 0.26);
                --sidebar-border: rgba(96, 165, 250, 0.16);
                
                --topbar-bg: rgba(3, 10, 27, 0.94);
                --topbar-border: rgba(96, 165, 250, 0.16);
                
                --card-bg: rgba(20, 26, 108, 0.7);
                --card-bg-hover: rgba(24, 32, 120, 0.82);
                --card-border: rgba(200, 0, 0, 0.62);
                --card-border-effect: linear-gradient(145deg, rgba(255, 42, 42, 0.9), rgba(200, 0, 0, 0.32) 44%, rgba(255, 98, 98, 0.78));
                --card-border-top: rgba(200, 0, 0, 0.62);
                --card-shadow: 0 16px 34px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(200, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 0 18px rgba(200, 0, 0, 0.18);
                --card-shadow-hover: 0 20px 46px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(255, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 0 28px rgba(200, 0, 0, 0.32);
                --card-border-hover: rgba(200, 0, 0, 0.85);
                --card-border-effect-hover: linear-gradient(145deg, rgba(255, 84, 84, 1), rgba(200, 0, 0, 0.42) 42%, rgba(255, 138, 138, 0.95));
                --card-border-top-hover: rgba(200, 0, 0, 0.85);
                
                --text-high: #ffffff;
                --text-med: rgba(255, 255, 255, 0.95);
                --text-low: rgba(255, 255, 255, 0.7);
                --text-muted: rgba(255, 255, 255, 0.6);
                
                --icon-primary: #60a5fa;
                --icon-hover: #ffffff;
                --icon-shadow: drop-shadow(0 0 8px rgba(96, 165, 250, 0.24));
                --icon-shadow-hover: drop-shadow(0 0 16px rgba(96, 165, 250, 0.62));
                
                --btn-bg: rgba(255,255,255,0.07);
                --btn-border: rgba(147,197,253,0.18);
                --btn-hover: rgba(96,165,250,0.16);
                
                --cat-border: rgba(96, 165, 250, 0.18);
                --cat-gradient: transparent;
                
                --scroll-thumb: rgba(255,255,255,0.15);
                
                --logo-filter: drop-shadow(0 4px 12px rgba(0,0,0,0.4));
                --ia-fab-bg: var(--sistec-orange, #ff6a14);
                --ia-fab-text: #ffffff;
            }

            .app-shell.light-theme {
                /* LIGHT THEME */
                --bg-overlay: transparent;
                --window-bg: linear-gradient(145deg, rgba(252,254,255,0.98), rgba(241,246,251,0.94));
                --window-image-overlay: rgba(244, 248, 252, 0.9);
                --window-border: rgba(255,255,255,0.9);
                --window-shadow: 0 30px 80px rgba(20, 20, 110, 0.18), 0 0 0 1px rgba(20, 20, 110, 0.08);
                --sidebar-bg: rgba(248, 251, 253, 0.72);
                --sidebar-hover: rgba(20, 20, 110, 0.08); /* Sistec Navy Alpha */
                --sidebar-border: rgba(0, 0, 0, 0.05);
                
                --topbar-bg: rgba(245, 248, 251, 0.82);
                --topbar-border: rgba(0, 0, 0, 0.08);
                
                --card-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(245, 250, 255, 0.6));
                --card-bg-hover: linear-gradient(145deg, #ffffff, rgba(240, 248, 255, 0.9));
                --card-border: rgba(0, 0, 0, 0.05);
                --card-border-effect: linear-gradient(145deg, rgba(20, 20, 110, 0.32), rgba(20, 20, 110, 0.08) 44%, rgba(200, 0, 0, 0.24));
                --card-border-top: rgba(255, 255, 255, 1);
                --card-shadow: 0 12px 32px rgba(20, 20, 110, 0.12), inset 0 2px 2px #ffffff;
                --card-shadow-hover: 0 16px 40px rgba(20, 20, 110, 0.2), inset 0 2px 2px rgba(20, 20, 110, 0.15);
                --card-border-hover: rgba(20, 20, 110, 0.4);
                --card-border-effect-hover: linear-gradient(145deg, rgba(20, 20, 110, 0.52), rgba(20, 20, 110, 0.14) 44%, rgba(200, 0, 0, 0.38));
                --card-border-top-hover: rgba(20, 20, 110, 0.6);
                
                --text-high: #0f172a;
                --text-med: #1e293b;
                --text-low: #334155;
                --text-muted: #475569;
                
                --icon-primary: #14146e;
                --icon-hover: #141132;
                --icon-shadow: drop-shadow(0 2px 4px rgba(20, 20, 110, 0.2));
                --icon-shadow-hover: drop-shadow(0 4px 12px rgba(20, 20, 110, 0.4));
                
                --btn-bg: rgba(255,255,255,0.6);
                --btn-border: rgba(0,0,0,0.1);
                --btn-hover: rgba(255,255,255,0.9);
                
                --cat-border: rgba(0, 0, 0, 0.1);
                --cat-gradient: transparent;
                
                --scroll-thumb: rgba(0,0,0,0.2);
                --logo-filter: drop-shadow(0 2px 8px rgba(0,0,0,0.1));
                --ia-fab-bg: var(--sistec-orange, #ff6a14);
            }

            .app-shell {
                position: fixed; inset: 0; z-index: 50;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: clamp(1rem, 3vw, 2.25rem);
                background: url('bg_farm_sistec.webp') center/cover no-repeat;
                font-family: 'Inter', system-ui, sans-serif;
                opacity: 0;
                transition: opacity 0.4s ease, color 0.4s ease;
                overflow: hidden;
                color: var(--text-high);
            }
            
            .app-shell::before {
                content: '';
                position: fixed; inset: 0; z-index: -1;
                background: var(--bg-overlay);
                backdrop-filter: none;
                -webkit-backdrop-filter: none;
                transition: background 0.4s ease;
            }

            .launcher-window {
                width: min(1180px, calc(100vw - 2rem));
                height: min(720px, calc(100vh - 2rem));
                min-height: 560px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                position: relative;
                border-radius: 18px;
                background:
                    linear-gradient(var(--window-image-overlay), var(--window-image-overlay)),
                    url('bg_frigo_sistec.webp') center/cover no-repeat,
                    var(--window-bg);
                border: 1px solid var(--window-border);
                box-shadow: var(--window-shadow);
                backdrop-filter: blur(26px) saturate(135%);
                -webkit-backdrop-filter: blur(26px) saturate(135%);
                transform: translateY(18px) scale(0.985);
                transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s, border-color 0.35s;
            }

            .app-shell[style*="opacity: 1"] .launcher-window {
                transform: translateY(0) scale(1);
            }

            .launcher-window::before {
                content: '';
                position: absolute;
                inset: 0;
                background: rgba(1, 4, 14, 0.42);
                pointer-events: none;
                z-index: 0;
            }

            .app-shell.light-theme .launcher-window::before {
                background: linear-gradient(135deg, rgba(255,255,255,0.46), rgba(244,247,250,0.18));
            }

            .launcher-window > * {
                position: relative;
                z-index: 1;
            }

            /* NEW: Container for Sidebar and Main content */
            .shell-body {
                display: flex;
                flex: 1;
                min-height: 0;
                overflow: hidden;
                width: 100%;
            }

            /* SIDEBAR (Rail) - Now starts below topbar */
            .shell-sidebar {
                width: 90px;
                display: flex; flex-direction: column; align-items: center;
                background: var(--sidebar-bg);
                border-right: 1px solid var(--sidebar-border);
                backdrop-filter: blur(12px);
                padding: 1.5rem 0;
                gap: 1.5rem;
                z-index: 10;
                transition: all 0.4s ease;
                flex-shrink: 0;
            }
            .sidebar-item {
                display: flex; flex-direction: column; align-items: center; gap: 0.35rem;
                color: var(--text-muted);
                cursor: pointer;
                transition: all 0.2s;
                position: relative;
                width: 100%;
                padding: 0.5rem 0;
            }
            .sidebar-item:hover {
                color: var(--icon-primary);
                background: var(--sidebar-hover);
            }
            .sidebar-item::before {
                content: '';
                position: absolute; left: 0; top: 10%; bottom: 10%; width: 3px;
                background: var(--icon-primary);
                border-radius: 0 4px 4px 0;
                transform: scaleY(0); transition: transform 0.2s;
            }
            .sidebar-item:hover::before { transform: scaleY(1); }
            
            .sidebar-icon { font-size: 1.7rem; }
            .sidebar-label { font-size: 0.65rem; font-weight: 500; text-align: center; line-height: 1.2; padding: 0 4px; }

            /* MAIN AREA (Content) */
            .shell-main {
                flex: 1;
                display: flex; flex-direction: column;
                height: 100%;
                min-width: 0;
                position: relative;
            }

            /* TOPBAR (HUD) - Now 100% width */
            .shell-topbar {
                display: flex; align-items: center; justify-content: space-between;
                padding: 0 1.35rem 0 1.5rem;
                height: 76px; width: 100%; flex-shrink: 0;
                background: var(--topbar-bg);
                border-bottom: 1px solid var(--topbar-border);
                backdrop-filter: blur(12px);
                z-index: 20;
                transition: all 0.4s ease;
                position: relative;
            }
            .shell-topbar::after {
                content: '';
                position: absolute;
                bottom: 0; left: 0;
                width: 200px; height: 3px;
                background: linear-gradient(90deg, #c80000, transparent);
                opacity: 0.6;
            }
            
            .topbar-logo { display: flex; align-items: center; gap: 1rem; }
            .topbar-logo img { 
                width: 184px;
                height: 48px;
                object-fit: contain;
                filter: var(--logo-filter); 
                transition: filter 0.4s ease;
            }
            .topbar-logo h2 { color: var(--text-high); font-size: 1.2rem; font-weight: 700; letter-spacing: 0.02em; }

            .topbar-info {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                gap: 0.22rem;
                color: var(--text-low);
                font-size: 0.78rem;
                line-height: 1.2;
                white-space: nowrap;
                min-width: 176px;
            }
            .topbar-info-row {
                display: flex;
                align-items: center;
                gap: 0.72rem;
            }
            .topbar-info strong { color: var(--text-high); font-weight: 700; margin-left: 0.25rem; }

            .topbar-actions {
                display: flex; align-items: center; gap: 0.75rem;
            }
            .action-btn {
                display: flex; align-items: center; gap: 0.4rem;
                background: var(--btn-bg);
                color: var(--text-high);
                border: 1px solid var(--btn-border);
                padding: 0.4rem 0.8rem;
                border-radius: 6px;
                font-size: 0.8rem; font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;
            }
            .action-btn:hover { background: var(--btn-hover); color: var(--text-high); }
            .action-btn .icon { font-size: 1.1rem; }
            
            .action-btn.danger-close:hover {
                background: rgba(255, 60, 60, 0.4); color: white;
            }

            /* SEARCH BAR */
            .topbar-search {
                flex: 1;
                max-width: 430px;
                margin: 0 1.4rem;
                position: relative;
                display: flex;
                align-items: center;
                transition: all 0.4s ease;
            }
            .search-wrapper {
                position: relative;
                width: 100%;
                display: flex;
                align-items: center;
            }
            .search-input {
                width: 100%;
                height: 42px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 10px;
                padding: 0 1rem 0 3rem;
                color: var(--text-high);
                font-size: 0.9rem;
                outline: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .search-input::placeholder { color: var(--text-muted); opacity: 0.6; }
            .search-input:focus {
                background: rgba(255, 255, 255, 0.12);
                border-color: var(--icon-primary);
                box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.16), 0 8px 16px rgba(0, 0, 0, 0.2);
            }
            .app-shell.light-theme .search-input {
                background: rgba(0, 0, 0, 0.04);
                border-color: rgba(0, 0, 0, 0.08);
                color: #0f172a;
            }
            .app-shell.light-theme .search-input:focus {
                background: #ffffff;
                box-shadow: 0 0 0 4px rgba(20, 20, 110, 0.08), 0 8px 16px rgba(0, 0, 0, 0.06);
            }
            .search-icon {
                position: absolute;
                left: 1rem;
                color: var(--text-muted);
                font-size: 1.3rem;
                pointer-events: none;
                transition: color 0.3s;
            }
            .search-input:focus + .search-icon { color: var(--icon-primary); }
            
            .no-results {
                grid-column: 1 / -1;
                text-align: center;
                padding: 3rem;
                color: var(--text-muted);
                font-style: italic;
                display: none;
            }

            /* IA FLOATING ACTION BUTTON (FAB) */
            .ia-fab {
                position: absolute;
                right: 1.25rem;
                bottom: 1.25rem;
                width: 64px;
                height: 64px;
                border-radius: 50%;
                background: var(--ia-fab-bg);
                color: var(--ia-fab-text);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 8px 24px rgba(255, 106, 20, 0.4);
                border: none;
                z-index: 100;
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            .ia-fab:hover {
                transform: scale(1.1) rotate(5deg);
                box-shadow: 0 12px 32px rgba(255, 106, 20, 0.6);
            }
            .ia-fab .icon { font-size: 2rem; }

            /* CONTENT WRAPPER */
            .launch-content {
                flex: 1;
                overflow-y: auto;
                padding: 1.35rem 1.45rem 5rem;
                display: flex; justify-content: center;
            }
            .launch-content::-webkit-scrollbar { width: 8px; }
            .launch-content::-webkit-scrollbar-track { background: transparent; }
            .launch-content::-webkit-scrollbar-thumb { background: var(--scroll-thumb); border-radius: 4px; }

            .categories-container {
                width: 100%;
                max-width: none;
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 0.55rem 1rem;
                grid-auto-rows: minmax(68px, auto);
                padding-bottom: 0.25rem;
                align-items: start;
            }
            .category-column {
                display: flex;
                flex-direction: column;
                gap: 0.82rem;
                min-width: 0;
            }
            .category-section {
                display: contents;
            }
            .category-section h3 {
                color: var(--text-med);
                font-size: 0.92rem;
                font-weight: 700;
                letter-spacing: 0.02em;
                min-height: 68px;
                margin: 0;
                padding: 0.2rem 0 0.62rem;
                border-bottom: 2px solid var(--cat-border);
                text-align: left;
                background: transparent;
                box-shadow: none;
                transition: color 0.4s ease, border-color 0.4s ease;
                display: flex;
                align-items: flex-end;
                grid-column: var(--desktop-col);
                grid-row: var(--title-row);
            }
            .category-title-text {
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
                line-height: 1.1;
            }
            .category-title-text::before {
                content: '';
                display: inline-block;
                width: 7px; height: 7px;
                background: #c80000;
                border-radius: 50%;
                flex-shrink: 0;
                box-shadow: 0 0 10px rgba(200,0,0,0.35);
            }
            .launch-grid {
                display: contents;
            }
            .launch-card {
                min-height: 68px;
                padding: 0.72rem 0.78rem;
                background: var(--card-bg);
                border-radius: 12px;
                display: grid;
                grid-template-columns: 34px minmax(0, 1fr);
                align-items: center;
                justify-content: flex-start;
                column-gap: 0.68rem;
                cursor: pointer;
                border: none;
                box-shadow: var(--card-shadow);
                transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
                position: relative;
                z-index: 1;
                overflow: hidden;
                isolation: isolate;
                grid-column: var(--desktop-col);
            }

            /* Identity border effect without changing the solid card fill */
            .launch-card::before {
                content: '';
                position: absolute;
                inset: 0;
                border-radius: 12px;
                padding: 1.35px;
                background: var(--card-border-effect, var(--card-border));
                -webkit-mask: 
                    linear-gradient(#fff 0 0) content-box, 
                    linear-gradient(#fff 0 0);
                -webkit-mask-composite: xor;
                mask-composite: exclude;
                pointer-events: none;
                transition: all 0.35s ease;
                z-index: 2;
                opacity: 0.96;
            }

            /* Subtle top-edge highlight */
            .launch-card::after {
                content: '';
                position: absolute;
                top: 0; left: 12%; right: 12%;
                height: 2px;
                background: linear-gradient(90deg, transparent, rgba(255, 70, 70, 0.92), transparent);
                border-radius: 0 0 50% 50%;
                pointer-events: none;
                transition: all 0.35s ease;
                z-index: 3;
                box-shadow: 0 0 14px rgba(200, 0, 0, 0.36);
            }

            .launch-card:hover {
                background: var(--card-bg-hover);
                transform: translateY(-5px) scale(1.03);
                box-shadow: 
                    var(--card-shadow-hover),
                    0 0 25px rgba(200, 0, 0, 0.25),
                    0 0 50px rgba(200, 0, 0, 0.12);
            }

            .launch-card:hover::before {
                background: var(--card-border-effect-hover, var(--card-border-hover));
                padding: 1.8px;
                opacity: 1;
            }

            .launch-card:hover::after {
                left: 8%; right: 8%;
                height: 2.5px;
                background: rgba(255, 0, 0, 0.9);
                box-shadow: 0 0 15px rgba(200, 0, 0, 0.6);
            }

            .launch-icon {
                font-size: 1.65rem;
                color: var(--icon-primary);
                transition: color 0.3s, transform 0.3s;
                filter: var(--icon-shadow);
                flex-shrink: 0;
            }
            .launch-card:hover .launch-icon {
                color: var(--icon-hover);
                transform: scale(1.15);
                filter: var(--icon-shadow-hover);
            }
            .launch-text-wrapper {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                min-width: 0;
            }
            .launch-label {
                color: var(--text-high);
                font-size: 0.8rem;
                font-weight: 700;
                text-align: left;
                line-height: 1.1;
                word-wrap: break-word;
                letter-spacing: 0.02em;
            }
            .launch-desc {
                margin-top: 0.18rem;
                color: var(--text-low);
                font-size: 0.68rem;
                line-height: 1.18;
                text-align: left;
            }

            @media (max-width: 1100px) {
                .categories-container { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.35rem; grid-auto-rows: auto; }
                .category-section { display: flex; flex-direction: column; min-width: 0; }
                .category-section h3,
                .launch-card { grid-column: auto !important; grid-row: auto !important; }
                .launch-grid { display: grid; grid-template-columns: 1fr; gap: 0.55rem; width: 100%; }
                .topbar-info { display: none; }
            }
            @media (max-height: 680px) {
                .launcher-window { min-height: 0; height: calc(100vh - 1.5rem); }
                .launch-content { padding-top: 1rem; }
                .categories-container { grid-auto-rows: minmax(62px, auto); }
                .category-section h3 { min-height: 62px; padding-top: 0.1rem; padding-bottom: 0.5rem; }
                .launch-card { min-height: 68px; padding-top: 0.62rem; padding-bottom: 0.62rem; }
            }
            @media (max-width: 800px) {
                .launcher-window { height: calc(100vh - 1rem); width: calc(100vw - 1rem); border-radius: 14px; }
                .shell-topbar { flex-wrap: wrap; height: auto; min-height: 112px; padding: 0.75rem 1rem; gap: 0.75rem; }
                .topbar-search { order: 3; flex-basis: 100%; max-width: none; margin: 0; }
                .categories-container { grid-template-columns: 1fr; }
            }
            @media (max-width: 600px) {
                .shell-sidebar { display: none; }
                .launch-content { padding: 1.5rem; }
                .ia-fab { right: 1rem; bottom: 1rem; width: 56px; height: 56px; }
            }
        </style>

        <div class="launcher-window" role="dialog" aria-label="Sistec Manager Launcher">
        <!-- TOPBAR (HUD) - Window header -->
        <header class="shell-topbar">
            <div class="topbar-logo">
                <img src="${isLight ? 'sistec_manager_light.png' : 'sistec_manager.png'}" alt="Sistec Manager" />
            </div>

            <!-- SEARCH BAR -->
            <div class="topbar-search">
                <div class="search-wrapper">
                    <input type="text" id="app-search" class="search-input" placeholder="O que você deseja acessar? (ex: Compras, Financeiro...)" autocomplete="off">
                    <span class="material-symbols-outlined search-icon">search</span>
                </div>
            </div>

            <div class="topbar-info">
                <div class="topbar-info-row">
                    <span>Usuário: <strong>SISTEC_MASTER</strong></span>
                </div>
                <div class="topbar-info-row">
                    <span>Empresa: <strong>Filial Principal</strong></span>
                    <span>Filial: <strong>01</strong></span>
                </div>
            </div>

            <div class="topbar-actions">
                <button id="btn-theme-toggle" class="action-btn" title="Alternar Tema">
                    <span class="material-symbols-outlined icon theme-icon">
                        ${isLight ? 'dark_mode' : 'light_mode'}
                    </span>
                </button>
                <button class="action-btn" title="Trocar Usuário">
                    <span class="material-symbols-outlined icon">switch_account</span>
                </button>
                <button id="btn-sair-top" class="action-btn danger-close" title="Sair do Sistema">
                    <span class="material-symbols-outlined icon">close</span>
                </button>
            </div>
        </header>

        <div class="shell-body">
            <!-- SIDEBAR (Left Utilities) - Now below Topbar -->
            <aside class="shell-sidebar">
                <div class="sidebar-item" title="E-mail">
                    <span class="material-symbols-outlined sidebar-icon">mail</span>
                    <span class="sidebar-label">E-mail</span>
                </div>
                <div class="sidebar-item" title="TeamViewer">
                    <span class="material-symbols-outlined sidebar-icon">screen_share</span>
                    <span class="sidebar-label">TeamViewer</span>
                </div>
                <div class="sidebar-item" title="Suporte Remoto">
                    <span class="material-symbols-outlined sidebar-icon">support_agent</span>
                    <span class="sidebar-label">Suporte</span>
                </div>
                <div class="sidebar-item" title="Alterar Senha">
                    <span class="material-symbols-outlined sidebar-icon">lock_reset</span>
                    <span class="sidebar-label">Senha</span>
                </div>
                
                <div style="flex: 1"></div>
                
                <div class="sidebar-item" title="Configurações">
                    <span class="material-symbols-outlined sidebar-icon">settings</span>
                    <span class="sidebar-label">Opções</span>
                </div>
            </aside>

            <!-- MAIN AREA -->
            <main class="shell-main">
                <!-- SCRoLLABLE LAUNCH GRID -->
                <section class="launch-content">
                    <div class="categories-container">
                        ${desktopGridSections.map(cat => `
                            <div class="category-section" data-title="${cat.title}" style="--desktop-col:${cat.desktopCol}; --title-row:${cat.titleRow};">
                                <h3><span class="category-title-text">${cat.title}</span></h3>
                                <div class="launch-grid">
                                    ${cat.apps.map((app, appIndex) => `
                                        <div class="launch-card" style="--desktop-col:${cat.desktopCol}; grid-row:${cat.cardRows[appIndex]};" data-id="${app.route || app.id}" data-search="${(app.search || `${app.code} ${app.desc} ${app.id}`).toLowerCase()}">
                                            <span class="material-symbols-outlined launch-icon">${app.icon}</span>
                                            <div class="launch-text-wrapper">
                                                <span class="launch-label">${app.code || app.name}</span>
                                                <span class="launch-desc">${app.desc}</span>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                        <div id="search-no-results" class="no-results">
                            Nenhum aplicativo encontrado para sua busca.
                        </div>
                    </div>
                </section>
                
                <!-- IA FLOATING ACTION BUTTON (FAB) -->
                <button id="btn-ia-fab" class="ia-fab" title="Sistec IA">
                    <span class="material-symbols-outlined icon">auto_awesome</span>
                </button>
            </main>
        </div>
        </div>
    `;

    container.innerHTML = html;
    document.getElementById('app').innerHTML = '';
    document.getElementById('app').appendChild(container);

    // Fade in overlay
    requestAnimationFrame(() => {
        container.style.opacity = '1';
    });

    // Theme toggle handling
    const btnTheme = container.querySelector('#btn-theme-toggle');
    const themeIcon = container.querySelector('.theme-icon');
    const launcherLogo = container.querySelector('.topbar-logo img');
    if (btnTheme) {
        btnTheme.addEventListener('click', () => {
            const isNowLight = container.classList.toggle('light-theme');
            localStorage.setItem('sistec-theme', isNowLight ? 'light' : 'dark');
            themeIcon.textContent = isNowLight ? 'dark_mode' : 'light_mode';
            if (launcherLogo) {
                launcherLogo.src = isNowLight ? 'sistec_manager_light.png' : 'sistec_manager.png';
            }
        });
    }

    // Handle clicks
    const btnSair = container.querySelector('#btn-sair-top');
    if (btnSair) {
        btnSair.addEventListener('click', () => {
            [
                'sistec-user',
                'sistec-authenticated',
                'sistec-empresa-nome',
                'sistec-empresa-cod',
                'sistec-filial-nome',
                'sistec-filial-cod',
                'sistec-last-app',
                'sistec-admin-state',
                'sistec-industria-state'
            ].forEach(key => localStorage.removeItem(key));
            container.style.opacity = '0';
            setTimeout(() => window.location.reload(), 400);
        });
    }

    // IA FAB click
    const btnIa = container.querySelector('#btn-ia-fab');
    if (btnIa) {
        btnIa.addEventListener('click', () => {
            if (onSelectApp) onSelectApp('IA');
        });
    }

    // Staggered entrance animation for cards
    const sections = container.querySelectorAll('.category-section');
    sections.forEach((section, sIndex) => {
        const cards = section.querySelectorAll('.launch-card');
        cards.forEach((card, cIndex) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px) scale(0.96)';

            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease-out, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';

                setTimeout(() => {
                    card.style.transition = 'all 0.25s cubic-bezier(0.25, 1, 0.5, 1)';
                }, 600);

            }, (sIndex * 100) + (cIndex * 30) + 100);
        });
    });

    // Card click handlers
    container.querySelectorAll('.launch-card').forEach(card => {
        card.addEventListener('click', () => {
            const appId = card.dataset.id;
            if (appId && onSelectApp) {
                container.style.opacity = '0';
                setTimeout(() => onSelectApp(appId), 300);
            }
        });
    });

    // Global Search Logic
    const searchInput = container.querySelector('#app-search');
    const noResults = container.querySelector('#search-no-results');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            const allCards = container.querySelectorAll('.launch-card');
            const allSections = container.querySelectorAll('.category-section');

            let totalVisible = 0;

            allCards.forEach(card => {
                const searchData = card.getAttribute('data-search');
                const isMatch = searchData.includes(term);

                if (isMatch) {
                    card.style.display = 'flex';
                    // Re-apply entrance style if it was hidden
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                    totalVisible++;
                } else {
                    card.style.display = 'none';
                }
            });

            allSections.forEach(section => {
                const hasVisible = Array.from(section.querySelectorAll('.launch-card'))
                    .some(c => c.style.display !== 'none');
                section.style.display = hasVisible ? '' : 'none';
            });

            if (noResults) {
                noResults.style.display = (totalVisible === 0 && term !== '') ? 'block' : 'none';
            }
        });

        // Shortcut: focus search on '/' key
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && document.activeElement !== searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }
};
