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

const productsSeed = [
    {
        id: 318,
        aux: '122',
        name: 'FARINHA DE OSSO',
        official: 'FARINHA DE CARNE DE BOVINOS',
        group: 'INDUSTRIAS',
        subgroup: 'INDUSTRIAS',
        type: 'Produto Acabado',
        origin: '0 - Nacional',
        unit: 'KG',
        stock: 12840,
        reserved: 326,
        min: 4200,
        max: 26000,
        price: 7.4,
        ncm: '2301.10.10',
        cfop: '5102',
        location: 'ALMOXARIFADO',
        status: 'Ativo',
        updated: '18/05/2026 10:42',
        margin: 18.4,
        flags: ['Ativo', 'Controla Lote', 'Integra Industria', 'Integra Ploomes']
    },
    {
        id: 441,
        aux: 'CAR-001',
        name: 'CARNE BOVINA DIANTEIRO KG',
        official: 'DIANTEIRO BOVINO RESFRIADO',
        group: 'CARNES',
        subgroup: 'BOVINOS',
        type: 'Produto Acabado',
        origin: '0 - Nacional',
        unit: 'KG',
        stock: 6840,
        reserved: 1880,
        min: 2500,
        max: 12000,
        price: 24.8,
        ncm: '0201.20.90',
        cfop: '5102',
        location: 'CAMARA 02',
        status: 'Ativo',
        updated: '17/05/2026 16:11',
        margin: 21.2,
        flags: ['Ativo', 'Controla Lote', 'Pesagem PDV']
    },
    {
        id: 512,
        aux: 'EMB-017',
        name: 'EMBALAGEM VACUO 5KG',
        official: 'SACO VACUO TERMOENCOLHIVEL',
        group: 'INSUMOS',
        subgroup: 'EMBALAGENS',
        type: 'Consumo',
        origin: '0 - Nacional',
        unit: 'UN',
        stock: 17200,
        reserved: 690,
        min: 8000,
        max: 30000,
        price: 0.72,
        ncm: '3923.21.90',
        cfop: '1556',
        location: 'ALMOXARIFADO',
        status: 'Ativo',
        updated: '16/05/2026 09:24',
        margin: 0,
        flags: ['Ativo', 'Ratear', 'Nao vender']
    },
    {
        id: 709,
        aux: 'SER-009',
        name: 'SERVICO DE DESOSSA',
        official: 'SERVICO INDUSTRIAL DE DESOSSA',
        group: 'SERVICOS',
        subgroup: 'INDUSTRIAL',
        type: 'Servicos',
        origin: '0 - Nacional',
        unit: 'HR',
        stock: 0,
        reserved: 0,
        min: 0,
        max: 0,
        price: 180,
        ncm: '0000.00.00',
        cfop: '5933',
        location: 'N/A',
        status: 'Em analise',
        updated: '15/05/2026 14:02',
        margin: 32.6,
        flags: ['Servico especifico', 'Integrar fiscal']
    }
];

const clientsSeed = [
    {
        id: 1024,
        code: 'CLI-1024',
        name: 'REDE BOM PRECO LTDA',
        tradeName: 'REDE BOM PRECO',
        document: '12.845.330/0001-72',
        type: 'Pessoa Juridica',
        segment: 'Distribuidor',
        city: 'Campo Grande',
        state: 'MS',
        salesperson: 'MARIANA',
        contactName: 'Paulo Henrique',
        phone: '(67) 3321-8890',
        email: 'compras@bompreco.com.br',
        paymentTerm: '28 dias',
        priceTable: 'Atacado A',
        creditLimit: 180000,
        usedCredit: 48990,
        overdue: 0,
        status: 'Ativo',
        updated: '18/05/2026 09:20',
        flags: ['Ativo', 'Credito liberado', 'Tabela atacado', 'NFe obrigatoria']
    },
    {
        id: 1031,
        code: 'CLI-1031',
        name: 'MERCADO AVENIDA COMERCIO DE ALIMENTOS',
        tradeName: 'MERCADO AVENIDA',
        document: '08.991.407/0001-64',
        type: 'Pessoa Juridica',
        segment: 'Varejo',
        city: 'Dourados',
        state: 'MS',
        salesperson: 'CARLOS',
        contactName: 'Renata Oliveira',
        phone: '(67) 3422-1400',
        email: 'financeiro@mercadoavenida.com.br',
        paymentTerm: '14 dias',
        priceTable: 'Varejo B',
        creditLimit: 64000,
        usedCredit: 18540,
        overdue: 0,
        status: 'Ativo',
        updated: '17/05/2026 15:44',
        flags: ['Ativo', 'Pedido recorrente', 'Rota urbana']
    },
    {
        id: 1046,
        code: 'CLI-1046',
        name: 'CASA DE CARNES RIO LTDA',
        tradeName: 'CASA DE CARNES RIO',
        document: '31.442.908/0001-10',
        type: 'Pessoa Juridica',
        segment: 'Açougue',
        city: 'Três Lagoas',
        state: 'MS',
        salesperson: 'MARIANA',
        contactName: 'Andre Costa',
        phone: '(67) 3521-3310',
        email: 'contato@carnesrio.com.br',
        paymentTerm: '7 dias',
        priceTable: 'Varejo A',
        creditLimit: 42000,
        usedCredit: 7240,
        overdue: 2240,
        status: 'Bloqueado',
        updated: '16/05/2026 11:08',
        flags: ['Bloqueio financeiro', 'Revisar limite', 'NFe obrigatoria']
    },
    {
        id: 1052,
        code: 'CLI-1052',
        name: 'RESTAURANTE BOA MESA EIRELI',
        tradeName: 'RESTAURANTE BOA MESA',
        document: '19.221.760/0001-88',
        type: 'Pessoa Juridica',
        segment: 'Food service',
        city: 'Campo Grande',
        state: 'MS',
        salesperson: 'LUCAS',
        contactName: 'Camila Ramos',
        phone: '(67) 98112-4300',
        email: 'compras@boamesa.com.br',
        paymentTerm: '21 dias',
        priceTable: 'Food Service',
        creditLimit: 36000,
        usedCredit: 9800,
        overdue: 0,
        status: 'Em analise',
        updated: '15/05/2026 14:50',
        flags: ['Cadastro recente', 'Credito em analise', 'Contato validado']
    }
];

const collaboratorsSeed = [
    {
        id: 1001,
        name: 'MARIANA LOPES',
        user: 'MARIANA',
        email: 'mariana.lopes@jfkagro.com.br',
        document: '394.228.110-05',
        phone: '(67) 99912-4410',
        role: 'Coordenadora Administrativa',
        department: 'Administrativo',
        profile: 'Supervisor',
        accessGroup: 'Operacao administrativa',
        status: 'Ativo',
        lastAccess: '18/05/2026 16:32',
        updated: '18/05/2026 15:10',
        audit: 'Permissoes revisadas por SISTEC_MASTER',
        permissions: ['Cadastros', 'Compras', 'Financeiro', 'Relatorios']
    },
    {
        id: 1002,
        name: 'CARLOS EDUARDO',
        user: 'CARLOS',
        email: 'carlos.eduardo@jfkagro.com.br',
        document: '528.091.774-20',
        phone: '(67) 99840-2219',
        role: 'Analista de Estoque',
        department: 'Estoque',
        profile: 'Operador',
        accessGroup: 'Estoque e compras',
        status: 'Ativo',
        lastAccess: '18/05/2026 09:44',
        updated: '17/05/2026 11:28',
        audit: 'Acesso a relatorios concedido por MARIANA',
        permissions: ['Estoque', 'Compras', 'Relatorios']
    },
    {
        id: 1003,
        name: 'RENATA ALMEIDA',
        user: 'RENATA',
        email: 'renata.almeida@jfkagro.com.br',
        document: '811.742.003-68',
        phone: '(67) 99770-1188',
        role: 'Assistente Fiscal',
        department: 'Fiscal',
        profile: 'Conferencia',
        accessGroup: 'Fiscal e documentos',
        status: 'Em analise',
        lastAccess: '16/05/2026 14:12',
        updated: '16/05/2026 14:00',
        audit: 'Cadastro criado e aguardando validacao de perfil',
        permissions: ['Fiscal', 'Vendas']
    },
    {
        id: 1004,
        name: 'JOAO PEDRO',
        user: 'JOAO.PEDRO',
        email: 'joao.pedro@jfkagro.com.br',
        document: '730.519.882-11',
        phone: '(67) 99621-5540',
        role: 'Gerente Financeiro',
        department: 'Financeiro',
        profile: 'Gestor',
        accessGroup: 'Gestao financeira',
        status: 'Bloqueado',
        lastAccess: '10/05/2026 08:07',
        updated: '15/05/2026 17:36',
        audit: 'Bloqueado para revisao de alçada',
        permissions: ['Financeiro', 'Fiscal', 'Relatorios']
    }
];

const suppliersSeed = [
    {
        id: 1024,
        code: 'FOR-1024',
        name: 'EMBALAGENS FLEX LTDA',
        document: '12.884.210/0001-09',
        stateRegistration: '283.448.112.119',
        city: 'Campo Grande',
        state: 'MS',
        category: 'Insumos',
        contact: 'Mariana Lopes',
        email: 'compras@embalagensflex.com.br',
        phone: '(67) 3321-8840',
        paymentTerm: '28 dias',
        deliveryTerm: '3 dias',
        minOrder: 3500,
        lastPurchase: '18/05/2026',
        status: 'Ativo',
        risk: 'Baixo',
        updated: '18/05/2026 11:20',
        flags: ['Ativo', 'Compra liberada', 'Contrato vigente']
    },
    {
        id: 1031,
        code: 'FOR-1031',
        name: 'FRIGO PECAS BRASIL',
        document: '08.341.902/0001-55',
        stateRegistration: '901.224.710.044',
        city: 'Dourados',
        state: 'MS',
        category: 'Manutencao',
        contact: 'Rafael Nunes',
        email: 'atendimento@frigopecas.com.br',
        phone: '(67) 3422-1190',
        paymentTerm: '14 dias',
        deliveryTerm: '5 dias',
        minOrder: 1200,
        lastPurchase: '17/05/2026',
        status: 'Ativo',
        risk: 'Medio',
        updated: '17/05/2026 16:08',
        flags: ['Ativo', 'Compra tecnica', 'Validar garantia']
    },
    {
        id: 1048,
        code: 'FOR-1048',
        name: 'QUIMICA INDUSTRIAL MS',
        document: '32.118.774/0001-73',
        stateRegistration: '118.903.441.002',
        city: 'Tres Lagoas',
        state: 'MS',
        category: 'Higienizacao',
        contact: 'Paula Mendes',
        email: 'comercial@quimicams.com.br',
        phone: '(67) 3521-4408',
        paymentTerm: '21 dias',
        deliveryTerm: '2 dias',
        minOrder: 2800,
        lastPurchase: '16/05/2026',
        status: 'Em analise',
        risk: 'Medio',
        updated: '16/05/2026 09:42',
        flags: ['Documentacao pendente', 'Controle sanitario']
    },
    {
        id: 1062,
        code: 'FOR-1062',
        name: 'TRANSPORTES RIO VERDE',
        document: '44.210.889/0001-18',
        stateRegistration: '445.880.210.009',
        city: 'Rio Verde',
        state: 'GO',
        category: 'Logistica',
        contact: 'Carlos Prado',
        email: 'operacao@trioverde.com.br',
        phone: '(64) 3620-7711',
        paymentTerm: '30 dias',
        deliveryTerm: '1 dia',
        minOrder: 5000,
        lastPurchase: '14/05/2026',
        status: 'Bloqueado',
        risk: 'Alto',
        updated: '14/05/2026 13:10',
        flags: ['Bloqueio financeiro', 'Revisar SLA']
    }
];

const purchaseOrders = [
    { id: 'OC-1048', supplier: 'EMBALAGENS FLEX LTDA', category: 'Insumos', value: 21480, due: '20/05/2026', status: 'Pendente' },
    { id: 'OC-1049', supplier: 'FRIGO PECAS BRASIL', category: 'Manutencao', value: 6320, due: '22/05/2026', status: 'Aprovado' },
    { id: 'OC-1050', supplier: 'QUIMICA INDUSTRIAL MS', category: 'Higienizacao', value: 9840, due: '23/05/2026', status: 'Em analise' }
];

const salesOrders = [
    { id: 'PV-88231', customer: 'MERCADO AVENIDA', value: 18540, status: 'Separacao', channel: 'Atacado', margin: 19.1 },
    { id: 'PV-88232', customer: 'REDE BOM PRECO', value: 48990, status: 'Faturamento', channel: 'Distribuidor', margin: 22.4 },
    { id: 'PV-88233', customer: 'CASA DE CARNES RIO', value: 7240, status: 'Bloqueado', channel: 'Varejo', margin: 15.8 }
];

const fiscalDocs = [
    { doc: 'NFe-18492', partner: 'REDE BOM PRECO', value: 48990, status: 'Autorizado', issue: '18/05 09:42' },
    { doc: 'NFe-18493', partner: 'MERCADO AVENIDA', value: 18540, status: 'Pendente', issue: '18/05 10:16' },
    { doc: 'NFe-18494', partner: 'CASA DE CARNES RIO', value: 7240, status: 'Rejeitado', issue: '18/05 11:05' }
];

const stockMovements = [
    { date: '18/05 07:48', product: 'FARINHA DE OSSO', type: 'Entrada OP', qty: 2840, user: 'SISTEC_MASTER' },
    { date: '18/05 08:22', product: 'CARNE BOVINA DIANTEIRO KG', type: 'Reserva PV', qty: -640, user: 'MARIANA' },
    { date: '18/05 09:15', product: 'EMBALAGEM VACUO 5KG', type: 'Consumo OP', qty: -1200, user: 'CARLOS' }
];

const tabs = [
    { id: 'principal', label: 'Identificacao' },
    { id: 'especificacoes', label: 'Especificacoes' },
    { id: 'referencias', label: 'Referencias' },
    { id: 'fiscal', label: 'Fiscal e Comercial' },
    { id: 'risco', label: 'Risco e Exportacao' },
    { id: 'estoque', label: 'Estoque' },
];

const ADMIN_STATE_KEY = 'sistec-admin-state';

function readAdminState() {
    try {
        return JSON.parse(localStorage.getItem(ADMIN_STATE_KEY) || '{}');
    } catch (error) {
        return {};
    }
}

function persistAdminState(state) {
    localStorage.setItem(ADMIN_STATE_KEY, JSON.stringify({
        view: state.view,
        query: state.query,
        selectedProductId: state.selectedProductId,
        selectedClientId: state.selectedClientId,
        selectedSupplierId: state.selectedSupplierId,
        selectedCollaboratorId: state.selectedCollaboratorId,
        cadastroSection: state.cadastroSection,
        editingProduct: state.editingProduct,
        editingClient: state.editingClient,
        editingSupplier: state.editingSupplier,
        editingCollaborator: state.editingCollaborator,
        activeTab: state.activeTab
    }));
}

export const Administrativo = (onExit) => {
    const savedState = readAdminState();
    const state = {
        view: savedState.view || 'Cadastros',
        query: savedState.query || '',
        selectedProductId: Number(savedState.selectedProductId) || 318,
        selectedClientId: Number(savedState.selectedClientId) || 1024,
        selectedSupplierId: Number(savedState.selectedSupplierId) || 1024,
        selectedCollaboratorId: Number(savedState.selectedCollaboratorId) || 1001,
        cadastroSection: savedState.cadastroSection || 'hub',
        editingProduct: Boolean(savedState.editingProduct),
        editingClient: Boolean(savedState.editingClient),
        editingSupplier: Boolean(savedState.editingSupplier),
        editingCollaborator: Boolean(savedState.editingCollaborator),
        activeTab: savedState.activeTab || 'principal',
        products: productsSeed.map(product => ({ ...product, flags: [...product.flags] })),
        clients: clientsSeed.map(client => ({ ...client, flags: [...client.flags] })),
        suppliers: suppliersSeed.map(supplier => ({ ...supplier, flags: [...supplier.flags] })),
        collaborators: collaboratorsSeed.map(collaborator => ({ ...collaborator, permissions: [...collaborator.permissions] }))
    };

    ModuleShell({
        moduleId: 'ADM',
        moduleName: 'Administrativo',
        moduleCode: 'CONFAT',
        avatarSrc: 'avatar_administrativo.png',
        avatarName: 'Carla - IA Administrativa',
        avatarRole: 'Gestora Administrativa',
        accentColor: '#2563eb',
        menuItems: ['Cadastros', 'Estoque', 'Compras', 'Vendas', 'Financeiro', 'Fiscal', 'Relatorios', 'Configuracoes'],
        onExit,
        renderContent: (container, root) => {
            const render = () => {
                renderAdmin(container, state);
                syncAdminSidebar(root, state.view);
                bindAdminContent(container, state, render);
                persistAdminState(state);
            };

            root.querySelectorAll('.sidebar-item[data-menu]').forEach(item => {
                item.addEventListener('click', () => {
                    state.view = item.dataset.menu;
                    state.query = '';
                    state.activeTab = 'principal';
                    state.cadastroSection = 'hub';
                    state.editingProduct = false;
                    state.editingClient = false;
                    state.editingSupplier = false;
                    state.editingCollaborator = false;
                    const search = root.querySelector('.mod-menu-search input');
                    if (search) search.value = '';
                    render();
                });
            });

            const search = root.querySelector('.mod-menu-search input');
            if (search) {
                search.placeholder = 'Pesquisar produto, pedido, nota...';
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

function syncAdminSidebar(root, activeView) {
    root.querySelectorAll('.sidebar-item[data-menu]').forEach(item => {
        item.classList.toggle('active', item.dataset.menu === activeView);
    });
}

function renderAdmin(container, state) {
    const viewMap = {
        Cadastros: renderCadastro,
        Estoque: renderEstoque,
        Compras: renderCompras,
        Vendas: renderVendas,
        Financeiro: renderFinanceiro,
        Fiscal: renderFiscal,
        Relatorios: renderRelatorios,
        Configuracoes: renderConfiguracoes
    };

    const renderer = viewMap[state.view] || renderCadastro;
    container.innerHTML = `
        <style>${commonPrototypeStyles}</style>
        <div class="proto-page admin-page">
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

function getSelectedProduct(state) {
    return state.products.find(product => product.id === state.selectedProductId) || state.products[0];
}

function getSelectedClient(state) {
    return state.clients.find(client => client.id === state.selectedClientId) || state.clients[0];
}

function getSelectedSupplier(state) {
    return state.suppliers.find(supplier => supplier.id === state.selectedSupplierId) || state.suppliers[0];
}

function getSelectedCollaborator(state) {
    return state.collaborators.find(collaborator => collaborator.id === state.selectedCollaboratorId) || state.collaborators[0];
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
        product.location,
        product.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredClients(state) {
    if (!state.query) return state.clients;
    return state.clients.filter(client => [
        client.id,
        client.code,
        client.name,
        client.tradeName,
        client.document,
        client.segment,
        client.city,
        client.state,
        client.salesperson,
        client.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredSuppliers(state) {
    if (!state.query) return state.suppliers;
    return state.suppliers.filter(supplier => [
        supplier.id,
        supplier.code,
        supplier.name,
        supplier.document,
        supplier.category,
        supplier.city,
        supplier.state,
        supplier.contact,
        supplier.status
    ].join(' ').toLowerCase().includes(state.query));
}

function filteredCollaborators(state) {
    if (!state.query) return state.collaborators;
    return state.collaborators.filter(collaborator => [
        collaborator.id,
        collaborator.name,
        collaborator.user,
        collaborator.email,
        collaborator.role,
        collaborator.department,
        collaborator.profile,
        collaborator.accessGroup,
        collaborator.status
    ].join(' ').toLowerCase().includes(state.query));
}

function renderCadastro(state) {
    if (state.cadastroSection === 'suppliers') {
        if (state.editingSupplier) return renderSupplierFormScreen(state);
        return renderSupplierListScreen(state);
    }
    if (state.cadastroSection === 'clients') {
        if (state.editingClient) return renderClientFormScreen(state);
        return renderClientListScreen(state);
    }
    if (state.cadastroSection === 'collaborators') {
        if (state.editingCollaborator) return renderCollaboratorFormScreen(state);
        return renderCollaboratorListScreen(state);
    }
    if (state.cadastroSection !== 'products') return renderCadastroHub(state);
    if (state.editingProduct) return renderProductFormScreen(state);
    return renderProductListScreen(state);
}

function cadastroStyles() {
    return `
        <style>
            .admin-cadastro-stack { display: grid; gap: 1.25rem; }
            .admin-cadastro-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 1rem;
            }
            .admin-cadastro-card {
                border: 1px solid rgba(96,165,250,0.11);
                width: 100%;
                text-align: left;
                font: inherit;
                color: inherit;
                cursor: pointer;
                min-height: 178px;
                background: var(--proto-card-bg, rgba(20, 26, 108, 0.7));
                border-radius: 12px;
                padding: 1.2rem;
                display: grid;
                align-content: start;
                gap: 0.75rem;
                position: relative;
                transition: transform 0.15s, background 0.15s, box-shadow 0.15s;
            }
            .admin-cadastro-card::before {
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
            .admin-cadastro-card:hover {
                transform: translateY(-2px);
                background: var(--proto-card-bg-hover, rgba(24, 32, 120, 0.82));
                box-shadow: 0 18px 44px rgba(0,0,0,0.18);
            }
            .admin-cadastro-card:hover::before {
                background: var(--proto-card-line-hover);
            }
            .admin-cadastro-card.disabled {
                cursor: default;
                opacity: 0.72;
            }
            .admin-cadastro-card.disabled:hover {
                transform: none;
                background: var(--proto-card-bg, rgba(20, 26, 108, 0.7));
                box-shadow: none;
            }
            .admin-cadastro-card.disabled:hover::before {
                background: var(--proto-card-line);
            }
            .admin-cadastro-card .material-symbols-outlined { color: var(--proto-accent); }
            .admin-cadastro-card strong {
                display: block;
                color: #fff;
                font-size: 0.98rem;
                line-height: 1.3;
            }
            .admin-cadastro-card p {
                margin: 0;
                color: rgba(255,255,255,0.48);
                font-size: 0.78rem;
                line-height: 1.5;
            }
            .admin-product-form-layout {
                --product-form-gap: 20px;
                display: grid;
                grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
                gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-client-form-layout {
                --product-form-gap: 20px;
                display: grid;
                grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
                gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-supplier-form-layout {
                --product-form-gap: 20px;
                display: grid;
                grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
                gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-collaborator-form-layout {
                --product-form-gap: 20px;
                display: grid;
                grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
                gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-product-form-layout > .proto-panel {
                margin-top: 0;
            }
            .admin-client-form-layout > .proto-panel {
                margin-top: 0;
            }
            .admin-supplier-form-layout > .proto-panel {
                margin-top: 0;
            }
            .admin-collaborator-form-layout > .proto-panel {
                margin-top: 0;
            }
            .admin-product-form-layout .proto-grid {
                column-gap: var(--product-form-gap);
                row-gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-client-form-layout .proto-grid {
                column-gap: var(--product-form-gap);
                row-gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-supplier-form-layout .proto-grid {
                column-gap: var(--product-form-gap);
                row-gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-collaborator-form-layout .proto-grid {
                column-gap: var(--product-form-gap);
                row-gap: var(--product-form-gap);
                align-items: start;
            }
            .admin-product-form-layout .proto-grid + .proto-grid,
            .admin-product-form-layout .proto-field + .proto-grid,
            .admin-client-form-layout .proto-grid + .proto-grid,
            .admin-client-form-layout .proto-field + .proto-grid,
            .admin-supplier-form-layout .proto-grid + .proto-grid,
            .admin-supplier-form-layout .proto-field + .proto-grid,
            .admin-collaborator-form-layout .proto-grid + .proto-grid,
            .admin-collaborator-form-layout .proto-field + .proto-grid {
                margin-top: var(--product-form-gap);
            }
            .admin-product-form-layout .proto-grid + .proto-field,
            .admin-product-form-layout .proto-field + .proto-field,
            .admin-client-form-layout .proto-grid + .proto-field,
            .admin-client-form-layout .proto-field + .proto-field,
            .admin-supplier-form-layout .proto-grid + .proto-field,
            .admin-supplier-form-layout .proto-field + .proto-field,
            .admin-collaborator-form-layout .proto-grid + .proto-field,
            .admin-collaborator-form-layout .proto-field + .proto-field {
                margin-top: var(--product-form-gap);
            }
            .admin-product-form-layout .proto-field {
                gap: 0.42rem;
            }
            .admin-client-form-layout .proto-field {
                gap: 0.42rem;
            }
            .admin-supplier-form-layout .proto-field {
                gap: 0.42rem;
            }
            .admin-collaborator-form-layout .proto-field {
                gap: 0.42rem;
            }
            .admin-product-form-layout .proto-field label {
                font-size: 0.58rem;
            }
            .admin-client-form-layout .proto-field label {
                font-size: 0.58rem;
            }
            .admin-supplier-form-layout .proto-field label {
                font-size: 0.58rem;
            }
            .admin-collaborator-form-layout .proto-field label {
                font-size: 0.58rem;
            }
            .admin-product-form-layout .proto-field input,
            .admin-product-form-layout .proto-field select,
            .admin-product-form-layout .proto-field textarea,
            .admin-client-form-layout .proto-field input,
            .admin-client-form-layout .proto-field select,
            .admin-client-form-layout .proto-field textarea,
            .admin-supplier-form-layout .proto-field input,
            .admin-supplier-form-layout .proto-field select,
            .admin-supplier-form-layout .proto-field textarea,
            .admin-collaborator-form-layout .proto-field input,
            .admin-collaborator-form-layout .proto-field select,
            .admin-collaborator-form-layout .proto-field textarea {
                min-height: 40px;
                padding: 0.62rem 0.78rem;
                font-size: 12px;
            }
            .admin-product-form-layout .proto-field textarea,
            .admin-client-form-layout .proto-field textarea,
            .admin-supplier-form-layout .proto-field textarea,
            .admin-collaborator-form-layout .proto-field textarea {
                min-height: 78px;
            }
            .admin-product-table .proto-btn {
                min-height: 30px;
                padding: 0.38rem 0.65rem;
            }
            .mod-light .admin-cadastro-card {
                background: #fff;
                border-color: #dde6f0;
                box-shadow: 0 10px 26px rgba(148,163,184,0.12);
            }
            .mod-light .admin-cadastro-card::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.24) 0%, rgba(20, 20, 110, 0.18) 52%, rgba(200, 0, 0, 0.1) 100%);
            }
            .mod-light .admin-cadastro-card:hover::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.34) 0%, rgba(50, 50, 255, 0.22) 50%, rgba(200, 0, 0, 0.22) 100%);
            }
            .mod-light .admin-cadastro-card strong { color: #0f172a; }
            .mod-light .admin-cadastro-card p { color: #64748b; }
            .mod-light .admin-cadastro-card.disabled:hover { background: #fff; box-shadow: 0 10px 26px rgba(148,163,184,0.12); }
            .mod-light .admin-cadastro-card.disabled:hover::before {
                background: linear-gradient(160deg, rgba(200, 0, 0, 0.24) 0%, rgba(20, 20, 110, 0.18) 52%, rgba(200, 0, 0, 0.1) 100%);
            }
            @media (max-width: 1180px) {
                .admin-cadastro-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                .admin-product-form-layout,
                .admin-client-form-layout,
                .admin-supplier-form-layout,
                .admin-collaborator-form-layout { grid-template-columns: 1fr; }
            }
            @media (max-width: 760px) {
                .admin-cadastro-grid { grid-template-columns: 1fr; }
                .admin-product-form-layout .proto-grid,
                .admin-client-form-layout .proto-grid,
                .admin-supplier-form-layout .proto-grid,
                .admin-collaborator-form-layout .proto-grid { row-gap: var(--product-form-gap); }
            }
        </style>
    `;
}

function renderCadastroHub(state) {
    const registryCards = [
        { action: 'open-products-cadastro', icon: 'inventory_2', name: 'Produtos e servicos', count: state.products.length, status: 'Disponivel', detail: 'Lista, criacao e manutencao de produtos, servicos e regras fiscais.' },
        { action: 'open-clients-cadastro', icon: 'groups', name: 'Clientes', count: state.clients.length, status: 'Disponivel', detail: 'Perfil comercial, credito, tabela, contatos e bloqueios.' },
        { action: 'open-suppliers-cadastro', icon: 'local_shipping', name: 'Fornecedores', count: state.suppliers.length, status: 'Disponivel', detail: 'Dados de compra, documentos, prazos e categorias de fornecimento.' },
        { action: 'open-collaborators-cadastro', icon: 'badge', name: 'Colaboradores', count: state.collaborators.length, status: 'Disponivel', detail: 'Usuarios, permissoes, responsabilidades e trilha de auditoria.' }
    ];
    const activeClients = state.clients.filter(client => client.status === 'Ativo').length;
    const activeSuppliers = state.suppliers.filter(supplier => supplier.status === 'Ativo').length;
    const activeCollaborators = state.collaborators.filter(collaborator => collaborator.status === 'Ativo').length;

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'category',
        title: 'Cadastros Administrativos',
        subtitle: 'Escolha qual cadastro mestre deseja consultar ou manter. A edicao acontece apenas dentro de cada cadastro.',
        actions: ''
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Cadastros ativos', value: '4', detail: 'produtos, clientes, fornecedores e usuarios', icon: 'folder_managed', tone: 'ok' })}
            ${renderKpi({ label: 'Fornecedores ativos', value: `${activeSuppliers}`, detail: 'compra liberada', icon: 'local_shipping' })}
            ${renderKpi({ label: 'Produtos ativos', value: `${state.products.filter(product => product.status === 'Ativo').length}`, detail: 'cadastro operacional', icon: 'inventory_2' })}
            ${renderKpi({ label: 'Usuarios ativos', value: `${activeCollaborators}`, detail: `${activeClients} clientes ativos`, icon: 'badge' })}
        </div>
        <section class="admin-cadastro-grid">
            ${registryCards.map(card => `
                <button class="admin-cadastro-card ${card.action ? '' : 'disabled'}" ${card.action ? `data-action="${card.action}"` : 'disabled'}>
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

function renderProductListScreen(state) {
    const items = filteredProducts(state);
    const activeProducts = state.products.filter(product => product.status === 'Ativo').length;
    const lowStock = state.products.filter(product => product.stock > 0 && product.stock - product.reserved < product.min).length;

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'inventory_2',
        title: 'Cadastro de Produtos',
        subtitle: 'Lista de produtos e servicos cadastrados. Escolha um registro para editar ou crie um novo cadastro.',
        actions: `
            <button class="proto-btn" data-action="back-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-product">${renderIcon('add')} Cadastrar produto</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Produtos ativos', value: `${activeProducts}`, detail: 'liberados para operacao', icon: 'inventory_2', tone: 'ok' })}
            ${renderKpi({ label: 'Abaixo do minimo', value: `${lowStock}`, detail: 'requer compra ou OP', icon: 'warning', tone: lowStock ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Margem media', value: pct(avg(state.products.map(p => p.margin))), detail: 'mix cadastrado', icon: 'percent' })}
            ${renderKpi({ label: 'Registros filtrados', value: `${items.length}`, detail: state.query ? 'resultado da busca' : 'lista completa', icon: 'filter_list' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Produtos cadastrados</div>
                <span class="proto-micro">${items.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table admin-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Produto</th>
                            <th>Grupo</th>
                            <th>Un.</th>
                            <th>Disponivel</th>
                            <th>Preco</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map(product => `
                            <tr>
                                <td class="strong">#${product.id}</td>
                                <td>
                                    <div class="strong">${escapeHtml(product.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(product.aux)} - ${escapeHtml(product.official)}</div>
                                </td>
                                <td>${escapeHtml(product.group)} / ${escapeHtml(product.subgroup)}</td>
                                <td>${escapeHtml(product.unit)}</td>
                                <td>${fmtNumber(product.stock - product.reserved)}</td>
                                <td>${fmtMoney(product.price)}</td>
                                <td>${renderBadge(product.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-product" data-product-id="${product.id}">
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

function renderClientListScreen(state) {
    const items = filteredClients(state);
    const activeClients = state.clients.filter(client => client.status === 'Ativo').length;
    const blockedClients = state.clients.filter(client => client.status === 'Bloqueado').length;
    const totalCredit = state.clients.reduce((total, client) => total + client.creditLimit, 0);
    const usedCredit = state.clients.reduce((total, client) => total + client.usedCredit, 0);

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'groups',
        title: 'Cadastro de Clientes',
        subtitle: 'Lista de clientes cadastrados. Consulte a carteira e abra uma ficha para criar ou editar.',
        actions: `
            <button class="proto-btn" data-action="back-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-client">${renderIcon('add')} Cadastrar cliente</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Clientes ativos', value: `${activeClients}`, detail: 'liberados para venda', icon: 'groups', tone: 'ok' })}
            ${renderKpi({ label: 'Bloqueados', value: `${blockedClients}`, detail: 'credito ou cadastro', icon: 'block', tone: blockedClients ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Credito usado', value: pct(totalCredit ? usedCredit / totalCredit * 100 : 0), detail: `${fmtMoney(usedCredit)} em aberto`, icon: 'credit_score' })}
            ${renderKpi({ label: 'Registros filtrados', value: `${items.length}`, detail: state.query ? 'resultado da busca' : 'lista completa', icon: 'filter_list' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Clientes cadastrados</div>
                <span class="proto-micro">${items.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table admin-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Cliente</th>
                            <th>Segmento</th>
                            <th>Cidade/UF</th>
                            <th>Vendedor</th>
                            <th>Credito disponivel</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map(client => `
                            <tr>
                                <td class="strong">${escapeHtml(client.code)}</td>
                                <td>
                                    <div class="strong">${escapeHtml(client.tradeName)}</div>
                                    <div class="proto-list-meta">${escapeHtml(client.document)} - ${escapeHtml(client.name)}</div>
                                </td>
                                <td>${escapeHtml(client.segment)}</td>
                                <td>${escapeHtml(client.city)} / ${escapeHtml(client.state)}</td>
                                <td>${escapeHtml(client.salesperson)}</td>
                                <td>${fmtMoney(client.creditLimit - client.usedCredit)}</td>
                                <td>${renderBadge(client.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-client" data-client-id="${client.id}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="8">${renderEmpty('Nenhum cliente encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderSupplierListScreen(state) {
    const items = filteredSuppliers(state);
    const activeSuppliers = state.suppliers.filter(supplier => supplier.status === 'Ativo').length;
    const blockedSuppliers = state.suppliers.filter(supplier => supplier.status === 'Bloqueado').length;
    const avgDelivery = avg(state.suppliers.map(supplier => Number.parseFloat(supplier.deliveryTerm)));
    const totalMinOrder = state.suppliers.reduce((total, supplier) => total + supplier.minOrder, 0);

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'local_shipping',
        title: 'Cadastro de Fornecedores',
        subtitle: 'Lista de fornecedores cadastrados. Consulte a base de compra e abra uma ficha para criar ou editar.',
        actions: `
            <button class="proto-btn" data-action="back-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-supplier">${renderIcon('add')} Cadastrar fornecedor</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Fornecedores ativos', value: `${activeSuppliers}`, detail: 'liberados para compra', icon: 'local_shipping', tone: 'ok' })}
            ${renderKpi({ label: 'Bloqueados', value: `${blockedSuppliers}`, detail: 'financeiro ou cadastro', icon: 'block', tone: blockedSuppliers ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Entrega media', value: `${avgDelivery.toFixed(1).replace('.', ',')} dias`, detail: 'lead time cadastrado', icon: 'schedule' })}
            ${renderKpi({ label: 'Pedido minimo', value: fmtMoney(totalMinOrder), detail: 'base mock', icon: 'shopping_cart' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Fornecedores cadastrados</div>
                <span class="proto-micro">${items.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table admin-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Fornecedor</th>
                            <th>Categoria</th>
                            <th>Cidade/UF</th>
                            <th>Prazo compra</th>
                            <th>Pedido minimo</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map(supplier => `
                            <tr>
                                <td class="strong">${escapeHtml(supplier.code)}</td>
                                <td>
                                    <div class="strong">${escapeHtml(supplier.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(supplier.document)} - ${escapeHtml(supplier.contact)}</div>
                                </td>
                                <td>${escapeHtml(supplier.category)}</td>
                                <td>${escapeHtml(supplier.city)} / ${escapeHtml(supplier.state)}</td>
                                <td>${escapeHtml(supplier.paymentTerm)} / ${escapeHtml(supplier.deliveryTerm)}</td>
                                <td>${fmtMoney(supplier.minOrder)}</td>
                                <td>${renderBadge(supplier.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-supplier" data-supplier-id="${supplier.id}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="8">${renderEmpty('Nenhum fornecedor encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderCollaboratorListScreen(state) {
    const items = filteredCollaborators(state);
    const activeCollaborators = state.collaborators.filter(collaborator => collaborator.status === 'Ativo').length;
    const pendingCollaborators = state.collaborators.filter(collaborator => collaborator.status === 'Em analise').length;
    const blockedCollaborators = state.collaborators.filter(collaborator => collaborator.status === 'Bloqueado').length;
    const managerProfiles = state.collaborators.filter(collaborator => ['Supervisor', 'Gestor'].includes(collaborator.profile)).length;

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'badge',
        title: 'Cadastro de Colaboradores',
        subtitle: 'Lista de usuarios e colaboradores administrativos. Abra uma ficha para criar ou editar acessos.',
        actions: `
            <button class="proto-btn" data-action="back-cadastro-hub">${renderIcon('arrow_back')} Cadastros</button>
            <button class="proto-btn primary" data-action="new-collaborator">${renderIcon('add')} Cadastrar colaborador</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Usuarios ativos', value: `${activeCollaborators}`, detail: 'liberados para acesso', icon: 'verified_user', tone: 'ok' })}
            ${renderKpi({ label: 'Em analise', value: `${pendingCollaborators}`, detail: 'aguardando validacao', icon: 'pending_actions', tone: pendingCollaborators ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Bloqueados', value: `${blockedCollaborators}`, detail: 'sem acesso ao sistema', icon: 'block', tone: blockedCollaborators ? 'danger' : 'ok' })}
            ${renderKpi({ label: 'Perfis de gestao', value: `${managerProfiles}`, detail: 'supervisor ou gestor', icon: 'admin_panel_settings' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('table_rows')} Colaboradores cadastrados</div>
                <span class="proto-micro">${items.length} registros</span>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table admin-product-table">
                    <thead>
                        <tr>
                            <th>Codigo</th>
                            <th>Colaborador</th>
                            <th>Usuario</th>
                            <th>Cargo</th>
                            <th>Perfil</th>
                            <th>Ultimo acesso</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.length ? items.map(collaborator => `
                            <tr>
                                <td class="strong">#${collaborator.id}</td>
                                <td>
                                    <div class="strong">${escapeHtml(collaborator.name)}</div>
                                    <div class="proto-list-meta">${escapeHtml(collaborator.email)}</div>
                                </td>
                                <td>${escapeHtml(collaborator.user)}</td>
                                <td>${escapeHtml(collaborator.role)}</td>
                                <td>${escapeHtml(collaborator.profile)}</td>
                                <td>${escapeHtml(collaborator.lastAccess)}</td>
                                <td>${renderBadge(collaborator.status)}</td>
                                <td class="right">
                                    <button class="proto-btn" data-action="edit-collaborator" data-collaborator-id="${collaborator.id}">
                                        ${renderIcon('edit')} Editar
                                    </button>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="8">${renderEmpty('Nenhum colaborador encontrado')}</td></tr>`}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderCollaboratorFormScreen(state) {
    const selected = getSelectedCollaborator(state);
    const isNew = selected.status === 'Em analise' && selected.name.includes('NOVO COLABORADOR');

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'badge',
        title: isNew ? 'Cadastrar Colaborador' : `Editar Colaborador #${selected.id}`,
        subtitle: 'Ficha de usuario, cargo, perfil, permissoes, auditoria e status do colaborador.',
        actions: `
            <button class="proto-btn" data-action="cancel-collaborator-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn danger" data-action="toggle-collaborator-status">${renderIcon(selected.status === 'Bloqueado' ? 'lock_open' : 'block')} ${selected.status === 'Bloqueado' ? 'Liberar' : 'Bloquear'}</button>
            <button class="proto-btn primary" data-action="save-collaborator">${renderIcon('save')} Gravar colaborador</button>
        `
    })}
        <div class="admin-collaborator-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('account_circle')} ${escapeHtml(selected.name)}</div>
                    ${renderBadge(selected.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo', selected.id, 'adm-collab-id', true, 'text', 'span-2')}
                    ${field('Usuario', selected.user, 'adm-collab-user', false, 'text', 'span-3')}
                    ${field('Ultima atualizacao', selected.updated, 'adm-collab-updated', true, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Nome completo', selected.name, 'adm-collab-name', false, 'text', 'span-6')}
                    ${field('E-mail', selected.email, 'adm-collab-email', false, 'email', 'span-6')}
                </div>
                <div class="proto-grid three">
                    ${field('CPF', selected.document, 'adm-collab-document', false, 'text', 'span-4')}
                    ${field('Telefone', selected.phone, 'adm-collab-phone', false, 'text', 'span-4')}
                    ${selectField('Status', selected.status, 'adm-collab-status', ['Ativo', 'Em analise', 'Bloqueado'], 'span-4')}
                </div>
                <div class="proto-grid three">
                    ${field('Cargo', selected.role, 'adm-collab-role', false, 'text', 'span-4')}
                    ${selectField('Departamento', selected.department, 'adm-collab-department', ['Administrativo', 'Estoque', 'Fiscal', 'Financeiro', 'Comercial'], 'span-4')}
                    ${selectField('Perfil', selected.profile, 'adm-collab-profile', ['Operador', 'Conferencia', 'Supervisor', 'Gestor'], 'span-4')}
                </div>
                <div class="proto-grid">
                    ${field('Grupo de acesso', selected.accessGroup, 'adm-collab-access-group', false, 'text', 'span-6')}
                    ${field('Ultimo acesso', selected.lastAccess, 'adm-collab-last-access', true, 'text', 'span-6')}
                </div>
                <section class="proto-panel" style="margin-top:20px">
                    <div class="proto-panel-title">${renderIcon('admin_panel_settings')} Permissoes</div>
                    <div class="proto-checks" style="margin-top:20px">
                        ${renderCollaboratorPermissionChecks(selected)}
                    </div>
                </section>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('fact_check')} Auditoria e status</div>
                    <span class="proto-micro">${escapeHtml(selected.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('verified_user', 'Usuario', `Login ${selected.user} vinculado ao colaborador.`, selected.status)}
                    ${flowStep('admin_panel_settings', 'Perfil de acesso', `${selected.profile} - ${selected.accessGroup}`, selected.profile === 'Gestor' ? 'Atencao' : 'Ativo')}
                    ${flowStep('history', 'Auditoria', selected.audit, 'Registrado')}
                </div>
                <div class="proto-field" style="margin-top:20px">
                    <label for="adm-collab-audit">Observacao de auditoria</label>
                    <textarea id="adm-collab-audit">${escapeHtml(selected.audit)}</textarea>
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    ${selected.permissions.map(permission => `<span class="proto-chip">${renderIcon('check_circle')} ${escapeHtml(permission)}</span>`).join('')}
                </div>
            </section>
        </div>
    `;
}

function renderCollaboratorPermissionChecks(collaborator) {
    const permissions = ['Cadastros', 'Estoque', 'Compras', 'Vendas', 'Financeiro', 'Fiscal', 'Relatorios', 'Configuracoes'];
    return permissions.map(permission => `
        <label class="proto-check">
            <input type="checkbox" data-collab-permission="${escapeHtml(permission)}" ${collaborator.permissions.includes(permission) ? 'checked' : ''}>
            ${escapeHtml(permission)}
        </label>
    `).join('');
}

function renderProductFormScreen(state) {
    const selected = getSelectedProduct(state);
    const isNew = selected.status === 'Em analise' && selected.name.includes('NOVO PRODUTO');

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'edit_note',
        title: isNew ? 'Cadastrar Produto' : `Editar Produto #${selected.id}`,
        subtitle: 'Formulario completo do cadastro de produto. Revise os dados antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-product-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn" data-action="duplicate-product">${renderIcon('content_copy')} Duplicar</button>
            <button class="proto-btn danger" data-action="block-product">${renderIcon('block')} Bloquear</button>
            <button class="proto-btn primary" data-action="save-product">${renderIcon('save')} Gravar produto</button>
        `
    })}
        <div class="admin-product-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('inventory_2')} ${escapeHtml(selected.name)}</div>
                    ${renderBadge(selected.status)}
                </div>
                ${renderProductTabs(state, selected)}
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('fact_check')} Regras de edicao</div>
                    <span class="proto-micro">${escapeHtml(selected.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('lock_open', 'Campos liberados', 'Use esta tela apenas para manutencao ou criacao do cadastro.', 'Ativo')}
                    ${flowStep('receipt_long', 'Fiscal e comercial', 'NCM, CFOP, origem, preco e unidade impactam venda, compra e emissao fiscal.', 'Atencao')}
                    ${flowStep('history', 'Auditoria', 'No sistema real, salvar deve registrar usuario, data e justificativa.', 'Pendente')}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    ${selected.flags.map(flag => `<span class="proto-chip">${renderIcon('check_circle')} ${escapeHtml(flag)}</span>`).join('')}
                </div>
            </section>
        </div>
    `;
}

function renderClientFormScreen(state) {
    const selected = getSelectedClient(state);
    const isNew = selected.status === 'Em analise' && selected.name.includes('NOVO CLIENTE');
    const creditUsage = selected.creditLimit ? selected.usedCredit / selected.creditLimit * 100 : 0;

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'group_add',
        title: isNew ? 'Cadastrar Cliente' : `Editar Cliente ${selected.code}`,
        subtitle: 'Ficha comercial do cliente. Revise dados cadastrais, contato e credito antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-client-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn danger" data-action="block-client">${renderIcon('block')} ${selected.status === 'Bloqueado' ? 'Liberar' : 'Bloquear'}</button>
            <button class="proto-btn primary" data-action="save-client">${renderIcon('save')} Gravar cliente</button>
        `
    })}
        <div class="admin-client-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('badge')} ${escapeHtml(selected.tradeName)}</div>
                    ${renderBadge(selected.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo', selected.code, 'adm-client-code', true, 'text', 'span-3')}
                    ${selectField('Tipo pessoa', selected.type, 'adm-client-type', ['Pessoa Juridica', 'Pessoa Fisica', 'Produtor Rural'], 'span-3')}
                    ${field('Documento', selected.document, 'adm-client-document', false, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Razao social', selected.name, 'adm-client-name', false, 'text', 'span-6')}
                    ${field('Nome fantasia', selected.tradeName, 'adm-client-trade', false, 'text', 'span-6')}
                </div>
                <div class="proto-grid four">
                    ${selectField('Segmento', selected.segment, 'adm-client-segment', ['Distribuidor', 'Varejo', 'Açougue', 'Food service', 'Atacado'], 'span-3')}
                    ${field('Cidade', selected.city, 'adm-client-city', false, 'text', 'span-3')}
                    ${field('UF', selected.state, 'adm-client-state', false, 'text', 'span-2')}
                    ${field('Vendedor', selected.salesperson, 'adm-client-salesperson', false, 'text', 'span-4')}
                </div>
                <div class="proto-grid three">
                    ${field('Contato principal', selected.contactName, 'adm-client-contact', false, 'text', 'span-4')}
                    ${field('Telefone', selected.phone, 'adm-client-phone', false, 'text', 'span-4')}
                    ${field('E-mail', selected.email, 'adm-client-email', false, 'email', 'span-4')}
                </div>
                <div class="proto-grid four">
                    ${selectField('Prazo pagamento', selected.paymentTerm, 'adm-client-payment', ['A vista', '7 dias', '14 dias', '21 dias', '28 dias', '30 dias'], 'span-3')}
                    ${selectField('Tabela de preco', selected.priceTable, 'adm-client-table', ['Atacado A', 'Atacado B', 'Varejo A', 'Varejo B', 'Food Service'], 'span-3')}
                    ${field('Limite credito', selected.creditLimit, 'adm-client-credit', false, 'number', 'span-3')}
                    ${field('Credito utilizado', selected.usedCredit, 'adm-client-used', false, 'number', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Valor vencido', selected.overdue, 'adm-client-overdue', false, 'number', 'span-3')}
                    ${field('Ultima atualizacao', selected.updated, 'adm-client-updated', true, 'text', 'span-3')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('verified_user')} Regras comerciais</div>
                    <span class="proto-micro">${escapeHtml(selected.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('credit_score', 'Credito', `${pct(creditUsage)} do limite utilizado.`, selected.overdue > 0 ? 'Atencao' : 'Ativo')}
                    ${flowStep('sell', 'Tabela de preco', `${selected.priceTable} aplicada aos pedidos.`, 'Ativo')}
                    ${flowStep('receipt_long', 'Faturamento', 'Documento e contato financeiro obrigatorios para emissao.', selected.document ? 'Liberado' : 'Pendente')}
                    ${flowStep('block', 'Bloqueio', selected.status === 'Bloqueado' ? 'Cliente bloqueado para novos pedidos.' : 'Cliente liberado para pedidos.', selected.status)}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    ${selected.flags.map(flag => `<span class="proto-chip">${renderIcon('check_circle')} ${escapeHtml(flag)}</span>`).join('')}
                </div>
            </section>
        </div>
    `;
}

function renderSupplierFormScreen(state) {
    const selected = getSelectedSupplier(state);
    const isNew = selected.status === 'Em analise' && selected.name.includes('NOVO FORNECEDOR');
    const riskStatus = selected.risk === 'Alto' ? 'Atencao' : 'Ativo';

    return `
        ${cadastroStyles()}
        ${pageHead({
        icon: 'local_shipping',
        title: isNew ? 'Cadastrar Fornecedor' : `Editar Fornecedor ${selected.code}`,
        subtitle: 'Ficha de compra do fornecedor. Revise dados fiscais, categoria, prazos e regras antes de gravar.',
        actions: `
            <button class="proto-btn" data-action="cancel-supplier-edit">${renderIcon('arrow_back')} Voltar para lista</button>
            <button class="proto-btn danger" data-action="block-supplier">${renderIcon('block')} ${selected.status === 'Bloqueado' ? 'Liberar' : 'Bloquear'}</button>
            <button class="proto-btn primary" data-action="save-supplier">${renderIcon('save')} Gravar fornecedor</button>
        `
    })}
        <div class="admin-supplier-form-layout">
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('business_center')} ${escapeHtml(selected.name)}</div>
                    ${renderBadge(selected.status)}
                </div>
                <div class="proto-grid three">
                    ${field('Codigo', selected.code, 'adm-supplier-code', true, 'text', 'span-3')}
                    ${field('CNPJ / CPF', selected.document, 'adm-supplier-document', false, 'text', 'span-3')}
                    ${field('Inscricao estadual', selected.stateRegistration, 'adm-supplier-ie', false, 'text', 'span-3')}
                </div>
                <div class="proto-grid">
                    ${field('Razao social', selected.name, 'adm-supplier-name', false, 'text', 'span-6')}
                    ${selectField('Categoria compra', selected.category, 'adm-supplier-category', ['Insumos', 'Manutencao', 'Higienizacao', 'Logistica', 'Servicos', 'Materia prima'], 'span-6')}
                </div>
                <div class="proto-grid four">
                    ${field('Cidade', selected.city, 'adm-supplier-city', false, 'text', 'span-4')}
                    ${field('UF', selected.state, 'adm-supplier-state', false, 'text', 'span-2')}
                    ${selectField('Risco fornecedor', selected.risk, 'adm-supplier-risk', ['Baixo', 'Medio', 'Alto'], 'span-3')}
                    ${field('Ultima compra', selected.lastPurchase, 'adm-supplier-last', false, 'text', 'span-3')}
                </div>
                <div class="proto-grid three">
                    ${field('Contato compras', selected.contact, 'adm-supplier-contact', false, 'text', 'span-4')}
                    ${field('Telefone', selected.phone, 'adm-supplier-phone', false, 'text', 'span-4')}
                    ${field('E-mail', selected.email, 'adm-supplier-email', false, 'email', 'span-4')}
                </div>
                <div class="proto-grid four">
                    ${selectField('Prazo pagamento', selected.paymentTerm, 'adm-supplier-payment', ['A vista', '7 dias', '14 dias', '21 dias', '28 dias', '30 dias'], 'span-3')}
                    ${selectField('Prazo entrega', selected.deliveryTerm, 'adm-supplier-delivery', ['1 dia', '2 dias', '3 dias', '5 dias', '7 dias', '15 dias'], 'span-3')}
                    ${field('Pedido minimo', selected.minOrder, 'adm-supplier-min-order', false, 'number', 'span-3')}
                    ${field('Ultima atualizacao', selected.updated, 'adm-supplier-updated', true, 'text', 'span-3')}
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-head">
                    <div class="proto-panel-title">${renderIcon('rule')} Regras de compra</div>
                    <span class="proto-micro">${escapeHtml(selected.updated)}</span>
                </div>
                <div class="proto-flow">
                    ${flowStep('receipt_long', 'Fiscal', 'Documento, inscricao estadual e categoria precisam estar validados para entrada de nota.', selected.document ? 'Ativo' : 'Pendente')}
                    ${flowStep('shopping_cart', 'Compra', `Pedido minimo de ${fmtMoney(selected.minOrder)} para novas OCs.`, selected.minOrder > 0 ? 'Ativo' : 'Atencao')}
                    ${flowStep('schedule', 'Prazo', `Pagamento em ${selected.paymentTerm} e entrega prevista em ${selected.deliveryTerm}.`, 'Liberado')}
                    ${flowStep('health_and_safety', 'Risco', `Classificacao atual: ${selected.risk}.`, riskStatus)}
                    ${flowStep('block', 'Status', selected.status === 'Bloqueado' ? 'Fornecedor bloqueado para novas compras.' : 'Fornecedor liberado para cotacao e compra.', selected.status)}
                </div>
                <div class="proto-chip-row" style="margin-top:20px">
                    ${selected.flags.map(flag => `<span class="proto-chip">${renderIcon('check_circle')} ${escapeHtml(flag)}</span>`).join('')}
                </div>
            </section>
        </div>
    `;
}

function renderProductReadonly(product) {
    const available = product.stock - product.reserved;
    const commercialRows = [
        ['Codigo', `#${product.id}`],
        ['Codigo auxiliar', product.aux],
        ['Tipo', product.type],
        ['Grupo', `${product.group} / ${product.subgroup}`],
        ['Unidade', product.unit],
        ['Ultima revisao', product.updated]
    ];
    const fiscalRows = [
        ['Descricao oficial', product.official],
        ['Origem', product.origin],
        ['NCM', product.ncm],
        ['CFOP padrao', product.cfop],
        ['Preco base', fmtMoney(product.price)],
        ['Margem alvo', pct(product.margin)]
    ];

    return `
        <div class="proto-split">
            <section>
                <div class="proto-panel-title">${renderIcon('manage_search')} Consulta cadastral</div>
                <div class="proto-table-wrap" style="margin-top:20px">
                    <table class="proto-table">
                        <tbody>
                            ${commercialRows.map(([label, value]) => `
                                <tr>
                                    <th>${escapeHtml(label)}</th>
                                    <td class="strong">${escapeHtml(value)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
            <section>
                <div class="proto-panel-title">${renderIcon('receipt_long')} Fiscal e comercial</div>
                <div class="proto-table-wrap" style="margin-top:20px">
                    <table class="proto-table">
                        <tbody>
                            ${fiscalRows.map(([label, value]) => `
                                <tr>
                                    <th>${escapeHtml(label)}</th>
                                    <td class="strong">${escapeHtml(value)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
        <div class="proto-grid three" style="margin-top:20px">
            ${renderKpi({ label: 'Disponivel', value: `${fmtNumber(available)} ${product.unit}`, detail: product.location, icon: available < product.min ? 'warning' : 'warehouse', tone: available < product.min ? 'warn' : 'ok' })}
            ${renderKpi({ label: 'Reservado', value: fmtNumber(product.reserved), detail: 'pedidos e operacoes', icon: 'event_busy' })}
            ${renderKpi({ label: 'Estoque minimo', value: fmtNumber(product.min), detail: 'politica de reposicao', icon: 'low_priority' })}
        </div>
        <div class="proto-chip-row" style="margin-top:20px">
            <button class="proto-btn primary" data-action="edit-product">${renderIcon('edit')} Editar ficha</button>
            <button class="proto-btn" data-action="duplicate-product">${renderIcon('content_copy')} Duplicar como base</button>
        </div>
    `;
}

function renderProductTabs(state, product) {
    const tabContent = {
        principal: renderProductPrincipal,
        especificacoes: renderProductEspecificacoes,
        referencias: renderProductReferencias,
        fiscal: renderProductFiscal,
        risco: renderProductRisco,
        estoque: renderProductEstoque
    };
    const renderTab = tabContent[state.activeTab] || renderProductPrincipal;

    return `
        <div class="proto-tabs">
            ${tabs.map(tab => `
                <button class="proto-tab ${state.activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">
                    ${escapeHtml(tab.label)}
                </button>
            `).join('')}
        </div>
        ${renderTab(product)}
    `;
}

function renderProductPrincipal(product) {
    return `
        <div class="proto-grid three">
            ${field('Codigo', product.id, 'adm-prod-id', true, 'text', 'span-2')}
            ${field('Codigo auxiliar', product.aux, 'adm-prod-aux', false, 'text', 'span-3')}
            ${field('Data atualizacao', product.updated, 'adm-prod-updated', true, 'text', 'span-3')}
        </div>
        <div class="proto-grid">
            ${field('Descricao interna', product.name, 'adm-prod-name', false, 'text', 'span-6')}
            ${field('Descricao oficial', product.official, 'adm-prod-official', false, 'text', 'span-6')}
        </div>
        <div class="proto-grid three">
            ${selectField('Tipo', product.type, 'adm-prod-type', ['Revenda', 'Consumo', 'Materia Prima', 'Produto Acabado', 'Servicos'], 'span-4')}
            ${field('Grupo', product.group, 'adm-prod-group', false, 'text', 'span-4')}
            ${field('Subgrupo', product.subgroup, 'adm-prod-subgroup', false, 'text', 'span-4')}
        </div>
        <div class="proto-grid three">
            ${field('Unidade venda', product.unit, 'adm-prod-unit', false, 'text', 'span-2')}
            ${field('Preco base', product.price, 'adm-prod-price', false, 'number', 'span-3')}
            ${field('Margem alvo (%)', product.margin, 'adm-prod-margin', false, 'number', 'span-3')}
        </div>
    `;
}

function renderProductEspecificacoes(product) {
    const specs = [
        ['01', 'Caracteristica do produto', product.group === 'CARNES' ? 'Corte resfriado com controle de lote, temperatura e validade.' : 'Produto industrial com controle de lote e rastreio por producao.'],
        ['02', 'Descricao adicional', product.official],
        ['03', 'Observacao operacional', product.type === 'Consumo' ? 'Usado em ordens de producao e baixado por consumo interno.' : 'Validar unidade, origem e saldo antes de faturar.']
    ];

    return `
        <div class="proto-grid">
            <div class="proto-field">
                <label>Caracteristicas do produto</label>
                <textarea>${escapeHtml(product.group === 'CARNES' ? 'Produto perecivel, exige lote, temperatura e validade na expedicao.' : 'Cadastro parametrizado para venda, fiscal e operacao de estoque.')}</textarea>
            </div>
            <div class="proto-field">
                <label>Descricao adicional</label>
                <textarea>${escapeHtml(product.official)}. Campo pensado para observacoes comerciais, tecnicas ou de etiqueta.</textarea>
            </div>
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('list_alt')} Dados tecnicos</div>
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

function renderProductReferencias(product) {
    const references = [
        { id: '01', brand: product.group === 'CARNES' ? 'SISTEC BEEF' : 'SISTEC', ref: product.aux, obs: 'Referencia principal para venda e consulta.' },
        { id: '02', brand: 'CLIENTE', ref: `CLI-${product.id}`, obs: 'Codigo alternativo usado por grandes contas.' },
        { id: '03', brand: 'FORNECEDOR', ref: `FOR-${product.id}`, obs: 'Referencia herdada de compra/entrada.' }
    ];

    return `
        <div class="proto-panel">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('tag')} Referencias comerciais</div>
                <button class="proto-btn" data-action="add-reference">${renderIcon('add')} Nova referencia</button>
            </div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>ID Marca</th><th>Marca</th><th>Referencia</th><th>Descricao / Observacao</th><th></th></tr></thead>
                    <tbody>
                        ${references.map(ref => `
                            <tr>
                                <td class="strong">${escapeHtml(ref.id)}</td>
                                <td>${escapeHtml(ref.brand)}</td>
                                <td>${escapeHtml(ref.ref)}</td>
                                <td>${escapeHtml(ref.obs)}</td>
                                <td class="right"><button class="proto-btn" data-action="edit-reference">${renderIcon('edit')} Editar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        <div class="proto-grid" style="margin-top:20px">
            ${field('Codigo de barras', product.id === 512 ? '7893000810010' : `7893000${product.id}`, 'adm-prod-barcode')}
            ${field('Referencia anterior', `LEG-${product.id}`, 'adm-prod-old-ref')}
        </div>
    `;
}

function renderProductFiscal(product) {
    return `
        <div class="proto-grid three">
            ${field('Origem', product.origin, 'adm-prod-origin')}
            ${field('NCM', product.ncm, 'adm-prod-ncm')}
            ${field('CFOP padrao', product.cfop, 'adm-prod-cfop')}
        </div>
        <div class="proto-grid three">
            ${selectField('Regime tributario', 'Lucro Real', 'adm-prod-tax', ['Simples Nacional', 'Lucro Presumido', 'Lucro Real'])}
            ${selectField('Integracao fiscal', 'NFe / NFC-e', 'adm-prod-doc', ['NFe', 'NFC-e', 'NFe / NFC-e', 'Sem documento fiscal'])}
            ${field('Codigo venda TF', `TF-${product.id}`, 'adm-prod-tf')}
        </div>
        <div class="proto-grid four" style="margin-top:20px">
            ${field('Funrural P. Fisica', '1.50', 'adm-prod-fun-pf', false, 'number')}
            ${field('Senar P. Fisica', '0.20', 'adm-prod-senar-pf', false, 'number')}
            ${field('Funrural P. Juridica', '1.20', 'adm-prod-fun-pj', false, 'number')}
            ${field('Senar P. Juridica', '0.10', 'adm-prod-senar-pj', false, 'number')}
        </div>
        <div class="proto-grid three" style="margin-top:20px">
            ${field('% Marketing', product.margin ? '2.00' : '0.00', 'adm-prod-marketing', false, 'number')}
            ${field('Comissao Criador', '0.80', 'adm-prod-creator-fee', false, 'number')}
            ${field('Comissao Fabricante', '1.20', 'adm-prod-maker-fee', false, 'number')}
        </div>
        <div class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-title">${renderIcon('rule')} Regras aplicadas</div>
            <div class="proto-flow">
                ${flowStep('sell', 'Tabela de preco', 'Usa preco base quando nao houver acordo comercial.', 'Ativo')}
                ${flowStep('receipt_long', 'Fiscal', 'Valida NCM, CFOP, origem e unidade antes de faturar.', 'Ativo')}
                ${flowStep('lock', 'Bloqueio', 'Produto bloqueado impede venda, compra e ordem de producao.', product.status === 'Ativo' ? 'Liberado' : 'Bloqueado')}
            </div>
        </div>
    `;
}

function renderProductRisco(product) {
    return `
        <div class="proto-grid four">
            ${field('Classe risco', product.group === 'CARNES' ? 'PERECIVEL' : 'BAIXO', 'adm-prod-risk-class')}
            ${field('N. de risco', product.group === 'INSUMOS' ? '90' : '', 'adm-prod-risk-no')}
            ${field('N. ONU', product.group === 'INSUMOS' ? '0000' : '', 'adm-prod-onu')}
            ${field('Colecao', product.group === 'CARNES' ? 'BOVINOS 2026' : 'PADRAO', 'adm-prod-collection')}
        </div>
        <div class="proto-grid three" style="margin-top:20px">
            ${field('Altura cm', '18', 'adm-prod-height', false, 'number')}
            ${field('Largura cm', '32', 'adm-prod-width', false, 'number')}
            ${field('Comprimento cm', '48', 'adm-prod-length', false, 'number')}
        </div>
        <div class="proto-grid" style="margin-top:20px">
            ${field('Mercado exportacao', product.group === 'CARNES' ? 'Mercosul / habilitacao pendente' : 'Nao aplicavel', 'adm-prod-export-market')}
            ${field('Entrada estoque PCP', product.type === 'Produto Acabado' ? 'Automatico por OP' : 'Manual por entrada fiscal', 'adm-prod-pcp-entry')}
        </div>
        <section class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-title">${renderIcon('toggle_on')} Marcadores operacionais</div>
            <div class="proto-checks">
                ${['Exportacao', 'Produto TF', 'Emite certificado sanitario', 'Exige qtde pecas pedido', 'Carga balanca', 'Situacoes de risco', 'Retorna couro', 'Retorno de animais', 'Controla lote industria'].map((flag, index) => `
                    <label class="proto-check"><input type="checkbox" ${index < 3 || product.flags.includes('Controla Lote') ? 'checked' : ''}>${escapeHtml(flag)}</label>
                `).join('')}
            </div>
        </section>
        <div class="proto-field" style="margin-top:20px">
            <label>Observacoes gerais</label>
            <textarea>${escapeHtml(product.name)} revisado para o novo fluxo. Campos antigos foram mantidos como metadados, mas agrupados por decisao operacional.</textarea>
        </div>
    `;
}

function renderProductEstoque(product) {
    const available = product.stock - product.reserved;
    const level = product.max ? Math.min(100, available / product.max * 100) : 0;
    return `
        <div class="proto-grid four">
            ${field('Local estoque', product.location, 'adm-prod-location')}
            ${field('Estoque atual', product.stock, 'adm-prod-stock', false, 'number')}
            ${field('Reservado', product.reserved, 'adm-prod-reserved', false, 'number')}
            ${field('Estoque minimo', product.min, 'adm-prod-min', false, 'number')}
        </div>
        <div class="proto-panel" style="margin-top:20px">
            <div class="proto-panel-head">
                <div class="proto-panel-title">${renderIcon('warehouse')} Disponibilidade</div>
                <strong>${fmtNumber(available)} ${escapeHtml(product.unit)}</strong>
            </div>
            <div class="proto-progress" style="--progress:${level}%"><span></span></div>
            <div class="proto-chip-row" style="margin-top:20px">
                <span class="proto-chip">${renderIcon('inventory')} Maximo ${fmtNumber(product.max)}</span>
                <span class="proto-chip">${renderIcon('event_busy')} Reserva ${fmtNumber(product.reserved)}</span>
                <span class="proto-chip">${renderIcon(available < product.min ? 'warning' : 'check_circle')} ${available < product.min ? 'Comprar ou produzir' : 'Saldo saudavel'}</span>
            </div>
        </div>
    `;
}

function renderProductRegras(product) {
    const flags = ['Ativo', 'Controla Lote', 'Pesagem PDV', 'Integrar fiscal', 'Integra Industria', 'Integra Ploomes', 'Nao vender', 'Produto interno', 'Ratear', 'Controlar quantidade'];
    return `
        <div class="proto-checks">
            ${flags.map(flag => `
                <label class="proto-check">
                    <input type="checkbox" ${product.flags.includes(flag) ? 'checked' : ''}>
                    ${escapeHtml(flag)}
                </label>
            `).join('')}
        </div>
        <div class="proto-grid" style="margin-top:20px">
            <div class="proto-field">
                <label>Observacoes comerciais</label>
                <textarea id="adm-prod-notes">Produto validado para operacao comercial e fiscal do prototipo.</textarea>
            </div>
            <div class="proto-field">
                <label>Mensagem operacional</label>
                <textarea>Conferir lote e unidade de medida antes de faturar.</textarea>
            </div>
        </div>
    `;
}

function renderEstoque(state) {
    const rows = filteredProducts(state);
    const inventoryValue = state.products.reduce((sum, product) => sum + product.stock * product.price, 0);

    return `
        ${pageHead({
        icon: 'warehouse',
        title: 'Estoque e Disponibilidade',
        subtitle: 'Visao operacional de saldo, reservas e pontos de reposicao.',
        actions: `
            <button class="proto-btn" data-action="simulate-reserve">${renderIcon('event_available')} Reservar lote</button>
            <button class="proto-btn primary" data-action="simulate-adjust">${renderIcon('tune')} Ajuste rapido</button>
        `
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Valor em estoque', value: fmtMoney(inventoryValue), detail: 'base cadastro atual', icon: 'payments' })}
            ${renderKpi({ label: 'Itens monitorados', value: `${state.products.length}`, detail: 'saldo e minimo', icon: 'inventory' })}
            ${renderKpi({ label: 'Reservas abertas', value: fmtNumber(sum(state.products.map(p => p.reserved))), detail: 'ligadas a pedidos', icon: 'event_busy', tone: 'warn' })}
            ${renderKpi({ label: 'Giro medio', value: '8,6 dias', detail: 'simulado', icon: 'cycle', tone: 'ok' })}
        </div>
        <div class="proto-split">
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('inventory_2')} Saldos por produto</div>
                <div class="proto-table-wrap">
                    <table class="proto-table">
                        <thead><tr><th>Produto</th><th>Local</th><th class="right">Saldo</th><th class="right">Reservado</th><th>Status</th></tr></thead>
                        <tbody>
                            ${rows.map(product => {
        const available = product.stock - product.reserved;
        const status = product.stock === 0 ? 'Servico' : available < product.min ? 'Atencao' : 'Liberado';
        return `
                                    <tr>
                                        <td class="strong">${escapeHtml(product.name)}</td>
                                        <td>${escapeHtml(product.location)}</td>
                                        <td class="right">${fmtNumber(available)} ${escapeHtml(product.unit)}</td>
                                        <td class="right">${fmtNumber(product.reserved)}</td>
                                        <td>${renderBadge(status)}</td>
                                    </tr>
                                `;
    }).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
            <section class="proto-panel">
                <div class="proto-panel-title">${renderIcon('history')} Movimentos recentes</div>
                <div class="proto-timeline">
                    ${stockMovements.map(move => `
                        <div class="proto-timeline-item">
                            <div class="proto-time">${escapeHtml(move.date)}</div>
                            <div class="proto-time-body">
                                <strong>${escapeHtml(move.type)} - ${fmtNumber(move.qty)} un.</strong>
                                <span>${escapeHtml(move.product)} por ${escapeHtml(move.user)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        </div>
    `;
}

function renderCompras() {
    return `
        ${pageHead({
        icon: 'local_mall',
        title: 'Compras',
        subtitle: 'Pedidos de compra com aprovacao, previsao de entrega e impacto no estoque.',
        actions: `<button class="proto-btn primary" data-action="new-purchase">${renderIcon('add_shopping_cart')} Nova compra</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Em aberto', value: `${purchaseOrders.length}`, detail: 'pedidos de compra', icon: 'shopping_bag', tone: 'warn' })}
            ${renderKpi({ label: 'Valor previsto', value: fmtMoney(sum(purchaseOrders.map(order => order.value))), detail: 'proximos 7 dias', icon: 'request_quote' })}
            ${renderKpi({ label: 'Aprovadas', value: '1', detail: 'liberadas para receber', icon: 'task_alt', tone: 'ok' })}
            ${renderKpi({ label: 'Lead time medio', value: '3,2 dias', detail: 'mock fornecedores', icon: 'schedule' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-title">${renderIcon('assignment')} Pedidos recentes</div>
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>Pedido</th><th>Fornecedor</th><th>Categoria</th><th>Entrega</th><th class="right">Valor</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        ${purchaseOrders.map(order => `
                            <tr>
                                <td class="strong">${escapeHtml(order.id)}</td>
                                <td>${escapeHtml(order.supplier)}</td>
                                <td>${escapeHtml(order.category)}</td>
                                <td>${escapeHtml(order.due)}</td>
                                <td class="right">${fmtMoney(order.value)}</td>
                                <td>${renderBadge(order.status)}</td>
                                <td class="right"><button class="proto-btn" data-action="approve-purchase">${renderIcon('done')} Aprovar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderVendas() {
    return `
        ${pageHead({
        icon: 'shopping_cart',
        title: 'Vendas e Faturamento',
        subtitle: 'Pedidos comerciais com separacao, bloqueio e liberacao fiscal simulados.',
        actions: `<button class="proto-btn primary" data-action="new-sale">${renderIcon('add')} Novo pedido</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Carteira do dia', value: fmtMoney(sum(salesOrders.map(order => order.value))), detail: 'pedidos abertos', icon: 'point_of_sale' })}
            ${renderKpi({ label: 'Bloqueados', value: '1', detail: 'credito/regra fiscal', icon: 'lock', tone: 'danger' })}
            ${renderKpi({ label: 'Margem media', value: pct(avg(salesOrders.map(order => order.margin))), detail: 'pedidos filtrados', icon: 'percent', tone: 'ok' })}
            ${renderKpi({ label: 'SLA separacao', value: '42 min', detail: 'estimado', icon: 'timer' })}
        </div>
        <div class="proto-grid three">
            ${['Separacao', 'Faturamento', 'Bloqueado'].map(status => `
                <section class="proto-panel">
                    <div class="proto-panel-title">${renderIcon(status === 'Bloqueado' ? 'lock' : 'receipt_long')} ${escapeHtml(status)}</div>
                    <div class="proto-list">
                        ${salesOrders.filter(order => order.status === status).map(order => `
                            <button class="proto-list-item" data-action="sale-detail">
                                <span class="proto-list-top"><span class="proto-list-name">${escapeHtml(order.customer)}</span>${renderBadge(order.status)}</span>
                                <span class="proto-list-meta">${escapeHtml(order.id)} - ${escapeHtml(order.channel)} - ${fmtMoney(order.value)}</span>
                                <span class="proto-chip-row"><span class="proto-chip">${renderIcon('percent')} margem ${pct(order.margin)}</span></span>
                            </button>
                        `).join('') || renderEmpty('Sem pedidos nesta etapa', 'inbox')}
                    </div>
                </section>
            `).join('')}
        </div>
    `;
}

function renderFinanceiro() {
    return `
        ${pageHead({
        icon: 'account_balance_wallet',
        title: 'Resumo Financeiro',
        subtitle: 'Recorte administrativo para apoiar vendas, compras e bloqueios.',
        actions: `<button class="proto-btn" data-action="export-report">${renderIcon('download')} Exportar</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Receber hoje', value: fmtMoney(38940), detail: '12 titulos', icon: 'price_check', tone: 'ok' })}
            ${renderKpi({ label: 'Pagar hoje', value: fmtMoney(14520), detail: '5 titulos', icon: 'payments', tone: 'warn' })}
            ${renderKpi({ label: 'Credito bloqueado', value: fmtMoney(7240), detail: '1 cliente', icon: 'lock', tone: 'danger' })}
            ${renderKpi({ label: 'Fluxo 7 dias', value: fmtMoney(84620), detail: 'saldo projetado', icon: 'monitoring' })}
        </div>
        <section class="proto-panel">
            <div class="proto-panel-title">${renderIcon('route')} Fluxo administrativo</div>
            <div class="proto-flow">
                ${flowStep('shopping_cart', 'Pedido comercial', 'Gera reserva e pre-validacao de limite.', 'Ativo')}
                ${flowStep('account_balance_wallet', 'Credito', 'Bloqueia cliente com pendencia ou limite excedido.', 'Atencao')}
                ${flowStep('receipt_long', 'Faturamento', 'Libera nota quando pedido, estoque e financeiro fecham.', 'Pendente')}
            </div>
        </section>
    `;
}

function renderFiscal() {
    return `
        ${pageHead({
        icon: 'receipt_long',
        title: 'Fiscal',
        subtitle: 'Fila simulada de documentos, rejeicoes e autorizacoes.',
        actions: `<button class="proto-btn primary" data-action="reprocess-fiscal">${renderIcon('sync')} Reprocessar pendentes</button>`
    })}
        <div class="proto-kpis">
            ${renderKpi({ label: 'Autorizadas', value: '1', detail: 'ultimas 2h', icon: 'verified', tone: 'ok' })}
            ${renderKpi({ label: 'Pendentes', value: '1', detail: 'aguardando envio', icon: 'schedule', tone: 'warn' })}
            ${renderKpi({ label: 'Rejeicoes', value: '1', detail: 'corrigir cadastro', icon: 'report', tone: 'danger' })}
            ${renderKpi({ label: 'Tempo medio', value: '14 s', detail: 'autorizacao mock', icon: 'bolt' })}
        </div>
        <section class="proto-panel">
            <div class="proto-table-wrap">
                <table class="proto-table">
                    <thead><tr><th>Documento</th><th>Parceiro</th><th>Emissao</th><th class="right">Valor</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                        ${fiscalDocs.map(doc => `
                            <tr>
                                <td class="strong">${escapeHtml(doc.doc)}</td>
                                <td>${escapeHtml(doc.partner)}</td>
                                <td>${escapeHtml(doc.issue)}</td>
                                <td class="right">${fmtMoney(doc.value)}</td>
                                <td>${renderBadge(doc.status)}</td>
                                <td class="right"><button class="proto-btn" data-action="fiscal-detail">${renderIcon('manage_search')} Conferir</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}

function renderRelatorios() {
    const reports = [
        ['Curva ABC de Produtos', 'Margem, giro e ruptura por familia.', 'bar_chart'],
        ['Carteira de Pedidos', 'Separacao, faturamento e bloqueios.', 'table_chart'],
        ['Fiscal x Cadastro', 'Pendencias de NCM, CFOP e origem.', 'rule'],
        ['Estoque Projetado', 'Saldo, reservas e necessidade de compra.', 'query_stats']
    ];

    return `
        ${pageHead({
        icon: 'bar_chart',
        title: 'Relatorios',
        subtitle: 'Saidas executivas para demonstrar valor sem precisar de backend real.',
        actions: `<button class="proto-btn" data-action="export-report">${renderIcon('download')} Gerar pacote</button>`
    })}
        <div class="proto-card-grid">
            ${reports.map(([title, detail, icon]) => `
                <button class="proto-list-item" data-action="open-report">
                    <span class="proto-list-top">
                        <span class="proto-list-name">${renderIcon(icon)} ${escapeHtml(title)}</span>
                        ${renderBadge('Mock')}
                    </span>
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
        title: 'Configuracoes',
        subtitle: 'Parametros do prototipo para demonstrar regras do administrativo.',
        actions: `<button class="proto-btn primary" data-action="save-settings">${renderIcon('save')} Salvar preferencias</button>`
    })}
        <section class="proto-panel">
            <div class="proto-checks">
                ${['Validar estoque antes de vender', 'Exigir NCM no faturamento', 'Bloquear cliente inadimplente', 'Sugerir compra no estoque minimo', 'Integrar produto com industria', 'Mostrar assistente IA no modulo'].map((setting, index) => `
                    <label class="proto-check"><input type="checkbox" ${index !== 5 ? 'checked' : ''}>${escapeHtml(setting)}</label>
                `).join('')}
            </div>
        </section>
    `;
}

function bindAdminContent(container, state, render) {
    container.querySelectorAll('[data-product-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedProductId = Number(item.dataset.productId);
            state.activeTab = 'principal';
            state.editingProduct = false;
            render();
        });
    });

    container.querySelectorAll('[data-client-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedClientId = Number(item.dataset.clientId);
            state.editingClient = false;
            render();
        });
    });

    container.querySelectorAll('[data-supplier-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedSupplierId = Number(item.dataset.supplierId);
            state.editingSupplier = false;
            render();
        });
    });

    container.querySelectorAll('[data-collaborator-id]').forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.action) return;
            state.selectedCollaboratorId = Number(item.dataset.collaboratorId);
            state.editingCollaborator = false;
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
    const product = getSelectedProduct(state);
    const client = getSelectedClient(state);
    const supplier = getSelectedSupplier(state);
    const collaborator = getSelectedCollaborator(state);
    switch (action) {
        case 'open-products-cadastro':
            state.cadastroSection = 'products';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            state.activeTab = 'principal';
            render();
            break;
        case 'open-clients-cadastro':
            state.cadastroSection = 'clients';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            state.activeTab = 'principal';
            render();
            break;
        case 'open-suppliers-cadastro':
            state.cadastroSection = 'suppliers';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            state.activeTab = 'principal';
            render();
            break;
        case 'open-collaborators-cadastro':
            state.cadastroSection = 'collaborators';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            state.activeTab = 'principal';
            render();
            break;
        case 'back-cadastro-hub':
            state.cadastroSection = 'hub';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            state.activeTab = 'principal';
            render();
            break;
        case 'edit-product':
            if (source?.dataset.productId) {
                state.selectedProductId = Number(source.dataset.productId);
            }
            state.cadastroSection = 'products';
            state.editingProduct = true;
            state.editingClient = false;
            state.editingSupplier = false;
            state.activeTab = 'principal';
            notify(`Produto #${getSelectedProduct(state).id} aberto para edicao.`);
            render();
            break;
        case 'cancel-product-edit':
            state.cadastroSection = 'products';
            state.editingProduct = false;
            notify('Edicao cancelada. Retornando para a lista de produtos.');
            render();
            break;
        case 'edit-client':
            if (source?.dataset.clientId) {
                state.selectedClientId = Number(source.dataset.clientId);
            }
            state.cadastroSection = 'clients';
            state.editingProduct = false;
            state.editingClient = true;
            state.editingSupplier = false;
            state.editingCollaborator = false;
            notify(`Cliente ${getSelectedClient(state).code} aberto para edicao.`);
            render();
            break;
        case 'cancel-client-edit':
            state.cadastroSection = 'clients';
            state.editingClient = false;
            notify('Edicao cancelada. Retornando para a lista de clientes.');
            render();
            break;
        case 'save-client':
            client.name = container.querySelector('#adm-client-name')?.value || client.name;
            client.tradeName = container.querySelector('#adm-client-trade')?.value || client.tradeName;
            client.document = container.querySelector('#adm-client-document')?.value || client.document;
            client.type = container.querySelector('#adm-client-type')?.value || client.type;
            client.segment = container.querySelector('#adm-client-segment')?.value || client.segment;
            client.city = container.querySelector('#adm-client-city')?.value || client.city;
            client.state = container.querySelector('#adm-client-state')?.value || client.state;
            client.salesperson = container.querySelector('#adm-client-salesperson')?.value || client.salesperson;
            client.contactName = container.querySelector('#adm-client-contact')?.value || client.contactName;
            client.phone = container.querySelector('#adm-client-phone')?.value || client.phone;
            client.email = container.querySelector('#adm-client-email')?.value || client.email;
            client.paymentTerm = container.querySelector('#adm-client-payment')?.value || client.paymentTerm;
            client.priceTable = container.querySelector('#adm-client-table')?.value || client.priceTable;
            client.creditLimit = Number(container.querySelector('#adm-client-credit')?.value || client.creditLimit);
            client.usedCredit = Number(container.querySelector('#adm-client-used')?.value || client.usedCredit);
            client.overdue = Number(container.querySelector('#adm-client-overdue')?.value || client.overdue);
            client.updated = '18/05/2026 15:30';
            state.cadastroSection = 'clients';
            state.editingClient = false;
            notify(`Cliente ${client.code} gravado no prototipo.`);
            render();
            break;
        case 'new-client': {
            const nextId = Math.max(...state.clients.map(item => item.id)) + 1;
            const created = {
                ...client,
                id: nextId,
                code: `CLI-${nextId}`,
                name: 'NOVO CLIENTE',
                tradeName: 'NOVO CLIENTE',
                document: '',
                segment: 'Varejo',
                city: '',
                state: 'MS',
                contactName: '',
                phone: '',
                email: '',
                creditLimit: 0,
                usedCredit: 0,
                overdue: 0,
                status: 'Em analise',
                updated: '18/05/2026 15:30',
                flags: ['Cadastro em analise', 'Credito pendente']
            };
            state.clients.unshift(created);
            state.selectedClientId = created.id;
            state.cadastroSection = 'clients';
            state.editingProduct = false;
            state.editingClient = true;
            state.editingCollaborator = false;
            notify(`Cliente ${created.code} criado para demonstracao.`);
            render();
            break;
        }
        case 'block-client':
            client.status = client.status === 'Bloqueado' ? 'Ativo' : 'Bloqueado';
            if (client.status === 'Bloqueado' && !client.flags.includes('Bloqueio financeiro')) {
                client.flags.unshift('Bloqueio financeiro');
            }
            state.cadastroSection = 'clients';
            state.editingClient = false;
            notify(`Status de ${client.tradeName} alterado para ${client.status}.`, client.status === 'Bloqueado' ? 'error' : 'success');
            render();
            break;
        case 'edit-supplier':
            if (source?.dataset.supplierId) {
                state.selectedSupplierId = Number(source.dataset.supplierId);
            }
            state.cadastroSection = 'suppliers';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = true;
            state.editingCollaborator = false;
            notify(`Fornecedor ${getSelectedSupplier(state).code} aberto para edicao.`);
            render();
            break;
        case 'cancel-supplier-edit':
            state.cadastroSection = 'suppliers';
            state.editingSupplier = false;
            notify('Edicao cancelada. Retornando para a lista de fornecedores.');
            render();
            break;
        case 'save-supplier':
            supplier.name = container.querySelector('#adm-supplier-name')?.value || supplier.name;
            supplier.document = container.querySelector('#adm-supplier-document')?.value || supplier.document;
            supplier.stateRegistration = container.querySelector('#adm-supplier-ie')?.value || supplier.stateRegistration;
            supplier.category = container.querySelector('#adm-supplier-category')?.value || supplier.category;
            supplier.city = container.querySelector('#adm-supplier-city')?.value || supplier.city;
            supplier.state = container.querySelector('#adm-supplier-state')?.value || supplier.state;
            supplier.risk = container.querySelector('#adm-supplier-risk')?.value || supplier.risk;
            supplier.lastPurchase = container.querySelector('#adm-supplier-last')?.value || supplier.lastPurchase;
            supplier.contact = container.querySelector('#adm-supplier-contact')?.value || supplier.contact;
            supplier.phone = container.querySelector('#adm-supplier-phone')?.value || supplier.phone;
            supplier.email = container.querySelector('#adm-supplier-email')?.value || supplier.email;
            supplier.paymentTerm = container.querySelector('#adm-supplier-payment')?.value || supplier.paymentTerm;
            supplier.deliveryTerm = container.querySelector('#adm-supplier-delivery')?.value || supplier.deliveryTerm;
            supplier.minOrder = Number(container.querySelector('#adm-supplier-min-order')?.value || supplier.minOrder);
            supplier.updated = '18/05/2026 15:30';
            state.cadastroSection = 'suppliers';
            state.editingSupplier = false;
            notify(`Fornecedor ${supplier.code} gravado no prototipo.`);
            render();
            break;
        case 'new-supplier': {
            const nextId = Math.max(...state.suppliers.map(item => item.id)) + 1;
            const created = {
                ...supplier,
                id: nextId,
                code: `FOR-${nextId}`,
                name: 'NOVO FORNECEDOR',
                document: '',
                stateRegistration: '',
                city: '',
                state: 'MS',
                category: 'Insumos',
                contact: '',
                email: '',
                phone: '',
                paymentTerm: '14 dias',
                deliveryTerm: '3 dias',
                minOrder: 0,
                lastPurchase: '',
                status: 'Em analise',
                risk: 'Medio',
                updated: '18/05/2026 15:30',
                flags: ['Cadastro em analise', 'Documentacao pendente']
            };
            state.suppliers.unshift(created);
            state.selectedSupplierId = created.id;
            state.cadastroSection = 'suppliers';
            state.editingProduct = false;
            state.editingClient = false;
            state.editingSupplier = true;
            state.editingCollaborator = false;
            notify(`Fornecedor ${created.code} criado para demonstracao.`);
            render();
            break;
        }
        case 'block-supplier':
            supplier.status = supplier.status === 'Bloqueado' ? 'Ativo' : 'Bloqueado';
            if (supplier.status === 'Bloqueado' && !supplier.flags.includes('Bloqueio financeiro')) {
                supplier.flags.unshift('Bloqueio financeiro');
            }
            state.cadastroSection = 'suppliers';
            state.editingSupplier = false;
            notify(`Status de ${supplier.name} alterado para ${supplier.status}.`, supplier.status === 'Bloqueado' ? 'error' : 'success');
            render();
            break;
        case 'save-product':
            product.name = container.querySelector('#adm-prod-name')?.value || product.name;
            product.official = container.querySelector('#adm-prod-official')?.value || product.official;
            product.group = container.querySelector('#adm-prod-group')?.value || product.group;
            product.subgroup = container.querySelector('#adm-prod-subgroup')?.value || product.subgroup;
            product.price = Number(container.querySelector('#adm-prod-price')?.value || product.price);
            product.updated = '18/05/2026 15:30';
            state.cadastroSection = 'products';
            state.editingProduct = false;
            notify(`Produto #${product.id} gravado no prototipo.`);
            render();
            break;
        case 'new-product': {
            const nextId = Math.max(...state.products.map(item => item.id)) + 1;
            const created = {
                ...product,
                id: nextId,
                aux: `NOV-${nextId}`,
                name: 'NOVO PRODUTO',
                official: 'DESCRICAO OFICIAL PENDENTE',
                stock: 0,
                reserved: 0,
                status: 'Em analise',
                updated: '18/05/2026 15:30'
            };
            state.products.unshift(created);
            state.selectedProductId = created.id;
            state.cadastroSection = 'products';
            state.editingProduct = true;
            notify(`Produto #${nextId} criado para demonstracao.`);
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
            notify(`Produto duplicado como #${nextId}.`);
            render();
            break;
        }
        case 'block-product':
            product.status = product.status === 'Bloqueado' ? 'Ativo' : 'Bloqueado';
            state.cadastroSection = 'products';
            state.editingProduct = false;
            notify(`Status de ${product.name} alterado para ${product.status}.`, product.status === 'Bloqueado' ? 'error' : 'success');
            render();
            break;
        case 'edit-collaborator':
            if (source?.dataset.collaboratorId) {
                state.selectedCollaboratorId = Number(source.dataset.collaboratorId);
            }
            state.cadastroSection = 'collaborators';
            state.editingCollaborator = true;
            notify(`Colaborador #${getSelectedCollaborator(state).id} aberto para edicao.`);
            render();
            break;
        case 'cancel-collaborator-edit':
            state.cadastroSection = 'collaborators';
            state.editingCollaborator = false;
            notify('Edicao cancelada. Retornando para a lista de colaboradores.');
            render();
            break;
        case 'save-collaborator':
            collaborator.user = container.querySelector('#adm-collab-user')?.value || collaborator.user;
            collaborator.name = container.querySelector('#adm-collab-name')?.value || collaborator.name;
            collaborator.email = container.querySelector('#adm-collab-email')?.value || collaborator.email;
            collaborator.document = container.querySelector('#adm-collab-document')?.value || collaborator.document;
            collaborator.phone = container.querySelector('#adm-collab-phone')?.value || collaborator.phone;
            collaborator.status = container.querySelector('#adm-collab-status')?.value || collaborator.status;
            collaborator.role = container.querySelector('#adm-collab-role')?.value || collaborator.role;
            collaborator.department = container.querySelector('#adm-collab-department')?.value || collaborator.department;
            collaborator.profile = container.querySelector('#adm-collab-profile')?.value || collaborator.profile;
            collaborator.accessGroup = container.querySelector('#adm-collab-access-group')?.value || collaborator.accessGroup;
            collaborator.audit = container.querySelector('#adm-collab-audit')?.value || collaborator.audit;
            collaborator.permissions = Array.from(container.querySelectorAll('[data-collab-permission]:checked')).map(item => item.dataset.collabPermission);
            collaborator.updated = '18/05/2026 15:30';
            state.cadastroSection = 'collaborators';
            state.editingCollaborator = false;
            notify(`Colaborador #${collaborator.id} gravado no prototipo.`);
            render();
            break;
        case 'new-collaborator': {
            const nextId = Math.max(...state.collaborators.map(item => item.id)) + 1;
            const created = {
                ...collaborator,
                id: nextId,
                name: 'NOVO COLABORADOR',
                user: `USER${nextId}`,
                email: 'novo.colaborador@jfkagro.com.br',
                document: '',
                phone: '',
                role: 'Cargo pendente',
                department: 'Administrativo',
                profile: 'Operador',
                accessGroup: 'Operacao administrativa',
                status: 'Em analise',
                lastAccess: 'Sem acesso',
                updated: '18/05/2026 15:30',
                audit: 'Cadastro criado para revisao de perfil e permissoes.',
                permissions: ['Cadastros']
            };
            state.collaborators.unshift(created);
            state.selectedCollaboratorId = created.id;
            state.cadastroSection = 'collaborators';
            state.editingCollaborator = true;
            notify(`Colaborador #${nextId} criado para demonstracao.`);
            render();
            break;
        }
        case 'toggle-collaborator-status':
            collaborator.status = collaborator.status === 'Bloqueado' ? 'Ativo' : 'Bloqueado';
            collaborator.updated = '18/05/2026 15:30';
            state.cadastroSection = 'collaborators';
            state.editingCollaborator = false;
            notify(`Status de ${collaborator.name} alterado para ${collaborator.status}.`, collaborator.status === 'Bloqueado' ? 'error' : 'success');
            render();
            break;
        case 'simulate-reserve':
            notify('Reserva de lote criada e saldo projetado atualizado.');
            break;
        case 'simulate-adjust':
            notify('Ajuste de estoque registrado na fila de auditoria.');
            break;
        case 'approve-purchase':
            notify('Pedido aprovado e liberado para recebimento.');
            break;
        case 'new-purchase':
            notify('Fluxo de nova compra aberto no prototipo.');
            break;
        case 'new-sale':
            notify('Novo pedido comercial simulado.');
            break;
        case 'sale-detail':
            notify('Resumo do pedido selecionado carregado.');
            break;
        case 'reprocess-fiscal':
            notify('Documentos pendentes enviados para reprocessamento.');
            break;
        case 'fiscal-detail':
            notify('Checklist fiscal aberto para conferencia.');
            break;
        case 'open-report':
            notify('Relatorio preparado com dados mockados.');
            break;
        case 'export-report':
            notify('Pacote de relatorios exportado no prototipo.');
            break;
        case 'save-settings':
            notify('Preferencias administrativas salvas localmente.');
            break;
        case 'add-spec':
        case 'edit-spec':
            notify('Especificacao tecnica atualizada no prototipo.');
            break;
        case 'add-reference':
        case 'edit-reference':
            notify('Referencia comercial atualizada no prototipo.');
            break;
        default:
            notify('Acao simulada executada.');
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
