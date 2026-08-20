// Modal para Selecao Manual de Estado/Cidade ou Captura via GPS
import { BRAZIL_STATES } from '../data/govSitesData.js';
import { geoService } from '../services/geoService.js';

export function renderRegionModal(container, onClose, onRegionSelected, showToast) {
  const current = geoService.getRegion();

  container.innerHTML = `
    <div class="modal-overlay active" id="region-modal-overlay">
      <div class="modal-sheet">
        <div class="modal-header">
          <h2 class="modal-title">Selecione sua Região</h2>
          <button class="close-modal-btn" id="btn-close-region-modal">✕</button>
        </div>

        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 16px;">
          O GovLocal mapeia portais municipais, estaduais e federais especificamente para o seu estado.
        </p>

        <button id="btn-trigger-gps" class="btn-primary" style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 20px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Usar Localização Atual via GPS</span>
        </button>

        <div style="text-align: center; font-weight: 600; font-size: 0.8rem; color: var(--text-subtle); margin-bottom: 16px;">
          OU SELECIONE SEU ESTADO
        </div>

        <div class="form-group">
          <label class="form-label">Estado (UF):</label>
          <select id="select-state" class="form-select">
            ${BRAZIL_STATES.map(st => `
              <option value="${st.uf}" ${st.uf === current.uf ? 'selected' : ''}>${st.name} (${st.uf})</option>
            `).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Cidade / Município (Opcional):</label>
          <input type="text" id="input-city" class="form-input" value="${current.city || ''}" placeholder="Ex: São Paulo, Rio de Janeiro..." />
        </div>

        <button id="btn-save-manual-region" class="btn-secondary">Confirmar Região</button>
      </div>
    </div>
  `;

  // Handlers
  const overlay = container.querySelector('#region-modal-overlay');
  const closeBtn = container.querySelector('#btn-close-region-modal');
  const gpsBtn = container.querySelector('#btn-trigger-gps');
  const confirmBtn = container.querySelector('#btn-save-manual-region');

  const close = () => {
    overlay.classList.remove('active');
    setTimeout(() => { container.innerHTML = ''; onClose(); }, 250);
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  gpsBtn.addEventListener('click', async () => {
    gpsBtn.disabled = true;
    gpsBtn.innerHTML = '<span>Detectando GPS...</span>';
    try {
      const reg = await geoService.detectGPSLocation();
      showToast(`📍 Localização detectada: ${reg.city} - ${reg.uf}`);
      onRegionSelected(reg);
      close();
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
      gpsBtn.disabled = false;
      gpsBtn.innerHTML = '<span>Usar Localização Atual via GPS</span>';
    }
  });

  confirmBtn.addEventListener('click', () => {
    const uf = container.querySelector('#select-state').value;
    const cityInput = container.querySelector('#input-city').value.trim() || 'Principal';
    geoService.setRegion(uf, cityInput, false);
    showToast(`Região atualizada para ${uf} - ${cityInput}`);
    onRegionSelected(geoService.getRegion());
    close();
  });
}
