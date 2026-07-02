// ============================================================
//  PDV.js — Sistec Manager · Módulo de Ponto de Venda
//  Protótipo de Alta Fidelidade
// ============================================================

const PRODUCTS = [
    // === PICANHA ===
    { id: 1, barcode: '7893000710010', name: 'PICANHA FRIBOI RESERVA KG', price: 89.90, unit: 'KG' },
    { id: 2, barcode: '7893000710027', name: 'PICANHA ANGUS PREMIUM KG', price: 119.90, unit: 'KG' },
    { id: 3, barcode: '7893000710034', name: 'PICANHA SWIFT BLACK KG', price: 109.90, unit: 'KG' },
    // === FILÉ MIGNON ===
    { id: 4, barcode: '7893000720019', name: 'FILÉ MIGNON FRIBOI RESERVA KG', price: 109.90, unit: 'KG' },
    { id: 5, barcode: '7893000720026', name: 'FILÉ MIGNON ANGUS PREMIUM KG', price: 139.90, unit: 'KG' },
    { id: 6, barcode: '7893000720033', name: 'FILÉ MIGNON MINERVA ANGUS KG', price: 129.90, unit: 'KG' },
    // === CONTRAFILÉ ===
    { id: 7, barcode: '7893000730018', name: 'CONTRAFILÉ FRIBOI RESERVA KG', price: 59.90, unit: 'KG' },
    { id: 8, barcode: '7893000730025', name: 'CONTRAFILÉ ANGUS PREMIUM KG', price: 79.90, unit: 'KG' },
    // === COSTELA ===
    { id: 9, barcode: '7893000740017', name: 'COSTELA BOVINA FRIBOI KG', price: 39.90, unit: 'KG' },
    { id: 10, barcode: '7893000740024', name: 'COSTELA PREMIUM MINGA KG', price: 49.90, unit: 'KG' },
    { id: 11, barcode: '7893000740031', name: 'SHORT RIB ANGUS KG', price: 69.90, unit: 'KG' },
    // === MAMINHA / FRALDINHA ===
    { id: 12, barcode: '7893000750016', name: 'MAMINHA FRIBOI RESERVA KG', price: 54.90, unit: 'KG' },
    { id: 13, barcode: '7893000750023', name: 'FRALDINHA SWIFT BLACK KG', price: 49.90, unit: 'KG' },
    { id: 14, barcode: '7893000750030', name: 'FRALDINHA ANGUS PREMIUM KG', price: 64.90, unit: 'KG' },
    // === ALCATRA ===
    { id: 15, barcode: '7893000760015', name: 'ALCATRA FRIBOI RESERVA KG', price: 52.90, unit: 'KG' },
    { id: 16, barcode: '7893000760022', name: 'BABY BEEF MINERVA KG', price: 47.90, unit: 'KG' },
    // === CORTES ESPECIAIS ===
    { id: 17, barcode: '7893000770014', name: 'ANCHO ANGUS PREMIUM KG', price: 89.90, unit: 'KG' },
    { id: 18, barcode: '7893000770021', name: 'T-BONE ANGUS KG', price: 99.90, unit: 'KG' },
    { id: 19, barcode: '7893000770038', name: 'TOMAHAWK ANGUS KG', price: 149.90, unit: 'KG' },
    { id: 20, barcode: '7893000770045', name: 'ENTRECÔTE FRIBOI RESERVA KG', price: 74.90, unit: 'KG' },
    // === EMBUTIDOS ===
    { id: 21, barcode: '7893000780013', name: 'LINGUIÇA TOSCANA FRIBOI 1KG', price: 29.90, unit: 'UN' },
    { id: 22, barcode: '7893000780020', name: 'LINGUIÇA ANGUS ARTESANAL 500G', price: 34.90, unit: 'UN' },
    { id: 23, barcode: '7893000780037', name: 'CHORIZO ARGENTINO VPJ 600G', price: 39.90, unit: 'UN' },
    // === HAMBÚRGUER ===
    { id: 24, barcode: '7893000790012', name: 'HAMBÚRGUER ANGUS BLEND 4UN', price: 49.90, unit: 'UN' },
    { id: 25, barcode: '7893000790029', name: 'HAMBÚRGUER PICANHA FRIBOI 4UN', price: 39.90, unit: 'UN' },
    { id: 26, barcode: '7893000790036', name: 'SMASH BURGER ARTESANAL 6UN', price: 44.90, unit: 'UN' },
    // === AVES & SUÍNOS ===
    { id: 27, barcode: '7893000800011', name: 'PEITO DE FRANGO SWIFT KG', price: 19.90, unit: 'KG' },
    { id: 28, barcode: '7893000800028', name: 'COSTELA SUÍNA SWIFT KG', price: 29.90, unit: 'KG' },
    { id: 29, barcode: '7893000800035', name: 'BIFE ANCHO SUÍNO VPJ KG', price: 34.90, unit: 'KG' },
    // === ACOMPANHAMENTOS ===
    { id: 30, barcode: '7893000810010', name: 'CARVÃO PREMIUM 4KG', price: 24.90, unit: 'UN' },
];

// === BARCODE SCANNER BEEP (Web Audio API) ===
const beepScan = () => {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1800, ctx.currentTime);
        osc.frequency.setValueAtTime(1200, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.12);
        setTimeout(() => ctx.close(), 200);
    } catch (e) { /* Audio not supported */ }
};

const PAY_TYPES = [
    { id: 'DINHEIRO', label: 'Dinheiro', icon: 'payments', color: '#10b981' },
    { id: 'CREDITO', label: 'Crédito', icon: 'credit_card', color: '#3b82f6' },
    { id: 'DEBITO', label: 'Débito', icon: 'contactless', color: '#f59e0b' },
    { id: 'PIX', label: 'PIX', icon: 'qr_code_2', color: '#06b6d4' },
];

const fmt = (v) => (v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const pad = (n, l = 2) => String(n).padStart(l, '0');
const clock = () => { const d = new Date(); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
const genKey = () => Array.from({ length: 44 }, () => Math.floor(Math.random() * 10)).join('');
const genProto = () => Array.from({ length: 15 }, () => Math.floor(Math.random() * 10)).join('');
const fmtKey = (k) => k.match(/.{1,4}/g).join(' ');

// ============================================================
//  STYLES
// ============================================================
const CSS = `
#pdv-root {
    --pdv-card-bg: rgba(28, 34, 118, 0.78);
    --pdv-card-bg-soft: rgba(18, 24, 92, 0.62);
    --pdv-card-bg-hover: rgba(38, 45, 138, 0.9);
    position: fixed; inset: 0; z-index: 100;
    background:
        radial-gradient(circle at 18% 12%, rgba(37,99,235,0.24), transparent 32%),
        radial-gradient(circle at 88% 18%, rgba(200,0,0,0.12), transparent 28%),
        linear-gradient(160deg, #020817 0%, #07152f 42%, #0f1e4a 100%);
    font-family: 'Inter', system-ui, sans-serif;
    color: #fff;
    display: flex; flex-direction: column;
    overflow: hidden;
    animation: pdvFadeIn 0.4s ease;
}
@keyframes pdvFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
@keyframes pulse { 0%,100%{ transform: scale(1); } 50%{ transform: scale(1.06); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes checkDraw {
    0% { stroke-dashoffset: 48; } 100% { stroke-dashoffset: 0; }
}
@keyframes circleDraw {
    0% { stroke-dashoffset: 166; } 100% { stroke-dashoffset: 0; }
}
@keyframes receiptSlide {
    from { opacity:0; transform: translateY(30px); max-height: 0; }
    to { opacity:1; transform: translateY(0); max-height: 1000px; }
}
@keyframes dotPulse {
    0%,100% { opacity: 1; } 50% { opacity: 0.3; }
}
@keyframes itemIn {
    from { opacity:0; transform: translateX(-12px); }
    to { opacity:1; transform: translateX(0); }
}

/* --- HEADER --- */
.pdv-header {
    height: 64px; display: flex; align-items: center; justify-content: space-between;
    padding: 0 2rem;
    background: rgba(5, 16, 38, 0.86);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(96,165,250,0.14);
    flex-shrink: 0;
}
.pdv-header-left, .pdv-header-right { display: flex; align-items: center; gap: 1.25rem; }
.pdv-brand { display: flex; align-items: center; gap: 0.9rem; font-weight: 700; font-size: 1rem; letter-spacing: 0.02em; padding: 0.15rem 0.35rem 0.15rem 0; }
.pdv-brand-logo { height: 48px; width: auto; object-fit: contain; display: block; padding: 0.15rem 0.1rem 0.15rem 0.05rem; box-sizing: content-box; }
.pdv-brand-title {
    display: flex;
    flex-direction: column;
    line-height: 1;
    justify-content: center;
}
.pdv-brand-name {
    font-size: 1.02rem;
    color: #fff;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}
.pdv-sale-display {
    display: flex; align-items: center; gap: 1.5rem;
    padding-left: 1.5rem; margin-left: 0.5rem;
    border-left: 1px solid rgba(255,255,255,0.1);
}
.pdv-sd-item { display: flex; flex-direction: column; line-height: 1.2; }
.pdv-sd-label { font-size: 0.65rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 2px; }
.pdv-sd-value { font-size: 0.9rem; font-weight: 800; color: #fff; white-space: nowrap; }

.pdv-header-info { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
.pdv-header-info strong { color: rgba(255,255,255,0.85); margin-left: 0.3rem; }
.pdv-clock { font-size: 0.85rem; font-weight: 600; font-variant-numeric: tabular-nums; color: rgba(255,255,255,0.7); }
.pdv-btn-menu {
    background: linear-gradient(180deg, rgba(59,130,246,0.2), rgba(37,99,235,0.12));
    border: 1px solid rgba(147,197,253,0.34);
    color: #fff; border-radius: 8px; padding: 0.42rem 0.78rem;
    cursor: pointer; font-size: 0.8rem; font-weight: 600;
    display: flex; align-items: center; gap: 0.4rem; transition: all 0.2s;
    box-shadow: 0 8px 18px rgba(2,8,23,0.26), inset 0 1px 0 rgba(255,255,255,0.12);
}
.pdv-btn-menu:hover {
    background: linear-gradient(180deg, rgba(96,165,250,0.28), rgba(37,99,235,0.18));
    border-color: rgba(147,197,253,0.56);
    transform: translateY(-1px);
}

/* --- STATUS BADGE --- */
.pdv-status {
    display: flex; align-items: center; gap: 0.5rem;
    padding: 0.3rem 0.85rem; border-radius: 20px;
    font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;
}
.pdv-status.livre { background: rgba(16,185,129,0.12); color: #34d399; border: 1px solid rgba(16,185,129,0.25); }
.pdv-status.venda { background: rgba(59,130,246,0.12); color: #60a5fa; border: 1px solid rgba(59,130,246,0.25); }
.pdv-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: currentColor; animation: dotPulse 1.5s infinite;
}

/* --- ABERTURA SCREEN --- */
.pdv-abertura {
    flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem;
}
.pdv-abertura-card {
    width: 100%; max-width: 480px;
    background: var(--pdv-card-bg);
    backdrop-filter: blur(24px);
    border: none; position: relative;
    border-radius: 24px; padding: 3rem;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(147,197,253,0.08);
    animation: slideUp 0.6s ease both;
}
.pdv-abertura-card h2 { font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
.pdv-abertura-card .pdv-subtitle { color: rgba(255,255,255,0.5); margin-bottom: 2.5rem; font-size: 0.85rem; }
.pdv-form-group { margin-bottom: 1.5rem; }
.pdv-form-group label { display: block; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: rgba(255,255,255,0.5); margin-bottom: 0.5rem; }
.pdv-input {
    width: 100%; padding: 0.9rem 1.1rem;
    background: rgba(2,8,23,0.38); border: 1.5px solid rgba(147,197,253,0.14);
    border-radius: 12px; color: #fff; font-size: 1rem; font-family: inherit;
    transition: all 0.3s; outline: none;
}
.pdv-input:focus { border-color: rgba(200,0,0,0.6); box-shadow: 0 0 0 4px rgba(200,0,0,0.15); }
.pdv-input::placeholder { color: rgba(255,255,255,0.25); }
.pdv-input-readonly {
    width: 100%; padding: 0.9rem 1.1rem;
    background: var(--pdv-card-bg-soft); border: 1.5px solid rgba(96,165,250,0.1);
    border-radius: 12px; color: rgba(255,255,255,0.6); font-size: 1rem;
}
.pdv-btn-row { display: flex; gap: 1rem; margin-top: 2rem; }
.pdv-btn-primary {
    flex: 2; padding: 0.9rem; border: none; border-radius: 12px;
    background: linear-gradient(135deg, #1d4ed8, #2563eb);
    color: #fff; font-weight: 700; font-size: 0.95rem; cursor: pointer;
    transition: all 0.3s; box-shadow: 0 8px 20px rgba(37,99,235,0.32);
}
.pdv-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(37,99,235,0.42); }
.pdv-btn-ghost {
    flex: 1; padding: 0.9rem; border: 1.5px solid rgba(255,255,255,0.15);
    border-radius: 12px; background: transparent; color: rgba(255,255,255,0.7);
    font-weight: 600; cursor: pointer; transition: all 0.3s; backdrop-filter: blur(20px);-webkit-backdrop-filter: blur(20px);
}
.pdv-btn-ghost:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.3); }

/* --- MAIN PDV LAYOUT --- */
.pdv-body { flex: 1; display: flex; overflow: hidden; }
.pdv-left {
    flex: 1.1; display: flex; flex-direction: column;
    border-right: 1px solid rgba(255,255,255,0.06); padding: 1.5rem 2rem;
    background: linear-gradient(180deg, rgba(14, 24, 70, 0.32), rgba(9, 16, 54, 0.18));
}
.pdv-right {
    flex: 0.9; display: flex; flex-direction: column;
    padding: 1.5rem 2rem; position: relative;
    background: linear-gradient(180deg, rgba(25, 18, 76, 0.2), rgba(13, 16, 58, 0.12));
}

/* Search & CPF */
.pdv-search-area { margin-bottom: 1.25rem; position: relative; }
.pdv-search-row { display: flex; gap: 0.75rem; align-items: flex-end; }
.pdv-search-field { flex: 2.2; }
.pdv-cpf-field { flex: 1; }
.pdv-name-field { flex: 1.5; }
.pdv-search-input {
    width: 100%; padding: 0.75rem 1rem 0.75rem 2.8rem;
    background: rgba(5,11,38,0.72); border: 1.5px solid rgba(147,197,253,0.2);
    border-radius: 10px; color: #fff; font-size: 1.05rem; font-family: inherit;
    outline: none; transition: all 0.3s;
}
.pdv-search-input:focus { border-color: #60a5fa; box-shadow: 0 0 0 3px rgba(96,165,250,0.16); }
.pdv-search-input::placeholder { color: rgba(255,255,255,0.25); }
.pdv-search-icon {
    position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%);
    color: rgba(255,255,255,0.3); font-size: 1.3rem; pointer-events: none;
}
.pdv-cpf-input {
    width: 100%; padding: 0.75rem 1rem;
    background: rgba(5,11,38,0.62); border: 1.5px solid rgba(147,197,253,0.16);
    border-radius: 10px; color: rgba(255,255,255,0.8); font-size: 0.9rem;
    font-family: inherit; outline: none; transition: all 0.3s;
}
.pdv-cpf-input:focus { border-color: rgba(255,255,255,0.25); }
.pdv-cpf-input::placeholder { color: rgba(255,255,255,0.2); }

/* Dropdown */
.pdv-dropdown {
    position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 30;
    background: rgba(5,16,38,0.97); backdrop-filter: blur(16px);
    border: 1px solid rgba(96,165,250,0.16); border-radius: 12px;
    overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,0.6);
    display: none;
}
.pdv-dropdown.show { display: block; }
.pdv-dd-item {
    display: flex; align-items: center; gap: 1rem; padding: 0.75rem 1rem;
    cursor: pointer; transition: background 0.15s; border-bottom: 1px solid rgba(255,255,255,0.04);
}
.pdv-dd-item:last-child { border-bottom: none; }
.pdv-dd-item:hover { background: rgba(200,0,0,0.05); border-left: 2px solid var(--accent); padding-left: calc(1rem - 2px); }
.pdv-dd-code { font-size: 0.7rem; color: rgba(255,255,255,0.35); font-variant-numeric: tabular-nums; min-width: 110px; }
.pdv-dd-name { flex: 1; font-size: 0.85rem; font-weight: 500; }
.pdv-dd-price { font-size: 0.85rem; font-weight: 700; color: #34d399; }
.pdv-dd-empty { padding: 1rem; text-align: center; color: rgba(255,255,255,0.3); font-size: 0.85rem; }

/* Items Table */
.pdv-items-area { flex: 1; overflow-y: auto; margin-top: 0.5rem; }
.pdv-items-area::-webkit-scrollbar { width: 6px; }
.pdv-items-area::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
.pdv-items-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255,255,255,0.35); margin-bottom: 0.75rem; }

.pdv-table { width: 100%; border-collapse: collapse; }
.pdv-table thead th {
    text-align: left; padding: 0.5rem 0.6rem; font-size: 0.65rem; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.06em; color: rgba(255,255,255,0.3);
    border-bottom: 1px solid rgba(255,255,255,0.08);
}
.pdv-table thead th.right { text-align: right; }
.pdv-table thead th.center { text-align: center; }
.pdv-table tbody tr {
    border-bottom: 1px solid rgba(255,255,255,0.04);
    transition: background 0.15s;
    animation: itemIn 0.3s ease both;
}
.pdv-table tbody tr:nth-child(odd) { background: rgba(255,255,255,0.03); }
.pdv-table tbody tr:nth-child(even) { background: rgba(96,165,250,0.09); }
.pdv-table tbody tr:hover { background: rgba(200,0,0,0.055); box-shadow: inset 2px 0 0 var(--accent); }
.pdv-table td { padding: 0.6rem; font-size: 0.85rem; vertical-align: middle; }
.pdv-table td.right { text-align: right; font-variant-numeric: tabular-nums; }
.pdv-table td.center { text-align: center; }
.pdv-table td.seq { color: rgba(255,255,255,0.3); font-size: 0.75rem; font-weight: 600; }
.pdv-table td.name { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.pdv-btn-remove {
    background: none; border: none; color: rgba(255,255,255,0.2); cursor: pointer;
    font-size: 0.9rem; padding: 0.2rem 0.4rem; border-radius: 4px; transition: all 0.2s;
}
.pdv-btn-remove:hover { color: #ef4444; background: rgba(239,68,68,0.1); }

.pdv-empty-msg {
    text-align: center; padding: 4rem 2rem; color: rgba(255,255,255,0.2);
    font-size: 0.9rem;
}
.pdv-empty-msg .material-symbols-outlined { font-size: 3rem; margin-bottom: 1rem; display: block; opacity: 0.3; }

/* Right Panel */
.pdv-last-card {
    background: var(--pdv-card-bg); border: none; position: relative;
    border-radius: 16px; padding: 1.5rem; margin-bottom: 1.5rem;
    min-height: 100px; display: flex; flex-direction: column; justify-content: center;
    transition: transform 0.3s, box-shadow 0.3s, background 0.3s; cursor: pointer;
}
.pdv-last-card:hover {
    background: var(--pdv-card-bg-hover);
    transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,0,0,0.15);
}
.pdv-last-label { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255,255,255,0.42); margin-bottom: 0.75rem; }
.pdv-last-name { font-size: 1rem; font-weight: 700; margin-bottom: 0.25rem; }
.pdv-last-detail { font-size: 0.8rem; color: rgba(255,255,255,0.5); }
.pdv-last-total { font-size: 1.25rem; font-weight: 800; color: #34d399; margin-top: 0.5rem; }
.pdv-text-dim { color: rgba(255,255,255,0.2); font-size: 0.85rem; }

.pdv-total-area {
    border: none; position: relative; border-radius: 16px; flex: 1; 
    display: flex; flex-direction: column; align-items: center; padding: 2rem 1.5rem;
    background: var(--pdv-card-bg-soft);
}
.pdv-summary-list {
    width: 100%; margin-bottom: auto;
    display: flex; flex-direction: column; gap: 0.75rem;
}
.pdv-summary-row {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 0.9rem; color: rgba(255,255,255,0.4);
}
.pdv-summary-row span:last-child {
    font-family: 'Inter', sans-serif; font-weight: 600; color: rgba(255,255,255,0.8);
}
.pdv-summary-row.discount { color: #34d399; }
.pdv-summary-row.discount span:last-child { color: #34d399; }
.pdv-summary-divider {
    width: 100%; height: 1px; background: rgba(255,255,255,0.08); margin: 0.5rem 0;
}
.pdv-total-label {
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(255,255,255,0.76);
    margin-bottom: 0.6rem;
    background: rgba(200,0,0,0.14);
    border: 1px solid rgba(200,0,0,0.24);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.03) inset;
    padding: 0.34rem 0.85rem;
    border-radius: 20px;
}
.pdv-total-value {
    font-size: 3.8rem; font-weight: 900; letter-spacing: -0.04em;
    background: linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.6));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; transition: all 0.3s; line-height: 1;
}
.pdv-total-value.has-value { text-shadow: 0 0 40px rgba(96,165,250,0.18); }
.pdv-item-count { font-size: 0.85rem; color: rgba(255,255,255,0.3); margin-top: 1rem; font-variant-numeric: tabular-nums; }

/* Light Mode Overrides for Totals */
.light-mode .pdv-abertura-card, .light-mode .pdv-last-card, .light-mode .pdv-pay-card, .light-mode .pdv-fecha-card, .light-mode .pdv-reimp-item, .light-mode .pdv-total-area { 
    border: none !important; 
}
.light-mode .pdv-total-area { background: #f8fafc; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
.light-mode .pdv-summary-row { color: #64748b; }
.light-mode .pdv-summary-row span:last-child { color: #1e293b; }
.light-mode .pdv-summary-divider { background: #f1f5f9; }
.light-mode .pdv-total-value {
    background: linear-gradient(135deg, #1e293b 40%, #475569);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
}
.light-mode .pdv-total-value.has-value { text-shadow: 0 0 30px rgba(20,20,110,0.1); }
.light-mode .pdv-item-count { color: #94a3b8; }

/* Shortcuts Bar */
.pdv-shortcuts {
    display: flex; align-items: center; justify-content: center; gap: 0.5rem;
    padding: 0.75rem 2rem; flex-shrink: 0;
    background: rgba(2,8,23,0.72); border-top: 1px solid rgba(96,165,250,0.12);
}
.pdv-sc {
    display: flex; align-items: center; gap: 0.35rem;
    padding: 0.4rem 0.8rem; border-radius: 6px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
    font-size: 0.75rem; color: rgba(255,255,255,0.5);
    cursor: pointer; transition: all 0.2s; white-space: nowrap;
}
.pdv-sc:hover { background: rgba(255,255,255,0.1); color: #fff; }
.pdv-sc kbd {
    background: rgba(255,255,255,0.1); padding: 0.1rem 0.35rem; border-radius: 3px;
    font-size: 0.65rem; font-weight: 700; font-family: inherit;
}
.pdv-sc.primary-sc {
    background: rgba(37,99,235,0.2); border-color: rgba(96,165,250,0.35); color: rgba(255,255,255,0.86);
}
.pdv-sc.primary-sc:hover { background: rgba(200,0,0,0.1); border-color: var(--accent); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(200,0,0,0.15); }
.pdv-sc.danger-sc:hover { background: rgba(200,0,0,0.15); color: #fca5a5; border-color: rgba(200,0,0,0.3); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(200,0,0,0.15); }

/* --- PAYMENT MODAL --- */
.pdv-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(0,0,0,0.6); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    animation: pdvFadeIn 0.25s ease;
}
.pdv-modal {
    width: 95%; max-width: 640px; max-height: 90vh; overflow-y: auto;
    background: var(--pdv-card-bg); backdrop-filter: blur(24px);
    border: none; border-radius: 24px;
    padding: 2.5rem; box-shadow: 0 40px 100px rgba(0,0,0,0.8);
    animation: slideUp 0.35s ease both;
    position: relative;
}
.pdv-modal::before {
    content: '';
    position: absolute;
    inset: 0;
    padding: 1.5px;
    border-radius: inherit;
    background: linear-gradient(160deg, rgba(200, 0, 0, 0.8) 0%, rgba(96, 165, 250, 0.36) 50%, rgba(200, 0, 0, 0.2) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    -webkit-mask-composite: xor;
    pointer-events: none;
}
.pdv-modal h2 { font-size: 1.3rem; font-weight: 800; margin-bottom: 0.75rem; }
.pdv-modal-summary {
    background: var(--pdv-card-bg-soft); border-radius: 16px; padding: 1.25rem 1.5rem;
    margin-bottom: 2rem; border: 1px solid rgba(255,255,255,0.06);
}
.pdv-modal-summary-row {
    display: flex; justify-content: space-between; font-size: 1rem; color: rgba(255,255,255,0.5); margin-bottom: 0.5rem;
    font-variant-numeric: tabular-nums;
}
.pdv-modal-summary-row.discount { color: #34d399; }
.pdv-modal-summary-divider {
    height: 1px; background: rgba(255,255,255,0.08); margin: 0.75rem 0;
}
.pdv-modal-total-main {
    display: flex; justify-content: space-between; align-items: baseline;
    font-size: 1.2rem; font-weight: 900; color: #fff;
}
.pdv-modal-total-main span:last-child { font-size: 2.4rem; color: #fff; }

/* Light Mode Overrides for Payment Modal */
.light-mode .pdv-modal-summary { background: #f8fafc; border-color: #e2e8f0; }
.light-mode .pdv-modal-summary-row { color: #475569; }
.light-mode .pdv-modal-total-main { color: #1e293b; }
.light-mode .pdv-modal-total-main span:last-child { color: #14146e; }
.light-mode .pdv-modal-summary-divider { background: #e2e8f0; }

.pdv-pay-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; margin-bottom: 1.5rem; }
.pdv-pay-card {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 0.5rem; padding: 1.2rem 0.5rem; border-radius: 14px;
    background: var(--pdv-card-bg); border: none; position: relative;
    cursor: pointer; transition: all 0.25s;
}
.pdv-pay-card:hover { background: var(--pdv-card-bg-hover); transform: translateY(-2px); }
.pdv-pay-card.selected { border-color: var(--pay-color); background: rgba(37,99,235,0.18); box-shadow: 0 0 20px rgba(var(--pay-rgb), 0.22); }
.pdv-pay-card .material-symbols-outlined { font-size: 2rem; }
.pdv-pay-card span:last-child { font-size: 0.75rem; font-weight: 700; }

.pdv-pay-input-area {
    display: flex; gap: 0.75rem; align-items: flex-end; margin-bottom: 1.5rem;
    padding: 1.25rem; background: var(--pdv-card-bg-soft); border-radius: 14px;
    border: 1px solid rgba(96,165,250,0.12);
}
.pdv-pay-input-area .pdv-form-group { flex: 1; margin: 0; }
.pdv-btn-add-pay {
    padding: 0.75rem 1.5rem; border: none; border-radius: 10px;
    background: linear-gradient(135deg, #14146e, #1a1a8c); color: #fff;
    font-weight: 700; cursor: pointer; transition: all 0.2s; white-space: nowrap;
}
.pdv-btn-add-pay:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(20,20,110,0.4); }

.pdv-pay-list { margin-bottom: 1.5rem; }
.pdv-pay-item {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0.6rem 0; border-bottom: 1px solid rgba(255,255,255,0.06);
    font-size: 0.9rem;
}
.pdv-pay-item-label { display: flex; align-items: center; gap: 0.5rem; }
.pdv-pay-item-dot { width: 8px; height: 8px; border-radius: 50%; }
.pdv-pay-item-remove {
    background: none; border: none; color: rgba(255,255,255,0.2); cursor: pointer;
    font-size: 0.8rem; transition: color 0.2s; margin-left: 0.75rem;
}
.pdv-pay-item-remove:hover { color: #ef4444; }

.pdv-pay-summary { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 2rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.08); }
.pdv-pay-row { display: flex; justify-content: space-between; font-size: 0.9rem; }
.pdv-pay-row.restante { color: #f59e0b; font-weight: 600; }
.pdv-pay-row.troco { color: #34d399; font-weight: 700; font-size: 1.1rem; }

.pdv-btn-finalizar {
    width: 100%; padding: 1rem; border: none; border-radius: 12px;
    background: linear-gradient(135deg, #059669, #10b981); color: #fff;
    font-weight: 800; font-size: 1rem; cursor: pointer; transition: all 0.3s;
    box-shadow: 0 8px 20px rgba(16,185,129,0.3);
}
.pdv-btn-finalizar:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(16,185,129,0.5); }
.pdv-btn-finalizar:disabled {
    background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.2);
    box-shadow: none; cursor: not-allowed; transform: none;
}

/* --- PROCESSING SCREEN --- */
.pdv-processing {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: center; gap: 2rem; animation: pdvFadeIn 0.3s ease;
}
.pdv-spinner {
    width: 64px; height: 64px; border-radius: 50%;
    border: 4px solid rgba(255,255,255,0.1);
    border-top-color: #60a5fa; animation: spin 0.8s linear infinite;
}
.pdv-processing-text { font-size: 1.1rem; font-weight: 600; color: rgba(255,255,255,0.7); }
.pdv-processing-dots span { animation: dotPulse 1.2s infinite; }
.pdv-processing-dots span:nth-child(2) { animation-delay: 0.2s; }
.pdv-processing-dots span:nth-child(3) { animation-delay: 0.4s; }

/* --- SUCCESS SCREEN --- */
.pdv-success {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: center; padding: 2rem; overflow-y: auto;
}
.pdv-success-check {
    margin-bottom: 1.5rem; animation: slideUp 0.5s ease both;
}
.pdv-success-check svg circle { stroke: #10b981; fill: none; stroke-width: 3; stroke-dasharray: 166; animation: circleDraw 0.6s ease both; }
.pdv-success-check svg path { stroke: #10b981; fill: none; stroke-width: 3; stroke-dasharray: 48; stroke-dashoffset: 48; animation: checkDraw 0.4s 0.4s ease both; }
.pdv-success h2 { font-size: 1.5rem; font-weight: 800; color: #34d399; margin-bottom: 0.5rem; }
.pdv-success-sub { color: rgba(255,255,255,0.5); margin-bottom: 2rem; font-size: 0.9rem; }

.pdv-receipt {
    width: 100%; max-width: 380px;
    background: var(--pdv-card-bg-soft); border: 1px solid rgba(96,165,250,0.12);
    border-radius: 16px; padding: 2rem 1.5rem;
    font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
    font-size: 0.7rem; line-height: 1.6; color: rgba(255,255,255,0.7);
    animation: receiptSlide 0.6s 0.3s ease both;
    white-space: pre-line; margin-bottom: 2rem;
}
.pdv-receipt .receipt-header { text-align: center; font-weight: 700; color: #fff; }
.pdv-receipt .receipt-sep { color: rgba(255,255,255,0.15); }
.pdv-receipt .receipt-total { font-weight: 700; color: #34d399; }
.pdv-receipt .receipt-key { font-size: 0.6rem; word-break: break-all; color: rgba(255,255,255,0.4); }

.pdv-btn-nova {
    padding: 0.9rem 3rem; border: none; border-radius: 12px;
    background: linear-gradient(135deg, #1d4ed8, #2563eb); color: #fff;
    font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.3s;
    box-shadow: 0 8px 20px rgba(37,99,235,0.32);
}
.pdv-btn-nova:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(37,99,235,0.42); }

/* --- MENU MODAL --- */
.pdv-menu-list {
    display: flex; flex-direction: column; gap: 0.25rem;
}
.pdv-menu-item {
    display: flex; align-items: center; gap: 1rem;
    padding: 0.9rem 1rem; border-radius: 10px;
    cursor: pointer; transition: all 0.2s; font-size: 0.9rem; font-weight: 500;
}
.pdv-menu-item:hover { background: rgba(255,255,255,0.06); }
.pdv-menu-item.disabled { opacity: 0.3; cursor: not-allowed; }
.pdv-menu-item.disabled:hover { background: transparent; }
.pdv-menu-item .material-symbols-outlined { font-size: 1.3rem; color: rgba(255,255,255,0.5); }
.pdv-menu-divider { height: 1px; background: rgba(255,255,255,0.06); margin: 0.5rem 0; }
.pdv-menu-item.danger { color: #fca5a5; }
.pdv-menu-item.danger .material-symbols-outlined { color: #fca5a5; }

/* --- FECHAMENTO SCREEN --- */
.pdv-fechamento {
    flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem;
}
.pdv-fecha-card {
    width: 100%; max-width: 520px;
    background: var(--pdv-card-bg); backdrop-filter: blur(24px);
    border: none; position: relative; border-radius: 24px;
    padding: 2.5rem; box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    animation: slideUp 0.5s ease both;
}
.pdv-fecha-card h2 { font-size: 1.4rem; font-weight: 800; margin-bottom: 2rem; }
.pdv-fecha-row {
    display: flex; justify-content: space-between; padding: 0.6rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.9rem;
}
.pdv-fecha-row.total { border-top: 2px solid rgba(255,255,255,0.1); border-bottom: none; padding-top: 1rem; margin-top: 0.5rem; font-weight: 800; font-size: 1.1rem; }
.pdv-fecha-row span:first-child { color: rgba(255,255,255,0.6); }

/* --- TEF MACHINE SCREEN --- */
.pdv-tef { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; animation: pdvFadeIn 0.3s ease; padding: 2rem; }
.pdv-tef-machine { width: 200px; background: linear-gradient(160deg, #181848, #0f0f35); border: 2px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 1.5rem; text-align: center; box-shadow: 0 24px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08); animation: slideUp 0.5s ease both; }
.pdv-tef-display { background: #0a1a0f; border-radius: 8px; padding: 0.75rem; margin-bottom: 1rem; border: 2px solid rgba(0,0,0,0.5); min-height: 72px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 0.2rem; font-family: 'JetBrains Mono', 'Courier New', monospace; }
.tef-disp-top { font-size: 0.6rem; color: #4ade80; text-transform: uppercase; letter-spacing: 0.1em; }
.tef-disp-mid { font-size: 0.85rem; color: #86efac; font-weight: 700; margin: 0.15rem 0; }
.tef-disp-bot { font-size: 0.6rem; color: #4ade80; }
.pdv-tef-keypad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.35rem; }
.pdv-tef-key { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); border-radius: 5px; height: 26px; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; color: rgba(255,255,255,0.5); font-weight: 700; box-shadow: 0 2px 0 rgba(0,0,0,0.3); }
.pdv-tef-key.green { background: rgba(16,185,129,0.2); border-color: rgba(16,185,129,0.35); color: #34d399; }
.pdv-tef-key.red { background: rgba(239,68,68,0.2); border-color: rgba(239,68,68,0.35); color: #fca5a5; }
.pdv-tef-steps { display: flex; flex-direction: column; gap: 0.5rem; min-width: 280px; }
.pdv-tef-step { display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; padding: 0.65rem 1rem; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); color: rgba(255,255,255,0.25); transition: all 0.5s; }
.pdv-tef-step.active { border-color: rgba(59,130,246,0.45); background: rgba(59,130,246,0.08); color: #60a5fa; }
.pdv-tef-step.done { border-color: rgba(16,185,129,0.35); background: rgba(16,185,129,0.06); color: #34d399; }
.pdv-tef-step .material-symbols-outlined { font-size: 1.1rem; }

/* --- PIX QR SCREEN --- */
.pdv-pix { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; animation: pdvFadeIn 0.3s ease; }
.pdv-pix-card { background: rgba(6,182,212,0.04); border: 1px solid rgba(6,182,212,0.18); border-radius: 24px; padding: 2.5rem 3rem; text-align: center; animation: slideUp 0.5s ease both; box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
.pdv-pix-title { font-size: 1.2rem; font-weight: 800; margin-bottom: 0.25rem; }
.pdv-pix-value { font-size: 2rem; font-weight: 900; color: #34d399; margin-bottom: 1.5rem; }
.pdv-qr-wrap { width: 176px; height: 176px; margin: 0 auto 1.25rem; background: white; border-radius: 12px; padding: 8px; box-shadow: 0 0 0 4px rgba(6,182,212,0.3), 0 12px 36px rgba(0,0,0,0.4); }
.pdv-qr-wrap svg { width: 100%; height: 100%; display: block; }
.pdv-pix-hint { font-size: 0.8rem; color: rgba(255,255,255,0.45); margin-bottom: 1.25rem; }
.pdv-pix-timer { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; }
.pdv-pix-countdown-text { font-size: 0.7rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.06em; }
.pdv-pix-num { font-size: 2rem; font-weight: 900; color: #06b6d4; font-variant-numeric: tabular-nums; min-width: 2ch; text-align: center; }
.pdv-pix-prog-wrap { width: 176px; height: 4px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; margin-top: 0.25rem; }
.pdv-pix-prog-bar { height: 100%; background: linear-gradient(90deg, #06b6d4, #3b82f6); border-radius: 99px; transition: width 1s linear; }

/* --- OPERATION MODALS (Sangria / Reforço / Despesa) --- */
.pdv-op-type-badge { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 1rem; border-radius: 20px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 1.25rem; }
.badge-sangria { background: rgba(239,68,68,0.12); color: #fca5a5; border: 1px solid rgba(239,68,68,0.2); }
.badge-reforco { background: rgba(16,185,129,0.12); color: #34d399; border: 1px solid rgba(16,185,129,0.2); }
.badge-despesa { background: rgba(245,158,11,0.12); color: #fcd34d; border: 1px solid rgba(245,158,11,0.2); }
.pdv-op-btn { width: 100%; padding: 0.9rem; border: none; border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer; color: #fff; margin-top: 1rem; transition: all 0.3s; }
.btn-sangria { background: linear-gradient(135deg, #b91c1c, #dc2626); box-shadow: 0 6px 16px rgba(220,38,38,0.25); }
.btn-reforco { background: linear-gradient(135deg, #065f46, #059669); box-shadow: 0 6px 16px rgba(5,150,105,0.25); }
.btn-despesa { background: linear-gradient(135deg, #92400e, #d97706); box-shadow: 0 6px 16px rgba(217,119,6,0.25); }
.pdv-op-btn:hover { transform: translateY(-2px); }
.pdv-op-feedback { text-align: center; padding: 1.5rem 0; animation: slideUp 0.4s ease both; }
.pdv-op-feedback .material-symbols-outlined { font-size: 3rem; display: block; margin-bottom: 0.75rem; }
.pdv-op-feedback p { color: rgba(255,255,255,0.55); font-size: 0.9rem; }

/* --- REIMPRIMIR MODAL --- */
.pdv-reimp-list { display: flex; flex-direction: column; gap: 0.4rem; max-height: 280px; overflow-y: auto; margin-bottom: 1rem; }
.pdv-reimp-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; border-radius: 10px; cursor: pointer; background: var(--pdv-card-bg-soft); border: none; position: relative; transition: all 0.2s; }
.pdv-reimp-item:hover { background: var(--pdv-card-bg-hover); transform: translateX(2px); }

/* --- Gradient Glow Masks --- */
.pdv-abertura-card::before, .pdv-last-card::before, .pdv-pay-card::before, .pdv-fecha-card::before, .pdv-reimp-item::before, .pdv-total-area::before {
    content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px;
    background: linear-gradient(160deg, rgba(200, 0, 0, 0.8) 0%, rgba(96, 165, 250, 0.36) 50%, rgba(200, 0, 0, 0.2) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
    pointer-events: none; transition: all 0.3s ease; z-index: 2;
}

.pdv-last-card:hover::before, .pdv-pay-card:hover::before, .pdv-pay-card.selected::before, .pdv-reimp-item:hover::before, .pdv-total-area:hover::before {
    background: linear-gradient(160deg, rgba(255, 0, 0, 0.6) 0%, rgba(96, 165, 250, 0.48) 50%, rgba(200, 0, 0, 0.7) 100%);
    padding: 2px;
}
.reimp-num { font-weight: 700; font-size: 0.9rem; }
.reimp-time { font-size: 0.7rem; color: rgba(255,255,255,0.4); }
.reimp-total { font-weight: 700; color: #34d399; }
.pdv-reimp-receipt { background: rgba(0,0,0,0.35); border-radius: 10px; padding: 1rem 1.25rem; font-family: 'JetBrains Mono', 'Courier New', monospace; font-size: 0.62rem; line-height: 1.65; color: rgba(255,255,255,0.65); max-height: 260px; overflow-y: auto; white-space: pre-line; animation: slideUp 0.3s ease both; margin-bottom: 1rem; border: 1px solid rgba(255,255,255,0.06); }
.pdv-reimp-empty { text-align: center; padding: 2rem; color: rgba(255,255,255,0.3); font-size: 0.85rem; }

/* --- VALE DESCONTO --- */
.pdv-vale-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1.25rem; }
.pdv-vale-preset { padding: 0.75rem; border-radius: 10px; background: var(--pdv-card-bg-soft); border: 1px solid rgba(255,255,255,0.08); text-align: center; cursor: pointer; transition: all 0.2s; font-size: 0.8rem; }
.pdv-vale-preset:hover { background: rgba(52,211,153,0.12); border-color: rgba(52,211,153,0.3); color: #34d399; }
.pdv-vale-preset strong { display: block; font-size: 1.1rem; color: #34d399; }
.pdv-vale-applied { text-align: center; padding: 1.5rem 0; animation: slideUp 0.4s ease both; }
.pdv-vale-applied .material-symbols-outlined { font-size: 3rem; color: #34d399; display: block; margin-bottom: 0.5rem; }

/* --- TICKET FUNCIONARIO --- */
.pdv-ticket-list { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1rem; }
.pdv-ticket-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 10px; cursor: pointer; background: var(--pdv-card-bg-soft); border: 1px solid rgba(255,255,255,0.06); transition: all 0.2s; }
.pdv-ticket-item:hover { background: rgba(139,92,246,0.1); border-color: rgba(139,92,246,0.3); }
.pdv-ticket-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #6d28d9, #8b5cf6); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.8rem; flex-shrink: 0; }
.pdv-ticket-name { font-weight: 600; font-size: 0.9rem; }
.pdv-ticket-code { font-size: 0.7rem; color: rgba(255,255,255,0.4); }
.pdv-vendedor-active { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 10px; background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.3); margin-bottom: 1rem; }

/* --- PENDENCIAS --- */
.pdv-pend-list { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.pdv-pend-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; border-radius: 10px; background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.15); gap: 1rem; }
.pend-num { font-weight: 700; font-size: 0.9rem; }
.pend-err { font-size: 0.7rem; color: #fca5a5; }
.pend-total { font-weight: 700; color: #34d399; white-space: nowrap; }
.pdv-btn-retry { padding: 0.4rem 0.85rem; border: 1px solid rgba(59,130,246,0.35); border-radius: 8px; background: rgba(59,130,246,0.08); color: #60a5fa; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: all 0.2s; }
.pdv-btn-retry:hover { background: rgba(59,130,246,0.16); }
.pdv-btn-retry:disabled { opacity: 0.5; cursor: default; }
.pdv-pend-empty { text-align: center; padding: 2rem; color: rgba(255,255,255,0.3); font-size: 0.85rem; }

/* --- ORCAMENTO --- */
.pdv-orc-list { display: flex; flex-direction: column; gap: 0.4rem; max-height: 220px; overflow-y: auto; margin-bottom: 1rem; }
.pdv-orc-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; border-radius: 10px; cursor: pointer; background: var(--pdv-card-bg-soft); border: 1px solid rgba(255,255,255,0.06); transition: all 0.2s; }
.pdv-orc-item:hover { background: rgba(245,158,11,0.08); border-color: rgba(245,158,11,0.25); }
.orc-num { font-weight: 700; font-size: 0.9rem; }
.orc-time { font-size: 0.7rem; color: rgba(255,255,255,0.4); }
.orc-total { font-weight: 700; color: #fcd34d; }
.pdv-orc-empty { text-align: center; padding: 2rem; color: rgba(255,255,255,0.3); font-size: 0.85rem; }

/* --- TROCA DEVOLUCAO --- */
.pdv-troca-item { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0.75rem; border-radius: 8px; background: var(--pdv-card-bg-soft); border: 1px solid rgba(255,255,255,0.06); margin-bottom: 0.4rem; }
.pdv-troca-item input[type=checkbox] { accent-color: #34d399; width: 16px; height: 16px; cursor: pointer; flex-shrink: 0; }
.pdv-troca-item-desc { flex: 1; font-size: 0.85rem; }
.pdv-troca-item-val { font-weight: 700; color: #34d399; font-size: 0.85rem; }
.pdv-cancelar-badge { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 1rem; border-radius: 20px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 1.25rem; background: rgba(239,68,68,0.12); color: #fca5a5; border: 1px solid rgba(239,68,68,0.2); }

/* --- MENU GRID --- */
.pdv-menu-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1rem; }
.pdv-menu-section { display: flex; flex-direction: column; gap: 0.35rem; }
.pdv-menu-section-label { font-size: 0.55rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.28); padding: 0 0.25rem 0.35rem; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 0.1rem; }
.pdv-menu-tile {
    display: flex; align-items: center; gap: 0.65rem;
    min-height: 48px; padding: 0.72rem 0.78rem; border-radius: 10px;
    cursor: pointer;
    background: linear-gradient(180deg, rgba(35,47,118,0.9), rgba(18,24,92,0.78));
    border: 1px solid rgba(147,197,253,0.18);
    box-shadow: 0 10px 22px rgba(2,8,23,0.22), inset 0 1px 0 rgba(255,255,255,0.08);
    transition: transform 0.2s, background 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s;
    font-size: 0.78rem; font-weight: 700; color: rgba(255,255,255,0.86);
    user-select: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.pdv-menu-tile:hover {
    background: linear-gradient(180deg, rgba(45,75,150,0.96), rgba(29,78,216,0.28));
    border-color: rgba(147,197,253,0.48);
    color: #fff;
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(2,8,23,0.3), 0 0 0 1px rgba(96,165,250,0.12), inset 0 1px 0 rgba(255,255,255,0.14);
}
.pdv-menu-tile .material-symbols-outlined {
    width: 28px; height: 28px; border-radius: 8px;
    display: inline-flex; align-items: center; justify-content: center;
    flex-shrink: 0; font-size: 1.12rem; color: #bfdbfe;
    background: rgba(96,165,250,0.14);
    box-shadow: inset 0 0 0 1px rgba(147,197,253,0.12);
}
.pdv-menu-sair {
    display: flex; align-items: center; justify-content: center; gap: 0.5rem;
    min-height: 46px; padding: 0.74rem; border-radius: 10px; cursor: pointer;
    border: 1px solid rgba(239,68,68,0.28);
    background: linear-gradient(180deg, rgba(127,29,29,0.34), rgba(69,10,10,0.18));
    color: #fecaca; transition: all 0.2s; font-size: 0.82rem; font-weight: 700; user-select: none;
    box-shadow: 0 10px 22px rgba(2,8,23,0.18), inset 0 1px 0 rgba(255,255,255,0.08);
}
.pdv-menu-sair:hover { background: rgba(239,68,68,0.16); color: #fff; border-color: rgba(248,113,113,0.48); transform: translateY(-2px); }
.pdv-menu-sair .material-symbols-outlined { font-size: 1rem; }

/* --- THEME TOGGLE --- */
.pdv-theme-toggle {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    color: #fff; border-radius: 8px; width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all 0.2s;
}
.pdv-theme-toggle:hover { background: rgba(255,255,255,0.12); transform: rotate(15deg); }

/* --- LIGHT MODE OVERRIDES --- */
#pdv-root.light-mode {
    --pdv-card-bg: #fff;
    --pdv-card-bg-soft: #f8fafc;
    --pdv-card-bg-hover: #f1f5f9;
    background: #f0f2f5; color: #1e293b;
}
.light-mode .pdv-header { background: #fff; border-bottom: 2px solid #e2e8f0; }
.light-mode .pdv-brand { color: #0f172a; }

.light-mode .pdv-clock, .light-mode .pdv-header-info strong { color: #0f172a; }
.light-mode .pdv-header-info { color: #475569; font-weight: 500; }
.light-mode .pdv-btn-menu, .light-mode .pdv-theme-toggle {
    background: linear-gradient(180deg, #ffffff, #eef5ff);
    border-color: #93c5fd;
    color: #1e3a8a;
    box-shadow: 0 8px 18px rgba(37,99,235,0.12), inset 0 1px 0 rgba(255,255,255,0.9);
}
.light-mode .pdv-btn-menu:hover, .light-mode .pdv-theme-toggle:hover {
    background: #dbeafe;
    border-color: #3b82f6;
    color: #1d4ed8;
}
.light-mode .pdv-left { border-right: 2px solid #e2e8f0; background: #fff; }
.light-mode .pdv-right { background: #f1f5f9; }
.light-mode .pdv-search-input { background: #fff; border: 2px solid #cbd5e1; color: #0f172a; }
.light-mode .pdv-search-input::placeholder { color: #94a3b8; }
.light-mode .pdv-search-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
.light-mode .pdv-search-icon { color: #64748b; }
.light-mode .pdv-dropdown { background: #fff; border-color: #cbd5e1; box-shadow: 0 12px 32px rgba(0,0,0,0.1); }
.light-mode .pdv-dd-item { border-bottom-color: #f1f5f9; color: #1e293b; }
.light-mode .pdv-dd-item:hover { background: #f8fafc; }
.light-mode .pdv-dd-code { color: #94a3b8; }
.light-mode .pdv-dd-name { color: #0f172a; font-weight: 600; }
.light-mode .pdv-dd-price { color: #10b981; }
.light-mode .pdv-cpf-input { background: #fff; border: 2px solid #cbd5e1; color: #334155; }
.light-mode .pdv-cpf-input::placeholder { color: #94a3b8; }
.light-mode .pdv-table thead th { border-bottom: 2px solid #e2e8f0; color: #475569; font-weight: 700; background: #f8fafc; }
.light-mode .pdv-table tbody tr { border-bottom: 1px solid #f1f5f9; }
.light-mode .pdv-table tbody tr:nth-child(odd) { background: #ffffff; }
.light-mode .pdv-table tbody tr:nth-child(even) { background: #eef4fb; }
.light-mode .pdv-table tbody tr:hover { background: #e6eef8; }
.light-mode .pdv-table td.name { color: #0f172a; font-weight: 600; }
.light-mode .pdv-table td.seq { color: #64748b; font-weight: 700; }
.light-mode .pdv-last-card { background: #fff; border: 2px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
.light-mode .pdv-last-name { color: #0f172a; font-weight: 700; }
.light-mode .pdv-last-label, .light-mode .pdv-total-label { color: #475569; font-weight: 600; }
.light-mode .pdv-total-value { background: #0f172a; -webkit-text-fill-color: transparent; -webkit-background-clip: text; font-weight: 900; }
.light-mode .pdv-total-area { background: #f8fafc; }
.light-mode .pdv-shortcuts { background: #fff; border-top: 2px solid #e2e8f0; }
.light-mode .pdv-sc { background: #f8fafc; border: 1.5px solid #cbd5e1; color: #334155; font-weight: 600; }
.light-mode .pdv-sc kbd { background: #f1f5f9; color: #0f172a; border: 1.5px solid #cbd5e1; box-shadow: 0 2px 0 #cbd5e1; }
.light-mode .pdv-sc:hover { background: #fff; color: #3b82f6; border-color: #3b82f6; }
.light-mode .pdv-sc.primary-sc { background: #eff6ff; color: #1e3a8a; border-color: #93c5fd; }
.light-mode .pdv-sc.primary-sc:hover { background: #dbeafe; color: #1d4ed8; border-color: #3b82f6; }
.light-mode .pdv-sc.danger-sc:hover { background: #fef2f2; color: #b91c1c; border-color: #ef4444; }
.light-mode .pdv-btn-ghost { border: 2px solid #cbd5e1; color: #334155; font-weight: 700; }
.light-mode .pdv-btn-ghost:hover { background: #f8fafc; border-color: #3b82f6; color: #3b82f6; }
.light-mode .pdv-modal { 
    background: #fff; 
    border: none; 
    color: #0f172a; 
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
.light-mode .pdv-modal::before {
    background: linear-gradient(160deg, rgba(200, 0, 0, 0.3) 0%, rgba(20, 20, 110, 0.1) 50%, rgba(200, 0, 0, 0.2) 100%);
}
.light-mode .pdv-modal-close { color: #64748b; }
.light-mode .pdv-modal-close:hover { color: #0f172a; }
.light-mode .pdv-pay-card h4 { color: #0f172a; font-weight: 700; }
.light-mode .pdv-pay-method-icon { background: #f8fafc; color: #475569; border: 1px solid #e2e8f0; }
.light-mode .pdv-input { background: #fff; border: 2px solid #cbd5e1; color: #0f172a; font-weight: 500; }
.light-mode .pdv-input::placeholder { color: #94a3b8; }
.light-mode .pdv-input:focus { border-color: #3b82f6; outline: none; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
.light-mode .pdv-input-readonly { background: #f8fafc; border: 2px solid #e2e8f0; color: #475569; font-weight: 600; }
.light-mode .pdv-abertura-card { background: #fff; border: 1px solid #cbd5e1; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15); }
.light-mode .pdv-abertura-card h2 { color: #0f172a; }
.light-mode .pdv-op-btn { background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; font-weight: 700; transition: all 0.2s; }
.light-mode .pdv-op-btn.btn-sangria { background: #fef2f2; color: #dc2626; border-color: #fee2e2; }
.light-mode .pdv-op-btn.btn-sangria:hover { background: #fee2e2; border-color: #fca5a5; transform: translateY(-1px); }
.light-mode .pdv-op-btn.btn-reforco { background: #f0fdf4; color: #16a34a; border-color: #dcfce7; }
.light-mode .pdv-op-btn.btn-reforco:hover { background: #dcfce7; border-color: #bbf7d0; transform: translateY(-1px); }
.light-mode .pdv-op-btn.btn-despesa { background: #fffbeb; color: #d97706; border-color: #fef3c7; }
.light-mode .pdv-op-btn.btn-despesa:hover { background: #fef3c7; border-color: #fde68a; transform: translateY(-1px); }
.light-mode .pdv-menu-tile { background: #f8fafc; border-color: #e2e8f0; color: #475569; }
.light-mode .pdv-menu-tile:hover { background: #f1f5f9; color: #2563eb; border-color: #3b82f6; transform: translateY(-1px); }
.light-mode .pdv-menu-section-label { color: #94a3b8; border-bottom-color: #f1f5f9; }
.light-mode .pdv-btn-primary { background: #2563eb; color: #fff; box-shadow: 0 4px 12px rgba(37,99,235,0.15); }
.light-mode .pdv-btn-primary:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(37,99,235,0.25); }
.light-mode .pdv-vale-item { background: #f0fdfa; border-color: #ccfbf1; color: #0d9488; cursor: pointer; transition: all 0.2s; border-radius: 8px; padding: 0.6rem; border: 1px solid; }
.light-mode .pdv-vale-item:hover { background: #ccfbf1; transform: translateY(-1px); }
.light-mode .pdv-troca-item { background: #f8fafc; border-color: #e2e8f0; color: #1e293b; }
.light-mode .pdv-reimp-receipt { background: #f1f5f9; border-color: #cbd5e1; color: #334155; }

.light-mode .pdv-vendedor-active { background: #f8fafc; border-color: #e2e8f0; }
.light-mode .pdv-ticket-item:hover { background: #f8fafc; }
.light-mode .pdv-vale-preset:hover { background: #f0fdf4; border-color: #86efac; color: #166534; }
.pdv-fechado-screen {
    position: fixed; inset: 0; z-index: 100;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: url('bg_frigo_sistec.webp') center/cover no-repeat;
    color: #fff; text-align: center; cursor: pointer;
}
.pdv-fechado-screen::before {
    content: ''; position: absolute; inset: 0; z-index: -1;
    background: rgba(2, 8, 23, 0.76);
    backdrop-filter: blur(4px) saturate(130%);
    -webkit-backdrop-filter: blur(4px) saturate(130%);
}
.light-mode .pdv-fechado-screen::before { background: rgba(240, 245, 250, 0.5); }
.pdv-fechado-content { animation: pdvFadeInUp 0.8s ease forwards; padding: 2rem; position: relative; z-index: 1; }
.pdv-fechado-content h1 { font-size: 3rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff; }
.light-mode .pdv-fechado-content h1 { color: #0f172a; }
.pdv-fechado-content p { font-size: 1.25rem; color: rgba(255,255,255,0.7); animation: pulseText 2.5s infinite; }
.light-mode .pdv-fechado-content p { color: #475569; }
.pdv-fechado-footer { position: absolute; bottom: 3rem; animation: pdvFadeIn 1s 0.5s ease both; z-index: 1; }
@keyframes pulseText { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }

.light-mode .pdv-abertura-card .pdv-subtitle { color: #64748b; }
.light-mode .pdv-form-group label { color: #475569; }
.light-mode .pdv-search-bar .material-symbols-outlined { color: #64748b; }
.light-mode .pdv-items-label { color: #64748b; }
.light-mode .pdv-empty-msg { color: #94a3b8; }
.light-mode .pdv-empty-msg .material-symbols-outlined { opacity: 1; color: #cbd5e1; }
.light-mode .pdv-text-dim { color: #94a3b8; }
.light-mode .pdv-item-count { color: #64748b; }
.light-mode .pdv-pay-card { background: #f8fafc; border: 1px solid #e2e8f0; color: #334155; }
.light-mode .pdv-pay-item { border-bottom-color: #f1f5f9; color: #334155; }
.light-mode .pdv-pay-item-remove { color: #94a3b8; }
.light-mode .pdv-pay-summary { border-top-color: #e2e8f0; color: #475569; }
.light-mode .pdv-processing-text { color: #0f172a; }
.light-mode .pdv-success-sub { color: #475569; }
.light-mode .pdv-receipt { background: #f8fafc; background-image: none; border: 1px solid #e2e8f0; color: #1e293b; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
.light-mode .pdv-menu-tile {
    background: linear-gradient(180deg, #ffffff, #f8fbff);
    border: 2px solid #cbd5e1;
    color: #1e293b;
    font-weight: 700;
    box-shadow: 0 10px 22px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.9);
}
.light-mode .pdv-menu-tile:hover {
    background: #eff6ff;
    border-color: #2563eb;
    color: #1d4ed8;
    transform: translateY(-3px);
    box-shadow: 0 14px 28px rgba(37,99,235,0.16), inset 0 1px 0 rgba(255,255,255,0.95);
}
.light-mode .pdv-menu-tile .material-symbols-outlined {
    color: #1d4ed8;
    background: #dbeafe;
    box-shadow: inset 0 0 0 1px #bfdbfe;
}
.light-mode .pdv-menu-section-label { color: #64748b; border-bottom: 2px solid #f1f5f9; font-weight: 700; }
.light-mode .pdv-menu-sair {
    background: linear-gradient(180deg, #fff7f8, #ffe4e6);
    border: 2px solid #fda4af;
    color: #be123c;
    box-shadow: 0 10px 22px rgba(190,18,60,0.1), inset 0 1px 0 rgba(255,255,255,0.9);
}
.light-mode .pdv-menu-sair:hover {
    background: #ffe4e6;
    border-color: #e11d48;
    color: #9f1239;
    transform: translateY(-3px);
}
.light-mode .pdv-status.livre { background: #dcfce7; color: #166534; border: 2px solid #86efac; font-weight: 700; }
.light-mode .pdv-status.venda { background: #fef3c7; color: #92400e; border: 2px solid #fcd34d; font-weight: 700; }

/* Light Mode Core Layout */
#pdv-root.light-mode { background: #f8fafc !important; color: #1e293b !important; }
.light-mode .pdv-header { background: #ffffff !important; border-bottom: 2px solid #e2e8f0 !important; }
.light-mode .pdv-left { border-right-color: #e2e8f0 !important; }

.light-mode .pdv-input { background: #fff !important; color: #1e293b !important; border-color: #cbd5e1 !important; }
.light-mode .pdv-input::placeholder { color: #94a3b8 !important; }
.light-mode .pdv-btn-ghost { background: #f1f5f9; border-color: #cbd5e1; color: #475569; }
.light-mode .pdv-btn-ghost:hover { background: #e2e8f0; border-color: #94a3b8; color: #1e293b; }
.light-mode .pdv-btn-ghost:disabled { opacity: 0.3 !important; cursor: not-allowed; }

/* Light Mode Header Adjustments */
.light-mode .pdv-sd-label { color: #64748b !important; }
.light-mode .pdv-sd-value { color: #0f172a !important; }
.light-mode .pdv-header-info { color: #475569 !important; }
.light-mode .pdv-header-info strong { color: #0f172a !important; }
.light-mode .pdv-brand { color: #1e293b !important; }
.light-mode .pdv-clock { color: #334155 !important; }
.light-mode .pdv-brand-sep { background: #cbd5e1 !important; }

/* --- CAIXA LIVRE VISUAL --- */
.pdv-caixa-livre-wrap {
    min-height: 400px; display: flex; align-items: center; justify-content: center;
    color: #10b981; animation: fadeIn 0.5s ease;
}
.pdv-caixa-livre-content { text-align: center; }
.pdv-caixa-livre-content span { font-size: 6rem; margin-bottom: 1rem; opacity: 0.9; filter: drop-shadow(0 0 20px rgba(16,185,129,0.3)); }
.pdv-caixa-livre-content h1 { font-size: 4.5rem; font-weight: 900; letter-spacing: -0.05em; margin: 0; text-shadow: 0 4px 12px rgba(0,0,0,0.2); }
.pdv-caixa-livre-content p { font-size: 1.25rem; opacity: 0.7; margin-top: 0.5rem; font-weight: 500; }
`;

// ============================================================
//  MAIN EXPORT
// ============================================================
export const PDV = (onBack) => {
    const root = document.getElementById('app');
    let clockTimer = null;
    let saleNum = 141;

    // === STATE ===
    let screen = 'MAIN';
    let theme = localStorage.getItem('sistec-pdv-theme') || 'dark';
    let customerLogo = 'logo_cliente.png'; // Em produção isso viria de uma config
    let session = {
        valorAbertura: 100, vendas: [], totals: { DINHEIRO: 0, CREDITO: 0, DEBITO: 0, PIX: 0 }, movimentos: [], orcamentos: [],
        pendencias: [
            { numero: 52841, dataHora: '14/04 09:47', total: 93.70, tentativas: 2, status: 'ERRO', erro: 'Timeout de conexão' },
            { numero: 52842, dataHora: '14/04 14:23', total: 218.40, tentativas: 1, status: 'ERRO', erro: 'Certificado expirado' },
        ],
        valesDevolvidos: []
    };
    let items = [];
    let payments = [];
    let cpf = '';
    let clienteNome = '';
    let desconto = null;  // { tipo: 'PERC'|'VALOR', valor: number, codigo: string }
    let vendedor = { nome: 'SISTEC_MASTER', codigo: '01' };  // { nome: string, codigo: string }
    let lastItem = null;
    let selectedPayType = null;

    const round2 = (v) => Math.round(v * 100) / 100;
    const getSubtotal = () => round2(items.reduce((s, i) => s + i.total, 0));
    const getDesconto = () => {
        if (!desconto || !items.length) return 0;
        const sub = getSubtotal();
        return desconto.tipo === 'PERC'
            ? round2(sub * desconto.valor / 100)
            : Math.min(desconto.valor, sub);
    };
    const getTotal = () => round2(getSubtotal() - getDesconto());
    const getTotalPago = () => round2(payments.reduce((s, p) => s + p.valor, 0));
    const getRestante = () => round2(Math.max(0, getTotal() - getTotalPago()));
    const getTroco = () => {
        const cashPaid = payments.filter(p => p.type === 'DINHEIRO').reduce((s, p) => s + p.valor, 0);
        const nonCash = payments.filter(p => p.type !== 'DINHEIRO').reduce((s, p) => s + p.valor, 0);
        const needed = getTotal() - nonCash;
        return round2(cashPaid > needed ? cashPaid - needed : 0);
    };

    // === SCREEN BUILDERS ===
    const headerHTML = () => `
        <header class="pdv-header">
            <div class="pdv-header-left">
                <div class="pdv-brand">
                    <img src="${theme === 'dark' ? 'logo_white.png' : 'logo_light.png'}"
                         alt="Sistec"
                         class="pdv-brand-logo" />
                    <div class="pdv-brand-title">
                        <span class="pdv-brand-name">PDV</span>
                    </div>
                </div>
                <div class="pdv-sale-display">
                    <div class="pdv-sd-item">
                        <span class="pdv-sd-label">NFC-e / Cupom</span>
                        <span class="pdv-sd-value">#${pad(saleNum, 6)}</span>
                    </div>
                    <div class="pdv-sd-item">
                        <span class="pdv-sd-label">Cliente</span>
                        <span class="pdv-sd-value">${clienteNome || 'Consumidor'}</span>
                    </div>
                </div>
                <div id="pdv-status-badge" class="pdv-status ${items.length > 0 ? 'venda' : 'livre'}">
                    <span class="pdv-dot"></span>${items.length > 0 ? 'VENDA EM ANDAMENTO' : 'CAIXA LIVRE'}
                </div>
            </div>
            <div class="pdv-header-right">
                <button class="pdv-theme-toggle" id="pdv-theme-toggle" title="Alterar Tema">
                    <span class="material-symbols-outlined">${theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
                </button>
                <span class="pdv-header-info">Caixa:<strong>01</strong></span>
                <span class="pdv-header-info">Operador:<strong>SISTEC_MASTER</strong></span>
                <span class="pdv-clock" id="pdv-clock">${clock()}</span>
                <button class="pdv-btn-menu" id="pdv-btn-menu">
                    <span class="material-symbols-outlined" style="font-size:1.1rem">menu</span>
                    F1
                </button>
            </div>
        </header>
    `;

    const fechadoHTML = () => `
        <div class="pdv-fechado-screen" id="pdv-fechado-screen">
            <div class="pdv-fechado-content">
                <img src="${customerLogo}" onerror="this.src='logo_manager.svg'"
                     alt="Logo" style="height: 240px; object-fit: contain; margin-bottom: 2rem;">
                <h1>Caixa Fechado</h1>
                <p>Pressione qualquer tecla ou clique para abrir</p>
            </div>
            <div class="pdv-fechado-footer">
                <button class="pdv-btn-ghost" id="pdv-fechado-voltar" style="padding: 0.8rem 1.5rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);">
                    <span class="material-symbols-outlined" style="margin-right: 0.5rem; vertical-align: middle;">arrow_back</span>
                    Voltar ao Launcher
                </button>
            </div>
        </div>
    `;

    const aberturaHTML = () => `
        <div class="pdv-abertura">
            <div class="pdv-abertura-card">
                <h2>Abertura de Caixa</h2>
                <p class="pdv-subtitle">Informe o valor inicial em dinheiro para abrir o caixa.</p>
                <div class="pdv-form-group">
                    <label>Terminal</label>
                    <div class="pdv-input-readonly">Caixa 01</div>
                </div>
                <div class="pdv-form-group">
                    <label>Operador</label>
                    <div class="pdv-input-readonly">SISTEC_MASTER</div>
                </div>
                <div class="pdv-form-group">
                    <label>Valor Inicial (R$)</label>
                    <input type="number" id="pdv-valor-abertura" class="pdv-input" placeholder="0,00" step="0.01" min="0" autofocus>
                </div>
                <div class="pdv-btn-row">
                    <button class="pdv-btn-ghost" id="pdv-btn-voltar">Cancelar</button>
                    <button class="pdv-btn-primary" id="pdv-btn-abrir">Abrir Caixa</button>
                </div>
            </div>
        </div>
    `;

    const itemsRowsHTML = () => items.length === 0
        ? `<tr><td colspan="6">
            <div class="pdv-caixa-livre-wrap">
                <div class="pdv-caixa-livre-content">
                    <h1>CAIXA LIVRE</h1>
                    <p>Pronto para a próxima venda</p>
                </div>
            </div>
           </td></tr>`
        : items.map((item, i) => `
            <tr style="animation-delay: ${i * 30}ms">
                <td class="seq">${pad(item.seq, 3)}</td>
                <td class="name">${item.name}</td>
                <td class="center">${item.qty}</td>
                <td class="right">${fmt(item.price)}</td>
                <td class="right" style="font-weight:600">${fmt(item.total)}</td>
                <td><button class="pdv-btn-remove" data-idx="${i}">✕</button></td>
            </tr>
        `).join('');

    const mainHTML = () => `
        <div class="pdv-body">
            <div class="pdv-left">
                <div class="pdv-search-area">
                    <div class="pdv-search-row">
                        <div class="pdv-search-field" style="position:relative; flex: 2.5">
                            <label class="pdv-items-label" style="margin-bottom:0.4rem">Código de Barras / Busca</label>
                            <div style="position:relative">
                                <input type="text" id="pdv-search" class="pdv-search-input" placeholder="Leia o código de barras ou digite o nome..." autocomplete="off">
                                <span class="material-symbols-outlined pdv-search-icon">barcode_scanner</span>
                            </div>
                            <div class="pdv-dropdown" id="pdv-dropdown"></div>
                        </div>
                        <div class="pdv-cpf-field" style="flex: 1">
                            <label class="pdv-items-label" style="margin-bottom:0.4rem">CPF na Nota</label>
                            <input type="text" id="pdv-cpf" class="pdv-cpf-input" placeholder="000.000.000-00" maxlength="14" value="${cpf}">
                        </div>
                    </div>
                </div>
                <span class="pdv-items-label">Itens da Venda</span>
                <div class="pdv-items-area">
                    <table class="pdv-table">
                        <thead>
                            <tr>
                                <th style="width:50px">#</th>
                                <th>Descrição</th>
                                <th class="center" style="width:50px">Qtd</th>
                                <th class="right" style="width:100px">Unitário</th>
                                <th class="right" style="width:100px">Total</th>
                                <th style="width:36px"></th>
                            </tr>
                        </thead>
                        <tbody id="pdv-items-body">${itemsRowsHTML()}</tbody>
                    </table>
                </div>
            </div>
            <div class="pdv-right">
                <div id="pdv-client-logo-container" style="margin-bottom: 1.5rem; width: 100%; display: flex; justify-content: center; min-height: 80px; align-items: center">
                     <img src="logo_cliente.png" style="max-width: 240px; max-height: 120px; object-fit: contain;">
                </div>
                <div class="pdv-last-card">
                    <span class="pdv-last-label">Último Item Adicionado</span>
                    <div id="pdv-last-item">
                        ${lastItem
            ? `<div class="pdv-last-name">${lastItem.name}</div>
                               <div class="pdv-last-detail">${lastItem.qty} x ${fmt(lastItem.price)}</div>
                               <div class="pdv-last-total">${fmt(lastItem.total)}</div>`
            : '<span class="pdv-text-dim">Nenhum item</span>'}
                    </div>
                </div>

                <div class="pdv-total-area">
                    <div class="pdv-summary-list" id="pdv-summary-container">
                        <div class="pdv-summary-row">
                            <span>Subtotal</span>
                            <span>${fmt(getSubtotal())}</span>
                        </div>
                        ${desconto ? `
                        <div class="pdv-summary-row discount">
                            <span>Desconto (${desconto.codigo})</span>
                            <span>- ${fmt(getDesconto())}</span>
                        </div>
                        ` : ''}
                    </div>
                    <div class="pdv-summary-divider"></div>
                    <span class="pdv-total-label">Total a Pagar</span>
                    <div class="pdv-total-value ${items.length ? 'has-value' : ''}" id="pdv-total-value">${fmt(getTotal())}</div>
                    
                    <div class="pdv-item-count" id="pdv-item-count">
                        ${items.length ? `${items.length} ${items.length === 1 ? 'item' : 'itens'} · ${items.reduce((s, i) => s + i.qty, 0)} unid.` : 'Caixa Livre'}
                    </div>
                    
                    <button class="pdv-btn-ghost" id="pdv-btn-vale-desc" style="width:100%;margin-top:1.25rem;font-size:0.75rem;padding:0.6rem;position:relative;z-index:100;">
                        <span class="material-symbols-outlined" style="font-size:1rem;vertical-align:middle;margin-right:0.25rem">sell</span> Vale Desconto / Cupom
                    </button>
                    
                    ${desconto ? `
                    <button id="pdv-remove-desc" style="margin-top:0.75rem;background:none;border:none;color:#ef4444;font-size:0.7rem;cursor:pointer;opacity:0.8;display:flex;align-items:center;gap:0.3rem;z-index:100;position:relative">
                        <span class="material-symbols-outlined" style="font-size:0.9rem">block</span> REMOVER DESCONTO
                    </button>` : ''}
                </div>
            </div>
        </div>
        <footer class="pdv-shortcuts">
            <div class="pdv-sc" data-action="menu"><kbd>F1</kbd> Menu</div>
            <div class="pdv-sc" data-action="search"><kbd>F2</kbd> Buscar</div>
            <div class="pdv-sc" data-action="cpf"><kbd>F3</kbd> CPF</div>
            <div class="pdv-sc primary-sc" data-action="pagamento"><kbd>F7</kbd> Pagamento</div>
            <div class="pdv-sc danger-sc" data-action="cancelar"><kbd>F9</kbd> Cancelar Venda</div>
            <div class="pdv-sc danger-sc" data-action="sair"><kbd>ESC</kbd> Sair</div>
        </footer>
    `;

    const paymentModalHTML = () => `
        <div class="pdv-overlay" id="pdv-pay-overlay">
            <div class="pdv-modal">
                <h2>Recebimento</h2>
                <div class="pdv-modal-summary">
                    <div class="pdv-modal-summary-row">
                        <span>Subtotal da Venda</span>
                        <span>${fmt(getSubtotal())}</span>
                    </div>
                    ${desconto ? `
                    <div class="pdv-modal-summary-row discount">
                        <span>Desconto (${desconto.codigo})</span>
                        <span>- ${fmt(getDesconto())}</span>
                    </div>
                    ` : ''}
                    <div class="pdv-modal-summary-divider"></div>
                    <div class="pdv-modal-total-main">
                        <span>Total a Receber</span>
                        <span>${fmt(getTotal())}</span>
                    </div>
                </div>

                <div class="pdv-pay-grid">
                    ${PAY_TYPES.map(pt => `
                        <div class="pdv-pay-card ${selectedPayType === pt.id ? 'selected' : ''}" 
                             data-paytype="${pt.id}"
                             style="--pay-color: ${pt.color}; --pay-rgb: ${parseInt(pt.color.slice(1, 3), 16)},${parseInt(pt.color.slice(3, 5), 16)},${parseInt(pt.color.slice(5, 7), 16)}">
                            <span class="material-symbols-outlined" style="color: ${pt.color}">${pt.icon}</span>
                            <span>${pt.label}</span>
                        </div>
                    `).join('')}
                </div>

                ${selectedPayType ? `
                    <div class="pdv-pay-input-area">
                        <div class="pdv-form-group">
                            <label>Valor (${PAY_TYPES.find(p => p.id === selectedPayType).label})</label>
                            <input type="number" id="pdv-pay-amount" class="pdv-input" value="${getRestante().toFixed(2)}" step="0.01" min="0.01" autofocus>
                        </div>
                        <button class="pdv-btn-add-pay" id="pdv-btn-add-pay">Adicionar</button>
                    </div>
                ` : '<div style="text-align:center; color: rgba(255,255,255,0.25); padding: 1rem; font-size: 0.85rem;">Selecione a forma de pagamento</div>'}

                ${payments.length > 0 ? `
                    <div class="pdv-pay-list">
                        ${payments.map((p, i) => {
        const pt = PAY_TYPES.find(t => t.id === p.type);
        return `<div class="pdv-pay-item">
                                <div class="pdv-pay-item-label">
                                    <span class="pdv-pay-item-dot" style="background:${pt.color}"></span>
                                    ${pt.label}
                                </div>
                                <div>
                                    <strong>${fmt(p.valor)}</strong>
                                    <button class="pdv-pay-item-remove" data-pay-idx="${i}">✕</button>
                                </div>
                            </div>`;
    }).join('')}
                    </div>
                ` : ''}

                <div class="pdv-pay-summary">
                    <div class="pdv-pay-row"><span>Total Pago</span><span>${fmt(getTotalPago())}</span></div>
                    ${getRestante() > 0 ? `<div class="pdv-pay-row restante"><span>Restante</span><span>${fmt(getRestante())}</span></div>` : ''}
                    ${getTroco() > 0 ? `<div class="pdv-pay-row troco"><span>Troco</span><span>${fmt(getTroco())}</span></div>` : ''}
                </div>

                <div class="pdv-btn-row">
                    <button class="pdv-btn-ghost" id="pdv-btn-cancel-pay">Cancelar</button>
                    <button class="pdv-btn-finalizar" id="pdv-btn-finalizar" ${getRestante() > 0 ? 'disabled' : ''}>
                        Finalizar Venda
                    </button>
                </div>
            </div>
        </div>
    `;

    const processandoHTML = () => `
        <div class="pdv-processing">
            <div class="pdv-spinner"></div>
            <div class="pdv-processing-text">Processando NFC-e<span class="pdv-processing-dots"><span>.</span><span>.</span><span>.</span></span></div>
            <div style="color: rgba(255,255,255,0.25); font-size: 0.8rem;">Aguardando validação da SEFAZ</div>
        </div>
    `;

    const buildReceipt = (saleData) => {
        const spc = (a, b, w = 38) => {
            const space = w - a.length - b.length;
            return a + ' '.repeat(Math.max(1, space)) + b;
        };
        const sep = '─'.repeat(38);
        const sepBold = '═'.repeat(38);

        let r = '';
        r += sepBold + '\n';
        r += '    BOUTIQUE DE CARNES SISTEC\n';
        r += '    CNPJ: 12.345.678/0001-90\n';
        r += sepBold + '\n';
        r += `  NFC-e Nº ${pad(saleData.numero, 6)} · Série 001\n`;
        r += `  ${saleData.dataHora}\n`;
        r += `  Operador: SISTEC_MASTER\n`;
        r += sep + '\n';

        saleData.itens.forEach(item => {
            r += `  ${pad(item.seq, 3)} ${item.name.substring(0, 22).padEnd(22)} ${String(item.qty).padStart(2)} ${fmt(item.total).padStart(9)}\n`;
        });

        r += sep + '\n';
        r += spc('  SUBTOTAL', fmt(saleData.subtotal)) + '\n';
        if (saleData.desconto > 0) {
            r += spc(`  DESCONTO (${saleData.codigoDesconto || 'CUPOM'})`, `- ${fmt(saleData.desconto)}`) + '\n';
        }
        r += spc('  TOTAL A PAGAR', fmt(saleData.total)) + '\n';
        r += sep + '\n';
        r += '  PAGAMENTOS:\n';
        saleData.pagamentos.forEach(p => {
            const pt = PAY_TYPES.find(t => t.id === p.type);
            r += spc(`  ${pt.label}`, fmt(p.valor)) + '\n';
        });
        if (saleData.troco > 0) r += spc('  TROCO', fmt(saleData.troco)) + '\n';
        r += sep + '\n';
        if (saleData.cpf) r += `  CPF: ${saleData.cpf}\n`;
        r += `  Protocolo: ${saleData.protocolo}\n`;
        r += `  Chave: ${fmtKey(saleData.chave)}\n`;
        r += sepBold + '\n';
        r += '  CONSULTE PELA CHAVE DE ACESSO\n';
        r += sepBold;
        return r;
    };

    const autorizadaHTML = (saleData) => `
        <div class="pdv-success">
            <div class="pdv-success-check">
                <svg width="80" height="80" viewBox="0 0 52 52">
                    <circle cx="26" cy="26" r="25" />
                    <path d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                </svg>
            </div>
            <h2>NFC-e AUTORIZADA</h2>
            <p class="pdv-success-sub">Venda nº ${pad(saleData.numero, 6)} concluída com sucesso</p>
            <div class="pdv-receipt">${buildReceipt(saleData)}</div>
            <div class="pdv-btn-row" style="justify-content:center">
                <button class="pdv-btn-nova" id="pdv-btn-nova">Nova Venda</button>
            </div>
        </div>
    `;

    const menuModalHTML = () => `
        <div class="pdv-overlay" id="pdv-menu-overlay">
            <div class="pdv-modal" style="max-width:680px">
                <h2 style="margin-bottom:1.25rem">Menu de Operações</h2>
                <div class="pdv-menu-grid" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="pdv-menu-section">
                        <div class="pdv-menu-section-label">Caixa</div>
                        <div class="pdv-menu-tile" data-menu="fechar">
                            <span class="material-symbols-outlined">point_of_sale</span>Fechar o Caixa
                        </div>
                        <div class="pdv-menu-tile" data-menu="sangria">
                            <span class="material-symbols-outlined">money_off</span>Sangria
                        </div>
                        <div class="pdv-menu-tile" data-menu="reforco">
                            <span class="material-symbols-outlined">add_card</span>Reforço
                        </div>
                        <div class="pdv-menu-tile" data-menu="despesa">
                            <span class="material-symbols-outlined">receipt</span>Pag. Despesas
                        </div>
                    </div>

                    <div class="pdv-menu-section">
                        <div class="pdv-menu-section-label">Vendas</div>
                        <div class="pdv-menu-tile" data-menu="reimprimir">
                            <span class="material-symbols-outlined">print</span>Reimprimir Cupom
                        </div>
                        <div class="pdv-menu-tile" data-menu="cancelar-cupom">
                            <span class="material-symbols-outlined">cancel</span>Cancelar Cupom
                        </div>
                        <div class="pdv-menu-tile" data-menu="troca">
                            <span class="material-symbols-outlined">swap_horiz</span>Troca / Devolução
                        </div>
                        <div class="pdv-menu-tile" data-menu="orcamento">
                            <span class="material-symbols-outlined">request_quote</span>Orçamento
                        </div>
                        <div class="pdv-menu-tile" data-menu="vale-desconto">
                            <span class="material-symbols-outlined">redeem</span>Vale Desconto
                        </div>
                    </div>

                    <div class="pdv-menu-section">
                        <div class="pdv-menu-section-label">Sistema</div>
                        <div class="pdv-menu-tile" data-menu="tef">
                            <span class="material-symbols-outlined">credit_card</span>Gerencial TEF
                        </div>
                        <div class="pdv-menu-tile" data-menu="ticket">
                            <span class="material-symbols-outlined">badge</span>Ticket Funcionário
                        </div>
                        <div class="pdv-menu-tile" data-menu="pendencias-fat">
                            <span class="material-symbols-outlined">warning</span>Pend. Faturamento
                        </div>
                        <div class="pdv-menu-tile" data-menu="pendencias-trans">
                            <span class="material-symbols-outlined">cloud_sync</span>Pend. Transmissão
                        </div>
                    </div>
                </div>
                <div class="pdv-menu-sair" data-menu="sair">
                    <span class="material-symbols-outlined">logout</span>
                    Voltar ao Menu Principal
                </div>
            </div>
        </div>
    `;

    const fechamentoHTML = () => {
        const totalVendido = session.vendas.reduce((s, v) => s + v.total, 0);
        const sangrias = session.movimentos.filter(m => m.tipo === 'sangria').reduce((s, m) => s + m.valor, 0);
        const reforcos = session.movimentos.filter(m => m.tipo === 'reforco').reduce((s, m) => s + m.valor, 0);
        const despesas = session.movimentos.filter(m => m.tipo === 'despesa').reduce((s, m) => s + m.valor, 0);
        const saldoEsperado = session.valorAbertura + session.totals.DINHEIRO;
        return `
        <div class="pdv-fechamento">
            <div class="pdv-fecha-card">
                <h2>Fechamento de Caixa</h2>
                <div class="pdv-fecha-row"><span>Valor de Abertura</span><span>${fmt(session.valorAbertura)}</span></div>
                <div class="pdv-fecha-row"><span>Total Vendido</span><span>${fmt(totalVendido)}</span></div>
                <div class="pdv-fecha-row"><span>  └ Dinheiro</span><span>${fmt(session.totals.DINHEIRO)}</span></div>
                <div class="pdv-fecha-row"><span>  └ Crédito</span><span>${fmt(session.totals.CREDITO)}</span></div>
                <div class="pdv-fecha-row"><span>  └ Débito</span><span>${fmt(session.totals.DEBITO)}</span></div>
                <div class="pdv-fecha-row"><span>  └ PIX</span><span>${fmt(session.totals.PIX)}</span></div>
                ${sangrias > 0 ? `<div class="pdv-fecha-row"><span>Sangrias</span><span style="color:#fca5a5">- ${fmt(sangrias)}</span></div>` : ''}
                ${reforcos > 0 ? `<div class="pdv-fecha-row"><span>Reforços</span><span style="color:#34d399">+ ${fmt(reforcos)}</span></div>` : ''}
                ${despesas > 0 ? `<div class="pdv-fecha-row"><span>Despesas</span><span style="color:#fcd34d">- ${fmt(despesas)}</span></div>` : ''}
                <div class="pdv-fecha-row"><span>Vendas Realizadas</span><span>${session.vendas.length}</span></div>
                <div class="pdv-fecha-row total"><span>Saldo Esperado (Dinheiro)</span><span>${fmt(saldoEsperado)}</span></div>
                <div class="pdv-btn-row" style="margin-top:2rem">
                    <button class="pdv-btn-ghost" id="pdv-btn-cancela-fecha">Voltar</button>
                    <button class="pdv-btn-primary" id="pdv-btn-fecha" style="background: linear-gradient(135deg, #b91c1c, #dc2626);">Confirmar Fechamento</button>
                </div>
            </div>
        </div>`;
    };

    // === NEW MODULE BUILDERS ===

    // VALE DESCONTO
    const VALE_CODIGOS = [
        { codigo: 'VALE10', tipo: 'PERC', valor: 10, label: '10% OFF', desc: 'Desconto 10%' },
        { codigo: 'VALE20', tipo: 'PERC', valor: 20, label: '20% OFF', desc: 'Desconto 20%' },
        { codigo: 'VALER50', tipo: 'VALOR', valor: 50, label: 'R$ 50,00', desc: 'Vale R$50' },
        { codigo: 'DESCVIP', tipo: 'PERC', valor: 15, label: '15% VIP', desc: 'Cliente VIP' },
        { codigo: 'PROMO5', tipo: 'VALOR', valor: 5, label: 'R$ 5,00', desc: 'Promo especial' },
        { codigo: 'FRETE', tipo: 'VALOR', valor: 12, label: 'R$ 12,00', desc: 'Frete grátis' },
    ];
    const valeDescontoModalHTML = () => `
        <div class="pdv-overlay" id="pdv-vale-overlay">
            <div class="pdv-modal" style="max-width:440px">
                <div class="pdv-op-type-badge" style="background:rgba(52,211,153,0.1);color:#34d399;border:1px solid rgba(52,211,153,0.2)">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">sell</span> Vale Desconto / Cupom
                </div>
                <div id="pdv-vale-body">
                    <div class="pdv-vale-grid">
                        ${VALE_CODIGOS.map(v => `
                        <div class="pdv-vale-preset" data-codigo="${v.codigo}">
                            <strong>${v.label}</strong>
                            ${v.desc} · <code style="font-size:0.65rem;opacity:0.6">${v.codigo}</code>
                        </div>`).join('')}
                    </div>
                    <div class="pdv-form-group" style="margin-bottom:0">
                        <label>Ou informe o código</label>
                        <div style="display:flex;gap:0.5rem">
                            <input type="text" id="pdv-vale-input" class="pdv-input" placeholder="Ex: VALE10" style="text-transform:uppercase;flex:1">
                            <button class="pdv-btn-primary" id="pdv-vale-apply" style="white-space:nowrap;padding:0 1.25rem">Aplicar</button>
                        </div>
                    </div>
                    <button class="pdv-btn-ghost" style="width:100%;margin-top:0.75rem" id="pdv-vale-cancel">Cancelar</button>
                </div>
            </div>
        </div>`;

    // CANCELAR CUPOM
    const cancelarCupomModalHTML = (step = 'list', saleIdx = -1) => {
        if (step === 'list') {
            const vendas = session.vendas.filter(v => !v.cancelada);
            const list = vendas.length === 0
                ? `<div class="pdv-reimp-empty"><span class="material-symbols-outlined" style="font-size:2.5rem;display:block;margin-bottom:0.5rem;opacity:0.3">receipt_long</span>Nenhuma venda disponível para cancelar</div>`
                : vendas.map((v, i) => `
                    <div class="pdv-reimp-item" data-sale-orig="${session.vendas.indexOf(v)}">
                        <div><div class="reimp-num">NFC-e Nº ${pad(v.numero, 6)}</div><div class="reimp-time">${v.dataHora}</div></div>
                        <div class="reimp-total">${fmt(v.total)}</div>
                    </div>`).join('');
            return `<div class="pdv-overlay" id="pdv-canc-overlay"><div class="pdv-modal" style="max-width:520px">
                <div class="pdv-cancelar-badge"><span class="material-symbols-outlined" style="font-size:0.9rem">cancel</span>Cancelar Cupom Fiscal</div>
                <div id="pdv-canc-body"><div class="pdv-reimp-list">${list}</div>
                <button class="pdv-btn-ghost" style="width:100%" id="pdv-canc-close">Fechar</button></div>
            </div></div>`;
        }
        const sale = session.vendas[saleIdx];
        return `<div class="pdv-overlay" id="pdv-canc-overlay"><div class="pdv-modal" style="max-width:480px">
            <div class="pdv-cancelar-badge"><span class="material-symbols-outlined" style="font-size:0.9rem">cancel</span>Cancelar NFC-e Nº ${pad(sale.numero, 6)}</div>
            <div id="pdv-canc-body">
                <div style="font-size:0.85rem;color:rgba(255,255,255,0.5);margin-bottom:1rem">Valor: <strong style="color:#fca5a5">${fmt(sale.total)}</strong> · ${sale.dataHora}</div>
                <div class="pdv-form-group">
                    <label>Justificativa (mínimo 15 caracteres — SEFAZ)</label>
                    <textarea id="pdv-canc-just" class="pdv-input" rows="3" placeholder="Descreva o motivo do cancelamento..." style="resize:none"></textarea>
                    <div id="pdv-canc-just-count" style="font-size:0.65rem;color:#fca5a5;text-align:right;margin-top:0.25rem">Faltam 15 caracteres</div>
                </div>
                <div class="pdv-btn-row">
                    <button class="pdv-btn-ghost" id="pdv-canc-back">← Voltar</button>
                    <button class="pdv-op-btn btn-sangria" id="pdv-canc-confirm" disabled>Confirmar Cancelamento</button>
                </div>
            </div>
        </div></div>`;
    };

    // TICKET FUNCIONARIO
    const VENDEDORES = [
        { codigo: 'FUN01', nome: 'Amanda Silva', turno: 'Manhã' },
        { codigo: 'FUN02', nome: 'Bruno Oliveira', turno: 'Tarde' },
        { codigo: 'FUN03', nome: 'Carla Souza', turno: 'Noite' },
        { codigo: 'FUN04', nome: 'Diego Ferreira', turno: 'Manhã' },
    ];
    const ticketFuncionarioModalHTML = () => `
        <div class="pdv-overlay" id="pdv-ticket-overlay">
            <div class="pdv-modal" style="max-width:420px">
                <div class="pdv-op-type-badge" style="background:rgba(139,92,246,0.12);color:#c4b5fd;border:1px solid rgba(139,92,246,0.2)">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">badge</span> Identificação do Vendedor
                </div>
                ${vendedor ? `<div class="pdv-vendedor-active"><div class="pdv-ticket-avatar">${vendedor.nome.charAt(0)}</div>
                    <div><div class="pdv-ticket-name">${vendedor.nome}</div><div class="pdv-ticket-code">${vendedor.codigo} · Ativo</div></div>
                    <button id="pdv-ticket-clear" style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.4);cursor:pointer;font-size:1.1rem">✕</button>
                </div>
                ${vendedor ? `<button class="pdv-op-btn btn-reforco" style="width:100%;margin-bottom:1.25rem" onclick="alert('Imprimindo relação de vendas de ${vendedor.nome}...')">
                    <span class="material-symbols-outlined" style="font-size:1rem;margin-right:0.5rem">print</span> Imprimir Ticket de Vendas
                </button>` : ''}` : ''}
                <div class="pdv-ticket-list">
                    ${VENDEDORES.map(v => `
                    <div class="pdv-ticket-item" data-vend-cod="${v.codigo}" data-vend-nome="${v.nome}">
                        <div class="pdv-ticket-avatar">${v.nome.charAt(0)}</div>
                        <div><div class="pdv-ticket-name">${v.nome}</div><div class="pdv-ticket-code">${v.codigo} · ${v.turno}</div></div>
                        ${vendedor?.codigo === v.codigo ? '<span class="material-symbols-outlined" style="color:#34d399;margin-left:auto">check_circle</span>' : ''}
                    </div>`).join('')}
                </div>
                <button class="pdv-btn-ghost" style="width:100%" id="pdv-ticket-close">Fechar</button>
            </div>
        </div>`;

    // PENDENCIAS
    const pendenciasModalHTML = (tipo = 'transmissao') => {
        const isFat = tipo === 'faturamento';
        const listItems = isFat ? [
            { numero: 442, erro: 'Falha na validação do esquema XML', total: 185.50, dataHora: '15/04 09:12' },
            { numero: 448, erro: 'Série do documento fiscal inválida', total: 42.90, dataHora: '15/04 10:05' }
        ] : session.pendencias;

        const pendList = listItems.length === 0
            ? `<div class="pdv-pend-empty"><span class="material-symbols-outlined" style="font-size:2.5rem;display:block;margin-bottom:0.5rem;color:#34d399">check_circle</span>Nenhuma pendência encontrada!</div>`
            : listItems.map((p, i) => `
                <div class="pdv-pend-item" id="pend-row-${i}">
                    <div>
                        <div class="pend-num">${isFat ? 'Doc' : 'NFC-e'} Nº ${pad(p.numero, 6)}</div>
                        <div class="pend-err">${p.erro} ${p.tentativas ? `· ${p.tentativas} tent.` : ''}</div>
                        <div style="font-size:0.7rem;color:rgba(255,255,255,0.35)">${p.dataHora}</div>
                    </div>
                    <div style="text-align:right">
                        <div class="pend-total">${fmt(p.total)}</div>
                        <button class="pdv-btn-retry" data-pend-idx="${i}" data-pend-tipo="${tipo}">Resolver</button>
                    </div>
                </div>`).join('');

        return `
        <div class="pdv-overlay" id="pdv-pend-overlay">
            <div class="pdv-modal" style="max-width:500px">
                <div class="pdv-op-type-badge" style="background:${isFat ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.08)'};color:${isFat ? '#fcd34d' : '#fca5a5'};border:1px solid rgba(255,255,255,0.1)">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">${isFat ? 'warning' : 'cloud_sync'}</span>
                    Pendências de ${isFat ? 'Faturamento' : 'Transmissão'} · ${listItems.length} item(ns)
                </div>
                <div id="pdv-pend-body">
                    <div style="font-size:0.75rem;opacity:0.5;margin-bottom:1rem">Aguardando correção para processamento fiscal.</div>
                    <div class="pdv-pend-list">${pendList}</div>
                    <button class="pdv-btn-ghost" style="width:100%" id="pdv-pend-close">Fechar</button>
                </div>
            </div>
        </div>`;
    };

    // GERENCIAL TEF
    const tefModalHTML = () => `
        <div class="pdv-overlay" id="pdv-tef-overlay">
            <div class="pdv-modal" style="max-width:440px">
                <div class="pdv-op-type-badge" style="background:rgba(37,99,235,0.12);color:#93c5fd;border:1px solid rgba(37,99,235,0.2)">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">credit_card</span> Gerencial TEF
                </div>
                <div class="pdv-tef-menu">
                    <button class="pdv-op-btn btn-reforco" style="width:100%;text-align:left;margin-bottom:0.75rem;padding:1.25rem" onclick="alert('Iniciando Teste de Comunicação com o PinPad...')">
                        <span class="material-symbols-outlined" style="margin-right:0.75rem">settings_ethernet</span> Teste de Comunicação
                    </button>
                    <button class="pdv-op-btn btn-sangria" style="width:100%;text-align:left;margin-bottom:0.75rem;padding:1.25rem" onclick="alert('Solicitando cancelamento da última transação TEF...')">
                        <span class="material-symbols-outlined" style="margin-right:0.75rem">backspace</span> Cancelamento de Transação
                    </button>
                    <button class="pdv-op-btn btn-despesa" style="width:100%;text-align:left;margin-bottom:0.75rem;padding:1.25rem" onclick="alert('Imprimindo relatório de transações do dia...')">
                        <span class="material-symbols-outlined" style="margin-right:0.75rem">summarize</span> Relatório Diário (Fechamento)
                    </button>
                    <button class="pdv-btn-ghost" style="width:100%" id="pdv-tef-close">Voltar</button>
                </div>
            </div>
        </div>`;

    // ORCAMENTO
    let orcNum = 0;
    const orcamentoModalHTML = () => {
        const list = session.orcamentos.length === 0
            ? `<div class="pdv-orc-empty"><span class="material-symbols-outlined" style="font-size:2.5rem;display:block;margin-bottom:0.5rem;opacity:0.3">request_quote</span>Nenhum orçamento salvo</div>`
            : session.orcamentos.map((o, i) => `
                <div class="pdv-orc-item" data-orc="${i}">
                    <div><div class="orc-num">Orç. Nº ${pad(o.numero, 4)}</div><div class="orc-time">${o.dataHora} · ${o.itens.length} item(ns)</div></div>
                    <div class="orc-total">${fmt(o.total)}</div>
                </div>`).join('');
        const temItens = items.length > 0;
        return `
        <div class="pdv-overlay" id="pdv-orc-overlay">
            <div class="pdv-modal" style="max-width:480px">
                <div class="pdv-op-type-badge" style="background:rgba(245,158,11,0.1);color:#fcd34d;border:1px solid rgba(245,158,11,0.2)">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">request_quote</span> Orçamentos
                </div>
                <div id="pdv-orc-body">
                    ${temItens ? `<button class="pdv-op-btn btn-despesa" id="pdv-orc-salvar" style="margin-bottom:1rem">
                        <span class="material-symbols-outlined" style="font-size:1rem;vertical-align:middle;margin-right:0.35rem">save</span>
                        Salvar Carrinho como Orçamento (${items.length} itens · ${fmt(getTotal())})
                    </button>` : ''}
                    <div style="font-size:0.7rem;color:rgba(255,255,255,0.35);margin-bottom:0.5rem;text-transform:uppercase;letter-spacing:0.06em">Orçamentos salvos</div>
                    <div class="pdv-orc-list">${list}</div>
                    <button class="pdv-btn-ghost" style="width:100%" id="pdv-orc-close">Fechar</button>
                </div>
            </div>
        </div>`;
    };

    // TROCA / DEVOLUCAO
    const trocaDevolucaoModalHTML = (step = 'search', data = null) => {
        if (step === 'search') {
            return `
            <div class="pdv-overlay" id="pdv-troca-overlay">
                <div class="pdv-modal" style="max-width:480px">
                    <div class="pdv-op-type-badge" style="background:rgba(6,182,212,0.1);color:#67e8f9;border:1px solid rgba(6,182,212,0.2)">
                        <span class="material-symbols-outlined" style="font-size:0.9rem">swap_horiz</span> Troca / Devolução
                    </div>
                    <div id="pdv-troca-body">
                        <div class="pdv-form-group">
                            <label>Número do Cupom / NFC-e</label>
                            <div style="display:flex;gap:0.5rem">
                                <input type="text" id="pdv-troca-search-input" class="pdv-input" placeholder="000.000" style="flex:1">
                                <button class="pdv-btn-primary" id="pdv-troca-search-btn" style="white-space:nowrap;padding:0 1.25rem">Pesquisar</button>
                            </div>
                        </div>
                        <div style="font-size:0.7rem;color:rgba(255,255,255,0.3);margin-top:1rem">
                            Apenas vendas realizadas nesta sessão ou importadas no dia podem ser devolvidas no PDV.
                        </div>
                        <button class="pdv-btn-ghost" style="width:100%;margin-top:1.5rem" id="pdv-troca-close">Fechar</button>
                    </div>
                </div>
            </div>`;
        }

        if (step === 'items') {
            const sale = data.sale;
            const itensList = sale.itens.map((it, i) => `
                <div class="pdv-troca-item">
                    <input type="checkbox" id="troca-chk-${i}" data-item-idx="${i}" data-item-total="${it.total}">
                    <div class="pdv-troca-item-desc">
                        <strong>${it.name}</strong><br>
                        <span style="font-size:0.7rem;opacity:0.5">${it.qty} UN x ${fmt(it.price)}</span>
                    </div>
                    <div class="pdv-troca-item-val">${fmt(it.total)}</div>
                </div>`).join('');

            return `
            <div class="pdv-overlay" id="pdv-troca-overlay">
                <div class="pdv-modal" style="max-width:520px">
                    <div class="pdv-op-type-badge" style="background:rgba(6,182,212,0.1);color:#67e8f9;border:1px solid rgba(6,182,212,0.2)">
                        <span class="material-symbols-outlined" style="font-size:0.9rem">list_alt</span> Selecione os itens devolvidos
                    </div>
                    <div id="pdv-troca-body">
                        <div style="font-size:0.8rem;color:rgba(255,255,255,0.4);margin-bottom:1rem">
                            NFC-e Nº ${pad(sale.numero, 6)} · ${sale.dataHora} · Cliente: Consumidor
                        </div>
                        <div class="pdv-troca-list" style="margin-bottom:1.25rem;max-height:200px;overflow-y:auto">
                            ${itensList}
                        </div>
                        
                        <div class="pdv-form-group">
                            <label>Motivo da Devolução</label>
                            <textarea id="pdv-troca-motivo" class="pdv-input" rows="2" placeholder="Ex: Produto com defeito, arrependimento..." style="resize:none"></textarea>
                        </div>

                        <div id="pdv-troca-credito" style="background:rgba(52,211,153,0.06);padding:1rem;border-radius:12px;border:1px solid rgba(52,211,153,0.15);margin-bottom:1,25rem;display:none">
                            <div style="display:flex;justify-content:space-between;align-items:center">
                                <span style="font-size:0.85rem">Total em Crédito:</span>
                                <strong style="font-size:1.15rem;color:#34d399" id="pdv-troca-val-text">R$ 0,00</strong>
                            </div>
                        </div>

                        <div class="pdv-btn-row">
                            <button class="pdv-btn-ghost" id="pdv-troca-back">← Voltar</button>
                            <button class="pdv-op-btn btn-reforco" id="pdv-troca-confirm" disabled>Confirmar e Gerar Vale</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        if (step === 'success') {
            return `
            <div class="pdv-overlay" id="pdv-troca-overlay">
                <div class="pdv-modal" style="max-width:400px;text-align:center">
                    <div style="margin-bottom:1.5rem">
                        <div style="width:64px;height:64px;background:rgba(52,211,153,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem">
                            <span class="material-symbols-outlined" style="font-size:2.5rem;color:#34d399">check_circle</span>
                        </div>
                        <h2 style="margin-bottom:0.5rem">Crédito Gerado!</h2>
                        <p style="font-size:0.9rem;opacity:0.6">A devolução foi registrada com sucesso.</p>
                    </div>
                    
                    <div style="background:rgba(255,255,255,0.04);padding:1.5rem;border-radius:16px;border:1px dashed rgba(255,255,255,0.1);margin-bottom:1.5rem">
                        <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;opacity:0.4;margin-bottom:0.5rem">Código do Vale-Troca</div>
                        <div style="font-size:1.5rem;font-weight:800;color:#34d399;letter-spacing:0.05em">${data.vale}</div>
                        <div style="font-size:1.1rem;font-weight:700;margin-top:0.5rem">${fmt(data.valor)}</div>
                    </div>

                    <button class="pdv-op-btn btn-reforco" style="width:100%;margin-bottom:0.75rem" onclick="alert('Imprimindo Vale-Troca...')">
                        <span class="material-symbols-outlined" style="font-size:1rem;margin-right:0.5rem">print</span> Imprimir Vale-Troca
                    </button>
                    <button class="pdv-btn-ghost" style="width:100%" id="pdv-troca-close">Fechar</button>
                </div>
            </div>`;
        }
    };

    // === PIX / TEF / OPERATION BUILDERS ===
    const makeQRSVG = () => {
        const M = 21, C = 8, sz = M * C;
        const h = (i) => ((i * 1103515245 + 12345) >>> 1) % 2;
        let s = `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">`;
        s += `<rect width="${sz}" height="${sz}" fill="white"/>`;
        const fp = (x, y) => {
            s += `<rect x="${x}" y="${y}" width="${7 * C}" height="${7 * C}" fill="#0d0d3b"/>`;
            s += `<rect x="${x + C}" y="${y + C}" width="${5 * C}" height="${5 * C}" fill="white"/>`;
            s += `<rect x="${x + 2 * C}" y="${y + 2 * C}" width="${3 * C}" height="${3 * C}" fill="#0d0d3b"/>`;
        };
        fp(0, 0); fp((M - 7) * C, 0); fp(0, (M - 7) * C);
        for (let i = 8; i < M - 8; i++) {
            if (i % 2 === 0) {
                s += `<rect x="${i * C}" y="${6 * C}" width="${C}" height="${C}" fill="#0d0d3b"/>`;
                s += `<rect x="${6 * C}" y="${i * C}" width="${C}" height="${C}" fill="#0d0d3b"/>`;
            }
        }
        const skip = (r, c) => (r < 8 && c < 8) || (r < 8 && c >= M - 8) || (r >= M - 8 && c < 8) || r === 6 || c === 6;
        for (let r = 0; r < M; r++) for (let c = 0; c < M; c++) {
            if (!skip(r, c) && h(r * M + c)) s += `<rect x="${c * C}" y="${r * C}" width="${C}" height="${C}" fill="#0d0d3b"/>`;
        }
        s += '</svg>';
        return s;
    };

    const pixQrHTML = () => `
        <div class="pdv-pix">
            <div class="pdv-pix-card">
                <div style="margin-bottom:0.5rem"><span class="material-symbols-outlined" style="font-size:2.5rem;color:#06b6d4">qr_code_2</span></div>
                <div class="pdv-pix-title">Pagamento via PIX</div>
                <div class="pdv-pix-value">${fmt(getSubtotal())}</div>
                <div class="pdv-qr-wrap">${makeQRSVG()}</div>
                <div class="pdv-pix-hint">Escaneie o QR Code com o app do seu banco</div>
                <div class="pdv-pix-timer">
                    <div class="pdv-pix-countdown-text">Pagamento confirmado em</div>
                    <div class="pdv-pix-num" id="pix-countdown">5</div>
                    <div class="pdv-pix-prog-wrap">
                        <div class="pdv-pix-prog-bar" id="pix-bar" style="width:100%"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const tefHTML = () => {
        const pay = payments.find(p => p.type === 'CREDITO' || p.type === 'DEBITO');
        const label = pay?.type === 'CREDITO' ? 'CRÉDITO' : 'DÉBITO';
        const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', 'CORR', '0', 'OK'];
        const kc = (k) => k === 'OK' ? 'green' : k === 'CORR' ? 'red' : '';
        return `
        <div class="pdv-tef">
            <div class="pdv-tef-machine">
                <div class="pdv-tef-display">
                    <div class="tef-disp-top">SISTEC TEF</div>
                    <div class="tef-disp-mid" id="tef-msg">INSIRA O CARTÃO</div>
                    <div class="tef-disp-bot" id="tef-sub">${label} · ${fmt(pay?.valor || getSubtotal())}</div>
                </div>
                <div class="pdv-tef-keypad">
                    ${keys.map(k => `<div class="pdv-tef-key ${kc(k)}">${k}</div>`).join('')}
                </div>
            </div>
            <div class="pdv-tef-steps">
                <div class="pdv-tef-step" id="tef-s1"><span class="material-symbols-outlined">credit_card</span> Aguardando o cartão</div>
                <div class="pdv-tef-step" id="tef-s2"><span class="material-symbols-outlined">wifi</span> Conectando ao banco</div>
                <div class="pdv-tef-step" id="tef-s3"><span class="material-symbols-outlined">lock</span> Processando transação</div>
                <div class="pdv-tef-step" id="tef-s4"><span class="material-symbols-outlined">check_circle</span> Aprovado!</div>
            </div>
        </div>`;
    };

    const operacaoModalHTML = (tipo) => {
        const cfg = {
            sangria: { label: 'Sangria', badge: 'badge-sangria', btnCls: 'btn-sangria', icon: 'money_off', desc: 'Valor da Sangria (R$)', motivo: 'Motivo (obrigatório)' },
            reforco: { label: 'Reforço de Caixa', badge: 'badge-reforco', btnCls: 'btn-reforco', icon: 'add_card', desc: 'Valor do Reforço (R$)', motivo: 'Motivo' },
            despesa: { label: 'Pagamento de Despesa', badge: 'badge-despesa', btnCls: 'btn-despesa', icon: 'receipt', desc: 'Valor da Despesa (R$)', motivo: 'Descrição / Fornecedor' },
        }[tipo];
        return `
        <div class="pdv-overlay" id="pdv-op-overlay">
            <div class="pdv-modal" style="max-width:400px">
                <div class="pdv-op-type-badge ${cfg.badge}">
                    <span class="material-symbols-outlined" style="font-size:0.9rem">${cfg.icon}</span>
                    ${cfg.label}
                </div>
                <div id="pdv-op-body">
                    <div class="pdv-form-group">
                        <label>${cfg.desc}</label>
                        <input type="number" id="pdv-op-valor" class="pdv-input" placeholder="0,00" step="0.01" min="0.01" autofocus>
                    </div>
                    <div class="pdv-form-group">
                        <label>${cfg.motivo}</label>
                        <input type="text" id="pdv-op-motivo" class="pdv-input" placeholder="Informe...">
                    </div>
                    <div class="pdv-btn-row">
                        <button class="pdv-btn-ghost" id="pdv-op-cancel">Cancelar</button>
                        <button class="pdv-op-btn ${cfg.btnCls}" id="pdv-op-confirm">Confirmar</button>
                    </div>
                </div>
            </div>
        </div>`;
    };

    const reimprimirModalHTML = (saleIdx = -1) => {
        if (saleIdx === -1) {
            const list = session.vendas.length === 0
                ? `<div class="pdv-reimp-empty"><span class="material-symbols-outlined" style="font-size:2.5rem;display:block;margin-bottom:0.5rem;opacity:0.3">receipt_long</span>Nenhuma venda nesta sessão</div>`
                : session.vendas.map((v, i) => `
                    <div class="pdv-reimp-item" data-sale="${i}">
                        <div><div class="reimp-num">NFC-e Nº ${pad(v.numero, 6)} ${v.cancelada ? '<span style="color:#fca5a5;font-size:0.6rem;margin-left:0.5rem">(CANCELADA)</span>' : ''}</div><div class="reimp-time">${v.dataHora}</div></div>
                        <div class="reimp-total">${fmt(v.total)}</div>
                    </div>`).join('');
            return `
            <div class="pdv-overlay" id="pdv-reimp-overlay">
                <div class="pdv-modal" style="max-width:520px">
                    <h2 style="margin-bottom:1.5rem">Reimprimir Cupom</h2>
                    <div id="pdv-reimp-body">
                        <div class="pdv-reimp-list" style="margin-bottom:1.25rem">${list}</div>
                        <button class="pdv-btn-ghost" style="width:100%" id="pdv-reimp-close">Fechar</button>
                    </div>
                </div>
            </div>`;
        }

        const sale = session.vendas[saleIdx];
        const itemsList = sale.itens.map(it => `
            <div style="display:flex;justify-content:space-between;padding:0.25rem 0;border-bottom:1px solid rgba(255,255,255,0.05)">
                <span style="font-size:0.75rem">${it.name}</span>
                <span style="font-size:0.75rem">${fmt(it.total)}</span>
            </div>`).join('');

        return `
        <div class="pdv-overlay" id="pdv-reimp-overlay">
            <div class="pdv-modal" style="max-width:440px">
                <div style="text-align:center;margin-bottom:1.5rem">
                    <span class="material-symbols-outlined" style="font-size:3rem;color:rgba(255,255,255,0.15);margin-bottom:0.5rem">history_edu</span>
                    <h2 style="margin-bottom:0.25rem">Resumo do Cupom</h2>
                    <div style="font-size:0.85rem;opacity:0.5">NFC-e Nº ${pad(sale.numero, 6)} · ${sale.dataHora}</div>
                </div>

                <div style="background:rgba(0,0,0,0.2);padding:1.25rem;border-radius:12px;margin-bottom:1.5rem;max-height:220px;overflow-y:auto">
                    ${itemsList}
                    <div style="display:flex;justify-content:space-between;padding-top:1rem;margin-top:0.5rem;border-top:1px solid rgba(255,255,255,0.1);font-weight:800">
                        <span>TOTAL</span>
                        <span>${fmt(sale.total)}</span>
                    </div>
                </div>

                <div class="pdv-btn-row">
                    <button class="pdv-btn-ghost" id="pdv-reimp-back">← Voltar</button>
                    <button class="pdv-op-btn btn-reforco" style="flex:1" onclick="alert('Enviando para impressora térmica...');closeModals();">
                        <span class="material-symbols-outlined" style="font-size:1.1rem;margin-right:0.5rem">print</span> Imprimir Cupom
                    </button>
                </div>
            </div>
        </div>`;
    };

    // === RENDER ===
    function render() {
        let content = `<style>${CSS}</style>`;
        switch (screen) {
            case 'FECHADO':
                content += fechadoHTML();
                break;
            case 'ABERTURA':
                content += aberturaHTML();
                break;
            case 'MAIN':
                content += headerHTML() + mainHTML();
                break;
            case 'PROCESSANDO':
                content += headerHTML() + processandoHTML();
                break;
            case 'AUTORIZADA':
                // saleData is stored temporarily
                content += headerHTML() + autorizadaHTML(PDV._lastSale);
                break;
            case 'FECHAMENTO':
                content += headerHTML() + fechamentoHTML();
                break;
            case 'TEF':
                content += headerHTML() + tefHTML();
                break;
            case 'PIX_QR':
                content += headerHTML() + pixQrHTML();
                break;
        }
        root.innerHTML = `<div id="pdv-root" class="${theme === 'light' ? 'light-mode' : ''}">${content}</div>`;
        bindEvents();
        startClock();

        if (screen === 'MAIN') {
            const search = root.querySelector('#pdv-search');
            if (search) setTimeout(() => search.focus(), 50);
        }
    }

    function renderPayModal() {
        let existing = root.querySelector('#pdv-pay-overlay');
        if (existing) existing.remove();
        const div = document.createElement('div');

        const remaining = getRestante();
        const payList = PAY_TYPES.map(p => `
            <div class="pdv-pay-card" data-paytype="${p.id}" style="${selectedPayType === p.id ? `border-color:${p.color};background:rgba(255,255,255,0.08)` : ''}">
                <span class="material-symbols-outlined" style="color:${p.color}">${p.icon}</span>
                <span>${p.label}</span>
            </div>`).join('');

        const valesList = session.valesDevolvidos.length > 0 ? `
            <div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.05)">
                <label style="font-size:0.65rem;text-transform:uppercase;opacity:0.4;margin-bottom:0.5rem;display:block">CRÉDITOS DISPONÍVEIS</label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem">
                    ${session.valesDevolvidos.filter(v => !v.usado).map(v => `
                        <div class="pdv-vale-item" data-code="${v.codigo}" data-val="${v.valor}">
                            <div style="display:flex;justify-content:space-between;width:100%">
                                <strong>${v.codigo}</strong>
                                <span>${fmt(v.valor)}</span>
                            </div>
                        </div>`).join('')}
                </div>
            </div>` : '';

        const modalHTML = `
            <div class="pdv-overlay" id="pdv-pay-overlay">
                <div class="pdv-modal" style="max-width:540px">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
                        <h2>Pagamento</h2>
                        <div style="text-align:right">
                            <div style="font-size:0.75rem;opacity:0.5">Total a Pagar</div>
                            <div style="font-size:1.5rem;font-weight:800;color:#3b82f6">${fmt(getTotal())}</div>
                        </div>
                    </div>

                    <div class="pdv-pay-grid">
                        ${payList}
                    </div>
                    ${valesList}

                    ${selectedPayType || remaining === 0 ? `
                    <div style="margin-top:1.5rem;animation:slideUp 0.3s ease both">
                        ${remaining > 0 ? `
                        <div class="pdv-form-group">
                            <label>Valor para ${selectedPayType}</label>
                            <input type="number" id="pdv-pay-amount" class="pdv-input" value="${remaining}" step="0.01">
                        </div>` : ''}
                        
                        <div class="pdv-pay-current">
                            ${payments.map((p, i) => `
                                <div class="pdv-pay-item">
                                    <span>${p.type}${p.code ? ` (${p.code})` : ''}</span>
                                    <span>${fmt(p.valor)} <button class="pdv-pay-item-remove" data-pay-idx="${i}">✕</button></span>
                                </div>`).join('')}
                            <div class="pdv-pay-summary">
                                <span>Restante: <strong style="color:${getRestante() > 0 ? '#fca5a5' : '#34d399'}">${fmt(getRestante())}</strong></span>
                                <span>Total Pago: <strong>${fmt(getTotalPago())}</strong></span>
                            </div>
                        </div>

                        <div class="pdv-btn-row" style="margin-top:1.5rem">
                            <button class="pdv-btn-ghost" id="pdv-btn-cancel-pay">Cancelar</button>
                            ${remaining > 0
                    ? `<button class="pdv-btn-primary" id="pdv-btn-add-pay">Adicionar Pagamento</button>`
                    : `<button class="pdv-op-btn btn-reforco" style="flex:1" id="pdv-btn-finalizar">Finalizar Venda (F5)</button>`}
                        </div>
                    </div>` : ''}
                </div>
            </div>`;

        // Força o Dark Mode para o protótipo da IA
        document.documentElement.setAttribute('data-theme', 'dark');
        console.log("Sistec IA v3.2.1 - Custom Buttons Active");
        div.innerHTML = modalHTML;
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindPayEvents();

        // Vale functionality in Payment
        root.querySelectorAll('.pdv-vale-item').forEach(v => {
            v.addEventListener('click', () => {
                const code = v.dataset.code;
                const val = parseFloat(v.dataset.val);
                const applied = Math.min(val, getRestante());
                if (applied <= 0) return;

                payments.push({ type: 'VALE', valor: applied, code: code });
                const found = session.valesDevolvidos.find(x => x.codigo === code);
                if (found) found.usado = true;
                renderPayModal();
            });
        });
    }

    function renderMenuModal() {
        let existing = root.querySelector('#pdv-menu-overlay');
        if (existing) existing.remove();
        const div = document.createElement('div');
        div.innerHTML = menuModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindMenuEvents();
    }

    function closeModals() {
        const pay = root.querySelector('#pdv-pay-overlay');
        const menu = root.querySelector('#pdv-menu-overlay');
        if (pay) pay.remove();
        if (menu) menu.remove();
        selectedPayType = null;
    }

    // === ITEM MANAGEMENT ===
    function addItem(product) {
        beepScan();
        const existing = items.find(i => i.productId === product.id);
        if (existing) {
            existing.qty += 1;
            existing.total = round2(existing.qty * existing.price);
            lastItem = existing;
        } else {
            const item = {
                seq: items.length + 1, productId: product.id, barcode: product.barcode,
                name: product.name, qty: 1, price: product.price, total: product.price, unit: product.unit,
            };
            items.push(item);
            lastItem = item;
        }
        updateItemsUI();
    }

    function removeItem(idx) {
        items.splice(idx, 1);
        items.forEach((item, i) => item.seq = i + 1);
        lastItem = items.length > 0 ? items[items.length - 1] : null;
        updateItemsUI();
    }

    function updateItemsUI() {
        const tbody = root.querySelector('#pdv-items-body');
        const summaryEl = root.querySelector('#pdv-summary-container');
        const totalEl = root.querySelector('#pdv-total-value');
        const countEl = root.querySelector('#pdv-item-count');
        const lastEl = root.querySelector('#pdv-last-item');
        const statusEl = root.querySelector('#pdv-status-badge');

        if (tbody) {
            tbody.innerHTML = itemsRowsHTML();
            tbody.querySelectorAll('.pdv-btn-remove').forEach(btn => {
                btn.addEventListener('click', () => removeItem(parseInt(btn.dataset.idx)));
            });
        }
        if (summaryEl) {
            summaryEl.innerHTML = `
                <div class="pdv-summary-row">
                    <span>Subtotal</span>
                    <span>${fmt(getSubtotal())}</span>
                </div>
                ${desconto ? `
                <div class="pdv-summary-row discount">
                    <span>Desconto (${desconto.codigo})</span>
                    <span>- ${fmt(getDesconto())}</span>
                </div>
                ` : ''}
            `;
        }
        if (totalEl) {
            totalEl.textContent = fmt(getTotal());
            totalEl.className = `pdv-total-value ${items.length ? 'has-value' : ''}`;
        }
        if (countEl) {
            countEl.textContent = items.length
                ? `${items.length} ${items.length === 1 ? 'item' : 'itens'} · ${items.reduce((s, i) => s + i.qty, 0)} unid.`
                : 'Caixa Livre';
        }
        if (lastEl) {
            lastEl.innerHTML = lastItem
                ? `<div class="pdv-last-name">${lastItem.name}</div>
                   <div class="pdv-last-detail">${lastItem.qty} x ${fmt(lastItem.price)}</div>
                   <div class="pdv-last-total" style="animation: pulse 0.3s ease">${fmt(lastItem.total)}</div>`
                : '<span class="pdv-text-dim">Nenhum item</span>';
        }
        if (statusEl) {
            statusEl.className = `pdv-status ${items.length > 0 ? 'venda' : 'livre'}`;
            statusEl.innerHTML = `<span class="pdv-dot"></span>${items.length > 0 ? 'VENDA EM ANDAMENTO' : 'CAIXA LIVRE'}`;
        }
    }

    // === SEARCH ===
    function handleSearch(term) {
        const dropdown = root.querySelector('#pdv-dropdown');
        if (!dropdown) return;
        if (!term) { dropdown.classList.remove('show'); return; }

        const isBarcode = /^\d+$/.test(term);
        const matches = PRODUCTS.filter(p =>
            isBarcode ? p.barcode.startsWith(term) : p.name.toLowerCase().includes(term.toLowerCase())
        ).slice(0, 6);

        if (matches.length === 0) {
            dropdown.innerHTML = '<div class="pdv-dd-empty">Nenhum produto encontrado</div>';
        } else {
            dropdown.innerHTML = matches.map(p => `
                <div class="pdv-dd-item" data-pid="${p.id}">
                    <span class="pdv-dd-code">${p.barcode}</span>
                    <span class="pdv-dd-name">${p.name}</span>
                    <span class="pdv-dd-price">${fmt(p.price)}</span>
                </div>
            `).join('');
        }
        dropdown.classList.add('show');

        dropdown.querySelectorAll('.pdv-dd-item').forEach(item => {
            item.addEventListener('click', () => {
                const product = PRODUCTS.find(p => p.id === parseInt(item.dataset.pid));
                if (product) {
                    addItem(product);
                    const search = root.querySelector('#pdv-search');
                    if (search) { search.value = ''; search.focus(); }
                    dropdown.classList.remove('show');
                }
            });
        });
    }

    function handleSearchEnter(term) {
        const product = PRODUCTS.find(p => p.barcode === term);
        if (product) {
            addItem(product);
            const search = root.querySelector('#pdv-search');
            if (search) { search.value = ''; }
            const dropdown = root.querySelector('#pdv-dropdown');
            if (dropdown) dropdown.classList.remove('show');
        }
    }

    // === FINALIZE SALE ===
    function finalizeSale() {
        closeModals();
        const hasCard = payments.some(p => p.type === 'CREDITO' || p.type === 'DEBITO');
        const hasPix = payments.some(p => p.type === 'PIX');

        if (hasCard) {
            screen = 'TEF';
            render();
            runTEFSimulation();
        } else if (hasPix) {
            screen = 'PIX_QR';
            render();
            startPixCountdown();
        } else {
            processFiscal();
        }
    }

    function processFiscal() {
        screen = 'PROCESSANDO';
        render();
        setTimeout(() => {
            saleNum++;
            const saleData = {
                numero: saleNum,
                dataHora: clock(),
                itens: [...items],
                subtotal: getSubtotal(),
                total: getTotal(),
                desconto: getDesconto(),
                codigoDesconto: desconto?.codigo || null,
                pagamentos: [...payments],
                troco: getTroco(),
                cpf: cpf || '',
                vendedor: vendedor?.nome || 'SISTEC_MASTER',
                protocolo: genProto(),
                chave: genKey(),
            };
            session.vendas.push(saleData);
            payments.forEach(p => {
                if (session.totals[p.type] !== undefined) session.totals[p.type] += p.valor;
            });
            PDV._lastSale = saleData;
            screen = 'AUTORIZADA';
            render();
        }, 2500);
    }

    function runTEFSimulation() {
        const steps = [
            { id: 'tef-s1', msg: 'AGUARDANDO...  ', sub: 'Insira ou aproxime o cartão', delay: 1800 },
            { id: 'tef-s2', msg: 'CONECTANDO...  ', sub: 'Estabelecendo conexão segura', delay: 1600 },
            { id: 'tef-s3', msg: 'PROCESSANDO... ', sub: 'Aguardando autorização', delay: 1600 },
            { id: 'tef-s4', msg: '    APROVADO!  ', sub: 'Transação autorizada com sucesso', delay: 1200 },
        ];
        let idx = 0;
        const advance = () => {
            if (idx >= steps.length) { setTimeout(processFiscal, 600); return; }
            const s = steps[idx];
            if (idx > 0) {
                const prev = root.querySelector(`#${steps[idx - 1].id}`);
                if (prev) { prev.classList.remove('active'); prev.classList.add('done'); }
            }
            const el = root.querySelector(`#${s.id}`);
            if (el) el.classList.add('active');
            const msgEl = root.querySelector('#tef-msg');
            const subEl = root.querySelector('#tef-sub');
            if (msgEl) msgEl.textContent = s.msg;
            if (subEl) subEl.textContent = s.sub;
            idx++;
            setTimeout(advance, s.delay);
        };
        setTimeout(advance, 400);
    }

    function startPixCountdown() {
        let secs = 5;
        const tick = () => {
            const countEl = root.querySelector('#pix-countdown');
            const barEl = root.querySelector('#pix-bar');
            if (countEl) countEl.textContent = secs;
            if (barEl) barEl.style.width = `${(secs / 5) * 100}%`;
            if (secs <= 0) { processFiscal(); return; }
            secs--;
            setTimeout(tick, 1000);
        };
        tick();
    }

    function novaNaVenda() {
        items = [];
        payments = [];
        cpf = '';
        clienteNome = '';
        desconto = null;
        lastItem = null;
        selectedPayType = null;
        screen = 'MAIN';
        render();
    }

    // === CLOCK ===
    function startClock() {
        if (clockTimer) clearInterval(clockTimer);
        clockTimer = setInterval(() => {
            const el = root.querySelector('#pdv-clock');
            if (el) el.textContent = clock();
        }, 1000);
    }

    // === EVENT BINDING ===
    function bindEvents() {
        if (screen === 'FECHADO') {
            const screenEl = root.querySelector('#pdv-fechado-screen');
            const btnVoltar = root.querySelector('#pdv-fechado-voltar');

            if (screenEl) screenEl.addEventListener('click', (e) => {
                if (btnVoltar && btnVoltar.contains(e.target)) return;
                screen = 'ABERTURA';
                render();
            });
            if (btnVoltar) btnVoltar.addEventListener('click', cleanup);
        }

        if (screen === 'ABERTURA') {
            const btnAbrir = root.querySelector('#pdv-btn-abrir');
            const btnVoltar = root.querySelector('#pdv-btn-voltar');
            const inputValor = root.querySelector('#pdv-valor-abertura');

            if (btnAbrir) btnAbrir.addEventListener('click', () => {
                session.valorAbertura = parseFloat(inputValor?.value) || 0;
                screen = 'MAIN';
                render();
            });
            if (btnVoltar) btnVoltar.addEventListener('click', cleanup);
            if (inputValor) inputValor.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') btnAbrir?.click();
            });
        }

        if (screen === 'MAIN') {
            const searchInput = root.querySelector('#pdv-search');
            const cpfInput = root.querySelector('#pdv-cpf');
            const btnMenu = root.querySelector('#pdv-btn-menu');

            if (searchInput) {
                searchInput.addEventListener('input', (e) => handleSearch(e.target.value.trim()));
                searchInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSearchEnter(e.target.value.trim());
                    }
                    if (e.key === 'Escape') {
                        const dd = root.querySelector('#pdv-dropdown');
                        if (dd) dd.classList.remove('show');
                    }
                });
            }

            if (cpfInput) {
                cpfInput.addEventListener('input', (e) => {
                    cpf = e.target.value;
                    // Simulador de busca de cliente por CPF
                    if (cpf.includes('123')) {
                        clienteNome = 'Raphael Gomes';
                    } else if (cpf.length === 0) {
                        clienteNome = 'Consumidor';
                    }

                    const sdValue = root.querySelector('.pdv-sale-display .pdv-sd-item:last-child .pdv-sd-value');
                    if (sdValue) sdValue.textContent = clienteNome || 'Consumidor';
                });
            }

            if (btnMenu) btnMenu.addEventListener('click', () => renderMenuModal());

            // Vale Desconto button
            const btnValeDesc = root.querySelector('#pdv-btn-vale-desc');
            if (btnValeDesc) btnValeDesc.addEventListener('click', renderValeDescontoModal);

            // Remove desconto badge
            const btnRemDesc = root.querySelector('#pdv-remove-desc');
            if (btnRemDesc) btnRemDesc.addEventListener('click', () => { desconto = null; render(); });

            // Remove buttons
            root.querySelectorAll('.pdv-btn-remove').forEach(btn => {
                btn.addEventListener('click', () => removeItem(parseInt(btn.dataset.idx)));
            });

            // Shortcuts bar
            root.querySelectorAll('.pdv-sc').forEach(sc => {
                sc.addEventListener('click', () => handleShortcut(sc.dataset.action));
            });

            // Theme toggle
            const btnTheme = root.querySelector('#pdv-theme-toggle');
            if (btnTheme) btnTheme.addEventListener('click', () => {
                theme = theme === 'dark' ? 'light' : 'dark';
                localStorage.setItem('sistec-pdv-theme', theme);
                render();
            });
        }

        if (screen === 'AUTORIZADA') {
            const btnNova = root.querySelector('#pdv-btn-nova');
            if (btnNova) btnNova.addEventListener('click', novaNaVenda);
        }

        if (screen === 'FECHAMENTO') {
            const btnFecha = root.querySelector('#pdv-btn-fecha');
            const btnCancela = root.querySelector('#pdv-btn-cancela-fecha');
            if (btnFecha) btnFecha.addEventListener('click', () => {
                session.totals = { DINHEIRO: 0, CREDITO: 0, DEBITO: 0, PIX: 0 };
                session.vendas = []; session.movimentos = []; session.valorAbertura = 0;
                screen = 'FECHADO';
                render();
            });
            if (btnCancela) btnCancela.addEventListener('click', () => { screen = 'MAIN'; render(); });
        }
    }

    function bindPayEvents() {
        root.querySelectorAll('.pdv-pay-card').forEach(card => {
            card.addEventListener('click', () => {
                selectedPayType = card.dataset.paytype;
                renderPayModal();
            });
        });

        const btnAdd = root.querySelector('#pdv-btn-add-pay');
        const inputAmt = root.querySelector('#pdv-pay-amount');
        if (btnAdd) btnAdd.addEventListener('click', () => {
            const val = parseFloat(inputAmt?.value) || 0;
            if (val <= 0) return;
            payments.push({ type: selectedPayType, valor: val });
            selectedPayType = null;
            renderPayModal();
        });
        if (inputAmt) inputAmt.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') btnAdd?.click();
        });

        root.querySelectorAll('.pdv-pay-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                payments.splice(parseInt(btn.dataset.payIdx), 1);
                renderPayModal();
            });
        });

        const btnFin = root.querySelector('#pdv-btn-finalizar');
        if (btnFin) btnFin.addEventListener('click', finalizeSale);

        const btnCancel = root.querySelector('#pdv-btn-cancel-pay');
        if (btnCancel) btnCancel.addEventListener('click', () => {
            payments = [];
            selectedPayType = null;
            closeModals();
            const search = root.querySelector('#pdv-search');
            if (search) search.focus();
        });

        // Close on overlay click
        const overlay = root.querySelector('#pdv-pay-overlay');
        if (overlay) overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                payments = [];
                selectedPayType = null;
                closeModals();
            }
        });
    }

    function bindMenuEvents() {
        root.querySelectorAll('[data-menu]').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.menu;
                closeModals();
                if (action === 'fechar') { screen = 'FECHAMENTO'; render(); }
                if (action === 'sair') cleanup();
                if (action === 'sangria') renderOperacaoModal('sangria');
                if (action === 'reforco') renderOperacaoModal('reforco');
                if (action === 'despesa') renderOperacaoModal('despesa');
                if (action === 'reimprimir') renderReimprimirModal();
                if (action === 'cancelar-cupom') renderCancelarCupomModal();
                if (action === 'ticket') renderTicketModal();
                if (action === 'pendencias-fat') renderPendenciasModal('faturamento');
                if (action === 'pendencias-trans') renderPendenciasModal('transmissao');
                if (action === 'orcamento') renderOrcamentoModal();
                if (action === 'troca') renderTrocaModal();
                if (action === 'vale-desconto') renderValeDescontoModal();
                if (action === 'tef') renderTefModal();
            });
        });
        const overlay = root.querySelector('#pdv-menu-overlay');
        if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModals(); });
    }

    // ── VALE DESCONTO ──────────────────────────────────────────────
    function renderValeDescontoModal() {
        let ex = root.querySelector('#pdv-vale-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = valeDescontoModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindValeEvents();
    }
    function applyVale(codigo) {
        const found = VALE_CODIGOS.find(v => v.codigo === codigo.toUpperCase());
        if (!found) { alert('Código não encontrado ou inválido.'); return; }
        desconto = { tipo: found.tipo, valor: found.valor, codigo: found.codigo };
        const overlay = root.querySelector('#pdv-vale-overlay');
        const body = root.querySelector('#pdv-vale-body');
        if (body) {
            const disc = getDesconto();
            body.innerHTML = `<div class="pdv-vale-applied">
                <span class="material-symbols-outlined">sell</span>
                <strong>Desconto Aplicado!</strong>
                <p style="margin-top:0.5rem">${found.label} · <code>${found.codigo}</code></p>
                <p>Economia de <strong style="color:#34d399">${fmt(disc)}</strong> · Novo total: <strong>${fmt(getTotal())}</strong></p>
            </div>`;
            setTimeout(() => { if (overlay) overlay.remove(); updateItemsUI(); }, 1800);
        }
    }
    function bindValeEvents() {
        const overlay = root.querySelector('#pdv-vale-overlay');
        root.querySelectorAll('.pdv-vale-preset').forEach(btn => {
            btn.addEventListener('click', () => applyVale(btn.dataset.codigo));
        });
        const btnApply = root.querySelector('#pdv-vale-apply');
        const input = root.querySelector('#pdv-vale-input');
        if (btnApply) btnApply.addEventListener('click', () => applyVale(input?.value || ''));
        if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') btnApply?.click(); });
        const btnCan = root.querySelector('#pdv-vale-cancel');
        if (btnCan) btnCan.addEventListener('click', () => { if (overlay) overlay.remove(); });
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── CANCELAR CUPOM ─────────────────────────────────────────────
    function renderCancelarCupomModal(step = 'list', saleIdx = -1) {
        let ex = root.querySelector('#pdv-canc-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = cancelarCupomModalHTML(step, saleIdx);
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindCancEvents(step, saleIdx);
    }
    function bindCancEvents(step, saleIdx) {
        const overlay = root.querySelector('#pdv-canc-overlay');
        if (step === 'list') {
            root.querySelectorAll('.pdv-reimp-item').forEach(item => {
                item.addEventListener('click', () => renderCancelarCupomModal('confirm', parseInt(item.dataset.saleOrig)));
            });
            root.querySelector('#pdv-canc-close')?.addEventListener('click', () => overlay?.remove());
        } else {
            const textarea = root.querySelector('#pdv-canc-just');
            const counter = root.querySelector('#pdv-canc-just-count');
            const btnConf = root.querySelector('#pdv-canc-confirm');
            if (textarea) textarea.addEventListener('input', () => {
                const len = (textarea.value || '').length;
                if (counter) {
                    const remain = 15 - len;
                    if (remain > 0) {
                        counter.textContent = `Faltam ${remain} caracteres para validação SEFAZ`;
                        counter.style.color = 'rgba(252, 165, 165, 0.9)';
                    } else {
                        counter.textContent = `Justificativa válida (${len} caracteres)`;
                        counter.style.color = '#34d399';
                    }
                }
                if (btnConf) btnConf.disabled = len < 15;
            });
            if (btnConf) btnConf.addEventListener('click', () => {
                session.vendas[saleIdx].cancelada = true;
                session.vendas[saleIdx].justCancelamento = textarea?.value;
                const body = root.querySelector('#pdv-canc-body');
                if (body) {
                    body.innerHTML = `<div class="pdv-op-feedback" style="color:#fca5a5">
                        <span class="material-symbols-outlined">cancel</span>
                        <strong>Cancelamento Registrado!</strong>
                        <p>NFC-e Nº ${pad(session.vendas[saleIdx].numero, 6)} marcada como cancelada.<br>Evento enviado à SEFAZ.</p>
                    </div>`;
                    setTimeout(() => overlay?.remove(), 2000);
                }
            });
            root.querySelector('#pdv-canc-back')?.addEventListener('click', () => renderCancelarCupomModal('list'));
        }
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── TICKET FUNCIONARIO ─────────────────────────────────────────
    function renderTicketModal() {
        let ex = root.querySelector('#pdv-ticket-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = ticketFuncionarioModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindTicketEvents();
    }
    function bindTicketEvents() {
        const overlay = root.querySelector('#pdv-ticket-overlay');
        root.querySelectorAll('.pdv-ticket-item').forEach(item => {
            item.addEventListener('click', () => {
                vendedor = { codigo: item.dataset.vendCod, nome: item.dataset.vendNome };
                overlay?.remove();
                // Show toast-like feedback
                const badge = root.querySelector('#pdv-status-badge');
                if (badge) { badge.className = 'pdv-status venda'; badge.innerHTML = `<span class="pdv-dot"></span>${vendedor.nome.split(' ')[0]} · ${vendedor.codigo}`; }
            });
        });
        root.querySelector('#pdv-ticket-clear')?.addEventListener('click', () => { vendedor = null; overlay?.remove(); });
        root.querySelector('#pdv-ticket-close')?.addEventListener('click', () => overlay?.remove());
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── PENDENCIAS ─────────────────────────────────────────────────
    function renderPendenciasModal(tipo) {
        let ex = root.querySelector('#pdv-pend-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = pendenciasModalHTML(tipo);
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindPendEvents(tipo);
    }
    function bindPendEvents(tipo) {
        const overlay = root.querySelector('#pdv-pend-overlay');
        root.querySelectorAll('.pdv-btn-retry').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.pendIdx);
                const tipo = btn.dataset.pendTipo;
                btn.disabled = true;
                btn.textContent = 'Processando...';
                setTimeout(() => {
                    if (tipo === 'transmissao') session.pendencias.splice(idx, 1);
                    renderPendenciasModal(tipo);
                }, 1500);
            });
        });
        root.querySelector('#pdv-pend-close')?.addEventListener('click', () => overlay?.remove());
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── GERENCIAL TEF ──────────────────────────────────────────────
    function renderTefModal() {
        let ex = root.querySelector('#pdv-tef-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = tefModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        const overlay = root.querySelector('#pdv-tef-overlay');
        root.querySelector('#pdv-tef-close')?.addEventListener('click', () => overlay?.remove());
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── ORCAMENTO ──────────────────────────────────────────────────
    function renderOrcamentoModal() {
        let ex = root.querySelector('#pdv-orc-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = orcamentoModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindOrcEvents();
    }
    function bindOrcEvents() {
        const overlay = root.querySelector('#pdv-orc-overlay');
        const btnSalvar = root.querySelector('#pdv-orc-salvar');
        if (btnSalvar) btnSalvar.addEventListener('click', () => {
            orcNum++;
            session.orcamentos.push({
                numero: orcNum, dataHora: clock(),
                itens: JSON.parse(JSON.stringify(items)),
                total: getTotal(), desconto,
            });
            const body = root.querySelector('#pdv-orc-body');
            if (body) {
                body.innerHTML = `<div class="pdv-op-feedback" style="color:#fcd34d">
                    <span class="material-symbols-outlined">request_quote</span>
                    <strong>Orçamento Salvo!</strong>
                    <p>Orç. Nº ${pad(orcNum, 4)} — ${items.length} item(ns) — ${fmt(getTotal())}</p>
                </div>`;
                setTimeout(() => overlay?.remove(), 1800);
            }
        });
        root.querySelectorAll('.pdv-orc-item').forEach(item => {
            item.addEventListener('click', () => {
                const orc = session.orcamentos[parseInt(item.dataset.orc)];
                if (!orc) return;
                items = JSON.parse(JSON.stringify(orc.itens));
                desconto = orc.desconto || null;
                lastItem = items.length > 0 ? items[items.length - 1] : null;
                overlay?.remove();
                updateItemsUI();
            });
        });
        root.querySelector('#pdv-orc-close')?.addEventListener('click', () => overlay?.remove());
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    // ── TROCA / DEVOLUCAO ──────────────────────────────────────────
    function renderTrocaModal(step = 'list', saleIdx = -1) {
        let ex = root.querySelector('#pdv-troca-overlay');
        if (ex) ex.remove();
        const div = document.createElement('div');
        div.innerHTML = trocaDevolucaoModalHTML(step, saleIdx);
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindTrocaEvents(step, saleIdx);
    }
    function bindTrocaEvents(step, data) {
        const overlay = root.querySelector('#pdv-troca-overlay');
        if (!overlay) return;

        if (step === 'search') {
            const input = root.querySelector('#pdv-troca-search-input');
            const btn = root.querySelector('#pdv-troca-search-btn');
            const search = () => {
                const val = (input?.value || '').trim();
                const vIdx = session.vendas.findIndex(v => String(v.numero) === val || String(v.numero) === pad(val, 6));
                if (vIdx === -1) {
                    alert('NFC-e não encontrada. Verifique o número.');
                    return;
                }
                if (session.vendas[vIdx].cancelada) {
                    alert('Esta nota já está cancelada.');
                    return;
                }
                renderTrocaModal('items', { sale: session.vendas[vIdx], saleIdx: vIdx });
            };
            btn?.addEventListener('click', search);
            input?.addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
            input?.focus();
        }
        else if (step === 'items') {
            const chks = root.querySelectorAll('.pdv-troca-item input[type=checkbox]');
            const btnConf = root.querySelector('#pdv-troca-confirm');
            const motivo = root.querySelector('#pdv-troca-motivo');

            const updateCredito = () => {
                let currentTot = 0;
                let hasChecked = false;
                chks.forEach(chk => {
                    const iIdx = parseInt(chk.dataset.itemIdx);
                    if (chk.checked) {
                        hasChecked = true;
                        const qtyInput = root.querySelector(`#troca-qty-${iIdx}`);
                        const price = parseFloat(root.querySelector(`#troca-val-${iIdx}`).dataset.price);
                        const qty = parseFloat(qtyInput.value);
                        currentTot += (qty * price);
                    }
                });

                const creditEl = root.querySelector('#pdv-troca-credito');
                const valEl = root.querySelector('#pdv-troca-val-text');
                if (creditEl) creditEl.style.display = hasChecked ? 'block' : 'none';
                if (valEl) valEl.textContent = fmt(currentTot);

                const isMotivoOk = (motivo?.value || '').trim().length >= 5;
                if (btnConf) btnConf.disabled = !hasChecked || !isMotivoOk;
            };

            chks.forEach(chk => chk.addEventListener('change', updateCredito));
            root.querySelectorAll('.pdv-troca-item input[type=number]').forEach(inp => {
                inp.addEventListener('input', () => {
                    const iIdx = inp.id.replace('troca-qty-', '');
                    const chk = root.querySelector(`#troca-chk-${iIdx}`);
                    const price = parseFloat(root.querySelector(`#troca-val-${iIdx}`).dataset.price);
                    const valEl = root.querySelector(`#troca-val-${iIdx}`);
                    valEl.textContent = fmt(parseFloat(inp.value) * price);
                    if (chk.checked) updateCredito();
                });
            });
            motivo?.addEventListener('input', updateCredito);

            btnConf?.addEventListener('click', () => {
                let totalVale = 0;
                chks.forEach(chk => {
                    if (chk.checked) {
                        const iIdx = parseInt(chk.dataset.itemIdx);
                        const qty = parseFloat(root.querySelector(`#troca-qty-${iIdx}`).value);
                        const price = parseFloat(root.querySelector(`#troca-val-${iIdx}`).dataset.price);
                        totalVale += (qty * price);
                    }
                });

                const code = 'VAL' + Math.floor(1000 + Math.random() * 9000);
                session.valesDevolvidos.push({
                    codigo: code,
                    valor: totalVale,
                    data: clock(),
                    origem: data.sale.numero,
                    usado: false
                });

                renderTrocaModal('success', { vale: code, valor: totalVale });
            });

            root.querySelector('#pdv-troca-back')?.addEventListener('click', () => renderTrocaModal('search'));
        }

        root.querySelector('#pdv-troca-close')?.addEventListener('click', () => overlay?.remove());
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    }

    function renderOperacaoModal(tipo) {
        const existing = root.querySelector('#pdv-op-overlay');
        if (existing) existing.remove();
        const div = document.createElement('div');
        div.innerHTML = operacaoModalHTML(tipo);
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindOperacaoEvents(tipo);
        setTimeout(() => root.querySelector('#pdv-op-valor')?.focus(), 50);
    }

    function bindOperacaoEvents(tipo) {
        const overlay = root.querySelector('#pdv-op-overlay');
        const btnOk = root.querySelector('#pdv-op-confirm');
        const btnCan = root.querySelector('#pdv-op-cancel');
        const icones = { sangria: 'money_off', reforco: 'add_card', despesa: 'receipt' };
        const cores = { sangria: '#fca5a5', reforco: '#34d399', despesa: '#fcd34d' };
        const labels = { sangria: 'Sangria', reforco: 'Reforço', despesa: 'Despesa' };

        if (btnOk) btnOk.addEventListener('click', () => {
            const valor = parseFloat(root.querySelector('#pdv-op-valor')?.value) || 0;
            const motivo = root.querySelector('#pdv-op-motivo')?.value || '-';
            if (valor <= 0) { root.querySelector('#pdv-op-valor')?.focus(); return; }
            session.movimentos.push({ tipo, valor, motivo, dataHora: clock() });
            if (tipo === 'sangria') session.totals.DINHEIRO -= valor;
            if (tipo === 'reforco') session.totals.DINHEIRO += valor;
            const body = root.querySelector('#pdv-op-body');
            if (body) {
                body.innerHTML = `
                    <div class="pdv-op-feedback" style="color:${cores[tipo]}">
                        <span class="material-symbols-outlined">${icones[tipo]}</span>
                        <strong>Registrado com sucesso!</strong>
                        <p>${labels[tipo]} de ${fmt(valor)} lançada no caixa.</p>
                    </div>`;
                setTimeout(() => { if (overlay) overlay.remove(); }, 1800);
            }
        });
        if (btnCan) btnCan.addEventListener('click', () => { if (overlay) overlay.remove(); });
        if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
        root.querySelector('#pdv-op-valor')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') btnOk?.click(); });
    }

    function renderReimprimirModal() {
        const existing = root.querySelector('#pdv-reimp-overlay');
        if (existing) existing.remove();
        const div = document.createElement('div');
        div.innerHTML = reimprimirModalHTML();
        root.querySelector('#pdv-root').appendChild(div.firstElementChild);
        bindReimprimirEvents();
    }

    function bindReimprimirEvents(saleIdx) {
        const overlay = root.querySelector('#pdv-reimp-overlay');
        const btnClose = root.querySelector('#pdv-reimp-close');

        if (saleIdx === -1) {
            root.querySelectorAll('.pdv-reimp-item').forEach(item => {
                item.addEventListener('click', () => renderReimprimirModal(parseInt(item.dataset.sale)));
            });
        } else {
            root.querySelector('#pdv-reimp-back')?.addEventListener('click', () => renderReimprimirModal(-1));
            root.querySelector('#pdv-reimp-print')?.addEventListener('click', () => {
                const btn = root.querySelector('#pdv-reimp-print');
                btn.innerHTML = '<span class="material-symbols-outlined spin">sync</span> Imprimindo...';
                btn.disabled = true;
                setTimeout(() => {
                    alert('Cupom enviado para a impressora térmica.');
                    overlay?.remove();
                }, 1500);
            });
        }

        if (btnClose) btnClose.addEventListener('click', () => { if (overlay) overlay.remove(); });
        if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    }

    // === SHORTCUTS ===
    function handleShortcut(action) {
        switch (action) {
            case 'menu':
                renderMenuModal();
                break;
            case 'search':
                root.querySelector('#pdv-search')?.focus();
                break;
            case 'cpf':
                root.querySelector('#pdv-cpf')?.focus();
                break;
            case 'pagamento':
                if (items.length > 0) renderPayModal();
                break;
            case 'cancelar':
                if (items.length > 0) {
                    items = []; payments = []; lastItem = null;
                    updateItemsUI();
                }
                break;
            case 'sair':
                if (items.length === 0) renderMenuModal();
                break;
        }
    }

    function handleKeydown(e) {
        if (!root.querySelector('#pdv-root')) return;

        if (screen === 'FECHADO') {
            screen = 'ABERTURA';
            render();
            return;
        }

        if (screen !== 'MAIN') return;

        // Don't intercept if typing in an input (except function keys)
        const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);

        switch (e.key) {
            case 'F1':
                e.preventDefault();
                const menuOverlay = root.querySelector('#pdv-menu-overlay');
                if (menuOverlay) closeModals();
                else renderMenuModal();
                break;
            case 'F2':
                e.preventDefault();
                root.querySelector('#pdv-search')?.focus();
                break;
            case 'F3':
                e.preventDefault();
                root.querySelector('#pdv-cpf')?.focus();
                break;
            case 'F7':
                e.preventDefault();
                if (items.length > 0 && !root.querySelector('#pdv-pay-overlay')) renderPayModal();
                break;
            case 'F9':
                e.preventDefault();
                if (items.length > 0) {
                    items = []; payments = []; lastItem = null;
                    updateItemsUI();
                }
                break;
            case 'Escape':
                e.preventDefault();
                if (root.querySelector('#pdv-pay-overlay') || root.querySelector('#pdv-menu-overlay')) {
                    payments = []; selectedPayType = null;
                    closeModals();
                } else if (items.length === 0) {
                    renderMenuModal();
                }
                break;
        }
    }

    // === CLEANUP ===
    function cleanup() {
        clearInterval(clockTimer);
        document.removeEventListener('keydown', handleKeydown);
        if (onBack) onBack();
    }

    // === INIT ===
    document.addEventListener('keydown', handleKeydown);
    render();
};

// Static property for passing sale data between screens
PDV._lastSale = null;
