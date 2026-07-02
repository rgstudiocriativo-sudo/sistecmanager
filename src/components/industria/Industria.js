import {
    commonPrototypeStyles,
    escapeHtml,
    fmtMoney,
    fmtNumber,
    notify,
    pct,
    renderBadge,
    renderEmpty,
    renderIcon,
    renderKpi
} from '../PrototypeHelpers.js';
import { ModuleShell } from '../ModuleShell.js';

const industrialProductsSeed = [
    {
        id: 318,
        aux: '122',
        name: 'FARINHA DE OSSO',
        official: 'FARINHA DE CARNE DE BOVINOS',
        group: 'INDUSTRIAS',
        subgroup: 'FARINHAS',
        species: 'BOVINO',
        cut: 'NENHUM',
        primaryPackage: 'SACO RAFIA 25KG',
        secondaryPackage: 'PALLET PADRAO',
        label: 'ROT-FAR-25',
        tunnelProduct: 'NAO APLICA',
        shelfLife: 180,
        yieldTarget: 8.4,
        status: 'Ativo',
        updated: '18/05/2026 08:40'
    },
    {
        id: 441,
        aux: 'CAR-001',
        name: 'DIANTEIRO BOVINO RESFRIADO',
        official: 'DIANTEIRO BOVINO COM OSSO',
        group: 'CORTES',
        subgroup: 'BOVINOS',
        species: 'BOVINO',
        cut: 'DIANTEIRO',
        primaryPackage: 'VACUO 5KG',
        secondaryPackage: 'CAIXA PAPELAO 20KG',
        label: 'ROT-DIA-20',
        tunnelProduct: 'CAMARA RESFRIADA',
        shelfLife: 45,
        yieldTarget: 37.5,
        status: 'Ativo',
        updated: '17/05/2026 13:18'
    },
    {
        id: 442,
        aux: 'CAR-002',
        name: 'TRASEIRO BOVINO RESFRIADO',
        official: 'TRASEIRO BOVINO COM OSSO',
        group: 'CORTES',
        subgroup: 'BOVINOS',
        species: 'BOVINO',
        cut: 'TRASEIRO',
        primaryPackage: 'VACUO 5KG',
        secondaryPackage: 'CAIXA PAPELAO 20KG',
        label: 'ROT-TRA-20',
        tunnelProduct: 'CAMARA RESFRIADA',
        shelfLife: 45,
        yieldTarget: 42.2,
        status: 'Ativo',
        updated: '17/05/2026 13:22'
    },
    {
        id: 515,
        aux: 'MIU-014',
        name: 'MIUDOS BOVINOS CONGELADOS',
        official: 'MIX DE MIUDOS BOVINOS',
        group: 'MIUDOS',
        subgroup: 'CONGELADOS',
        species: 'BOVINO',
        cut: 'MIUDOS',
        primaryPackage: 'SACO PEBD 2KG',
        secondaryPackage: 'CAIXA 18KG',
        label: 'ROT-MIU-18',
        tunnelProduct: 'TUNEL 01',
        shelfLife: 365,
        yieldTarget: 6.8,
        status: 'Em analise',
        updated: '16/05/2026 11:03'
    }
];

const animalLotsSeed = [
    {
        id: 'LT-2605',
        farm: 'FAZENDA SANTA CLARA',
        producer: 'AGROPECUARIA BOM RETIRO',
        city: 'Ribas do Rio Pardo/MS',
        gta: 'MS-882910',
        animals: 86,
        avgWeight: 512,
        liveWeight: 44032,
        carcassWeight: 23880,
        yield: 54.2,
        status: 'Recebido',
        progress: 38,
        inspector: 'Carlos',
        scheduled: '18/05/2026 06:30'
    },
    {
        id: 'LT-2606',
        farm: 'FAZENDA RIO VERDE',
        producer: 'PECUARIA VALE DO SOL',
        city: 'Campo Grande/MS',
        gta: 'MS-882944',
        animals: 64,
        avgWeight: 498,
        liveWeight: 31872,
        carcassWeight: 17410,
        yield: 54.6,
        status: 'Em abate',
        progress: 64,
        inspector: 'Mariana',
        scheduled: '18/05/2026 08:00'
    },
    {
        id: 'LT-2607',
        farm: 'FAZENDA AGUA LIMPA',
        producer: 'GRUPO PANTANAL BEEF',
        city: 'Aquidauana/MS',
        gta: 'MS-882978',
        animals: 72,
        avgWeight: 486,
        liveWeight: 34992,
        carcassWeight: 0,
        yield: 0,
        status: 'Programado',
        progress: 12,
        inspector: 'Paulo',
        scheduled: '18/05/2026 13:30'
    }
];

const animalTypesSeed = [
    {
        id: 'TA-001',
        species: 'BOVINO',
        classification: 'BOVINO DE CORTE',
        yieldTarget: 54.2,
        sanitaryRule: 'GTA obrigatoria, conferencia de brincos e inspecao ante mortem.',
        slaughterRule: 'Liberar para abate somente apos pesagem e conferencia sanitaria.',
        status: 'Ativo',
        updated: '18/05/2026 09:20'
    },
    {
        id: 'TA-002',
        species: 'SUINO',
        classification: 'SUINO INDUSTRIAL',
        yieldTarget: 72.8,
        sanitaryRule: 'Exige lote sanitario, origem homologada e temperatura de transporte.',
        slaughterRule: 'Fluxo com descanso, inspecao e segregacao por lote de origem.',
        status: 'Ativo',
        updated: '17/05/2026 16:10'
    },
    {
        id: 'TA-003',
        species: 'AVES',
        classification: 'FRANGO DE CORTE',
        yieldTarget: 68.5,
        sanitaryRule: 'Guia de transito, boletim sanitario e controle de mortalidade.',
        slaughterRule: 'Apontamento por carga, lote integrado e turno de abate.',
        status: 'Em analise',
        updated: '16/05/2026 14:35'
    },
    {
        id: 'TA-004',
        species: 'MISTO',
        classification: 'TERCEIROS / INDUSTRIALIZACAO',
        yieldTarget: 50,
        sanitaryRule: 'Cadastro exige regra especifica por contrato e origem.',
        slaughterRule: 'Usar apenas em simulacoes ou processos especiais homologados.',
        status: 'Bloqueado',
        updated: '15/05/2026 11:48'
    }
];

const labelModelsSeed = [
    {
        id: 'ETQ-001',
        code: 'ROT-FAR-25',
        name: 'Rotulo Farinha 25kg',
        type: 'Primaria',
        productLine: 'FARINHAS',
        sif: 'SIF 318',
        qrCode: 'Obrigatorio',
        validityRule: '180 dias apos fabricacao',
        printer: 'ZEBRA-ZT411',
        copies: 2,
        status: 'Ativo',
        updated: '18/05/2026 10:20'
    },
    {
        id: 'ETQ-002',
        code: 'ROT-DIA-20',
        name: 'Rotulo Dianteiro 20kg',
        type: 'Secundaria',
        productLine: 'CORTES BOVINOS',
        sif: 'SIF 441',
        qrCode: 'Obrigatorio',
        validityRule: '45 dias resfriado',
        printer: 'DATAMAX-M4206',
        copies: 1,
        status: 'Ativo',
        updated: '17/05/2026 14:05'
    },
    {
        id: 'ETQ-003',
        code: 'ROT-TRA-20',
        name: 'Rotulo Traseiro 20kg',
        type: 'Secundaria',
        productLine: 'CORTES BOVINOS',
        sif: 'SIF 442',
        qrCode: 'Obrigatorio',
        validityRule: '45 dias resfriado',
        printer: 'DATAMAX-M4206',
        copies: 1,
        status: 'Ativo',
        updated: '17/05/2026 14:12'
    },
    {
        id: 'ETQ-004',
        code: 'ROT-MIU-18',
        name: 'Rotulo Miudos Congelados',
        type: 'Primaria',
        productLine: 'MIUDOS',
        sif: 'SIF 515',
        qrCode: 'Opcional',
        validityRule: '365 dias congelado',
        printer: 'ZEBRA-GK420T',
        copies: 2,
        status: 'Em analise',
        updated: '16/05/2026 12:30'
    }
];

const productiveAreasSeed = [
    {
        id: 'AR-001',
        code: 'DES-01',
        name: 'DESOSSA 01',
        type: 'Linha de desossa',
        capacity: 4200,
        temperature: '2 C',
        occupancy: 74,
        status: 'Ativo',
        rule: 'Opera cortes dianteiros e traseiros resfriados com apontamento por OP.',
        updated: '18/05/2026 08:15'
    },
    {
        id: 'AR-002',
        code: 'CAM-02',
        name: 'CAMARA 02',
        type: 'Camara resfriada',
        capacity: 18000,
        temperature: '0 C a 4 C',
        occupancy: 62,
        status: 'Ativo',
        rule: 'Recebe produto acabado resfriado com enderecamento por lote e validade.',
        updated: '18/05/2026 09:10'
    },
    {
        id: 'AR-003',
        code: 'TUN-01',
        name: 'TUNEL 01',
        type: 'Tunel de congelamento',
        capacity: 8500,
        temperature: '-18 C',
        occupancy: 41,
        status: 'Ativo',
        rule: 'Congelamento rapido de miudos e itens embalados antes da camara fria.',
        updated: '17/05/2026 16:40'
    },
    {
        id: 'AR-004',
        code: 'GRX-01',
        name: 'GRAXARIA',
        type: 'Graxaria',
        capacity: 2800,
        temperature: 'Ambiente controlado',
        occupancy: 88,
        status: 'Em atencao',
        rule: 'Processa subprodutos industriais com rastreio de origem do lote animal.',
        updated: '17/05/2026 11:25'
    }
];

const productionOrdersSeed = [
    { id: 'OP-22018', product: 'DIANTEIRO BOVINO RESFRIADO', lot: 'LT-2606', line: 'DESOSSA 01', planned: 4200, produced: 3120, yield: 37.1, status: 'Em producao' },
    { id: 'OP-22019', product: 'TRASEIRO BOVINO RESFRIADO', lot: 'LT-2606', line: 'DESOSSA 02', planned: 5100, produced: 4040, yield: 42.4, status: 'Em producao' },
    { id: 'OP-22020', product: 'FARINHA DE OSSO', lot: 'LT-2605', line: 'GRAXARIA', planned: 2800, produced: 2800, yield: 8.7, status: 'Concluido' },
    { id: 'OP-22021', product: 'MIUDOS BOVINOS CONGELADOS', lot: 'LT-2607', line: 'MIUDOS', planned: 980, produced: 0, yield: 0, status: 'Programado' }
];

const qualityChecks = [
    { area: 'Recebimento', check: 'GTA e brincos conferidos', responsible: 'Carlos', status: 'Aprovado', time: '07:10' },
    { area: 'Abate', check: 'Temperatura de carcaça', responsible: 'Mariana', status: 'Pendente', time: '09:25' },
    { area: 'Embalagem', check: 'Vedacao a vacuo', responsible: 'Igor', status: 'Aprovado', time: '10:05' },
    { area: 'Rotulagem', check: 'NCM, lote e validade', responsible: 'Ana', status: 'Atencao', time: '10:18' }
];

const movements = [
    { date: '18/05 07:35', item: 'LT-2605', type: 'Entrada curral', qty: 86, area: 'Recebimento' },
    { date: '18/05 08:40', item: 'OP-22018', type: 'Inicio desossa', qty: 4200, area: 'Desossa 01' },
    { date: '18/05 09:30', item: 'OP-22020', type: 'Producao concluida', qty: 2800, area: 'Graxaria' },
    { date: '18/05 10:20', item: 'CX-88921', type: 'Endereco camara', qty: 180, area: 'Camara 02' }
];

const productTabs = [
    { id: 'identificacao', label: 'Identificacao' },
    { id: 'especificacoes', label: 'Especificacoes' },
    { id: 'embalagens', label: 'Embalagens' },
    { id: 'conservacao', label: 'Conservacao' },
    { id: 'nutricao', label: 'Nutricao' },
    { id: 'producao', label: 'Producao' },
    { id: 'rotulagem', label: 'Rotulagem' }
];

const INDUSTRIA_STATE_KEY = 'sistec-industria-state';

function readIndustriaState() {
    try {
        return JSON.parse(localStorage.getItem(INDUSTRIA_STATE_KEY) || '{}');
    } catch (error) {
        return {};
    }
}

function persistIndustriaState(state) {
    localStorage.setItem(INDUSTRIA_STATE_KEY, JSON.stringify({
        view: state.view,
        query: state.query,
        selectedProductId: state.selectedProductId,
        selectedLotId: state.selectedLotId,
        selectedAnimalTypeId: state.selectedAnimalTypeId,
        selectedLabelModelId: state.selectedLabelModelId,
        selectedProductiveAreaId: state.selectedProductiveAreaId,
        activeTab: state.activeTab,
        cadastroSection: state.cadastroSection,
        editingProduct: state.editingProduct,
        editingAnimalType: state.editingAnimalType,
        editingLabelModel: state.editingLabelModel,
        editingProductiveArea: state.editingProductiveArea,
        editingLot: state.editingLot
    }));
}

export const Industria = (onExit) => {
    const savedState = readIndustriaState();
    const state = {
        view: savedState.view || 'Cadastros',
        query: savedState.query || '',
        selectedProductId: Number(savedState.selectedProductId) || 318,
        selectedLotId: savedState.selectedLotId || 'LT-2606',
        selectedAnimalTypeId: savedState.selectedAnimalTypeId || 'TA-001',
        selectedLabelModelId: savedState.selectedLabelModelId || 'ETQ-001',
        selectedProductiveAreaId: savedState.selectedProductiveAreaId || 'AR-001',
        activeTab: savedState.activeTab || 'identificacao',
        cadastroSection: savedState.cadastroSection || 'hub',
        editingProduct: Boolean(savedState.editingProduct),
        editingAnimalType: Boolean(savedState.editingAnimalType),
        editingLabelModel: Boolean(savedState.editingLabelModel),
        editingProductiveArea: Boolean(savedState.editingProductiveArea),
        editingLot: Boolean(savedState.editingLot),
        products: industrialProductsSeed.map(product => ({ ...product })),
        animalTypes: animalTypesSeed.map(type => ({ ...type })),
        labelModels: labelModelsSeed.map(model => ({ ...model })),
        productiveAreas: productiveAreasSeed.map(area => ({ ...area })),
        lots: animalLotsSeed.map(lot => ({ ...lot })),
        orders: productionOrdersSeed.map(order => ({ ...order }))
    };

    ModuleShell({
        moduleId: 'IND',
        moduleName: 'Industria',
        moduleCode: 'CONFRI',
        avatarSrc: 'avatar_industria.png',
        avatarName: 'Carlos - IA Industria',
        avatarRole: 'Operador de Chao de Fabrica',
        accentColor: '#2563eb',
        menuItems: ['Cadastros', 'Compra de Animal', 'Ordem de Producao', 'Movimentos', 'Controle Qualidade', 'Rastreabilidade', 'Consultas', 'Relatorios', 'Configuracoes'],
        onExit,
        renderContent: (container, root) => {
            const render = () => {
                renderIndustria(container, state);
                syncIndustriaSidebar(root, state.view);
                bindIndustriaContent(container, state, render);
                persistIndustriaState(state);
            };

            root.querySelectorAll('.sidebar-item[data-menu]').forEach(item => {
                item.addEventListener('click', () => {
                    state.view = item.dataset.menu;
                    state.query = '';
                    state.activeTab = 'identificacao';
                    state.cadastroSection = 'hub';
                    state.editingProduct = false;
                    state.editingAnimalType = false;
                    state.editingLabelModel = false;
                    state.editingProductiveArea = false;
                    state.editingLot = false;
                    const search = root.querySelector('.mod-menu-search input');
                    if (search) search.value = '';
                    render();
                });
            });

            const search = root.querySelector('.mod-menu-search input');
            if (search) {
                search.placeholder = 'Pesquisar lote, OP, produto...';
                search.value = state.query || '';
                search.addEventListener('input', () => {
                    state.query = search.value.trim().toLowerCase();
                    render();
                });
            }

            render();
        }
    });
};

function syncIndustriaSidebar(root, activeView) {
    root.querySelectorAll('.sidebar-item[data-menu]').forEach(item => {
        item.classList.toggle('active', item.dataset.menu === activeView);
    });
}

function renderIndustria(container, state) {
    const viewMap = {
        Cadastros: renderCadastros,
        'Compra de Animal': renderCompraAnimal,
        'Ordem de Producao': renderOrdemProducao,
        Movimentos: renderMovimentos,
        'Controle Qualidade': renderQualidade,
        Rastreabilidade: renderRastreabilidade,
        Consultas: renderConsultas,
        Relatorios: renderRelatorios,
        Configuracoes: renderConfiguracoes
    };

    const renderer = viewMap[state.view] || renderCadastros;
    container.innerHTML = `
        <style>${commonPrototypeStyles}</style>
        <div class="proto-page industria-page">
            ${renderer(state)}
        </div>
    `;
}

function pageHead({ icon, title, subtitle, actions = '' }) {
    return `
        <div class="proto-head">
            <div class="proto-title-row">
                <div class="proto-title-icon">${renderIcon(icon)}</div>
                <div>
                    <h1>${escapeHtml(title)}</h1>
                    <div class="proto-subtitle">${escapeHtml(subtitle)}</div>
                </div>
            </div>
            <div class="proto-actions">${actions}</div>
        </div>
    `;
}

function filteredProducts(state) {
    if (!state.query) return state.products;
    return state.products.filter(product => [
        product.id,
        product.aux,
        product.name,
        product.official,
        product.group,
        product.subgroup,
        product.species,
        product.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredAnimalTypes(state) {
    if (!state.query) return state.animalTypes;
    return state.animalTypes.filter(type => [
        type.id,
        type.species,
        type.classification,
        type.sanitaryRule,
        type.slaughterRule,
        type.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredLabelModels(state) {
    if (!state.query) return state.labelModels;
    return state.labelModels.filter(model => [
        model.id,
        model.code,
        model.name,
        model.type,
        model.productLine,
        model.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredProductiveAreas(state) {
    if (!state.query) return state.productiveAreas;
    return state.productiveAreas.filter(area => [
        area.id,
        area.code,
        area.name,
        area.type,
        area.temperature,
        area.status,
        area.rule
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredLots(state) {
    if (!state.query) return state.lots;
    return state.lots.filter(lot => [
        lot.id,
        lot.farm,
        lot.producer,
        lot.gta,
        lot.city,
        lot.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredOrders(state) {
    if (!state.query) return state.orders;
    return state.orders.filter(order => [
        order.id,
        order.product,
        order.lot,
        order.line,
        order.status
    ].join(' ').toLowerCase().includes(state.query));
}

function selectedProduct(state) {
    return state.products.find(product => product.id === state.selectedProductId) || state.products[0];
}

function selectedAnimalType(state) {
    return state.animalTypes.find(type => type.id === state.selectedAnimalTypeId) || state.animalTypes[0];
}

function selectedLabelModel(state) {
    return state.labelModels.find(model => model.id === state.selectedLabelModelId) || state.labelModels[0];
}

function selectedProductiveArea(state) {
    return state.productiveAreas.find(area => area.id === state.selectedProductiveAreaId) || state.productiveAreas[0];
}

function selectedLot(state) {
    return state.lots.find(lot => lot.id === state.selectedLotId) || state.lots[0];
}

function renderCadastros(state) {
    if (state.cadastroSection === 'animal-types') {
        if (state.editingAnimalType) return renderAnimalTypeFormScreen(state);
        return renderAnimalTypeListScreen(state);
    }
    if (state.cadastroSection === 'productive-areas') {
        if (state.editingProductiveArea) return renderProductiveAreaFormScreen(state);
        return renderProductiveAreaListScreen(state);
    }
    if (state.cadastroSection === 'label-models') {
        if (state.editingLabelModel) return renderLabelModelFormScreen(state);
        return renderLabelModelListScreen(state);
    }
    if (state.cadastroSection !== 'products') return renderCadastroHub(state);
    if (state.editingProduct) return renderIndustrialProductFormScreen(state);
    return renderIndustrialProductListScreen(state);
}

function industriaCadastroStyles() {
    return `
        <style>
            .industria-cadastro-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 1rem;
            }
            .industria-cadastro-card {
                border: 1px solid rgba(96,165,250,0.11);
                width: 100%;
                min-height: 178px;
                display: grid;
                align-content: start;
                gap: 0.75rem;
                padding: 1.2rem;
                border-radius: 12px;
                text-align: left;
                font: inherit;
                color: inherit;
                cursor: pointer;
                background: var(--proto-card-bg, rgba(20, 26, 108, 0.7));
                position: relative;
                transition: transform 0.15s, background 0.15s, box-shadow 0.15s;
            }
            .industria-cadastro-card::before {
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
            .industria-cadastro-card:hover {
                transform: translateY(-2px);
                background: var(--proto-card-bg-hover, rgba(24, 32, 120, 0.82));
                box-shadow: 0 18px 44px rgba(0,0,0,0.18);
            }
            .industria-cadastro-card:hover::before {
                background: var(--proto-card-line-hover);
            }
            .industria-cadastro-card.disabled {
                cursor: default;
                opacity: 0.72;
            }
            .industria-cadastro-card.disabled:hover {
                transform: none;
                background: var(--proto-card-bg, rgba(20, 26, 108, 0.7));
                box-shadow: none;
            }
            .industria-cadastro-card.disabled:hover::before {
                background: var(--proto-card-line);
            }
            .industria-cadastro-card .material-symbols-outlined { color: var(--proto-accent); }
            .industria-cadastro-card strong {
                display: block;
                color: #fff;
                font-size: 0.98rem;
                line-height: 1.3;
            }
            .industria-cadastro-card p {
                margin: 0;
                color: rgba(255,255,255,0.48);
                font-size: 0.78rem;
                line-height: 1.5;
            }
            .industria-product-form-layout {
                --product-form-gap: 20px;
                display: grid;
                grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
                gap: var(--product-form-gap);
                align-items: start;
            }
            .industria-product-form-layout > .proto-panel { margin-top: 0; }
            .industria-product-form-layout .proto-grid {
                column-gap: var(--product-form-gap);
                row-gap: var(--product-form-gap);
                align-items: start;
            }
            .industria-product-form-layout .proto-grid + .proto-grid,
            .industria-product-form-layout .proto-field + .proto-grid {
                margin-top: var(--product-form-gap);
            }
            .industria-product-form-layout .proto-grid + .proto-field,
            .industria-product-form-layout .proto-field + .proto-field {
                margin-top: var(--product-form-gap);
            }
            .industria-product-form-layout .proto-field { gap: 0.42rem; }
            .industria-product-form-layout .proto-field label { font-size: 0.58rem; }
            .industria-product-form-layout .proto-field input,
            .industria-product-form-layout .proto-field select,
            .industria-product-form-layout .proto-field textarea {
                min-height: 40px;
                padding: 0.62rem 0.78rem;
                font-size: 12px;
            }
            .industria-product-table .proto-btn {
                min-height: 30px;
                padding: 0.38rem 0.65rem;
            }
            .mod-light .industria-cadastro-card {
                background: #fff;
                border-color: #dde6f0;
                box-shadow: 0 10px 26px rgba(148,163,184,0.12);
            }
            .mod-light .industria-cadastro-card::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.24) 0%, rgba(20, 20, 110, 0.18) 52%, rgba(200, 0, 0, 0.1) 100%);
            }
            .mod-light .industria-cadastro-card:hover::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.34) 0%, rgba(50, 50, 255, 0.22) 50%, rgba(200, 0, 0, 0.22) 100%);
            }
            .mod-light .industria-cadastro-card strong { color: #0f172a; }
            .mod-light .industria-cadastro-card p { color: #64748b; }
            .mod-light .industria-cadastro-card.disabled:hover { background: #fff; box-shadow: 0 10px 26px rgba(148,163,184,0.12); }
            .mod-light .industria-cadastro-card.disabled:hover::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.24) 0%, rgba(20, 20, 110, 0.18) 52%, rgba(200, 0, 0, 0.1) 100%);
            }
            @media (max-width: 1180px) {
                .industria-cadastro-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                .industria-product-form-layout { grid-template-columns: 1fr; }
                .industria-animal-type-table .proto-btn,
                .industria-productive-area-table .proto-btn { min-height: 30px; }
            }
            @media (max-width: 760px) {
                .industria-cadastro-grid { grid-template-columns: 1fr; }
                .industria-product-form-layout .proto-grid { row-gap: var(--product-form-gap); }
            }
        </style>
    `;
}

function renderCadastroHub(state) {
    const cards = [
        { action: 'open-industrial-products', icon: 'precision_manufacturing', name: 'Produtos industriais', count: state.products.length, status: 'Disponivel', detail: 'Fichas tecnicas, embalagens, conservacao, nutricao, producao e rotulagem.' },
        { action: 'open-animal-types', icon: 'agriculture', name: 'Tipos de animal', count: state.animalTypes.length, status: 'Disponivel', detail: 'Especies, classificacoes, parametros de rendimento e regras sanitarias.' },
        { action: 'open-productive-areas', icon: 'warehouse', name: 'Areas produtivas', count: state.productiveAreas.length, status: 'Disponivel', detail: 'Linhas, camaras, tuneis, graxaria e pontos de controle operacional.' },
        { action: 'open-label-models', icon: 'label', name: 'Modelos de etiqueta', count: state.labelModels.length, status: 'Disponivel', detail: 'Templates de rotulo, validade, SIF, QR Code e regras por produto.' }
    ];

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'category',
        title: 'Cadastros Industriais',
        subtitle: 'Escolha qual cadastro mestre industrial deseja consultar ou manter. A edicao acontece apenas dentro de cada cadastro.',
        actions: ''
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Cadastros ativos', value: '4', detail: 'produtos, animais, areas e etiquetas', icon: 'folder_managed', tone: 'ok' })}
            ${renderKpi({ label: 'Em planejamento', value: '0', detail: 'fluxos principais disponiveis', icon: 'pending_actions', tone: 'ok' })}
            ${renderKpi({ label: 'Produtos ativos', value: `${state.products.filter(product => product.status === 'Ativo').length}`, detail: 'fichas produtivas', icon: 'precision_manufacturing' })}
            ${renderKpi({ label: 'Governanca', value: 'Consulta -> Lista -> Edicao', detail: 'fluxo recomendado', icon: 'account_tree' })}
        </div>
        <section class="industria-cadastro-grid">
            ${cards.map(card => `
                <button class="industria-cadastro-card ${card.action ? '' : 'disabled'}" ${card.action ? `data-action="${card.action}"` : 'disabled'}>
                    ${renderIcon(card.icon)}
                    <strong>${escapeHtml(card.name)}</strong>
                    <p>${escapeHtml(card.detail)}</p>
                    <span class="proto-chip-row">
                        <span class="proto-chip">${fmtNumber(card.count)} registros</span>
                        ${renderBadge(card.status)}
                    </span>
                </button>
            `).join('')}
        </section>
    `;
}

function renderIndustrialProductListScreen(state) {
    const products = filteredProducts(state);
    const activeProducts = state.products.filter(product => product.status === 'Ativo').length;
    const pendingProducts = state.products.filter(product => product.status !== 'Ativo').length;

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'precision_manufacturing',
        title: 'Cadastro de Produtos Industriais',
        subtitle: 'Lista de fichas tecnicas e regras produtivas. Escolha um registro para editar ou crie um novo cadastro.',
        actions: `
            <button class="proto-btn" data-action="back-industria-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-industrial-product">${renderIcon('add')} Cadastrar produto</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Produtos produtivos', value: `${state.products.length}`, detail: 'fichas tecnicas', icon: 'precision_manufacturing' })}
            ${renderKpi({ label: 'Produtos ativos', value: `${activeProducts}`, detail: 'liberados para OP', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Pendencias', value: `${pendingProducts}`, detail: 'fichas em analise', icon: 'warning', tone: pendingProducts ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Registros filtrados', value: `${products.length}`, detail: state.query ? 'resultado da busca' : 'lista completa', icon: 'filter_list' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Produtos industriais cadastrados</div>
                <span class="proto-micro">${products.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table industria-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Produto</th>
                            <th>Grupo</th>
                            <th>Especie</th>
                            <th>Embalagem</th>
                            <th class="right">Rend. alvo</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.length ? products.map(product => `
                            <tr>
                                <td class="strong">#${product.id}</td>
                                <td>
                                    <div class="strong">${escapeHtml(product.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(product.aux)} - ${escapeHtml(product.official)}</div>
                                </td>
                                <td>${escapeHtml(product.group)} / ${escapeHtml(product.subgroup)}</td>
                                <td>${escapeHtml(product.species)}</td>
                                <td>${escapeHtml(product.primaryPackage)}</td>
                                <td class="right">${pct(product.yieldTarget)}</td>
                                <td>${renderBadge(product.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-industrial-product" data-product-id="${product.id}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="8">${renderEmpty('Nenhum produto encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderAnimalTypeListScreen(state) {
    const animalTypes = filteredAnimalTypes(state);
    const activeTypes = state.animalTypes.filter(type => type.status === 'Ativo').length;
    const reviewTypes = state.animalTypes.filter(type => type.status !== 'Ativo').length;
    const avgYield = avg(state.animalTypes.map(type => type.yieldTarget));

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'agriculture',
        title: 'Cadastro de Tipos de Animal',
        subtitle: 'Lista de especies, classificacoes, rendimento e regras sanitarias para compra e producao.',
        actions: `
            <button class="proto-btn" data-action="back-industria-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-animal-type">${renderIcon('add')} Cadastrar tipo</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Tipos cadastrados', value: `${state.animalTypes.length}`, detail: 'especies e classes', icon: 'agriculture' })}
            ${renderKpi({ label: 'Tipos ativos', value: `${activeTypes}`, detail: 'liberados para lote', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Revisoes', value: `${reviewTypes}`, detail: 'analise ou bloqueio', icon: 'health_and_safety', tone: reviewTypes ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Rend. medio', value: pct(avgYield), detail: 'parametro mock', icon: 'percent' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Tipos de animal cadastrados</div>
                <span class="proto-micro">${animalTypes.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table industria-animal-type-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Especie</th>
                            <th>Classificacao</th>
                            <th class="right">Rend. alvo</th>
                            <th>Regra sanitaria</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${animalTypes.length ? animalTypes.map(type => `
                            <tr>
                                <td class="strong">${escapeHtml(type.id)}</td>
                                <td>${escapeHtml(type.species)}</td>
                                <td>
                                    <div class="strong">${escapeHtml(type.classification)}</div>
                                    <div class="proto-list-meta">${escapeHtml(type.updated)}</div>
                                </td>
                                <td class="right">${pct(type.yieldTarget)}</td>
                                <td>${escapeHtml(type.sanitaryRule)}</td>
                                <td>${renderBadge(type.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-animal-type" data-animal-type-id="${escapeHtml(type.id)}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="7">${renderEmpty('Nenhum tipo de animal encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderAnimalTypeFormScreen(state) {
    const type = selectedAnimalType(state);
    const isNew = type.status === 'Em cadastro';

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'agriculture',
        title: isNew ? 'Cadastrar Tipo de Animal' : `Editar Tipo de Animal ${type.id}`,
        subtitle: 'Ficha propria para especie, classificacao, rendimento e regras sanitarias.',
        actions: `
            <button class="proto-btn" data-action="cancel-animal-type-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn primary" data-action="save-animal-type">${renderIcon('save')} Gravar tipo</button>
        `
    })}
        <div class="industria-product-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('assignment')} Ficha do tipo de animal</div>
                    ${renderBadge(type.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo', type.id, 'ind-animal-type-id', true, 'text', 'span-3')}
                    ${selectField('Especie', type.species, 'ind-animal-type-species', ['BOVINO', 'SUINO', 'AVES', 'MISTO'], 'span-3')}
                    ${field('Atualizacao', type.updated, 'ind-animal-type-updated', true, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Classificacao', type.classification, 'ind-animal-type-classification', false, 'text', 'span-6')}
                    ${field('Rendimento alvo (%)', type.yieldTarget, 'ind-animal-type-yield', false, 'number', 'span-3')}
                </div>
                <div class="proto-grid">
                    <div class="proto-field span-6">
                        <label for="ind-animal-type-sanitary">Regras sanitarias</label>
                        <textarea id="ind-animal-type-sanitary">${escapeHtml(type.sanitaryRule)}</textarea>
                    </div>
                    <div class="proto-field span-6">
                        <label for="ind-animal-type-slaughter">Regra operacional</label>
                        <textarea id="ind-animal-type-slaughter">${escapeHtml(type.slaughterRule)}</textarea>
                    </div>
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('rule')} Regras e status</div>
                    <span class="proto-micro">${escapeHtml(type.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('health_and_safety', 'Sanitario', 'Exige origem, documentacao e conferencia antes da pesagem.', type.status === 'Bloqueado' ? 'Bloqueado' : 'Ativo')}
                    ${flowStep('percent', 'Rendimento', `Parametro alvo de ${pct(type.yieldTarget)} para comparacao do lote.`, type.yieldTarget > 0 ? 'Ativo' : 'Pendente')}
                    ${flowStep('assignment_turned_in', 'Classificacao', 'Classificacao alimenta compra, OP e rastreabilidade.', type.classification ? 'Ativo' : 'Pendente')}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    <span class="proto-chip">${renderIcon('agriculture')} ${escapeHtml(type.species)}</span>
                    <span class="proto-chip">${renderIcon('category')} ${escapeHtml(type.classification)}</span>
                    <span class="proto-chip">${renderIcon('percent')} ${pct(type.yieldTarget)}</span>
                </div>
            </section>
        </div>
    `;
}

function renderLabelModelListScreen(state) {
    const models = filteredLabelModels(state);
    const activeModels = state.labelModels.filter(model => model.status === 'Ativo').length;
    const qrModels = state.labelModels.filter(model => model.qrCode === 'Obrigatorio').length;
    const pendingModels = state.labelModels.filter(model => model.status !== 'Ativo').length;

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'label',
        title: 'Cadastro de Modelos de Etiqueta',
        subtitle: 'Lista de templates de rotulo industrial. Escolha um modelo para editar ou crie um novo cadastro.',
        actions: `
            <button class="proto-btn" data-action="back-industria-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-label-model">${renderIcon('add')} Cadastrar modelo</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Modelos cadastrados', value: `${state.labelModels.length}`, detail: 'templates de etiqueta', icon: 'label' })}
            ${renderKpi({ label: 'Modelos ativos', value: `${activeModels}`, detail: 'liberados para impressao', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Com QR obrigatorio', value: `${qrModels}`, detail: 'rastreabilidade no rotulo', icon: 'qr_code_2' })}
            ${renderKpi({ label: 'Pendencias', value: `${pendingModels}`, detail: 'aguardam revisao', icon: 'warning', tone: pendingModels ? 'warn' : 'ok' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Modelos de etiqueta cadastrados</div>
                <span class="proto-micro">${models.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table industria-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Modelo</th>
                            <th>Tipo</th>
                            <th>Linha</th>
                            <th>SIF</th>
                            <th>QR</th>
                            <th>Impressora</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${models.length ? models.map(model => `
                            <tr>
                                <td class="strong">${escapeHtml(model.code)}</td>
                                <td>
                                    <div class="strong">${escapeHtml(model.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(model.id)} - ${escapeHtml(model.validityRule)}</div>
                                </td>
                                <td>${escapeHtml(model.type)}</td>
                                <td>${escapeHtml(model.productLine)}</td>
                                <td>${escapeHtml(model.sif)}</td>
                                <td>${escapeHtml(model.qrCode)}</td>
                                <td>${escapeHtml(model.printer)}</td>
                                <td>${renderBadge(model.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-label-model" data-label-model-id="${escapeHtml(model.id)}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="9">${renderEmpty('Nenhum modelo de etiqueta encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderLabelModelFormScreen(state) {
    const model = selectedLabelModel(state);
    const isNew = model.status === 'Em cadastro';

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'label',
        title: isNew ? 'Cadastrar Modelo de Etiqueta' : `Editar Modelo de Etiqueta ${escapeHtml(model.code)}`,
        subtitle: 'Ficha do template de rotulo industrial. Revise SIF, QR, validade, impressora e regras antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-label-model-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn primary" data-action="save-label-model">${renderIcon('save')} Gravar modelo</button>
        `
    })}
        <div class="industria-product-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('fact_check')} Ficha da etiqueta</div>
                    ${renderBadge(model.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo interno', model.id, 'ind-label-id', true, 'text', 'span-3')}
                    ${field('Codigo do modelo', model.code, 'ind-label-code', false, 'text', 'span-3')}
                    ${field('Atualizacao', model.updated, 'ind-label-updated', true, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Nome do modelo', model.name, 'ind-label-name', false, 'text', 'span-6')}
                    ${field('Linha de produto', model.productLine, 'ind-label-line', false, 'text', 'span-6')}
                </div>
                <div class="proto-grid three">
                    ${selectField('Tipo de etiqueta', model.type, 'ind-label-type', ['Primaria', 'Secundaria', 'Expedicao', 'Palete'], 'span-4')}
                    ${field('SIF / Registro', model.sif, 'ind-label-sif', false, 'text', 'span-4')}
                    ${selectField('QR Code', model.qrCode, 'ind-label-qr', ['Obrigatorio', 'Opcional', 'Nao utiliza'], 'span-4')}
                </div>
                <div class="proto-grid three">
                    ${field('Regra de validade', model.validityRule, 'ind-label-validity', false, 'text', 'span-4')}
                    ${field('Impressora padrao', model.printer, 'ind-label-printer', false, 'text', 'span-4')}
                    ${selectField('Status', model.status, 'ind-label-status', ['Ativo', 'Em analise', 'Bloqueado', 'Em cadastro'], 'span-4')}
                </div>
                <div class="proto-grid">
                    ${field('Copias padrao', model.copies, 'ind-label-copies', false, 'number', 'span-3')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('preview')} Previa e regras</div>
                    <span class="proto-micro">${escapeHtml(model.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('fact_check', 'Dados obrigatorios', `Modelo ${model.code} exige SIF, lote e validade no rotulo.`, model.sif ? 'Ativo' : 'Pendente')}
                    ${flowStep('qr_code_2', 'QR e rastreio', model.qrCode === 'Obrigatorio' ? 'QR deve apontar para rastreabilidade do lote.' : 'QR nao bloqueia impressao deste modelo.', model.qrCode)}
                    ${flowStep('print', 'Impressao', `Fila padrao na impressora ${model.printer}.`, model.status)}
                </div>
                <section class="proto-panel" style="margin-top:20px">
                    <div class="proto-panel-title">${renderIcon('label')} Espelho mockado</div>
                    <div class="proto-chip-row">
                        <span class="proto-chip">${escapeHtml(model.code)}</span>
                        <span class="proto-chip">${escapeHtml(model.productLine)}</span>
                        <span class="proto-chip">${escapeHtml(model.sif)}</span>
                        <span class="proto-chip">${escapeHtml(model.validityRule)}</span>
                    </div>
                </section>
            </section>
        </div>
    `;
}

function renderProductiveAreaListScreen(state) {
    const areas = filteredProductiveAreas(state);
    const activeAreas = state.productiveAreas.filter(area => area.status === 'Ativo').length;
    const attentionAreas = state.productiveAreas.filter(area => area.status !== 'Ativo').length;
    const totalCapacity = sum(state.productiveAreas.map(area => area.capacity));
    const avgOccupancy = avg(state.productiveAreas.map(area => area.occupancy));

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'warehouse',
        title: 'Cadastro de Areas Produtivas',
        subtitle: 'Lista de linhas, camaras, tuneis e pontos industriais. Edite cada area em uma ficha propria.',
        actions: `
            <button class="proto-btn" data-action="back-industria-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-productive-area">${renderIcon('add')} Cadastrar area</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Areas cadastradas', value: `${state.productiveAreas.length}`, detail: 'linhas, camaras e tuneis', icon: 'warehouse' })}
            ${renderKpi({ label: 'Areas ativas', value: `${activeAreas}`, detail: 'liberadas para operacao', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Capacidade total', value: `${fmtNumber(totalCapacity)} kg`, detail: 'capacidade operacional', icon: 'inventory_2' })}
            ${renderKpi({ label: 'Ocupacao media', value: pct(avgOccupancy), detail: attentionAreas ? 'exige acompanhamento' : 'fluxo estavel', icon: 'donut_large', tone: attentionAreas ? 'warn' : 'ok' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Areas produtivas cadastradas</div>
                <span class="proto-micro">${areas.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table industria-productive-area-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Area produtiva</th>
                            <th>Tipo</th>
                            <th class="right">Capacidade</th>
                            <th>Temperatura</th>
                            <th class="right">Ocupacao</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${areas.length ? areas.map(area => `
                            <tr>
                                <td class="strong">${escapeHtml(area.code)}</td>
                                <td>
                                    <div class="strong">${escapeHtml(area.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(area.id)} - ${escapeHtml(area.updated)}</div>
                                </td>
                                <td>${escapeHtml(area.type)}</td>
                                <td class="right">${fmtNumber(area.capacity)} kg</td>
                                <td>${escapeHtml(area.temperature)}</td>
                                <td class="right">${pct(area.occupancy)}</td>
                                <td>${renderBadge(area.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-productive-area" data-area-id="${escapeHtml(area.id)}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="8">${renderEmpty('Nenhuma area produtiva encontrada')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderProductiveAreaFormScreen(state) {
    const area = selectedProductiveArea(state);
    const isNew = area.status === 'Em cadastro';

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'warehouse',
        title: isNew ? 'Cadastrar Area Produtiva' : `Editar Area Produtiva ${area.code}`,
        subtitle: 'Ficha propria para capacidade, temperatura, status operacional e regras de ocupacao.',
        actions: `
            <button class="proto-btn" data-action="cancel-productive-area-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn primary" data-action="save-productive-area">${renderIcon('save')} Gravar area</button>
        `
    })}
        <div class="industria-product-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('assignment')} Ficha da area produtiva</div>
                    ${renderBadge(area.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo interno', area.id, 'ind-area-id', true, 'text', 'span-3')}
                    ${field('Codigo operacional', area.code, 'ind-area-code', false, 'text', 'span-3')}
                    ${field('Atualizacao', area.updated, 'ind-area-updated', true, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Nome da area', area.name, 'ind-area-name', false, 'text', 'span-6')}
                    ${selectField('Tipo', area.type, 'ind-area-type', ['Linha de desossa', 'Camara resfriada', 'Tunel de congelamento', 'Graxaria', 'Recebimento', 'Expedicao'], 'span-4')}
                </div>
                <div class="proto-grid four">
                    ${field('Capacidade kg/dia', area.capacity, 'ind-area-capacity', false, 'number', 'span-3')}
                    ${field('Temperatura', area.temperature, 'ind-area-temperature', false, 'text', 'span-3')}
                    ${field('Ocupacao %', area.occupancy, 'ind-area-occupancy', false, 'number', 'span-3')}
                    ${selectField('Status', area.status, 'ind-area-status', ['Ativo', 'Em atencao', 'Bloqueado', 'Em cadastro'], 'span-3')}
                </div>
                <div class="proto-grid">
                    <div class="proto-field span-12">
                        <label for="ind-area-rule">Regra operacional</label>
                        <textarea id="ind-area-rule">${escapeHtml(area.rule)}</textarea>
                    </div>
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('rule')} Ocupacao e regras</div>
                    <span class="proto-micro">${escapeHtml(area.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('donut_large', 'Ocupacao', `${pct(area.occupancy)} da capacidade operacional em uso.`, area.occupancy > 85 ? 'Atencao' : 'Ativo')}
                    ${flowStep('device_thermostat', 'Temperatura', `Faixa operacional: ${area.temperature}.`, area.temperature ? 'Ativo' : 'Pendente')}
                    ${flowStep('rule', 'Regra produtiva', area.rule, area.rule ? 'Ativo' : 'Pendente')}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    <span class="proto-chip">${renderIcon('warehouse')} ${escapeHtml(area.type)}</span>
                    <span class="proto-chip">${renderIcon('inventory_2')} ${fmtNumber(area.capacity)} kg</span>
                    <span class="proto-chip">${renderIcon('thermostat')} ${escapeHtml(area.temperature)}</span>
                </div>
            </section>
        </div>
    `;
}

function renderIndustrialProductFormScreen(state) {
    const product = selectedProduct(state);
    const isNew = product.status === 'Em analise' && product.name.includes('NOVO PRODUTO');

    return `
        ${industriaCadastroStyles()}
        ${pageHead({
        icon: 'inventory_2',
        title: isNew ? 'Cadastrar Produto Industrial' : `Editar Produto Industrial #${product.id}`,
        subtitle: 'Formulario completo da ficha industrial. Revise os dados antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-industrial-product-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn" data-action="duplicate-product">${renderIcon('content_copy')} Duplicar</button>
            <button class="proto-btn primary" data-action="save-product">${renderIcon('save')} Gravar</button>
        `
    })}
        <div class="industria-product-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('fact_check')} Ficha industrial</div>
                    ${renderBadge(product.status)}
                </div>
                ${renderProductTabs(state, product)}
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('account_tree')} Regras produtivas</div>
                    <span class="proto-micro">${escapeHtml(product.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('precision_manufacturing', 'Ficha tecnica', 'Produto precisa de especie, corte, embalagem e rendimento para gerar OP.', product.status === 'Ativo' ? 'Ativo' : 'Pendente')}
                    ${flowStep('label', 'Rotulagem', 'Etiqueta primaria e secundaria devem acompanhar lote, validade e SIF.', 'Atencao')}
                    ${flowStep('fact_check', 'Qualidade', 'No sistema real, alteracoes devem registrar responsavel e justificativa.', 'Pendente')}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    <span class="proto-chip">${renderIcon('percent')} Rendimento ${pct(product.yieldTarget)}</span>
                    <span class="proto-chip">${renderIcon('inventory')} ${escapeHtml(product.primaryPackage)}</span>
                    <span class="proto-chip">${renderIcon('label')} ${escapeHtml(product.label)}</span>
                </div>
            </section>
        </div>
    `;
}

function renderProductTabs(state, product) {
    const renderers = {
        identificacao: renderProductIdentificacao,
        especificacoes: renderProductEspecificacoes,
        embalagens: renderProductEmbalagens,
        conservacao: renderProductConservacao,
        nutricao: renderProductNutricao,
        producao: renderProductProducao,
        rotulagem: renderProductRotulagem
    };
    return `
        <div class="proto-tabs">
            ${productTabs.map(tab => `
                <button class="proto-tab ${state.activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">
                    ${escapeHtml(tab.label)}
                </button>
            `).join('')}
        </div>
        ${(renderers[state.activeTab] || renderProductIdentificacao)(product)}
    `;
}

function renderProductIdentificacao(product) {
    return `
        <div class="proto-grid three">
            ${field('Codigo', product.id, 'ind-prod-id', true, 'text', 'span-2')}
            ${field('Codigo auxiliar', product.aux, 'ind-prod-aux', false, 'text', 'span-3')}
            ${field('Atualizacao', product.updated, 'ind-prod-updated', true, 'text', 'span-3')}
        </div>
        <div class="proto-grid">
            ${field('Descricao interna', product.name, 'ind-prod-name', false, 'text', 'span-6')}
            ${field('Descricao oficial', product.official, 'ind-prod-official', false, 'text', 'span-6')}
        </div>
        <div class="proto-grid three">
            ${field('Grupo', product.group, 'ind-prod-group', false, 'text', 'span-4')}
            ${field('Subgrupo', product.subgroup, 'ind-prod-subgroup', false, 'text', 'span-4')}
            ${selectField('Especie', product.species, 'ind-prod-species', ['BOVINO', 'SUINO', 'AVES', 'MISTO'], 'span-3')}
        </div>
        <div class="proto-grid">
            ${selectField('Tipo de corte', product.cut, 'ind-prod-cut', ['NENHUM', 'DIANTEIRO', 'TRASEIRO', 'MIUDOS', 'RECORTE'], 'span-4')}
            ${field('Validade dias', product.shelfLife, 'ind-prod-shelf', false, 'number', 'span-2')}
        </div>
    `;
}

function renderProductEspecificacoes(product) {
    const specs = [
        ['01', 'Padrao de qualidade', product.cut === 'NENHUM' ? 'Produto sem corte anatomico, produzido por processo industrial.' : `Corte ${product.cut.toLowerCase()} com conferencia de temperatura e lote.`],
        ['02', 'Descricao adicional', product.official],
        ['03', 'Caracteristica produtiva', `Rendimento alvo de ${pct(product.yieldTarget)} no fluxo padrao.`]
    ];

    return `
        <div class="proto-grid">
            <div class="proto-field">
                <label>Caracteristicas do produto</label>
                <textarea>${escapeHtml(product.species)} - ${escapeHtml(product.cut)}. Usar este campo para atributos tecnicos que antes ficavam soltos no cadastro legado.</textarea>
            </div>
            <div class="proto-field">
                <label>Descricao adicional</label>
                <textarea>${escapeHtml(product.official)}. Informacao usada em rotulo, ficha tecnica e consulta de producao.</textarea>
            </div>
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('science')} Dados tecnicos</div>
                <button class="proto-btn" data-action="add-spec">${renderIcon('add')} Adicionar</button>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>N.</th><th>Especificacao</th><th>Descricao</th><th></th></tr></thead>
                    <tbody>
                        ${specs.map(([num, spec, desc]) => `
                            <tr>
                                <td class="strong">${escapeHtml(num)}</td>
                                <td>${escapeHtml(spec)}</td>
                                <td>${escapeHtml(desc)}</td>
                                <td class="right"><button class="proto-btn" data-action="edit-spec">${renderIcon('edit')} Editar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderProductEmbalagens(product) {
    return `
        <div class="proto-grid">
            ${field('Embalagem primaria', product.primaryPackage, 'ind-prod-primary')}
            ${field('Embalagem secundaria', product.secondaryPackage, 'ind-prod-secondary')}
        </div>
        <div class="proto-grid three">
            ${field('Peso primario kg', '5.00', 'ind-prod-weight-a', false, 'number')}
            ${field('Peso embarque kg', '20.00', 'ind-prod-weight-b', false, 'number')}
            ${selectField('Descontar embalagem', 'Sim', 'ind-prod-package-discount', ['Sim', 'Nao'])}
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-title">${renderIcon('inventory')} Composicao de embalagem</div>
            <div class="proto-flow">
                ${flowStep('package_2', 'Primaria', product.primaryPackage, 'Ativo')}
                ${flowStep('inventory_2', 'Secundaria', product.secondaryPackage, 'Ativo')}
                ${flowStep('pallet', 'Embarque', 'PALLET PADRAO COM 40 CAIXAS', 'Padrao')}
            </div>
        </section>
    `;
}

function renderProductConservacao(product) {
    const frozen = product.subgroup === 'CONGELADOS';
    return `
        <div class="proto-grid three">
            ${selectField('Tipo de conservacao', frozen ? 'Congelado' : 'Resfriado', 'ind-prod-conservation', ['Resfriado', 'Congelado', 'Seco', 'Ambiente controlado'])}
            ${field('Validade dias', product.shelfLife, 'ind-prod-validity', false, 'number')}
            ${field('Reg. Min. Agr/Saude', `SIF-${product.id}`, 'ind-prod-health')}
        </div>
        <div class="proto-grid four" style="margin-top:20px">
            ${field('Temperatura min. C', frozen ? '-18' : '0', 'ind-prod-temp-min', false, 'number')}
            ${field('Temperatura max. C', frozen ? '-12' : '7', 'ind-prod-temp-max', false, 'number')}
            ${field('Info extras', product.cut === 'MIUDOS' ? 'Inspecao reforcada' : 'Padrao', 'ind-prod-extra')}
            ${field('Codigo barras', `7893000${product.id}`, 'ind-prod-barcode')}
        </div>
        <div class="proto-grid" style="margin-top:20px">
            ${field('1a desc. identificacao', product.name, 'ind-prod-desc-one')}
            ${field('2a desc. identificacao', product.official, 'ind-prod-desc-two')}
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-title">${renderIcon('settings_suggest')} Regras de recebimento</div>
            <div class="proto-checks">
                ${[
        'Retorno de animais',
        'Retorna couro',
        'Nao considerar peso estimado no pedido',
        'Controla lote industria',
        'Lotes de producao suspensos',
        'Exige temperatura na expedicao'
    ].map((flag, index) => `
                    <label class="proto-check"><input type="checkbox" ${index === 3 || index === 5 ? 'checked' : ''}>${escapeHtml(flag)}</label>
                `).join('')}
            </div>
        </section>
        <div class="proto-grid" style="margin-top:20px">
            ${selectField('Tipo animal', product.species, 'ind-prod-animal-type', ['BOVINO', 'SUINO', 'AVES', 'MISTO'])}
            ${field('Observacao sanitaria', 'Conferencia de validade, temperatura e etiqueta obrigatoria antes da expedicao.', 'ind-prod-health-note')}
        </div>
    `;
}

function renderProductNutricao(product) {
    const rows = [
        ['Valor energetico', product.group === 'CORTES' ? '220 kcal' : '85 kcal', '11'],
        ['Proteinas', product.group === 'CORTES' ? '26 g' : '7 g', '35'],
        ['Gorduras totais', product.group === 'CORTES' ? '12 g' : '2 g', '22'],
        ['Sodio', '68 mg', '3']
    ];

    return `
        <div class="proto-grid three">
            ${field('Porcao', product.group === 'CORTES' ? '100 g' : '30 g', 'ind-prod-serving')}
            ${field('Peso emb. primaria', product.primaryPackage.includes('25KG') ? '25000' : '5000', 'ind-prod-primary-weight', false, 'number')}
            ${selectField('Descontar embalagem', 'Sim', 'ind-prod-discount-package', ['Sim', 'Nao'])}
        </div>
        <div class="proto-field" style="margin-top:20px">
            <label>Observacao nutricional</label>
            <textarea>Informacoes nutricionais mockadas para demonstracao. No produto real, estes dados devem vir da ficha tecnica homologada.</textarea>
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('restaurant')} Informacoes nutricionais</div>
                <button class="proto-btn" data-action="add-nutrition">${renderIcon('add')} Item</button>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>Descricao</th><th>Quantidade</th><th>% VD</th><th></th></tr></thead>
                    <tbody>
                        ${rows.map(([desc, qty, vd]) => `
                            <tr>
                                <td class="strong">${escapeHtml(desc)}</td>
                                <td>${escapeHtml(qty)}</td>
                                <td>${escapeHtml(vd)}%</td>
                                <td class="right"><button class="proto-btn" data-action="edit-nutrition">${renderIcon('edit')} Editar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderProductProducao(product) {
    return `
        <div class="proto-grid three">
            ${field('Produto tunel/camara', product.tunnelProduct, 'ind-prod-tunnel')}
            ${field('Rendimento alvo (%)', product.yieldTarget, 'ind-prod-yield', false, 'number')}
            ${selectField('Controle de lote', 'Obrigatorio', 'ind-prod-lot', ['Obrigatorio', 'Opcional', 'Nao controla'])}
        </div>
        <div class="proto-grid">
            <div class="proto-field">
                <label>Instrucao operacional</label>
                <textarea id="ind-prod-instruction">Conferir origem, temperatura e etiqueta antes de liberar para expedicao.</textarea>
            </div>
            <div class="proto-field">
                <label>Ficha tecnica resumida</label>
                <textarea>Materia-prima do lote, embalagem primaria, etiqueta e destino por camara.</textarea>
            </div>
        </div>
    `;
}

function renderProductRotulagem(product) {
    return `
        <div class="proto-grid three">
            ${field('Etiqueta primaria', product.label, 'ind-prod-label')}
            ${field('Etiqueta secundaria', `${product.label}-CX`, 'ind-prod-label-box')}
            ${field('Copias padrao', '2', 'ind-prod-copies', false, 'number')}
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-title">${renderIcon('qr_code_2')} Previa de dados do rotulo</div>
            <div class="proto-chip-row">
                <span class="proto-chip">Produto #${escapeHtml(product.id)}</span>
                <span class="proto-chip">Lote dinamico</span>
                <span class="proto-chip">Validade ${escapeHtml(product.shelfLife)} dias</span>
                <span class="proto-chip">SIF mockado</span>
            </div>
        </section>
    `;
}

function renderCompraAnimal(state) {
    if (state.editingLot) return renderAnimalLotFormScreen(state);
    return renderAnimalLotListScreen(state);
}

function renderAnimalLotListScreen(state) {
    const lots = filteredLots(state);
    return `
        ${pageHead({
        icon: 'agriculture',
        title: 'Compra de Animal',
        subtitle: 'Entrada de lotes, GTA, curral, pesagem e liberacao para abate.',
        actions: `
            <button class="proto-btn" data-action="new-lot">${renderIcon('add')} Novo lote</button>
            <button class="proto-btn primary" data-action="weigh-lot">${renderIcon('scale')} Registrar pesagem</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Animais do dia', value: fmtNumber(sum(state.lots.map(lot => lot.animals))), detail: 'programados/recebidos', icon: 'inventory' })}
            ${renderKpi({ label: 'Peso vivo', value: `${fmtNumber(sum(state.lots.map(lot => lot.liveWeight)))} kg`, detail: 'balanca mock', icon: 'scale' })}
            ${renderKpi({ label: 'Rendimento medio', value: pct(avg(state.lots.map(lot => lot.yield))), detail: 'lotes com carcaca', icon: 'percent', tone: 'ok' })}
            ${renderKpi({ label: 'Lotes ativos', value: `${state.lots.length}`, detail: 'fila operacional', icon: 'route', tone: 'warn' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Lotes de compra cadastrados</div>
                <span class="proto-micro">${lots.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>Lote</th><th>GTA</th><th>Fazenda</th><th>Produtor</th><th class="right">Cabecas</th><th class="right">Peso vivo</th><th>Progresso</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        ${lots.map(item => `
                            <tr>
                                <td class="strong">${escapeHtml(item.id)}</td>
                                <td>${escapeHtml(item.gta)}</td>
                                <td>${escapeHtml(item.farm)}</td>
                                <td>${escapeHtml(item.producer)}</td>
                                <td class="right">${fmtNumber(item.animals)}</td>
                                <td class="right">${fmtNumber(item.liveWeight)} kg</td>
                                <td style="min-width:130px"><div class="proto-progress" style="--progress:${item.progress}%"><span></span></div></td>
                                <td>${renderBadge(item.status)}</td>
                                <td class="right"><button class="proto-btn" data-action="edit-lot" data-lot-id="${escapeHtml(item.id)}">${renderIcon('edit')} Editar</button></td>
                            </tr>
                        `).join('') || `<tr><td colspan="9">${renderEmpty('Nenhum lote encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderAnimalLotFormScreen(state) {
    const lot = selectedLot(state);
    const isNew = lot.status === 'Em cadastro';
    return `
        <style>
            .industria-lot-form-layout {
                display: grid;
                grid-template-columns: minmax(0, 1fr);
                gap: 20px;
                align-items: start;
            }
            .industria-lot-form-layout > .proto-panel { margin-top: 0; }
            .industria-lot-fields {
                display: grid;
                grid-template-columns: repeat(12, minmax(0, 1fr));
                gap: 20px;
                align-items: start;
            }
            .industria-lot-fields > .lot-span-3 { grid-column: span 3; }
            .industria-lot-fields > .lot-span-4 { grid-column: span 4; }
            .industria-lot-fields > .lot-span-6 { grid-column: span 6; }
            .industria-lot-fields > .proto-field { margin-top: 0; }
            @media (max-width: 760px) {
                .industria-lot-fields > .proto-field { grid-column: 1 / -1; }
            }
        </style>
        ${pageHead({
        icon: 'assignment',
        title: `${isNew ? 'Cadastrar' : 'Editar'} Lote Animal ${escapeHtml(lot.id)}`,
        subtitle: 'Ficha operacional do lote de compra. Revise GTA, produtor, pesagem e liberacao antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-lot-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn" data-action="weigh-lot">${renderIcon('scale')} Registrar pesagem</button>
            <button class="proto-btn primary" data-action="save-lot">${renderIcon('save')} Gravar lote</button>
        `
    })}
        <div class="industria-lot-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('fact_check')} Ficha do lote</div>
                    ${renderBadge(lot.status)}
                </div>
                <div class="industria-lot-fields">
                    ${field('Lote', lot.id, 'ind-lot-id', true, 'text', 'lot-span-4')}
                    ${field('GTA', lot.gta, 'ind-lot-gta', false, 'text', 'lot-span-4')}
                    ${field('Agendamento', lot.scheduled, 'ind-lot-scheduled', false, 'text', 'lot-span-4')}
                    ${field('Produtor', lot.producer, 'ind-lot-producer', false, 'text', 'lot-span-6')}
                    ${field('Fazenda', lot.farm, 'ind-lot-farm', false, 'text', 'lot-span-6')}
                    ${field('Cabecas', lot.animals, 'ind-lot-animals', false, 'number', 'lot-span-3')}
                    ${field('Peso medio', lot.avgWeight, 'ind-lot-avg', false, 'number', 'lot-span-3')}
                    ${field('Peso vivo kg', lot.liveWeight, 'ind-lot-live', false, 'number', 'lot-span-3')}
                    ${field('Rendimento %', lot.yield, 'ind-lot-yield', false, 'number', 'lot-span-3')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('account_tree')} Fluxo do lote</div>
                    <span class="proto-micro">${lot.progress}% concluido</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('task_alt', 'Documentacao', `GTA ${lot.gta || 'pendente'} conferida`, lot.gta ? 'Aprovado' : 'Pendente')}
                    ${flowStep('scale', 'Pesagem', `${fmtNumber(lot.liveWeight)} kg registrados`, lot.liveWeight ? 'Aprovado' : 'Pendente')}
                    ${flowStep('precision_manufacturing', 'Producao', `${lot.progress}% do fluxo`, lot.status)}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    <span class="proto-chip">${renderIcon('agriculture')} ${escapeHtml(lot.farm)}</span>
                    <span class="proto-chip">${renderIcon('inventory')} ${fmtNumber(lot.animals)} cabecas</span>
                    <span class="proto-chip">${renderIcon('percent')} ${pct(lot.yield)}</span>
                </div>
            </section>
        </div>
    `;
}

function renderOrdemProducao(state) {
    const orders = filteredOrders(state);
    return `
        ${pageHead({
        icon: 'precision_manufacturing',
        title: 'Ordem de Producao',
        subtitle: 'Sequenciamento por lote, linha, rendimento e saldo produzido.',
        actions: `
            <button class="proto-btn" data-action="schedule-op">${renderIcon('event')} Programar</button>
            <button class="proto-btn primary" data-action="close-op">${renderIcon('task_alt')} Apontar producao</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'OPs abertas', value: `${orders.filter(order => order.status !== 'Concluido').length}`, detail: 'linhas produtivas', icon: 'factory', tone: 'warn' })}
            ${renderKpi({ label: 'Planejado', value: `${fmtNumber(sum(orders.map(order => order.planned)))} kg`, detail: 'ordens filtradas', icon: 'inventory' })}
            ${renderKpi({ label: 'Produzido', value: `${fmtNumber(sum(orders.map(order => order.produced)))} kg`, detail: 'apontado', icon: 'scale', tone: 'ok' })}
            ${renderKpi({ label: 'Rendimento medio', value: pct(avg(orders.map(order => order.yield))), detail: 'OPs com producao', icon: 'percent' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-title">${renderIcon('table_rows')} Ordens do dia</div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>OP</th><th>Produto</th><th>Lote</th><th>Linha</th><th class="right">Planejado</th><th class="right">Produzido</th><th>Progresso</th><th>Status</th></tr></thead>
                    <tbody>
                        ${orders.map(order => {
        const progress = order.planned ? Math.min(100, order.produced / order.planned * 100) : 0;
        return `
                                <tr>
                                    <td class="strong">${escapeHtml(order.id)}</td>
                                    <td>${escapeHtml(order.product)}</td>
                                    <td>${escapeHtml(order.lot)}</td>
                                    <td>${escapeHtml(order.line)}</td>
                                    <td class="right">${fmtNumber(order.planned)} kg</td>
                                    <td class="right">${fmtNumber(order.produced)} kg</td>
                                    <td style="min-width:130px"><div class="proto-progress" style="--progress:${progress}%"><span></span></div></td>
                                    <td>${renderBadge(order.status)}</td>
                                </tr>
                            `;
    }).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderMovimentos() {
    return `
        ${pageHead({
        icon: 'swap_horiz',
        title: 'Movimentos',
        subtitle: 'Apontamentos industriais, enderecamento de camara e movimentacoes de lote.',
        actions: `<button class="proto-btn primary" data-action="new-movement">${renderIcon('add')} Novo movimento</button>`
    })}
        <div class="proto-split">
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('history')} Linha do tempo</div>
                <div class="proto-timeline">
                    ${movements.map(move => `
                        <div class="proto-timeline-item">
                            <div class="proto-time">${escapeHtml(move.date)}</div>
                            <div class="proto-time-body">
                                <strong>${escapeHtml(move.type)} - ${escapeHtml(move.item)}</strong>
                                <span>${fmtNumber(move.qty)} kg/un em ${escapeHtml(move.area)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('warehouse')} Ocupacao de areas</div>
                <div class="proto-flow">
                    ${flowStep('ac_unit', 'Camara 01', '62% ocupada - resfriados', 'Liberado')}
                    ${flowStep('ac_unit', 'Camara 02', '84% ocupada - bovinos', 'Atencao')}
                    ${flowStep('inventory_2', 'Graxaria', '2800 kg produzidos', 'Concluido')}
                    ${flowStep('local_shipping', 'Expedicao', '5 pedidos aguardando coleta', 'Pendente')}
                </div>
            </section>
        </div>
    `;
}

function renderQualidade() {
    return `
        ${pageHead({
        icon: 'fact_check',
        title: 'Controle de Qualidade',
        subtitle: 'Checklist operacional para demonstrar bloqueios e liberacoes por etapa.',
        actions: `<button class="proto-btn primary" data-action="approve-quality">${renderIcon('verified')} Liberar lote</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Checks do turno', value: `${qualityChecks.length}`, detail: 'amostras e conferencia', icon: 'checklist' })}
            ${renderKpi({ label: 'Aprovados', value: '2', detail: 'sem restricao', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Pendencias', value: '1', detail: 'aguarda leitura', icon: 'schedule', tone: 'warn' })}
            ${renderKpi({ label: 'Atencao', value: '1', detail: 'rotulagem', icon: 'warning', tone: 'danger' })}
        </div>
        <section class="proto-panel">
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>Area</th><th>Check</th><th>Responsavel</th><th>Horario</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        ${qualityChecks.map(check => `
                            <tr>
                                <td class="strong">${escapeHtml(check.area)}</td>
                                <td>${escapeHtml(check.check)}</td>
                                <td>${escapeHtml(check.responsible)}</td>
                                <td>${escapeHtml(check.time)}</td>
                                <td>${renderBadge(check.status)}</td>
                                <td class="right"><button class="proto-btn" data-action="quality-detail">${renderIcon('edit_note')} Detalhar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderRastreabilidade(state) {
    const lot = selectedLot(state);
    return `
        ${pageHead({
        icon: 'route',
        title: 'Rastreabilidade',
        subtitle: `Da compra do animal ate etiqueta e expedicao. Lote selecionado ${lot.id}.`,
        actions: `<button class="proto-btn primary" data-action="print-trace">${renderIcon('qr_code_2')} Gerar espelho</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Lote', value: lot.id, detail: lot.farm, icon: 'tag' })}
            ${renderKpi({ label: 'GTA', value: lot.gta, detail: lot.city, icon: 'article' })}
            ${renderKpi({ label: 'Animais', value: `${lot.animals}`, detail: `${fmtNumber(lot.liveWeight)} kg vivo`, icon: 'inventory' })}
            ${renderKpi({ label: 'Rendimento', value: pct(lot.yield), detail: 'parcial/fechado', icon: 'percent', tone: 'ok' })}
        </div>
        <div class="proto-split">
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('timeline')} Cadeia do lote</div>
                <div class="proto-timeline">
                    ${[
        ['06:30', 'Recepcao', `${lot.producer} - ${lot.city}`],
        ['07:10', 'Documentacao', `GTA ${lot.gta} e curral conferidos`],
        ['08:00', 'Pesagem', `${fmtNumber(lot.liveWeight)} kg de peso vivo`],
        ['09:20', 'Abate', 'Apontamento de carcaca e classificacao'],
        ['10:30', 'Desossa / Graxaria', 'Geracao de OPs por produto final'],
        ['11:15', 'Rotulagem', 'Etiqueta com lote, validade e SIF mockado']
    ].map(([time, title, detail]) => `
                        <div class="proto-timeline-item">
                            <div class="proto-time">${escapeHtml(time)}</div>
                            <div class="proto-time-body">
                                <strong>${escapeHtml(title)}</strong>
                                <span>${escapeHtml(detail)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('qr_code_scanner')} Produtos gerados</div>
                <div class="proto-list">
                    ${productionOrdersSeed.filter(order => order.lot === lot.id).map(order => `
                        <button class="proto-list-item" data-action="trace-product">
                            <span class="proto-list-top"><span class="proto-list-name">${escapeHtml(order.product)}</span>${renderBadge(order.status)}</span>
                            <span class="proto-list-meta">${escapeHtml(order.id)} - ${fmtNumber(order.produced)} kg - ${escapeHtml(order.line)}</span>
                        </button>
                    `).join('') || renderEmpty('Lote ainda sem produtos gerados', 'inventory_2')}
                </div>
            </section>
        </div>
    `;
}

function renderConsultas(state) {
    const lots = filteredLots(state);
    const orders = filteredOrders(state);
    return `
        ${pageHead({
        icon: 'manage_search',
        title: 'Consultas',
        subtitle: 'Busca transversal em lotes, OPs, produtos e movimentos do prototipo.',
        actions: `<button class="proto-btn" data-action="clear-query">${renderIcon('filter_alt_off')} Limpar filtros</button>`
    })}
        <div class="proto-grid">
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('agriculture')} Lotes encontrados</div>
                <div class="proto-list">
                    ${lots.map(lot => `
                        <button class="proto-list-item" data-lot-id="${lot.id}">
                            <span class="proto-list-top"><span class="proto-list-name">${escapeHtml(lot.id)} - ${escapeHtml(lot.farm)}</span>${renderBadge(lot.status)}</span>
                            <span class="proto-list-meta">${escapeHtml(lot.gta)} - ${fmtNumber(lot.animals)} cabecas</span>
                        </button>
                    `).join('') || renderEmpty('Nenhum lote no filtro')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('precision_manufacturing')} OPs encontradas</div>
                <div class="proto-list">
                    ${orders.map(order => `
                        <button class="proto-list-item" data-action="op-detail">
                            <span class="proto-list-top"><span class="proto-list-name">${escapeHtml(order.id)}</span>${renderBadge(order.status)}</span>
                            <span class="proto-list-meta">${escapeHtml(order.product)} - ${escapeHtml(order.line)}</span>
                        </button>
                    `).join('') || renderEmpty('Nenhuma OP no filtro')}
                </div>
            </section>
        </div>
    `;
}

function renderRelatorios() {
    const reports = [
        ['Rendimento por Lote', 'Peso vivo, carcaca e produto acabado.', 'percent'],
        ['Mapa de Camaras', 'Ocupacao e enderecamento por produto.', 'ac_unit'],
        ['Controle de Qualidade', 'Pendencias, aprovacao e bloqueios.', 'fact_check'],
        ['Rastreabilidade Completa', 'Da GTA ate etiqueta de expedicao.', 'route']
    ];

    return `
        ${pageHead({
        icon: 'bar_chart',
        title: 'Relatorios Industriais',
        subtitle: 'Visoes executivas para demonstrar a operacao industrial moderna.',
        actions: `<button class="proto-btn" data-action="export-industrial-report">${renderIcon('download')} Exportar pacote</button>`
    })}
        <div class="proto-card-grid">
            ${reports.map(([title, detail, icon]) => `
                <button class="proto-list-item" data-action="open-report">
                    <span class="proto-list-top"><span class="proto-list-name">${renderIcon(icon)} ${escapeHtml(title)}</span>${renderBadge('Mock')}</span>
                    <span class="proto-list-meta">${escapeHtml(detail)}</span>
                </button>
            `).join('')}
        </div>
    `;
}

function renderConfiguracoes() {
    return `
        ${pageHead({
        icon: 'settings',
        title: 'Configuracoes Industriais',
        subtitle: 'Parametros para demonstrar regras de lote, qualidade e producao.',
        actions: `<button class="proto-btn primary" data-action="save-settings">${renderIcon('save')} Salvar preferencias</button>`
    })}
        <section class="proto-panel">
            <div class="proto-checks">
                ${['Exigir GTA para receber lote', 'Bloquear OP sem ficha tecnica', 'Validar temperatura antes de expedicao', 'Gerar etiqueta por caixa', 'Exigir checklist de qualidade', 'Mostrar IA industrial no modulo'].map((setting, index) => `
                    <label class="proto-check"><input type="checkbox" ${index !== 5 ? 'checked' : ''}>${escapeHtml(setting)}</label>
                `).join('')}
            </div>
        </section>
    `;
}

function bindIndustriaContent(container, state, render) {
    container.querySelectorAll('[data-product-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedProductId = Number(item.dataset.productId);
            state.activeTab = 'identificacao';
            render();
        });
    });

    container.querySelectorAll('[data-lot-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedLotId = item.dataset.lotId;
            if (state.view === 'Consultas') state.view = 'Rastreabilidade';
            render();
        });
    });

    container.querySelectorAll('[data-label-model-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedLabelModelId = item.dataset.labelModelId;
            render();
        });
    });

    container.querySelectorAll('[data-area-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedProductiveAreaId = item.dataset.areaId;
            render();
        });
    });

    container.querySelectorAll('[data-tab]').forEach(tab => {
        tab.addEventListener('click', () => {
            state.activeTab = tab.dataset.tab;
            render();
        });
    });

    container.querySelectorAll('[data-action]').forEach(action => {
        action.addEventListener('click', () => handleAction(action.dataset.action, container, state, render, action));
    });
}

function handleAction(action, container, state, render, source = null) {
    const product = selectedProduct(state);
    const animalType = selectedAnimalType(state);
    const labelModel = selectedLabelModel(state);
    const productiveArea = selectedProductiveArea(state);
    const lot = selectedLot(state);
    switch (action) {
        case 'open-industrial-products':
            state.cadastroSection = 'products';
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'open-animal-types':
            state.cadastroSection = 'animal-types';
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'open-productive-areas':
            state.cadastroSection = 'productive-areas';
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'open-label-models':
            state.cadastroSection = 'label-models';
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'back-industria-cadastro-hub':
            state.cadastroSection = 'hub';
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'edit-industrial-product':
            state.selectedProductId = Number(source?.dataset.productId) || state.selectedProductId;
            state.cadastroSection = 'products';
            state.editingProduct = true;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'cancel-industrial-product-edit':
            state.cadastroSection = 'products';
            state.editingProduct = false;
            render();
            break;
        case 'edit-animal-type':
            state.selectedAnimalTypeId = source?.dataset.animalTypeId || state.selectedAnimalTypeId;
            state.cadastroSection = 'animal-types';
            state.editingAnimalType = true;
            state.editingProduct = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            state.activeTab = 'identificacao';
            render();
            break;
        case 'cancel-animal-type-edit':
            state.cadastroSection = 'animal-types';
            state.editingAnimalType = false;
            render();
            break;
        case 'save-animal-type':
            animalType.species = container.querySelector('#ind-animal-type-species')?.value || animalType.species;
            animalType.classification = container.querySelector('#ind-animal-type-classification')?.value || animalType.classification;
            animalType.yieldTarget = Number(container.querySelector('#ind-animal-type-yield')?.value || animalType.yieldTarget);
            animalType.sanitaryRule = container.querySelector('#ind-animal-type-sanitary')?.value || animalType.sanitaryRule;
            animalType.slaughterRule = container.querySelector('#ind-animal-type-slaughter')?.value || animalType.slaughterRule;
            animalType.updated = '18/05/2026 15:30';
            if (animalType.status === 'Em cadastro') animalType.status = 'Em analise';
            notify(`Tipo de animal ${animalType.id} gravado no prototipo.`);
            render();
            break;
        case 'new-animal-type': {
            const nextNumber = state.animalTypes.length + 1;
            const created = {
                id: `TA-${String(nextNumber).padStart(3, '0')}`,
                species: 'BOVINO',
                classification: 'NOVA CLASSIFICACAO',
                yieldTarget: 0,
                sanitaryRule: 'Definir regras sanitarias antes de liberar para compra.',
                slaughterRule: 'Definir regra operacional antes de gerar OP.',
                status: 'Em cadastro',
                updated: '18/05/2026 15:30'
            };
            state.animalTypes.unshift(created);
            state.selectedAnimalTypeId = created.id;
            state.cadastroSection = 'animal-types';
            state.editingAnimalType = true;
            state.editingProduct = false;
            state.editingLabelModel = false;
            state.editingProductiveArea = false;
            notify(`Tipo de animal ${created.id} criado para demonstracao.`);
            render();
            break;
        }
        case 'edit-productive-area':
            state.selectedProductiveAreaId = source?.dataset.areaId || state.selectedProductiveAreaId;
            state.cadastroSection = 'productive-areas';
            state.editingProductiveArea = true;
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            render();
            break;
        case 'cancel-productive-area-edit':
            state.cadastroSection = 'productive-areas';
            state.editingProductiveArea = false;
            render();
            break;
        case 'save-productive-area':
            productiveArea.code = container.querySelector('#ind-area-code')?.value || productiveArea.code;
            productiveArea.name = container.querySelector('#ind-area-name')?.value || productiveArea.name;
            productiveArea.type = container.querySelector('#ind-area-type')?.value || productiveArea.type;
            productiveArea.capacity = Number(container.querySelector('#ind-area-capacity')?.value || productiveArea.capacity);
            productiveArea.temperature = container.querySelector('#ind-area-temperature')?.value || productiveArea.temperature;
            productiveArea.occupancy = Number(container.querySelector('#ind-area-occupancy')?.value || productiveArea.occupancy);
            productiveArea.status = container.querySelector('#ind-area-status')?.value || productiveArea.status;
            productiveArea.rule = container.querySelector('#ind-area-rule')?.value || productiveArea.rule;
            productiveArea.updated = '18/05/2026 15:30';
            if (productiveArea.status === 'Em cadastro') productiveArea.status = 'Em atencao';
            notify(`Area produtiva ${productiveArea.code} gravada no prototipo.`);
            render();
            break;
        case 'new-productive-area': {
            const nextNumber = state.productiveAreas.length + 1;
            const created = {
                id: `AR-${String(nextNumber).padStart(3, '0')}`,
                code: `AREA-${String(nextNumber).padStart(2, '0')}`,
                name: 'NOVA AREA PRODUTIVA',
                type: 'Linha de desossa',
                capacity: 0,
                temperature: 'Definir',
                occupancy: 0,
                status: 'Em cadastro',
                rule: 'Definir regra operacional antes de liberar para apontamentos industriais.',
                updated: '18/05/2026 15:30'
            };
            state.productiveAreas.unshift(created);
            state.selectedProductiveAreaId = created.id;
            state.cadastroSection = 'productive-areas';
            state.editingProductiveArea = true;
            state.editingProduct = false;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            notify(`Area produtiva ${created.code} criada.`);
            render();
            break;
        }
        case 'save-product':
            product.name = container.querySelector('#ind-prod-name')?.value || product.name;
            product.official = container.querySelector('#ind-prod-official')?.value || product.official;
            product.group = container.querySelector('#ind-prod-group')?.value || product.group;
            product.subgroup = container.querySelector('#ind-prod-subgroup')?.value || product.subgroup;
            product.updated = '18/05/2026 15:30';
            notify(`Ficha industrial #${product.id} gravada no prototipo.`);
            render();
            break;
        case 'new-industrial-product': {
            const nextId = Math.max(...state.products.map(item => item.id)) + 1;
            const created = {
                ...product,
                id: nextId,
                aux: `IND-${nextId}`,
                name: 'NOVO PRODUTO INDUSTRIAL',
                official: 'DESCRICAO INDUSTRIAL PENDENTE',
                status: 'Em analise',
                updated: '18/05/2026 15:30'
            };
            state.products.unshift(created);
            state.selectedProductId = created.id;
            state.cadastroSection = 'products';
            state.editingProduct = true;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.activeTab = 'identificacao';
            notify(`Produto industrial #${nextId} criado.`);
            render();
            break;
        }
        case 'duplicate-product': {
            const nextId = Math.max(...state.products.map(item => item.id)) + 1;
            const copy = { ...product, id: nextId, aux: `${product.aux}-CP`, name: `${product.name} COPIA`, status: 'Em analise' };
            state.products.unshift(copy);
            state.selectedProductId = copy.id;
            state.cadastroSection = 'products';
            state.editingProduct = true;
            state.editingAnimalType = false;
            state.editingLabelModel = false;
            state.activeTab = 'identificacao';
            notify(`Ficha industrial duplicada como #${nextId}.`);
            render();
            break;
        }
        case 'edit-label-model':
            state.selectedLabelModelId = source?.dataset.labelModelId || state.selectedLabelModelId;
            state.cadastroSection = 'label-models';
            state.editingLabelModel = true;
            state.editingProduct = false;
            state.editingAnimalType = false;
            render();
            break;
        case 'cancel-label-model-edit':
            state.cadastroSection = 'label-models';
            state.editingLabelModel = false;
            render();
            break;
        case 'save-label-model':
            labelModel.code = container.querySelector('#ind-label-code')?.value || labelModel.code;
            labelModel.name = container.querySelector('#ind-label-name')?.value || labelModel.name;
            labelModel.productLine = container.querySelector('#ind-label-line')?.value || labelModel.productLine;
            labelModel.type = container.querySelector('#ind-label-type')?.value || labelModel.type;
            labelModel.sif = container.querySelector('#ind-label-sif')?.value || labelModel.sif;
            labelModel.qrCode = container.querySelector('#ind-label-qr')?.value || labelModel.qrCode;
            labelModel.validityRule = container.querySelector('#ind-label-validity')?.value || labelModel.validityRule;
            labelModel.printer = container.querySelector('#ind-label-printer')?.value || labelModel.printer;
            labelModel.status = container.querySelector('#ind-label-status')?.value || labelModel.status;
            labelModel.copies = Number(container.querySelector('#ind-label-copies')?.value || labelModel.copies);
            labelModel.updated = '18/05/2026 15:30';
            notify(`Modelo de etiqueta ${labelModel.code} gravado no prototipo.`);
            render();
            break;
        case 'new-label-model': {
            const nextId = `ETQ-${String(state.labelModels.length + 1).padStart(3, '0')}`;
            const created = {
                ...labelModel,
                id: nextId,
                code: `ROT-NOVO-${String(state.labelModels.length + 1).padStart(2, '0')}`,
                name: 'NOVO MODELO DE ETIQUETA',
                productLine: 'LINHA EM CADASTRO',
                sif: 'SIF PENDENTE',
                qrCode: 'Obrigatorio',
                validityRule: 'Regra pendente',
                printer: 'IMPRESSORA PADRAO',
                copies: 1,
                status: 'Em cadastro',
                updated: '18/05/2026 15:30'
            };
            state.labelModels.unshift(created);
            state.selectedLabelModelId = created.id;
            state.cadastroSection = 'label-models';
            state.editingLabelModel = true;
            state.editingProduct = false;
            state.editingAnimalType = false;
            notify(`Modelo de etiqueta ${created.code} criado.`);
            render();
            break;
        }
        case 'new-lot': {
            const nextNumber = 2600 + state.lots.length + 1;
            const created = {
                ...lot,
                id: `LT-${nextNumber}`,
                gta: '',
                scheduled: '18/05/2026 15:30',
                farm: 'NOVA FAZENDA',
                producer: 'PRODUTOR EM CADASTRO',
                animals: 0,
                avgWeight: 0,
                liveWeight: 0,
                carcassWeight: 0,
                yield: 0,
                status: 'Em cadastro',
                progress: 5
            };
            state.lots.unshift(created);
            state.selectedLotId = created.id;
            state.editingLot = true;
            notify(`Lote ${created.id} criado para demonstracao.`);
            render();
            break;
        }
        case 'edit-lot':
            state.selectedLotId = source?.dataset.lotId || state.selectedLotId;
            state.editingLot = true;
            render();
            break;
        case 'cancel-lot-edit':
            state.editingLot = false;
            render();
            break;
        case 'save-lot':
            lot.gta = container.querySelector('#ind-lot-gta')?.value || lot.gta;
            lot.scheduled = container.querySelector('#ind-lot-scheduled')?.value || lot.scheduled;
            lot.producer = container.querySelector('#ind-lot-producer')?.value || lot.producer;
            lot.farm = container.querySelector('#ind-lot-farm')?.value || lot.farm;
            lot.animals = Number(container.querySelector('#ind-lot-animals')?.value || lot.animals);
            lot.avgWeight = Number(container.querySelector('#ind-lot-avg')?.value || lot.avgWeight);
            lot.liveWeight = Number(container.querySelector('#ind-lot-live')?.value || lot.liveWeight);
            lot.yield = Number(container.querySelector('#ind-lot-yield')?.value || lot.yield);
            if (lot.status === 'Em cadastro') lot.status = 'Programado';
            notify(`Lote ${lot.id} gravado no prototipo.`);
            render();
            break;
        case 'weigh-lot':
            lot.liveWeight = lot.liveWeight || lot.animals * lot.avgWeight;
            lot.progress = Math.max(lot.progress, 40);
            lot.status = lot.status === 'Programado' ? 'Recebido' : lot.status;
            notify(`Pesagem do lote ${lot.id} registrada.`);
            render();
            break;
        case 'schedule-op':
            notify('Programacao de OP simulada no quadro industrial.');
            break;
        case 'close-op':
            notify('Apontamento de producao registrado.');
            break;
        case 'new-movement':
            notify('Novo movimento industrial criado na linha do tempo.');
            break;
        case 'approve-quality':
            notify('Lote liberado pelo controle de qualidade.');
            break;
        case 'quality-detail':
            notify('Checklist detalhado aberto.');
            break;
        case 'print-trace':
            notify(`Espelho de rastreabilidade do lote ${lot.id} gerado.`);
            break;
        case 'trace-product':
            notify('Produto rastreado ate a OP e etiqueta.');
            break;
        case 'op-detail':
            notify('Detalhe de OP carregado.');
            break;
        case 'clear-query':
            state.query = '';
            notify('Filtro da consulta limpo.');
            render();
            break;
        case 'open-report':
        case 'export-industrial-report':
            notify('Relatorio industrial preparado com dados mockados.');
            break;
        case 'save-settings':
            notify('Preferencias industriais salvas localmente.');
            break;
        case 'add-spec':
        case 'edit-spec':
            notify('Especificacao industrial atualizada no prototipo.');
            break;
        case 'add-nutrition':
        case 'edit-nutrition':
            notify('Informacao nutricional atualizada no prototipo.');
            break;
        default:
            notify('Acao industrial simulada.');
    }
}

function field(label, value, id, readonly = false, type = 'text', className = '') {
    return `
        <div class="proto-field ${escapeHtml(className)}">
            <label for="${escapeHtml(id)}">${escapeHtml(label)}</label>
            <input id="${escapeHtml(id)}" type="${escapeHtml(type)}" value="${escapeHtml(value)}" ${readonly ? 'readonly' : ''}>
        </div>
    `;
}

function selectField(label, value, id, options, className = '') {
    return `
        <div class="proto-field ${escapeHtml(className)}">
            <label for="${escapeHtml(id)}">${escapeHtml(label)}</label>
            <select id="${escapeHtml(id)}">
                ${options.map(option => `<option ${option === value ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}
            </select>
        </div>
    `;
}

function flowStep(icon, title, detail, status) {
    return `
        <div class="proto-flow-step">
            <div class="step-ico">${renderIcon(icon)}</div>
            <div>
                <div class="proto-list-name">${escapeHtml(title)}</div>
                <div class="proto-list-meta">${escapeHtml(detail)}</div>
            </div>
            ${renderBadge(status)}
        </div>
    `;
}

function sum(values) {
    return values.reduce((total, value) => total + Number(value || 0), 0);
}

function avg(values) {
    const filtered = values.filter(value => Number(value || 0) > 0);
    return filtered.length ? sum(filtered) / filtered.length : 0;
}
