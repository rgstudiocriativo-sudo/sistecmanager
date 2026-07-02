export const PromptView = (context = {}) => {
    const aiName = context.avatarName ? context.avatarName.split(' — ')[0] : 'Sistec IA';
    const moduleInfo = context.moduleName ? `no módulo de ${context.moduleName}` : 'no sistema';

    return `
        <div class="ia-prompt-view" style="animation: fadeIn 0.8s ease-out;">
            <div class="ia-hero">
                <div class="ia-logo-container" style="position: relative; margin-bottom: 1.5rem;">
                    <img src="logo_manager.svg" alt="Sistec Manager" class="ia-big-logo"
                         style="height: 156px; object-fit: contain; filter: drop-shadow(0 0 25px rgba(200, 0, 0, 0.4)); animation: pulseLogo 4s infinite ease-in-out;" />
                    <div style="position: absolute; top: -5px; right: -25px; background: var(--accent); color: #fff; font-size: 0.6rem; padding: 2px 8px; border-radius: 20px; font-weight: 800; letter-spacing: 0.05em; box-shadow: 0 4px 8px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.2); white-space: nowrap;">PROTOTYPE</div>
                </div>
                <h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.75rem; letter-spacing: -0.03em; color: var(--text-main);">Olá! Sou ${aiName === 'Sistec IA' ? 'a' : 'o'} ${aiName}.</h1>
                <p>Como posso te ajudar ${moduleInfo} hoje? Consulte dados, peça um diagnóstico ou crie novos relatórios.</p>
            </div>
            
            <div class="ia-suggestions-grid">
                <div class="ia-chip"><span class="material-symbols-outlined" style="color: var(--accent);">trending_up</span><span class="chip-text">Vendas de janeiro 2025</span></div>
                <div class="ia-chip"><span class="material-symbols-outlined" style="color: var(--accent);">inventory</span><span class="chip-text">Produtos sem giro há 30 dias</span></div>
                <div class="ia-chip"><span class="material-symbols-outlined" style="color: var(--accent);">warning</span><span class="chip-text">Inadimplência por região</span></div>
                <div class="ia-chip"><span class="material-symbols-outlined" style="color: var(--accent);">monitoring</span><span class="chip-text">Previsão de estoque para fev</span></div>
            </div>

            <style>
            @keyframes pulseLogo {
                0%, 100% { transform: scale(1); filter: drop-shadow(0 0 25px rgba(200, 0, 0, 0.4)); }
                50% { transform: scale(1.05); filter: drop-shadow(0 0 40px rgba(200, 0, 0, 0.6)); }
            }
            </style>
        </div>
    `;
};
