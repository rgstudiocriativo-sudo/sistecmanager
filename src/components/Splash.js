export const Splash = (onComplete, onOpenDocs) => {
    const getTime = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const getDate = () => new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

    const app = document.getElementById('app');

    // Cleanup previous instances
    const existingDesktop = document.getElementById('win-desktop-root');
    if (existingDesktop) existingDesktop.remove();
    app.innerHTML = '';

    // Check theme preference
    const isLight = localStorage.getItem('sistec-theme') === 'light';

    // ═══════════════════════════════════════════════════════
    // PHASE 1: DESKTOP (wallpaper + Windows taskbar)
    // ═══════════════════════════════════════════════════════
    const desktop = document.createElement('div');
    desktop.id = 'win-desktop-root';
    desktop.style.cssText = `
        position: fixed; inset: 0; z-index: 1;
        font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
        user-select: none; cursor: default;
    `;
    desktop.innerHTML = `
        <div style="position: absolute; inset: 0; background: url('bg_farm_sistec.webp') center/cover no-repeat;"></div>

        <!-- Desktop icon area -->
        <div class="desktop-icon-grid" style="
            position: absolute; top: 1.5rem; left: 1.25rem; bottom: 48px;
            display: grid; grid-template-columns: repeat(2, 84px);
            grid-auto-rows: 96px; gap: 0.75rem 0.65rem; align-content: start;
        ">
            <div id="desktop-icon" style="
                display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 0.4rem;
                padding: 0.5rem 0.5rem 0.45rem; border-radius: 6px; cursor: pointer;
                width: 84px; height: 96px; transition: background 0.15s;
            ">
                <img src="icone.png" style="width: 52px; height: 52px; border-radius: 12px; filter: drop-shadow(0 4px 16px rgba(0,0,0,0.55));" draggable="false" />
                <span style="
                    font-size: 0.72rem; color: #fff; font-weight: 500; line-height: 1.3;
                    text-align: center; max-width: 80px;
                    text-shadow: 0 1px 5px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.8);
                ">Sistec Manager</span>
            </div>

            <!-- Design System icon -->
            <div id="docs-icon" style="
                display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 0.4rem;
                padding: 0.5rem 0.5rem 0.45rem; border-radius: 6px; cursor: pointer;
                width: 84px; height: 96px; transition: background 0.15s;
            ">
                <div style="
                    width: 52px; height: 52px; background: rgba(20, 20, 110, 0.8); 
                    border-radius: 12px; display: flex; align-items: center; justify-content: center;
                    filter: drop-shadow(0 4px 16px rgba(0,0,0,0.55));
                ">
                    <span class="material-symbols-outlined" style="color: white; font-size: 2rem;">auto_stories</span>
                </div>
                <span style="
                    font-size: 0.72rem; color: #fff; font-weight: 500; line-height: 1.3;
                    text-align: center; max-width: 80px;
                    text-shadow: 0 1px 5px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.8);
                ">Design System</span>
            </div>
        </div>

        <!-- Windows 11-style Taskbar -->
        <div style="
            position: absolute; bottom: 0; left: 0; right: 0; height: 48px;
            background: rgba(12, 16, 36, 0.9);
            backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
            border-top: 1px solid rgba(255,255,255,0.07);
            display: flex; align-items: center; padding: 0 0.75rem;
        ">
            <div style="display: flex; align-items: center; gap: 0.4rem;">
                <div style="width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 6px; cursor: pointer; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='transparent'">
                    <svg width="18" height="18" viewBox="0 0 88 88" fill="none">
                        <rect x="0" y="0" width="40" height="40" fill="#77cef7ff"/>
                        <rect x="48" y="0" width="40" height="40" fill="#77cef7ff"/>
                        <rect x="0" y="48" width="40" height="40" fill="#77cef7ff"/>
                        <rect x="48" y="48" width="40" height="40" fill="#77cef7ff"/>
                    </svg>
                </div>
                <div style="
                    display: flex; margin-right: 1rem; align-items: center; gap: 0.5rem;
                    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 8px; padding: 0.3rem 1rem; min-width: 200px;
                    color: rgba(255,255,255,0.35); font-size: 0.78rem; cursor: text;
                ">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    Pesquisar
                </div>
            </div>

            <div style="display: flex; align-items: left; gap: 0.25rem; flex: 1; justify-content: left;">
                <div id="taskbar-sistec" title="Sistec Manager" style="
                    width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
                    border-radius: 6px; cursor: pointer; transition: background 0.15s; position: relative;
                " onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='transparent'">
                    <img src="icone.png" style="width: 26px; height: 26px; border-radius: 6px;" draggable="false" />
                    <div style="position: absolute; bottom: 3px; left: 50%; transform: translateX(-50%); width: 14px; height: 3px; background: #c80000; border-radius: 2px;"></div>
                </div>
            </div>

            <div style="display: flex; align-items: center; gap: 0.2rem; flex: 1; justify-content: flex-end;">
                <div style="display: flex; align-items: center; gap: 0.55rem; padding: 0 0.4rem; color: rgba(255,255,255,0.55); font-size: 0.75rem;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zm-1.67 14h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V8h4v2z"/></svg>
                </div>
                <div id="clock-area" style="
                    display: flex; flex-direction: column; align-items: flex-end;
                    padding: 0.3rem 0.6rem; border-radius: 6px; cursor: default;
                    color: rgba(255,255,255,0.85); font-size: 0.72rem; line-height: 1.35;
                    transition: background 0.15s;
                " onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                    <span id="clock-time" style="font-weight: 600;">${getTime()}</span>
                    <span id="clock-date" style="color: rgba(255,255,255,0.45);">${getDate()}</span>
                </div>
            </div>
        </div>

        <style>
            #desktop-icon:hover, #docs-icon:hover { background: rgba(255,255,255,0.15) !important; }
            #desktop-icon.sel, #docs-icon.sel { background: rgba(255,255,255,0.22) !important; outline: 1px solid rgba(255,255,255,0.3); }
            @keyframes bounce-icon {
                0%,100% { transform: translateY(0); }
                40% { transform: translateY(-8px); }
                70% { transform: translateY(-3px); }
            }
            .icon-bounce { animation: bounce-icon 0.5s ease; }
        </style>
    `;
    app.appendChild(desktop);

    // Clock tick
    const clockTick = setInterval(() => {
        const t = document.getElementById('clock-time');
        const d = document.getElementById('clock-date');
        if (t) t.textContent = getTime();
        if (d) d.textContent = getDate();
    }, 15000);

    // ═══════════════════════════════════════════════════════
    // PHASE 2: BOOT SPLASH OVERLAY — Adobe Illustrator style
    // ═══════════════════════════════════════════════════════
    const showBootSplash = () => {
        // Container: transparente, só posiciona o card no centro
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed; inset: 0; z-index: 100;
            display: flex; align-items: center; justify-content: center;
            padding: 2rem;
            opacity: 0; transition: opacity 0.35s ease;
            font-family: 'Inter', system-ui, sans-serif;
        `;
        overlay.innerHTML = `
            <!-- Splash Card flutuante, estilo Figma -->
            <div id="splash-card" style="
                width: 100%; max-width: 820px; height: 460px;
                display: flex; flex-direction: column;
                justify-content: space-between;
                border-radius: 16px;
                background: rgba(0, 8, 20, 0.75); 
                backdrop-filter: blur(24px) saturate(130%);
                -webkit-backdrop-filter: blur(24px) saturate(130%);
                border: 1px solid rgba(255, 255, 255, 0.08);
                box-shadow: 0 32px 80px rgba(0,0,0,0.6);
                transform: translateY(20px) scale(0.97);
                transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);
                color: #fff;
                padding: 0 4rem 2rem 4rem;
                position: relative;
                overflow: hidden;
            ">
                <!-- Sistec Red Identity Line (top) -->
                <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #c80000 0%, rgba(200,0,0,0.4) 60%, transparent 100%); z-index: 5;"></div>
                
                <!-- Dot Pattern Background genérico para textura sutil -->
                <div style="position: absolute; inset: 0; opacity: 0.03; background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 24px 24px; pointer-events: none;"></div>
                
                <!-- Top / Center Content -->
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; z-index: 2;">
                    
                    <!-- Logo Manager -->
                    <div style="margin-bottom: 2rem; display: flex; align-items: center; justify-content: center;">
                        <img src="logo_manager.svg" style="height: 116px; object-fit: contain; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3));" />
                    </div>
                    
                    <!-- Loading Status Text -->
                    <div id="splash-status" style="
                        font-size: 0.85rem; font-weight: 500; color: rgba(255,255,255,0.7);
                        letter-spacing: 0.01em; margin-bottom: 1.5rem;
                        transition: opacity 0.2s;
                    ">Aguarde mais um pouco, estamos conectando todas as etapas do seu frigorífico!</div>
                    
                    <!-- Progress Bar (Matches Figma) -->
                    <div style="
                        width: 100%; max-width: 580px; height: 3px;
                        background-color: rgba(255,255,255,0.1);
                        border-radius: 4px; overflow: hidden; position: relative;
                    ">
                        <div style="
                            position: absolute; top: 0; left: 0; bottom: 0;
                            background: linear-gradient(90deg, var(--sistec-blue, #14146e) 0%, var(--sistec-red, #c80000) 100%);
                            border-radius: 4px;
                            animation: figma-loading 2.8s cubic-bezier(0.85,0,0.15,1) forwards;
                        "></div>
                    </div>
                </div>

                <!-- Bottom Footer -->
                <div style="display: flex; justify-content: space-between; align-items: flex-end; position: relative; z-index: 2; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.05);">
                    <!-- Copyright details -->
                    <div style="font-size: 0.65rem; color: rgba(255,255,255,0.5); line-height: 1.6; letter-spacing: 0.02em;">
                        © Copyright | 2026 | sistecweb.com.br<br/>
                        Todos os Direitos Reservados | SISTECS - SISTEMAS, TECNOLOGIA E COMERCIO DE SUPRIMENTOS LTDA<br/>
                        CNPJ: 67.427.062/0001-55
                    </div>
                    
                    <!-- Sistec Logo small -->
                    <img src="logo_manager.svg" style="height: 104px; object-fit: contain; opacity: 0.7;" />
                </div>
            </div>

            <style>
                @keyframes figma-loading {
                    0% { width: 5%; }
                    40% { width: 45%; }
                    70% { width: 85%; }
                    100% { width: 100%; }
                }
            </style>
        `;
        document.body.appendChild(overlay);

        // Fade in
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            setTimeout(() => {
                const card = document.getElementById('splash-card');
                if (card) card.style.transform = 'translateY(0) scale(1)';
            }, 50);
        });

        // After ~3s → fade out card, show login
        setTimeout(() => {
            const card = document.getElementById('splash-card');
            if (card) {
                card.style.transform = 'translateY(20px) scale(0.97)';
                card.style.opacity = '0';
            }
            overlay.style.opacity = '0';
            setTimeout(() => { overlay.remove(); showLoginOverlay(); }, 380);
        }, 3000);
    };



    // ═══════════════════════════════════════════════════════
    // PHASE 3: LOGIN OVERLAY (design system: .glass-card)
    // Uses: .auth-container pattern + .input-wrapper + .primary-action
    // ═══════════════════════════════════════════════════════
    const showLoginOverlay = () => {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed; inset: 0; z-index: 100;
            display: flex; align-items: center; justify-content: center;
            padding: 2rem;
            opacity: 0; transition: opacity 0.35s ease;
            font-family: 'Inter', system-ui, sans-serif;
        `;
        overlay.innerHTML = `
            <!-- Glass Card (follows .glass-card pattern) -->
            <div id="login-dialog" style="
                width: 100%; max-width: 860px;
                background: rgba(0, 24, 56, 0.4);
                backdrop-filter: blur(12px) saturate(180%);
                -webkit-backdrop-filter: blur(25px) saturate(180%);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                display: flex; overflow: hidden;
                box-shadow: 0 32px 48px -24px rgba(0,0,0,0.8);
                transform: translateY(36px) scale(0.98);
                transition: transform 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.35s;
                --login-accent: var(--sistec-blue, #14146e);
                --login-accent-dark: #14146e;
                color: #fff;
            ">
                <!-- Sistec Red Identity Line (top) -->
                <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #c80000 0%, rgba(200,0,0,0.5) 60%, transparent 100%); z-index: 10; border-radius: 24px 24px 0 0;"></div>
                <!-- Left brand panel (follows .login-left-brand) -->
                <div style="
                    flex: 0.85; padding: 3.5rem 2.5rem;
                    background: linear-gradient(160deg, var(--login-accent-dark) 0%, #001540 100%);
                    color: white; display: flex; flex-direction: column;
                    justify-content: space-between; position: relative;
                ">
                    <!-- Dot pattern (matches .brand-pattern) -->
                    <div style="position: absolute; inset: 0; opacity: 0.08; background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 24px 24px; border-radius: inherit;"></div>

                    <div style="position: relative; z-index: 1;">
                        <img src="logo_manager.svg" style="height: 118px; object-fit: contain; margin-bottom: 1.25rem;" />
                        <h2 style="font-size: 1.6rem; font-weight: 800; letter-spacing: -0.03em; line-height: 1.2; margin-bottom: 0.75rem;">
                            <span style="display: inline-block; width: 8px; height: 8px; background: #c80000; border-radius: 50%; margin-right: 0.5rem; vertical-align: middle; box-shadow: 0 0 12px rgba(200,0,0,0.45);"></span>Bem-vindo ao<br/>Sistec Manager
                        </h2>
                        <p style="font-size: 0.8rem; opacity: 0.85; line-height: 1.6; max-width: 220px;">
                            Gestão completa de suprimentos para o agronegócio brasileiro.
                        </p>
                        
                    </div>
                    <div style="position: relative; z-index: 1; display: flex; flex-direction: column; gap: 1.5rem;">
                        <img class="left-brand-logo" src="logo_manager.svg" style="height: 62px; object-fit: contain; align-self: flex-start; opacity: 0.9;" />
                        <div style="font-size: 0.68rem; opacity: 0.4; line-height: 1.5;">
                            © 2026 SISTEC | SISTEMAS, TECNOLOGIA E COMERCIO DE SUPRIMENTOS LTDA<br/>
                            CNPJ: 67.427.062/0001-55 | sistec.com.br
                        </div>
                    </div>
                </div>

                <!-- Right form panel (follows .login-right-form) -->
                <div style="flex: 1.15; padding: 3.5rem; background: rgba(0, 5, 15, 0.4); position: relative;">
                    <!-- Window close button -->
                    <div id="login-close-btn" style="
                        position: absolute; top: 1.2rem; right: 1.2rem;
                        width: 28px; height: 28px; border-radius: 50%;
                        background: rgba(255,255,255,0.05);
                        display: flex; align-items: center; justify-content: center;
                        cursor: pointer; transition: background 0.2s; color: #94a3b8; font-size: 0.75rem;
                        border: none;
                    " onmouseover="this.style.background='#fca5a5'; this.style.color='#fff';" onmouseout="this.style.background='rgba(255,255,255,0.05)'; this.style.color='#94a3b8'">
                        <span class="material-symbols-outlined" style="font-size: 0.9rem;">close</span>
                    </div>

                    <h3 style="font-size: 1.75rem; font-weight: 800; letter-spacing: -0.04em; color: #fff; margin-bottom: 0.5rem;">
                        Faça seu login
                    </h3>
                    <div style="width: 40px; height: 3px; background: #c80000; border-radius: 2px; margin-bottom: 1.5rem; opacity: 0.7;"></div>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 2rem; line-height: 1.5;">
                        Entre com suas credenciais para acessar o sistema.
                    </p>

                    <form id="desktop-login-form">
                        <!-- Usuário -->
                        <div style="margin-bottom: 1.5rem;">
                            <label style="
                                display: block; margin-bottom: 0.4rem;
                                font-size: 0.75rem; font-weight: 600;
                                color: #94a3b8;
                            ">Usuário</label>
                            <input id="dl-user" type="text" placeholder="Digite seu usuário..." autocomplete="username" style="
                                width: 100%; padding: 0.85rem 1.25rem;
                                background: rgba(0, 10, 30, 0.4); 
                                border: 1.5px solid rgba(255,255,255,0.1);
                                border-radius: 12px; font-size: 0.875rem; color: #fff;
                                outline: none; transition: all 0.3s; font-family: inherit;
                            " />
                        </div>

                        <!-- Senha -->
                        <div style="margin-bottom: 1.5rem;">
                            <label style="
                                display: block; margin-bottom: 0.4rem;
                                font-size: 0.75rem; font-weight: 600;
                                color: #94a3b8;
                            ">Senha</label>
                            <div style="position: relative;">
                                <input id="dl-pass" type="password" placeholder="••••••••" autocomplete="current-password" style="
                                    width: 100%; padding: 0.85rem 2.8rem 0.85rem 1.25rem;
                                    background: rgba(0, 10, 30, 0.4); 
                                    border: 1.5px solid rgba(255,255,255,0.1);
                                    border-radius: 12px; font-size: 0.875rem; color: #fff;
                                    outline: none; transition: all 0.3s; font-family: inherit;
                                " />
                                <span id="toggle-password" class="material-symbols-outlined" style="
                                    position: absolute; right: 1rem; top: 50%; transform: translateY(-50%);
                                    color: #8c909e; cursor: pointer; user-select: none; font-size: 1.2rem;
                                    transition: color 0.2s;
                                " onmouseover="this.style.color='var(--login-accent)'" onmouseout="this.style.color='#8c909e'">visibility_off</span>
                            </div>
                        </div>

                        <!-- Empresa: Nome + Código -->
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 1rem; margin-bottom: 1.25rem; align-items: end;">
                            <div>
                                <label style="display: block; margin-bottom: 0.4rem; font-size: 0.75rem; font-weight: 600; color: #94a3b8;">Nome da Empresa</label>
                                <input id="dl-empresa-nome" type="text" placeholder="Ex: Sistec Soluções Ltda" autocomplete="organization" style="
                                    width: 100%; padding: 0.85rem 1.25rem;
                                    background: rgba(0, 10, 30, 0.4); 
                                    border: 1.5px solid rgba(255,255,255,0.1);
                                    border-radius: 12px; font-size: 0.875rem; color: #fff;
                                    outline: none; transition: all 0.3s; font-family: inherit; box-sizing: border-box;
                                " />
                            </div>
                            <div style="width: 90px;">
                                <label style="display: block; margin-bottom: 0.4rem; font-size: 0.75rem; font-weight: 600; color: #94a3b8;">Cód. Empresa</label>
                                <input id="dl-empresa-cod" type="number" value="1" min="1" style="
                                    width: 100%; padding: 0.85rem 0.75rem;
                                    background: rgba(0, 10, 30, 0.4); 
                                    border: 1.5px solid rgba(255,255,255,0.1);
                                    border-radius: 12px; font-size: 0.875rem; color: #fff;
                                    outline: none; transition: all 0.3s; font-family: inherit; text-align: center; box-sizing: border-box;
                                " />
                            </div>
                        </div>

                        <!-- Filial: Nome + Código -->
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 1rem; margin-bottom: 1.5rem; align-items: end;">
                            <div>
                                <label style="display: block; margin-bottom: 0.4rem; font-size: 0.75rem; font-weight: 600; color: #94a3b8;">Nome da Filial</label>
                                <input id="dl-filial-nome" type="text" placeholder="Ex: Matriz - São Paulo" style="
                                    width: 100%; padding: 0.85rem 1.25rem;
                                    background: rgba(0, 10, 30, 0.4); 
                                    border: 1.5px solid rgba(255,255,255,0.1);
                                    border-radius: 12px; font-size: 0.875rem; color: #fff;
                                    outline: none; transition: all 0.3s; font-family: inherit; box-sizing: border-box;
                                " />
                            </div>
                            <div style="width: 90px;">
                                <label style="display: block; margin-bottom: 0.4rem; font-size: 0.75rem; font-weight: 600; color: #94a3b8;">Cód. Filial</label>
                                <input id="dl-filial-cod" type="number" value="1" min="1" style="
                                    width: 100%; padding: 0.85rem 0.75rem;
                                    background: rgba(0, 10, 30, 0.4); 
                                    border: 1.5px solid rgba(255,255,255,0.1);
                                    border-radius: 12px; font-size: 0.875rem; color: #fff;
                                    outline: none; transition: all 0.3s; font-family: inherit; text-align: center; box-sizing: border-box;
                                " />
                            </div>
                        </div>

                        <!-- Buttons -->
                        <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
                            <button id="dl-submit" type="submit" style="
                                flex: 2;
                                background: var(--login-accent-dark); color: white;
                                border: none; padding: 1rem; border-radius: 12px;
                                font-weight: 700; font-size: 0.875rem; cursor: pointer;
                                transition: all 0.3s; font-family: inherit;
                                box-shadow: 0 10px 20px -5px rgba(20, 20, 110, 0.3);
                                display: flex; align-items: center; justify-content: center; gap: 0.5rem;
                            ">
                                <span class="material-symbols-outlined" style="font-size: 1.1rem;">login</span>
                                Acessar Sistema
                            </button>
                            <button type="button" id="dl-cancel" style="
                                flex: 1;
                                background: transparent; border: 1.5px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'};
                                color: #fff; padding: 1rem; border-radius: 12px;
                                font-weight: 600; cursor: pointer; transition: all 0.3s; font-family: inherit;
                                font-size: 0.875rem;
                            ">Sair</button>
                        </div>
                    </form>
                </div>
            </div>

            <style>
                #dl-user:focus, #dl-pass:focus {
                    border-color: var(--login-accent) !important;
                    box-shadow: 0 0 0 4px rgba(20, 20, 110, 0.08) !important;
                    background: ${isLight ? '#fff' : 'rgba(0, 15, 45, 0.6)'} !important;
                }
                #dl-submit:hover {
                    background: var(--login-accent) !important;
                    transform: translateY(-2px);
                    box-shadow: 0 15px 30px -5px rgba(20, 20, 110, 0.4) !important;
                }
                #dl-cancel:hover {
                    background: ${isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.05)'} !important;
                    border-color: ${isLight ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)'} !important;
                }
            </style>
        `;
        document.body.appendChild(overlay);

        const dialog = document.getElementById('login-dialog');

        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            setTimeout(() => {
                if (dialog) dialog.style.transform = 'translateY(0) scale(1)';
                setTimeout(() => {
                    const u = document.getElementById('dl-user');
                    if (u) u.focus();
                }, 350);
            }, 50);
        });

        // Toggle Password Visibility
        const toggleBtn = document.getElementById('toggle-password');
        const passInput = document.getElementById('dl-pass');
        if (toggleBtn && passInput) {
            toggleBtn.addEventListener('click', () => {
                if (passInput.type === 'password') {
                    passInput.type = 'text';
                    toggleBtn.textContent = 'visibility';
                } else {
                    passInput.type = 'password';
                    toggleBtn.textContent = 'visibility_off';
                }
            });
        }

        const closeOverlay = () => {
            overlay.style.opacity = '0';
            if (dialog) {
                dialog.style.transform = 'translateY(24px) scale(0.98)';
                dialog.style.opacity = '0';
            }
            setTimeout(() => overlay.remove(), 380);
            const icon = document.getElementById('desktop-icon');
            if (icon) icon.classList.remove('sel');
        };

        document.getElementById('login-close-btn').addEventListener('click', closeOverlay);
        document.getElementById('dl-cancel').addEventListener('click', closeOverlay);

        document.getElementById('desktop-login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('dl-submit');
            btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:1rem;animation:spin 0.8s linear infinite;">progress_activity</span> Validando...';
            btn.style.opacity = '0.75';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                // Persistir dados da sessão no localStorage
                const usuario = document.getElementById('dl-user')?.value || '';
                const empresaNome = document.getElementById('dl-empresa-nome')?.value || '';
                const empresaCod  = document.getElementById('dl-empresa-cod')?.value  || '1';
                const filialNome  = document.getElementById('dl-filial-nome')?.value  || '';
                const filialCod   = document.getElementById('dl-filial-cod')?.value   || '1';
                localStorage.setItem('sistec-authenticated', 'true');
                localStorage.setItem('sistec-user',        usuario);
                localStorage.setItem('sistec-empresa-nome', empresaNome);
                localStorage.setItem('sistec-empresa-cod',  empresaCod);
                localStorage.setItem('sistec-filial-nome',  filialNome);
                localStorage.setItem('sistec-filial-cod',   filialCod);

                clearInterval(clockTick);

                if (dialog) {
                    dialog.style.transform = 'translateY(-24px) scale(0.95)';
                    dialog.style.opacity = '0';
                }

                overlay.style.transition = 'opacity 0.4s';
                desktop.style.transition = 'opacity 0.4s';
                overlay.style.opacity = '0';
                desktop.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    desktop.remove();
                    if (onComplete) onComplete();
                }, 450);
            }, 800);
        });
    };

    // ═══════════════════════════════════════════════════════
    // ICON INTERACTION
    // ═══════════════════════════════════════════════════════
    setTimeout(() => {
        const icon = document.getElementById('desktop-icon');
        const docsIcon = document.getElementById('docs-icon');
        const taskbarIcon = document.getElementById('taskbar-sistec');
        const desktopIcons = [icon, docsIcon].filter(Boolean);

        const selectIcon = (selectedIcon) => {
            desktopIcons.forEach((item) => item.classList.remove('sel'));
            if (selectedIcon) selectedIcon.classList.add('sel');
        };

        const launch = () => {
            const ic = document.getElementById('desktop-icon');
            if (ic) { selectIcon(ic); ic.classList.add('icon-bounce'); }
            showBootSplash();
        };

        if (icon) {
            icon.addEventListener('click', () => {
                selectIcon(icon);
            });
            icon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                launch();
            });
        }

        if (docsIcon) {
            docsIcon.addEventListener('click', () => {
                selectIcon(docsIcon);
            });
            docsIcon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                if (onOpenDocs) onOpenDocs();
            });
        }

        if (taskbarIcon) taskbarIcon.addEventListener('click', launch);

        // Click outside to deselect
        desktop.addEventListener('click', (e) => {
            if (e.target === desktop || e.target.parentElement === desktop) {
                desktopIcons.forEach((item) => item.classList.remove('sel'));
            }
        });
    }, 50);
};
