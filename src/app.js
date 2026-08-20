// App JS - Ponto de Entrada do GovLocal Mobile App
import { GOV_CATEGORIES, GOV_SITES_DATABASE } from './data/govSitesData.js';
import { geoService } from './services/geoService.js';
import { authService } from './services/authService.js';
import { renderNavbar, updateHeaderRegionText } from './components/Navbar.js';
import { renderBottomNav } from './components/BottomNav.js';
import { createSiteCardHTML } from './components/SiteCard.js';
import { renderEmergencyTab } from './components/EmergencySheet.js';
import { renderRegionModal } from './components/RegionModal.js';
import { renderAuthModal } from './components/AuthModal.js';

class GovLocalApp {
  constructor() {
    this.activeTab = 'home';
    this.selectedCategory = 'all';
    this.searchQuery = '';
    this.isDeviceFrameEnabled = true;

    this.init();
  }

  init() {
    this.renderHeader();
    this.renderNavigation();
    this.renderAllTabs();
    this.setupEventListeners();

    // Auto-detect GPS on first load if not set
    const reg = geoService.getRegion();
    if (!reg.isAutoDetected) {
      setTimeout(() => this.showToast('📍 Dica: Clique na localização acima para ativar o GPS automático!'), 1500);
    }
  }

  // Toast Notification System
  showToast(message, duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">ℹ️</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // Render Navbar Superior
  renderHeader() {
    const root = document.getElementById('header-root');
    renderNavbar(
      root,
      () => this.openRegionModal(),
      () => this.openAuthModal(),
      () => this.toggleDeviceFrame()
    );
  }

  // Render Navigation Inferior
  renderNavigation() {
    const root = document.getElementById('bottom-nav-root');
    renderBottomNav(root, this.activeTab, (tab) => this.switchTab(tab));
  }

  // Switch Active Tab
  switchTab(tabId) {
    this.activeTab = tabId;
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.add('active');

    this.renderNavigation();
    this.renderCurrentTab();
  }

  // Render All Tabs Initial Content
  renderAllTabs() {
    this.renderHomeTab();
    this.renderMapperTab();
    this.renderEmergencyTab();
    this.renderFavoritesTab();
    this.renderProfileTab();
  }

  renderCurrentTab() {
    if (this.activeTab === 'home') this.renderHomeTab();
    else if (this.activeTab === 'mapper') this.renderMapperTab();
    else if (this.activeTab === 'emergency') this.renderEmergencyTab();
    else if (this.activeTab === 'favorites') this.renderFavoritesTab();
    else if (this.activeTab === 'profile') this.renderProfileTab();
  }

  // Filter Sites based on Region, Category and Search
  getFilteredSites() {
    const region = geoService.getRegion();

    return GOV_SITES_DATABASE.filter(site => {
      // Regiao Match: Federal sempre exibe, ou se UF bate com a regiao atual
      const regionMatch = site.scope === 'Federal' || site.uf === 'BR' || site.uf === region.uf;
      
      // Categoria Match
      const catMatch = this.selectedCategory === 'all' || site.category === this.selectedCategory;

      // Busca Match
      const q = this.searchQuery.toLowerCase();
      const searchMatch = !q || 
        site.title.toLowerCase().includes(q) || 
        site.description.toLowerCase().includes(q) ||
        site.domain.toLowerCase().includes(q) ||
        (site.tags && site.tags.some(t => t.toLowerCase().includes(q)));

      return regionMatch && catMatch && searchMatch;
    });
  }

  // TAB 1: INÍCIO / HERO
  renderHomeTab() {
    const root = document.getElementById('tab-home');
    const region = geoService.getRegion();
    const sites = this.getFilteredSites().slice(0, 5); // Top 5 recomendados

    root.innerHTML = `
      <!-- GPS Hero Banner -->
      <div style="background: linear-gradient(135deg, var(--primary-600), var(--primary-700)); color: white; border-radius: var(--radius-md); padding: 20px; margin-bottom: 20px; box-shadow: var(--shadow-md);">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
          <span style="font-size: 0.8rem; font-weight: 700; background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: var(--radius-full);">
            📍 SUA REGIÃO ATUAL
          </span>
          <button id="home-trigger-gps" style="background: white; color: var(--primary-700); border: none; font-size: 0.78rem; font-weight: 800; padding: 6px 12px; border-radius: var(--radius-full); cursor: pointer;">
            Usar GPS
          </button>
        </div>
        <h1 style="font-size: 1.3rem; font-weight: 800; line-height: 1.2; margin-bottom: 6px;">
          Portais Governamentais de ${region.city} (${region.uf})
        </h1>
        <p style="font-size: 0.85rem; opacity: 0.9;">
          Encontre rapidamente os sites oficiais .gov de saúde, segurança, impostos e trânsito da sua localização.
        </p>
      </div>

      <!-- Quick Emergency Bar Access -->
      <div style="background-color: var(--danger-bg); border: 1px solid rgba(239,68,68,0.3); border-radius: var(--radius-md); padding: 14px 16px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 1.5rem;">🚨</span>
          <div>
            <strong style="font-size: 0.95rem; color: var(--danger-600);">Emergência Rápida</strong>
            <p style="font-size: 0.78rem; color: var(--text-muted);">Disque 190, 192 ou 193 com 1 toque</p>
          </div>
        </div>
        <button id="home-goto-emergency" style="background-color: var(--danger-500); color: white; border: none; font-size: 0.8rem; font-weight: 700; padding: 8px 14px; border-radius: var(--radius-sm); cursor: pointer;">
          Acessar
        </button>
      </div>

      <!-- Section: Categorias -->
      <div class="section-header">
        <h2 class="section-title">Categorias de Serviços</h2>
      </div>
      <div class="category-scroll horizontal-scroll">
        ${GOV_CATEGORIES.map(cat => `
          <button class="category-pill ${this.selectedCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
            <span>${cat.icon}</span>
            <span>${cat.name}</span>
          </button>
        `).join('')}
      </div>

      <!-- Section: Recomendados -->
      <div class="section-header" style="margin-top: 10px;">
        <h2 class="section-title">Destaques da Sua Região</h2>
        <span class="section-count">${sites.length} sites</span>
      </div>
      
      <div class="site-cards-grid" id="home-sites-list">
        ${sites.map(site => createSiteCardHTML(site)).join('')}
      </div>
    `;

    // Handlers
    root.querySelector('#home-trigger-gps').addEventListener('click', async () => {
      try {
        const reg = await geoService.detectGPSLocation();
        updateHeaderRegionText();
        this.showToast(`📍 Região atualizada para ${reg.city} - ${reg.uf}`);
        this.renderHomeTab();
      } catch (err) {
        this.showToast(`⚠️ ${err.message}`);
      }
    });

    root.querySelector('#home-goto-emergency').addEventListener('click', () => {
      this.switchTab('emergency');
    });

    root.querySelectorAll('.category-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedCategory = e.currentTarget.getAttribute('data-cat');
        this.switchTab('mapper');
      });
    });

    this.attachCardEvents(root);
  }

  // TAB 2: MAPPER COMPLETO
  renderMapperTab() {
    const root = document.getElementById('tab-mapper');
    const filtered = this.getFilteredSites();
    const region = geoService.getRegion();

    root.innerHTML = `
      <div class="search-container">
        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="text" id="mapper-search-input" class="search-input" placeholder="Buscar por serviço (ex: IPVA, SUS, BO, CPF...)" value="${this.searchQuery}" />
      </div>

      <div class="category-scroll horizontal-scroll">
        ${GOV_CATEGORIES.map(cat => `
          <button class="category-pill ${this.selectedCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
            <span>${cat.icon}</span>
            <span>${cat.name}</span>
          </button>
        `).join('')}
      </div>

      <div class="section-header">
        <h2 class="section-title">Sites Mapeados em ${region.uf}</h2>
        <span class="section-count">${filtered.length} resultados</span>
      </div>

      ${filtered.length === 0 ? `
        <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <span style="font-size: 3rem;">🔍</span>
          <h3 style="font-size: 1rem; font-weight: 700; margin-top: 10px; color: var(--text-main);">Nenhum site governamental encontrado</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">Tente alterar os termos da busca ou mudar a região selecionada.</p>
          <button id="btn-clear-search" class="btn-secondary" style="margin-top: 16px; width: auto; padding: 8px 18px;">Limpar Busca</button>
        </div>
      ` : `
        <div class="site-cards-grid">
          ${filtered.map(site => createSiteCardHTML(site)).join('')}
        </div>
      `}
    `;

    // Handlers
    const input = root.querySelector('#mapper-search-input');
    input.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.renderMapperTab();
      // Restore cursor focus
      const newInput = document.getElementById('mapper-search-input');
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
      }
    });

    root.querySelectorAll('.category-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedCategory = e.currentTarget.getAttribute('data-cat');
        this.renderMapperTab();
      });
    });

    const clearBtn = root.querySelector('#btn-clear-search');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.searchQuery = '';
        this.selectedCategory = 'all';
        this.renderMapperTab();
      });
    }

    this.attachCardEvents(root);
  }

  // TAB 3: CENTRAL DE EMERGÊNCIA
  renderEmergencyTab() {
    const root = document.getElementById('tab-emergency');
    renderEmergencyTab(root, (msg) => this.showToast(msg));
  }

  // TAB 4: FAVORITOS
  renderFavoritesTab() {
    const root = document.getElementById('tab-favorites');
    const favIds = authService.getFavoriteIds();
    const favSites = GOV_SITES_DATABASE.filter(s => favIds.includes(s.id));

    root.innerHTML = `
      <div class="section-header" style="margin-top: 8px;">
        <h2 class="section-title">Seus Portais Favoritos</h2>
        <span class="section-count">${favSites.length} salvos</span>
      </div>

      ${favSites.length === 0 ? `
        <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <span style="font-size: 3rem;">⭐</span>
          <h3 style="font-size: 1rem; font-weight: 700; margin-top: 10px; color: var(--text-main);">Nenhum favorito salvo ainda</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">Clique na estrela dos cards de sites governamentais para salvar seu acesso rápido.</p>
          <button id="btn-explore-favs" class="btn-primary" style="margin-top: 16px; width: auto; padding: 10px 20px;">Explorar Sites .gov</button>
        </div>
      ` : `
        <div class="site-cards-grid">
          ${favSites.map(site => createSiteCardHTML(site)).join('')}
        </div>
      `}
    `;

    const exploreBtn = root.querySelector('#btn-explore-favs');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => this.switchTab('mapper'));
    }

    this.attachCardEvents(root);
  }

  // TAB 5: PERFIL E CONFIGURAÇÕES
  renderProfileTab() {
    const root = document.getElementById('tab-profile');
    const user = authService.getUser();
    const region = geoService.getRegion();

    root.innerHTML = `
      <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 20px; text-align: center; margin-bottom: 20px; box-shadow: var(--shadow-sm);">
        <div style="width: 70px; height: 70px; background: linear-gradient(135deg, var(--primary-500), var(--primary-700)); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 800; margin: 0 auto 12px auto; box-shadow: 0 4px 14px rgba(2,132,199,0.3);">
          ${user.name.charAt(0)}
        </div>
        <h2 style="font-size: 1.15rem; font-weight: 800;">${user.name}</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted);">${user.email}</p>
        <button id="profile-btn-auth" class="btn-secondary" style="margin-top: 14px; width: auto; padding: 8px 20px;">
          ${authService.isLoggedIn() ? 'Gerenciar Conta / Sair' : 'Fazer Login Simples'}
        </button>
      </div>

      <div class="section-header">
        <h3 class="section-title">Preferências Regionais</h3>
      </div>

      <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;">
        <div>
          <strong style="font-size: 0.95rem;">Estado & Município</strong>
          <p style="font-size: 0.8rem; color: var(--text-muted);">${region.uf} • ${region.city} (${region.isAutoDetected ? 'GPS Auto' : 'Manual'})</p>
        </div>
        <button id="profile-btn-region" class="btn-secondary" style="width: auto; padding: 6px 14px;">Alterar</button>
      </div>

      <div class="section-header">
        <h3 class="section-title">Sobre o GovLocal</h3>
      </div>

      <div style="background-color: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
        <p><strong>GovLocal v1.0.0</strong> - Aplicativo desenvolvido para mapear portais públicos <code>.gov.br</code> da região do usuário com geolocalização por GPS, telefones de emergência com discagem direta e login simples.</p>
      </div>
    `;

    root.querySelector('#profile-btn-auth').addEventListener('click', () => this.openAuthModal());
    root.querySelector('#profile-btn-region').addEventListener('click', () => this.openRegionModal());
  }

  // Attach Favorite Toggle Handlers
  attachCardEvents(container) {
    container.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const siteId = e.currentTarget.getAttribute('data-site-id');
        const isNowFav = authService.toggleFavorite(siteId);
        this.showToast(isNowFav ? '⭐ Adicionado aos favoritos!' : 'Removido dos favoritos.');
        this.renderCurrentTab();
      });
    });
  }

  // Open Modals
  openRegionModal() {
    const container = document.getElementById('modal-root');
    renderRegionModal(
      container,
      () => {},
      (newRegion) => {
        updateHeaderRegionText();
        this.renderCurrentTab();
      },
      (msg) => this.showToast(msg)
    );
  }

  openAuthModal() {
    const container = document.getElementById('modal-root');
    renderAuthModal(
      container,
      () => {},
      () => {
        this.renderHeader();
        this.renderCurrentTab();
      },
      (msg) => this.showToast(msg)
    );
  }

  // Toggle Device Frame on Desktop
  toggleDeviceFrame() {
    this.isDeviceFrameEnabled = !this.isDeviceFrameEnabled;
    document.body.classList.toggle('enable-device-frame', this.isDeviceFrameEnabled);
    document.body.classList.toggle('full-width', !this.isDeviceFrameEnabled);
    this.showToast(this.isDeviceFrameEnabled ? '📱 Moldura Mobile ativada' : '💻 Modo Largura Total ativado');
  }

  setupEventListeners() {
    window.addEventListener('resize', () => {
      updateHeaderRegionText();
    });
  }
}

// Inicializar Aplicativo ao carregar DOM
document.addEventListener('DOMContentLoaded', () => {
  window.app = new GovLocalApp();
});
