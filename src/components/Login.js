export const Login = (onLogin) => {
    const container = document.createElement('div');
    container.className = 'auth-container';
    container.innerHTML = `
        <div data-theme="dark" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
            <div class="glass-card">
                <!-- Left Brand Panel -->
                <div class="login-left-brand">
                    <div class="brand-pattern"></div>
                    <div style="position: relative; z-index: 1;">
                        <div style="width: 40px; height: 40px; background: white; border-radius: 8px; margin-bottom: 2rem;"></div>
                        <h2 style="font-size: 3rem; font-weight: 900; line-height: 0.85; letter-spacing: -0.05em;">DIGITAL<br>ARCHITECT</h2>
                    </div>
                    <div style="position: relative; z-index: 1; font-size: 0.75rem; opacity: 0.6; line-height: 1.6;">
                        SISTEC MANAGER v2.0<br>
                        © 2026 SISTEC SOLUÇÕES EM INFORMÁTICA
                    </div>
                </div>

                <!-- Right Form Panel -->
                <div class="login-right-form">
                    <h2>Boas-vindas.</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 3rem; font-size: 1.125rem;">Entre com suas credenciais para gerenciar sua operação.</p>

                    <form id="login-form">
                        <div class="input-wrapper">
                            <label>Usuário</label>
                            <input type="text" id="username" placeholder="Digite seu usuário..." required autofocus>
                        </div>

                        <div class="input-wrapper">
                            <label>Senha</label>
                            <input type="password" id="password" placeholder="••••••••" required>
                        </div>

                        <div class="form-row">
                            <div class="input-wrapper">
                                <label>Empresa</label>
                                <input type="number" id="company" value="1">
                            </div>
                            <div class="input-wrapper">
                                <label>Filial</label>
                                <input type="number" id="branch" value="1">
                            </div>
                        </div>

                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; font-size: 0.875rem;">
                            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                                <input type="checkbox" style="width: auto;"> Lembrar acesso
                            </label>
                            <a href="#" style="color: var(--primary); text-decoration: none; font-weight: 600;">Esqueceu a senha?</a>
                        </div>

                        <div class="login-btn-group">
                            <button type="submit" class="primary-action">Acessar Sistema</button>
                            <button type="button" class="secondary-action">Sair</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    document.getElementById('app').innerHTML = '';
    document.getElementById('app').appendChild(container);

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('.primary-action');
        btn.innerHTML = 'Validando...';
        btn.style.opacity = '0.7';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            if (onLogin) onLogin();
        }, 800);
    });
};
