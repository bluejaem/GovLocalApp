// Componente de Central de Emergencia com Disca-Facil
import { EMERGENCY_CONTACTS, EMERGENCY_TIPS } from '../data/emergencyData.js';
import { geoService } from '../services/geoService.js';

export function renderEmergencyTab(container, showToast) {
  const region = geoService.getRegion();
  const coordsText = region.lat && region.lon 
    ? `Lat: ${region.lat.toFixed(4)}, Lon: ${region.lon.toFixed(4)} (${region.city} - ${region.uf})`
    : `${region.city} - ${region.uf} (GPS aproximado)`;

  container.innerHTML = `
    <div class="emergency-header-card">
      <h2 class="emergency-title">Telefones de Emergência</h2>
      <p class="emergency-subtitle">Acesso direto a números de utilidade pública e resgate com 1 toque.</p>
      
      <div class="location-share-box">
        <div class="location-text">
          <span>📍 Sua Posição GPS:</span><br/>
          <strong id="gps-coords-display">${coordsText}</strong>
        </div>
        <button id="btn-copy-gps" class="copy-coords-btn">Copiar GPS</button>
      </div>
    </div>

    <div class="emergency-grid">
      ${EMERGENCY_CONTACTS.map(contact => `
        <div class="emergency-card">
          <div class="emergency-card-info">
            <div class="emergency-number-badge">${contact.number}</div>
            <div>
              <h3 class="emergency-label">${contact.name}</h3>
              <p class="emergency-desc">${contact.description}</p>
            </div>
          </div>
          <a href="tel:${contact.number}" class="call-now-btn" title="Ligar para ${contact.number}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>Ligar</span>
          </a>
        </div>
      `).join('')}
    </div>

    <div class="tips-section">
      <div class="section-header">
        <h3 class="section-title">Orientação para Atendimento de Emergência</h3>
      </div>
      ${EMERGENCY_TIPS.map(tip => `
        <div class="tip-item">
          <div class="tip-icon">${tip.icon}</div>
          <div class="tip-text">
            <strong>${tip.title}</strong>
            <span>${tip.text}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // Attach Event Listener for Copy GPS
  const copyBtn = container.querySelector('#btn-copy-gps');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(coordsText)
        .then(() => showToast('📍 Coordenadas de GPS copiadas para a área de transferência!'))
        .catch(() => showToast('Erro ao copiar coordenadas.'));
    });
  }
}
