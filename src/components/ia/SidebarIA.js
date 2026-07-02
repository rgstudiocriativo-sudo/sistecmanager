export const SidebarIA = (history, activeId) => {
    return `
      <div class="ia-sidebar-wrapper">
        <div class="ia-sidebar-header">
            <div class="ia-brand">
                <div class="ia-brand-icon" style="display: flex; align-items: center; justify-content: center; background: transparent;">
                    <img src="Icone_wite.png" style="width: 32px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));" />
                </div>
                <div>
                    <strong>Sistec IA</strong>
                    <div style="font-size: 0.7rem; color: var(--text-secondary);">Inteligência Artificial</div>
                </div>
            </div>
            <button class="ia-btn-new" id="btn-new-query" style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                <span class="material-symbols-outlined" style="font-size: 1.2rem;">add</span> Nova Consulta
            </button>
        </div>
        <div class="ia-history-list">
            <div style="padding: 0.5rem 1rem 0.75rem; position: relative;">
                <span class="material-symbols-outlined" style="position: absolute; left: 1.75rem; top: 50%; transform: translateY(-50%); font-size: 1.1rem; color: var(--text-secondary); pointer-events: none;">search</span>
                <input id="ia-history-search" type="text" placeholder="Buscar histórico..." autocomplete="off"
                    style="width: 100%; box-sizing: border-box; background: var(--surface-container-low); border: 1px solid var(--surface-container-highest); border-radius: var(--radius-md); padding: 0.5rem 0.75rem 0.5rem 2.5rem; color: var(--text-primary); font-size: 0.8rem; outline: none; transition: border-color 0.2s;" />
            </div>
            <div style="padding: 0.25rem 1.5rem 0.5rem; font-size: 0.7rem; color: var(--text-secondary);">HISTÓRICO</div>
            ${history.map(item => `
                <div class="ia-history-item ${activeId === item.id ? 'active' : ''}" data-id="${item.id}" 
                     style="${activeId === item.id ? 'border-left: 3px solid var(--accent); background: rgba(200, 0, 0, 0.08);' : ''}">
                    <div style="display: flex; flex-direction: row; align-items: center; gap: 0.75rem;">
                        <span class="material-symbols-outlined" style="font-size: 1.1rem; opacity: 0.8; color: ${activeId === item.id ? 'var(--accent)' : 'inherit'}">chat_bubble</span>
                        <div style="flex: 1; overflow: hidden;">
                            <strong style="display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.75rem; color: ${activeId === item.id ? 'var(--text-main)' : 'inherit'}">${item.title}</strong>
                            <span style="font-size: 0.65rem; opacity: 0.6;">${item.date}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
      </div>
    `;
};
