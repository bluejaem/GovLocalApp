// Servico de Autenticacao Simples e Gerenciamento de Favoritos

const AUTH_USER_KEY = 'govlocal_user_session';
const FAVORITES_KEY = 'govlocal_favorites';

export const authService = {
  currentUser: null,
  favorites: new Set(),

  init() {
    // Carregar Sessao
    const savedUser = localStorage.getItem(AUTH_USER_KEY);
    if (savedUser) {
      try {
        this.currentUser = JSON.parse(savedUser);
      } catch (e) {
        console.warn('Erro ao restaurar usuário', e);
      }
    }

    // Carregar Favoritos
    const savedFavs = localStorage.getItem(FAVORITES_KEY);
    if (savedFavs) {
      try {
        const arr = JSON.parse(savedFavs);
        this.favorites = new Set(arr);
      } catch (e) {
        this.favorites = new Set(['govbr-main', 'sus-digital']);
      }
    } else {
      // Favoritos padrao iniciais
      this.favorites = new Set(['govbr-main', 'sus-digital', 'sp-poupatempo']);
    }
  },

  isLoggedIn() {
    return !!this.currentUser;
  },

  getUser() {
    return this.currentUser || { name: 'Cidadão Visitante', email: 'visitante@govlocal.app', isGuest: true };
  },

  login(email, password, name = '') {
    if (!email || !email.includes('@')) {
      throw new Error('Informe um e-mail válido.');
    }

    const userName = name || email.split('@')[0];
    this.currentUser = {
      email,
      name: userName.charAt(0).toUpperCase() + userName.slice(1),
      isGuest: false,
      loginTime: new Date().toISOString()
    };

    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(this.currentUser));
    return this.currentUser;
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem(AUTH_USER_KEY);
  },

  toggleFavorite(siteId) {
    if (this.favorites.has(siteId)) {
      this.favorites.delete(siteId);
    } else {
      this.favorites.add(siteId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(this.favorites)));
    return this.favorites.has(siteId);
  },

  isFavorite(siteId) {
    return this.favorites.has(siteId);
  },

  getFavoriteIds() {
    return Array.from(this.favorites);
  }
};

authService.init();
