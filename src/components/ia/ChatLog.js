export const ChatLog = (messages, isTyping) => {
    if ((!messages || messages.length === 0) && !isTyping) return '';
    
    const renderTypingIndicator = () => `
        <div style="margin-bottom: 2.5rem; display: flex; align-items: flex-start; gap: 1rem; width: 100%; animation: fadeIn 0.3s ease-out;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: rgba(200, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 0 15px rgba(200, 0, 0, 0.15); border: 1px solid rgba(200, 0, 0, 0.2);">
                <span class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem;">psychology</span>
            </div>
            <div style="background-color: var(--surface-container-lowest); border: 1px solid var(--surface-container-highest); border-radius: 8px 20px 20px 20px; padding: 1rem 1.5rem; display: flex; gap: 4px; align-items: center;">
                <div class="typing-dot" style="width: 6px; height: 6px; background: var(--text-secondary); border-radius: 50%; animation: typing 1.4s infinite dotted;"></div>
                <div class="typing-dot" style="width: 6px; height: 6px; background: var(--text-secondary); border-radius: 50%; animation: typing 1.4s infinite dotted 0.2s;"></div>
                <div class="typing-dot" style="width: 6px; height: 6px; background: var(--text-secondary); border-radius: 50%; animation: typing 1.4s infinite dotted 0.4s;"></div>
            </div>
        </div>
    `;

    return `
      <div class="ia-chat-log" style="flex: 1; overflow-y: auto; padding: 2rem; padding-bottom: 12rem; display: flex; flex-direction: column; align-items: center;">
          <div style="width: 100%; max-width: 900px; display: flex; flex-direction: column;">
          ${messages.map(msg => {
              const timeString = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
              
              if (msg.role === 'user') {
                  return `
                      <div style="margin-bottom: 2.5rem; display: flex; flex-direction: column; align-items: flex-end; width: 100%; animation: slideInRight 0.4s cubic-bezier(0, 0, 0.2, 1);">
                          <div style="background-color: var(--sistec-dark, #141132); color: #fff; padding: 1rem 1.5rem; border-radius: 20px 20px 4px 20px; font-size: 0.95rem; max-width: 70%; word-break: break-word; border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
                              ${msg.content}
                          </div>
                          <div style="font-size: 0.70rem; color: var(--text-secondary); margin-top: 0.75rem; letter-spacing: 0.05em;">
                              ${timeString} • VOCÊ
                          </div>
                      </div>
                  `;
              } else {
                  return `
                      <div style="margin-bottom: 2.5rem; display: flex; align-items: flex-start; gap: 1rem; width: 100%; max-width: 95%; animation: slideInLeft 0.4s cubic-bezier(0, 0, 0.2, 1);">
                          <div style="width: 40px; height: 40px; border-radius: 50%; background-color: rgba(200, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 0 15px rgba(200, 0, 0, 0.15); border: 1px solid rgba(200, 0, 0, 0.2);">
                              <span class="material-symbols-outlined" style="color: var(--accent); font-size: 1.5rem;">psychology</span>
                          </div>
                          <div style="flex: 1; display: flex; flex-direction: column;">
                              <div style="background-color: var(--surface-container-lowest); border: 1px solid var(--surface-container-highest); border-radius: 8px 20px 20px 20px; padding: 1.5rem; box-shadow: var(--shadow-ambient);">
                                  <div style="font-size: 0.95rem; line-height: 1.6; color: var(--text-main); margin-bottom: 1.5rem;">
                                      ${msg.content}
                                  </div>
                                  
                                  ${msg.table ? `
                                      <div style="border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--surface-container-highest); margin-bottom: 1.5rem;">
                                          <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; text-align: left;">
                                              <thead>
                                                  <tr style="background-color: var(--surface-container-low); color: var(--text-secondary); border-bottom: 1px solid var(--surface-container-highest);">
                                                      <th style="padding: 1rem;">Cliente</th>
                                                      <th style="padding: 1rem;">Valor Líquido (R$)</th>
                                                      <th style="padding: 1rem; width: 180px;">Participação</th>
                                                  </tr>
                                              </thead>
                                              </tbody>
                                                  ${msg.table.map((row, idx) => {
                                                      // Calculate bar width (naive mock calculation)
                                                      const percentage = (parseFloat(row.val.replace(/\./g, '').replace(',', '.')) / 3000000 * 100).toFixed(1);
                                                      return `
                                                      <tr style="background-color: ${idx % 2 === 0 ? 'var(--surface-container-lowest)' : 'var(--surface-container-low)'}; border-bottom: ${idx !== msg.table.length - 1 ? '1px solid var(--surface-container-highest)' : 'none'};">
                                                          <td style="padding: 1rem;">${row.client}</td>
                                                          <td style="padding: 1rem; font-weight: 600;">${row.val}</td>
                                                          <td style="padding: 1rem;">
                                                              <div style="display: flex; align-items: center; gap: 0.5rem;">
                                                                  <div style="flex: 1; height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden;">
                                                                      <div style="width: ${percentage}%; height: 100%; background: var(--accent); border-radius: 3px; box-shadow: 0 0 8px rgba(200, 0, 0, 0.4);"></div>
                                                                  </div>
                                                                  <span style="font-size: 0.75rem; color: var(--text-secondary); min-width: 35px;">${percentage}%</span>
                                                              </div>
                                                          </td>
                                                      </tr>
                                                  `}).join('')}
                                              </tbody>
                                          </table>
                                      </div>
                                  ` : ''}
                                  
                                  ${msg.actions ? `
                                  <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                                      ${msg.actions.map(action => `
                                          <button style="background-color: var(--surface-container-high); border: 1px solid var(--surface-container-highest); color: var(--text-secondary); padding: 0.6rem 1.25rem; border-radius: var(--radius-full); font-size: 0.8rem; cursor: pointer; transition: all 0.2s; font-weight: 500;"
                                                  onmouseover="this.style.backgroundColor='var(--surface-container-highest)'; this.style.color='var(--text-main)'"
                                                  onmouseout="this.style.backgroundColor='var(--surface-container-high)'; this.style.color='var(--text-secondary)'">
                                              ${action}
                                          </button>
                                      `).join('')}
                                  </div>
                                  ` : ''}
                              </div>
                              
                              <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem; padding-left: 0.5rem;">
                                  <span class="material-symbols-outlined" style="font-size: 1.1rem; cursor: pointer; color: var(--text-secondary);">thumb_up</span>
                                  <span class="material-symbols-outlined" style="font-size: 1.1rem; cursor: pointer; color: var(--text-secondary);">thumb_down</span>
                                  <span class="material-symbols-outlined" style="font-size: 1.1rem; cursor: pointer; color: var(--text-secondary);">content_copy</span>
                                  <span class="material-symbols-outlined" style="font-size: 1.1rem; cursor: pointer; color: var(--text-secondary);">refresh</span>
                                  <span style="font-size: 0.70rem; color: var(--text-secondary); letter-spacing: 0.05em; margin-left: 0.5rem;">
                                      ${timeString} • IA
                                  </span>
                              </div>
                          </div>
                      </div>
                  `;
              }
          }).join('')}
          ${isTyping ? renderTypingIndicator() : ''}
          </div>
      </div>
      
      <style>
          @keyframes typing {
              0%, 100% { opacity: 0.3; transform: translateY(0); }
              50% { opacity: 1; transform: translateY(-3px); }
          }
          @keyframes slideInRight {
              from { opacity: 0; transform: translateX(20px); }
              to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideInLeft {
              from { opacity: 0; transform: translateX(-20px); }
              to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
          }
      </style>
    `;
};
