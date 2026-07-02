export const escapeHtml = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

export const fmtMoney = (value) => Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

export const fmtNumber = (value, digits = 0) => Number(value || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
});

export const pct = (value) => `${fmtNumber(value, 1)}%`;

export const notify = (message, type = 'success') => {
    if (window.showSistecToast) {
        window.showSistecToast(message, type);
    }
};

export const renderIcon = (name, cls = '') =>
    `<span class="material-symbols-outlined ${cls}">${escapeHtml(name)}</span>`;

export const statusClass = (status) => {
    const normalized = String(status || '').toLowerCase();
    if (['ativo', 'aprovado', 'liberado', 'concluido', 'pago', 'ok'].some(s => normalized.includes(s))) return 'ok';
    if (['atencao', 'pendente', 'analise', 'programado', 'separacao'].some(s => normalized.includes(s))) return 'warn';
    if (['bloqueado', 'reprovado', 'atrasado', 'critico', 'erro'].some(s => normalized.includes(s))) return 'danger';
    return 'info';
};

export const renderBadge = (status) =>
    `<span class="proto-badge ${statusClass(status)}">${escapeHtml(status)}</span>`;

export const renderKpi = ({ label, value, detail, icon = 'monitoring', tone = 'info' }) => `
    <div class="proto-kpi ${tone}">
        <div class="proto-kpi-icon">${renderIcon(icon)}</div>
        <div>
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
            ${detail ? `<small>${escapeHtml(detail)}</small>` : ''}
        </div>
    </div>
`;

export const renderEmpty = (message, icon = 'search_off') => `
    <div class="proto-empty">
        ${renderIcon(icon)}
        <span>${escapeHtml(message)}</span>
    </div>
`;

export const commonPrototypeStyles = `
    .proto-page {
        --proto-accent: var(--mod-accent, #2563eb);
        --proto-brand-red: #c80000;
        --proto-brand-blue: #14146e;
        --proto-card-bg: rgba(20, 26, 108, 0.7);
        --proto-card-bg-soft: rgba(20, 26, 108, 0.52);
        --proto-card-bg-hover: rgba(24, 32, 120, 0.82);
        --proto-card-bg-active: rgba(24, 32, 120, 0.88);
        --proto-card-line: linear-gradient(160deg, rgba(200, 0, 0, 0.48) 0%, rgba(96, 165, 250, 0.34) 52%, rgba(200, 0, 0, 0.16) 100%);
        --proto-card-line-hover: linear-gradient(160deg, rgba(255, 0, 0, 0.58) 0%, rgba(96, 165, 250, 0.5) 50%, rgba(200, 0, 0, 0.42) 100%);
        width: min(1600px, 100%);
        margin: 0 auto;
        padding-bottom: 3rem;
    }

    .proto-page *, .proto-page *::before, .proto-page *::after { box-sizing: border-box; }

    .proto-head {
        display: flex;
        justify-content: space-between;
        gap: 1.25rem;
        align-items: flex-start;
        margin-bottom: 1.6rem;
    }

    .proto-title-row {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 0;
    }

    .proto-title-icon {
        width: 42px;
        height: 42px;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        background: linear-gradient(135deg, var(--proto-accent), rgba(255,255,255,0.18));
        box-shadow: 0 14px 34px rgba(0,0,0,0.25);
        flex-shrink: 0;
    }

    .proto-title-icon .material-symbols-outlined { font-size: 1.35rem; }

    .proto-head h1 {
        margin: 0;
        font-size: 1.35rem;
        line-height: 1.1;
        letter-spacing: 0;
        font-weight: 650;
    }

    .proto-subtitle {
        margin-top: 0.38rem;
        color: rgba(255,255,255,0.42);
        font-size: 0.82rem;
        line-height: 1.5;
    }

    .proto-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
        justify-content: flex-end;
    }

    .proto-btn {
        border: 0;
        min-height: 38px;
        border-radius: 8px;
        padding: 0.55rem 0.9rem;
        font: inherit;
        font-size: 0.78rem;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.35rem;
        color: #fff;
        background: rgba(255,255,255,0.08);
        transition: transform 0.15s, background 0.15s, opacity 0.15s;
        white-space: nowrap;
    }

    .proto-btn:hover { transform: translateY(-1px); background: rgba(255,255,255,0.13); }
    .proto-btn.primary { background: linear-gradient(135deg, var(--proto-accent), color-mix(in srgb, var(--proto-accent) 74%, #ffffff)); }
    .proto-btn.danger { color: #fecaca; background: rgba(239,68,68,0.12); }
    .proto-btn:disabled { opacity: 0.58; cursor: not-allowed; transform: none; }
    .proto-btn .material-symbols-outlined { font-size: 1rem; }

    .proto-kpis {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1rem;
        align-items: stretch;
        margin-bottom: 1.25rem;
    }

    .proto-kpi {
        background: var(--proto-card-bg);
        border-radius: 12px;
        padding: 1.2rem;
        min-height: 112px;
        display: grid;
        grid-template-columns: 36px minmax(0, 1fr);
        align-items: center;
        gap: 1rem;
        border: 1px solid rgba(96,165,250,0.11);
        position: relative;
        transition: transform 0.15s, background 0.15s, box-shadow 0.15s;
    }

    .proto-kpi-icon {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(96,165,250,0.12);
        color: var(--proto-accent);
        flex-shrink: 0;
    }

    .proto-kpi span {
        display: block;
        font-size: 0.65rem;
        color: rgba(255,255,255,0.42);
        text-transform: uppercase;
        font-weight: 600;
        letter-spacing: 0.06em;
    }

    .proto-kpi strong {
        display: block;
        margin-top: 0.34rem;
        font-size: 1.28rem;
        line-height: 1.18;
        font-weight: 650;
        color: #fff;
    }

    .proto-kpi small {
        display: block;
        margin-top: 0.38rem;
        color: rgba(255,255,255,0.38);
        font-size: 0.72rem;
        line-height: 1.4;
    }

    .proto-kpi.ok .proto-kpi-icon { color: #34d399; background: rgba(52,211,153,0.1); }
    .proto-kpi.warn .proto-kpi-icon { color: #fbbf24; background: rgba(251,191,36,0.1); }
    .proto-kpi.danger .proto-kpi-icon { color: #f87171; background: rgba(248,113,113,0.1); }

    .proto-workspace {
        display: grid;
        grid-template-columns: 320px minmax(0, 1fr);
        column-gap: 1.25rem;
        row-gap: 1.25rem;
        align-items: stretch;
    }

    .proto-workspace > .proto-panel {
        height: 100%;
    }

    .proto-panel {
        background: var(--proto-card-bg);
        border: 1px solid rgba(96,165,250,0.11);
        border-radius: 12px;
        padding: 1.25rem;
        min-width: 0;
        margin-top: 0;
        position: relative;
        transition: background 0.15s, box-shadow 0.15s;
    }

    .proto-panel::before,
    .proto-kpi::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1px;
        background: var(--proto-card-line);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
    }

    .proto-panel:hover::before,
    .proto-kpi:hover::before {
        background: var(--proto-card-line-hover);
    }

    .proto-panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.25rem;
    }

    .proto-panel-title {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        color: rgba(255,255,255,0.68);
        font-size: 0.74rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
    }

    .proto-panel > .proto-panel-title:first-child {
        margin-bottom: 1.25rem;
    }

    .proto-panel-title .material-symbols-outlined { color: var(--proto-accent); font-size: 1rem; }

    .proto-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }

    .proto-card-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
        align-items: stretch;
    }

    .proto-list-item {
        border: 1px solid rgba(96,165,250,0.11);
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        cursor: pointer;
        background: var(--proto-card-bg-soft);
        border-radius: 10px;
        padding: 1.05rem;
        display: grid;
        gap: 0.6rem;
        position: relative;
        transition: transform 0.15s, background 0.15s, box-shadow 0.15s;
    }

    .proto-card-grid .proto-list-item {
        min-height: 128px;
        align-content: start;
    }

    .proto-list-item:hover,
    .proto-list-item.active {
        transform: translateY(-1px);
        background: var(--proto-card-bg-hover);
        border-color: rgba(96,165,250,0.22);
    }

    .proto-list-item.active {
        background: var(--proto-card-bg-active);
        border-color: rgba(96,165,250,0.44);
        box-shadow: inset 3px 0 0 rgba(37,99,235,0.72);
    }

    .proto-list-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.85rem;
    }

    .proto-list-name {
        font-size: 0.9rem;
        font-weight: 600;
        line-height: 1.35;
        color: #fff;
    }

    .proto-list-meta {
        color: rgba(255,255,255,0.45);
        font-size: 0.74rem;
        line-height: 1.5;
    }

    .proto-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 24px;
        padding: 0.25rem 0.62rem;
        border-radius: 999px;
        font-size: 0.62rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        white-space: nowrap;
    }

    .proto-badge.ok { color: #34d399; background: rgba(52,211,153,0.1); }
    .proto-badge.warn { color: #fbbf24; background: rgba(251,191,36,0.1); }
    .proto-badge.danger { color: #f87171; background: rgba(248,113,113,0.1); }
    .proto-badge.info { color: #93c5fd; background: rgba(147,197,253,0.1); }

    .proto-tabs {
        position: relative;
        display: flex;
        align-items: flex-end;
        gap: 0.18rem;
        overflow-x: auto;
        padding: 0.45rem 0.35rem 0;
        margin: 0 -0.35rem 1.2rem;
        min-height: 50px;
        border-bottom: 0;
        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    .proto-tabs::-webkit-scrollbar { display: none; }

    .proto-tabs::after {
        content: '';
        position: absolute;
        left: 0.35rem;
        right: 0.35rem;
        bottom: 0;
        height: 1px;
        background: color-mix(in srgb, var(--proto-accent) 34%, rgba(255,255,255,0.1));
        opacity: 0.65;
        pointer-events: none;
    }

    .proto-tab {
        position: relative;
        border: 0;
        color: rgba(255,255,255,0.56);
        background: var(--proto-card-bg-soft);
        padding: 0.68rem 1.05rem 0.7rem;
        border-radius: 13px 13px 0 0;
        cursor: pointer;
        font: inherit;
        font-size: 0.78rem;
        font-weight: 600;
        white-space: nowrap;
        min-height: 42px;
        margin-bottom: 0;
        transform: translateY(6px);
        transition: color 0.15s, background 0.15s, box-shadow 0.15s, transform 0.15s;
        isolation: isolate;
    }

    .proto-tab:hover {
        color: #fff;
        background: var(--proto-card-bg-hover);
        transform: translateY(4px);
    }

    .proto-tab.active {
        color: #fff;
        background: linear-gradient(180deg, color-mix(in srgb, var(--proto-card-bg-active) 82%, var(--proto-accent)), var(--proto-card-bg-active));
        box-shadow: 0 -10px 22px rgba(0,0,0,0.18), inset 0 2px 0 color-mix(in srgb, var(--proto-accent) 78%, #ffffff);
        transform: translateY(0);
        z-index: 2;
    }

    .proto-tab.active::after {
        content: '';
        position: absolute;
        left: 0.75rem;
        right: 0.75rem;
        bottom: 0;
        height: 2px;
        background: var(--proto-card-bg-active);
        z-index: 3;
    }

    .proto-tab.active::before {
        content: '';
        position: absolute;
        left: 0.65rem;
        right: 0.65rem;
        top: 0;
        height: 2px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--proto-accent) 78%, #ffffff);
        opacity: 0.95;
    }

    .proto-grid {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: 1.25rem;
        row-gap: 1.25rem;
        align-items: end;
    }

    .proto-grid + .proto-grid,
    .proto-grid + .proto-field,
    .proto-field + .proto-grid,
    .proto-field + .proto-field,
    .proto-grid + .proto-panel,
    .proto-panel + .proto-grid,
    .proto-flow + .proto-grid,
    .proto-grid + .proto-flow {
        margin-top: 1.25rem;
    }

    .proto-grid > .proto-field,
    .proto-grid > .proto-panel {
        margin-top: 0;
    }

    .proto-grid > .proto-field { grid-column: span 6; }
    .proto-grid > .proto-panel { grid-column: span 6; }
    .proto-grid.three > .proto-field { grid-column: span 4; }
    .proto-grid.three > .proto-panel { grid-column: span 4; }
    .proto-grid.four > .proto-field { grid-column: span 3; }
    .proto-grid.four > .proto-panel { grid-column: span 3; }
    .proto-grid > .span-2 { grid-column: span 2; }
    .proto-grid > .span-3 { grid-column: span 3; }
    .proto-grid > .span-4 { grid-column: span 4; }
    .proto-grid > .span-5 { grid-column: span 5; }
    .proto-grid > .span-6 { grid-column: span 6; }
    .proto-grid > .span-7 { grid-column: span 7; }
    .proto-grid > .span-8 { grid-column: span 8; }
    .proto-grid > .span-9 { grid-column: span 9; }
    .proto-grid > .span-10 { grid-column: span 10; }
    .proto-grid > .span-12 { grid-column: 1 / -1; }

    .proto-panel .proto-grid {
        column-gap: 1.25rem;
        row-gap: 1.25rem;
        align-items: start;
    }

    .proto-field {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 0.58rem;
    }

    .proto-field label {
        color: rgba(255,255,255,0.4);
        font-size: 0.66rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: 600;
    }

    .proto-field input,
    .proto-field select,
    .proto-field textarea {
        width: 100%;
        min-width: 0;
        border: 1px solid rgba(255,255,255,0.075);
        background: rgba(2,8,23,0.32);
        color: #fff;
        border-radius: 8px;
        padding: 0.82rem 0.95rem;
        outline: none;
        font: inherit;
        font-size: 0.88rem;
        font-weight: 400;
    }

    .proto-field textarea { resize: vertical; min-height: 96px; line-height: 1.5; }

    .proto-panel .proto-field {
        gap: 0.42rem;
    }

    .proto-panel .proto-field label {
        font-size: 0.58rem;
    }

    .proto-panel .proto-field input,
    .proto-panel .proto-field select,
    .proto-panel .proto-field textarea {
        min-height: 40px;
        padding: 0.62rem 0.78rem;
        font-size: 12px;
    }

    .proto-panel .proto-field textarea {
        min-height: 78px;
    }

    .proto-field input:focus,
    .proto-field select:focus,
    .proto-field textarea:focus {
        border-color: color-mix(in srgb, var(--proto-accent) 70%, #ffffff);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--proto-accent) 18%, transparent);
    }

    .proto-field input[readonly] { color: rgba(255,255,255,0.55); background: var(--proto-card-bg-soft); }
    .proto-field select option { color: #111827; background: #fff; }

    .proto-checks {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem 1rem;
    }

    .proto-check {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        color: rgba(255,255,255,0.58);
        font-size: 0.82rem;
        line-height: 1.4;
    }

    .proto-check input { accent-color: var(--proto-accent); }

    .proto-table-wrap { width: 100%; overflow-x: auto; }

    .proto-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: 0.82rem;
    }

    .proto-table th {
        text-align: left;
        color: rgba(255,255,255,0.36);
        font-size: 0.66rem;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        padding: 0.85rem 0.95rem;
        border-bottom: 1px solid rgba(255,255,255,0.06);
        white-space: nowrap;
        font-weight: 600;
    }

    .proto-table td {
        padding: 0.92rem 0.95rem;
        border-bottom: 1px solid rgba(255,255,255,0.04);
        color: rgba(255,255,255,0.74);
        vertical-align: middle;
        line-height: 1.45;
    }

    .proto-table tbody tr:nth-child(odd) td { background: rgba(255,255,255,0.03); }
    .proto-table tbody tr:nth-child(even) td { background: rgba(96,165,250,0.085); }
    .proto-table tbody tr:hover td { background: rgba(255,255,255,0.055); }
    .proto-table .strong { color: #fff; font-weight: 600; }
    .proto-table .right { text-align: right; }

    .proto-split {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
        gap: 1.25rem;
        align-items: stretch;
    }

    .proto-split > .proto-panel {
        height: 100%;
        display: flex;
        flex-direction: column;
    }

    .proto-flow {
        display: grid;
        gap: 0.75rem;
    }

    .proto-flow-step {
        display: grid;
        grid-template-columns: 36px minmax(0, 1fr) auto;
        gap: 0.85rem;
        align-items: center;
        background: var(--proto-card-bg-soft);
        border: 1px solid rgba(96,165,250,0.11);
        border-radius: 10px;
        padding: 0.9rem;
        position: relative;
    }

    .proto-flow-step .step-ico {
        width: 30px;
        height: 30px;
        border-radius: 9px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--proto-accent);
        background: rgba(96,165,250,0.12);
    }

    .proto-progress {
        height: 7px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(255,255,255,0.08);
    }

    .proto-progress > span {
        display: block;
        height: 100%;
        width: var(--progress, 0%);
        background: linear-gradient(90deg, var(--proto-accent), #34d399);
        border-radius: inherit;
    }

    .proto-empty {
        min-height: 180px;
        display: grid;
        place-items: center;
        gap: 0.4rem;
        color: rgba(255,255,255,0.4);
        text-align: center;
        font-size: 0.85rem;
    }

    .proto-empty .material-symbols-outlined { font-size: 2.2rem; color: rgba(255,255,255,0.25); }

    .proto-timeline {
        display: grid;
        gap: 0.95rem;
    }

    .proto-timeline-item {
        display: grid;
        grid-template-columns: 86px minmax(0, 1fr);
        gap: 1rem;
        align-items: start;
    }

    .proto-time {
        color: rgba(255,255,255,0.4);
        font-size: 0.72rem;
        font-weight: 500;
    }

    .proto-time-body {
        padding: 0 0 0.95rem 1rem;
        border-left: 2px solid rgba(255,255,255,0.08);
    }

    .proto-time-body strong { display: block; color: #fff; font-size: 0.86rem; font-weight: 600; margin-bottom: 0.25rem; }
    .proto-time-body span { color: rgba(255,255,255,0.48); font-size: 0.76rem; line-height: 1.5; }

    .proto-micro {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        color: rgba(255,255,255,0.44);
        font-size: 0.74rem;
    }

    .proto-chip-row { display: flex; flex-wrap: wrap; gap: 0.55rem; }

    .proto-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        border-radius: 999px;
        background: rgba(255,255,255,0.06);
        color: rgba(255,255,255,0.68);
        font-size: 0.72rem;
        font-weight: 500;
        padding: 0.38rem 0.7rem;
    }

    .mod-light .proto-page {
        --proto-card-bg: #ffffff;
        --proto-card-bg-soft: #f7fafd;
        --proto-card-bg-hover: #f2f7fc;
        --proto-card-bg-active: #eef4fb;
    }

    .mod-light .proto-subtitle,
    .mod-light .proto-list-meta,
    .mod-light .proto-field label,
    .mod-light .proto-panel-title,
    .mod-light .proto-kpi span,
    .mod-light .proto-kpi small,
    .mod-light .proto-table th,
    .mod-light .proto-micro,
    .mod-light .proto-time,
    .mod-light .proto-time-body span { color: #64748b; }

    .mod-light .proto-panel,
    .mod-light .proto-kpi,
    .mod-light .proto-list-item,
    .mod-light .proto-flow-step {
        background: #fff;
        border-color: #dde6f0;
        box-shadow: 0 10px 26px rgba(148,163,184,0.12);
    }

    .mod-light .proto-panel::before,
    .mod-light .proto-kpi::before {
        background: linear-gradient(160deg, rgba(200, 0, 0, 0.24) 0%, rgba(20, 20, 110, 0.18) 52%, rgba(200, 0, 0, 0.1) 100%);
    }

    .mod-light .proto-panel:hover::before,
    .mod-light .proto-kpi:hover::before {
        background: linear-gradient(160deg, rgba(200, 0, 0, 0.34) 0%, rgba(50, 50, 255, 0.22) 50%, rgba(200, 0, 0, 0.22) 100%);
    }

    .mod-light .proto-head h1,
    .mod-light .proto-list-name,
    .mod-light .proto-kpi strong,
    .mod-light .proto-table .strong,
    .mod-light .proto-time-body strong { color: #0f172a; }

    .mod-light .proto-btn {
        background: #e8eff7;
        color: #1f3b63;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.78);
    }
    .mod-light .proto-btn:hover { background: #dce7f4; color: #0f172a; }
    .mod-light .proto-btn.primary {
        color: #fff;
        background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--proto-accent) 92%, #1d4ed8),
            color-mix(in srgb, var(--proto-accent) 84%, #60a5fa)
        );
        border: 1px solid color-mix(in srgb, var(--proto-accent) 78%, #1e40af);
        box-shadow: 0 10px 24px rgba(37,99,235,0.22);
        text-shadow: 0 1px 0 rgba(15,23,42,0.18);
    }
    .mod-light .proto-btn.primary:hover {
        background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--proto-accent) 96%, #1d4ed8),
            color-mix(in srgb, var(--proto-accent) 88%, #60a5fa)
        );
        color: #fff;
    }
    .mod-light .proto-btn.primary:disabled {
        opacity: 0.74;
        background: linear-gradient(135deg, #b8c9e6, #d6e2f2);
        border-color: #c5d3e6;
        color: rgba(255,255,255,0.92);
        text-shadow: none;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.45);
    }
    .mod-light .proto-btn.danger { color: #dc2626; background: #fdeaea; }

    .mod-light .proto-field input,
    .mod-light .proto-field select,
    .mod-light .proto-field textarea {
        background: #fbfdff;
        border-color: #d9e3ee;
        color: #0f172a;
    }

    .mod-light .proto-field input[readonly] { background: #eef4fa; color: #475569; }
    .mod-light .proto-check,
    .mod-light .proto-table td,
    .mod-light .proto-chip { color: #334155; }
    .mod-light .proto-chip { background: #eaf1f8; }
    .mod-light .proto-table td { border-bottom-color: #f1f5f9; }
    .mod-light .proto-table th { border-bottom-color: #e2e8f0; }
    .mod-light .proto-table tbody tr:nth-child(odd) td { background: #ffffff; }
    .mod-light .proto-table tbody tr:nth-child(even) td { background: #eef4fb; }
    .mod-light .proto-table tbody tr:hover td { background: #e6eef8; }
    .mod-light .proto-tabs::after { background: #d7dee9; opacity: 1; }
    .mod-light .proto-tab {
        color: #64748b;
        background: #e8eff7;
    }
    .mod-light .proto-tab:hover { color: #0f172a; background: #f5f8fc; }
    .mod-light .proto-tab.active {
        color: #0f172a;
        background: #fff;
        box-shadow: 0 -8px 18px rgba(15,23,42,0.06), inset 0 2px 0 var(--proto-accent);
    }
    .mod-light .proto-tab.active::after { background: #fff; }
    .mod-light .proto-time-body { border-left-color: #e2e8f0; }
    .mod-light .proto-empty { color: #64748b; }

    @media (max-width: 1180px) {
        .proto-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .proto-workspace, .proto-split { grid-template-columns: 1fr; }
        .proto-grid > .proto-field,
        .proto-grid > .proto-panel,
        .proto-grid.three > .proto-field,
        .proto-grid.three > .proto-panel,
        .proto-grid.four > .proto-field,
        .proto-grid.four > .proto-panel,
        .proto-grid > .span-2,
        .proto-grid > .span-3,
        .proto-grid > .span-4 { grid-column: span 6; }
    }

    @media (max-width: 760px) {
        .proto-head { flex-direction: column; }
        .proto-actions { width: 100%; justify-content: flex-start; }
        .proto-kpis, .proto-grid, .proto-grid.three, .proto-grid.four, .proto-checks { grid-template-columns: 1fr; }
        .proto-grid > .proto-field,
        .proto-grid > .proto-panel,
        .proto-grid.three > .proto-field,
        .proto-grid.three > .proto-panel,
        .proto-grid.four > .proto-field,
        .proto-grid.four > .proto-panel,
        .proto-grid > [class*="span-"] { grid-column: 1 / -1; }
    }
`;
