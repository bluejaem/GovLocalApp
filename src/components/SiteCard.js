// Componente para Card de Site Governamental (.gov / .gov.br)
import { authService } from '../services/authService.js';

export function createSiteCardHTML(site, onToggleFavorite) {
  const isFav = authService.isFavorite(site.id);
  const scopeClass = site.scope ? `scope-${site.scope.toLowerCase()}` : '';

  return `
    <article class="site-card" data-id="${site.id}">
      <div class="site-card-top">
        <div class="site-info">
          <div class="site-icon-wrapper">
            ${site.icon || '🏛️'}
          </div>
          <div class="site-details">
            <h3 class="site-title">${site.title}</h3>
            <div class="site-domain">
              <span>🔒 ${site.domain}</span>
            </div>
          </div>
        </div>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-site-id="${site.id}" title="Favoritar Site">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </button>
      </div>

      <p class="site-description">${site.description}</p>

      <div class="site-card-bottom">
        <div class="tag-list">
          <span class="tag-badge ${scopeClass}">${site.scope}</span>
          ${site.uf !== 'BR' ? `<span class="tag-badge">${site.uf}</span>` : ''}
          ${site.tags ? site.tags.map(t => `<span class="tag-badge">${t}</span>`).join('') : ''}
        </div>

        <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="open-link-btn" title="Abrir site oficial .gov em nova aba">
          <span>Acessar</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>
    </article>
  `;
}
