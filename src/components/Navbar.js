// Componente de Navegacao Superior (Header)
import { geoService } from '../services/geoService.js';
import { authService } from '../services/authService.js';

export function renderNavbar(container, onOpenRegionModal, onOpenAuthModal, onToggleDesktopFrame) {
  const region = geoService.getRegion();
  const user = authService.getUser();

  container.innerHTML = `
    <header class="app-header">
      <div class="brand-wrapper">
        <div class="brand-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 21h18"/>
            <path d="M6 18V11"/>
            <path d="M10 18V11"/>
            <path d="M14 18V11"/>
            <path d="M18 18V11"/>
            <polygon points="12 2 2 7 22 7 12 2"/>
          </svg>
        </div>
        <div class="brand-name">Gov<span>Local</span></div>
      </div>

      <button id="btn-change-region" class="location-badge-btn" title="Alterar Região ou Usar GPS">
        <span class="gps-dot"></span>
        <span id="header-region-text">${region.uf} • ${region.city}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
      </button>

      <div class="header-actions">
        <button id="btn-toggle-frame" class="icon-btn" title="Alternar Moldura Mobile no Desktop">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
        </button>

        <button id="btn-user-profile" class="icon-btn" title="Perfil / Login">
          ${authService.isLoggedIn() 
            ? `<span style="font-weight: 700; font-size: 0.85rem; color: var(--primary-500);">${user.name.charAt(0)}</span>`
            : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
          }
        </button>
      </div>
    </header>
  `;

  // Attach Event Listeners
  document.getElementById('btn-change-region').addEventListener('click', onOpenRegionModal);
  document.getElementById('btn-user-profile').addEventListener('click', onOpenAuthModal);
  document.getElementById('btn-toggle-frame').addEventListener('click', onToggleDesktopFrame);
}

export function updateHeaderRegionText() {
  const el = document.getElementById('header-region-text');
  if (el) {
    const r = geoService.getRegion();
    el.textContent = `${r.uf} • ${r.city}`;
  }
}
