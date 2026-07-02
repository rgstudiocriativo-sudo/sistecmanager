import { Splash } from './src/components/Splash.js';
import { Login } from './src/components/Login.js';
import { LaunchPage } from './src/components/LaunchPage.js';
import { DesignSystem, initDesignSystem } from './src/components/DesignSystem.js';

const ROUTE_KEY = 'sistec-last-app';

const setLastApp = (appId) => {
    localStorage.setItem(ROUTE_KEY, appId);
};

const isLoggedIn = () =>
    localStorage.getItem('sistec-authenticated') === 'true' ||
    Boolean(localStorage.getItem('sistec-user'));

const initApp = () => {
    // O Splash já tem login integrado — vai direto para o Launcher
    showLaunchPage();
};

const showDesktop = () => {
    Splash(initApp, showDesignSystem);
};

const showLogin = () => {
    Login(() => {
        showLaunchPage();
    });
};

const showLaunchPage = () => {
    setLastApp('LAUNCH');
    LaunchPage((appId) => {
        setLastApp(appId);
        if (appId === 'IA') {
            import('./src/components/ia/SistecIA.js').then(module => {
                module.SistecIA(() => showLaunchPage()); // Retorna ao LaunchPage ao sair
            });
            return;
        }
        if (appId === 'DS') {
            document.getElementById('app').innerHTML = DesignSystem(() => showLaunchPage());
            initDesignSystem(() => showLaunchPage());
            return;
        }
        if (appId === 'PDV') {
            import('./src/components/pdv/PDV.js').then(module => {
                module.PDV(() => showLaunchPage());
            });
            return;
        }
        if (appId === 'IND') {
            import('./src/components/industria/Industria.js').then(module => {
                module.Industria(() => showLaunchPage());
            });
            return;
        }
        if (appId === 'ADM') {
            import('./src/components/administrativo/Administrativo.js').then(module => {
                module.Administrativo(() => showLaunchPage());
            });
            return;
        }
        if (appId === 'CONPAG' || appId === 'CONREC' || appId === 'CONCOR') {
            import('./src/components/financeiro/Financeiro.js').then(module => {
                module.Financeiro(() => showLaunchPage());
            });
            return;
        }
        console.log(`Iniciando módulo: ${appId}`);
        showDashboard(appId);
    });
};

const openLastApp = () => {
    const appId = localStorage.getItem(ROUTE_KEY);
    if (!appId || appId === 'LAUNCH') {
        showLaunchPage();
        return;
    }

    if (appId === 'IA') {
        import('./src/components/ia/SistecIA.js').then(module => {
            module.SistecIA(() => showLaunchPage());
        });
        return;
    }
    if (appId === 'DS') {
        document.getElementById('app').innerHTML = DesignSystem(() => showLaunchPage());
        initDesignSystem(() => showLaunchPage());
        return;
    }
    if (appId === 'CONVEN' || appId === 'CONWEB' || appId === 'CONMOB') {
        setLastApp('LAUNCH');
        showLaunchPage();
        return;
    }
    if (appId === 'PDV') {
        import('./src/components/pdv/PDV.js').then(module => {
            module.PDV(() => showLaunchPage());
        });
        return;
    }
    if (appId === 'IND') {
        import('./src/components/industria/Industria.js').then(module => {
            module.Industria(() => showLaunchPage());
        });
        return;
    }
    if (appId === 'ADM') {
        import('./src/components/administrativo/Administrativo.js').then(module => {
            module.Administrativo(() => showLaunchPage());
        });
        return;
    }
    if (appId === 'CONPAG' || appId === 'CONREC' || appId === 'CONCOR') {
        import('./src/components/financeiro/Financeiro.js').then(module => {
            module.Financeiro(() => showLaunchPage());
        });
        return;
    }

    showDashboard(appId);
};

const showDashboard = (appId) => {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div id="dashboard-layout" style="display: flex; min-height: 100vh;">
            <aside class="sidebar">
                <div class="logo-container">
                    <div class="logo-icon"></div>
                    <span class="logo-text">Sistec Manager</span>
                </div>
                <nav class="sidebar-nav">
                    <ul>
                        <li class="active"><span class="icon">📊</span> ${appId} Home</li>
                        <li><span class="icon">📁</span> Documentos</li>
                        <li id="menu-ia" style="cursor: pointer; color: var(--primary); font-weight: 600;"><span class="icon">✨</span> Sistec IA</li>
                        <li onclick="location.reload()" style="cursor: pointer;"><span class="icon">🔙</span> Voltar</li>
                    </ul>
                </nav>
            </aside>
            <main class="main-content">
                <header class="top-header">
                    <div class="header-content">
                        <h1>${appId} Dashboard</h1>
                        <div class="user-profile">
                            <div class="avatar"></div>
                            <span>SISTEC_MASTER</span>
                        </div>
                    </div>
                </header>
                <section class="dashboard-grid">
                    <div class="card pulse-card">
                        <span class="label">Status do Módulo</span>
                        <h2 class="value">Operacional</h2>
                        <span class="trend positive">Ativo</span>
                    </div>
                    <div class="card main-chart-card">
                        <h3>Visão Geral - ${appId}</h3>
                        <p style="margin-top: 1rem; color: var(--text-secondary);">
                            Interface customizada para o módulo ${appId} carregada com sucesso.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    `;

    // Attaching event listeners after DOM injection
    setTimeout(() => {
        const menuIA = document.getElementById('menu-ia');
        if (menuIA) {
            menuIA.addEventListener('click', () => {
                // Dyn import avoids circular logic and loads precisely when needed
                import('./src/components/ia/SistecIA.js').then(module => {
                    module.SistecIA(() => showDashboard(appId));
                });
            });
        }
    }, 0);
};

const showDesignSystem = () => {
    setLastApp('DS');
    document.getElementById('app').innerHTML = DesignSystem(() => showDesktop());
    initDesignSystem(() => showDesktop());
};

// Start the flow
showDesktop();
