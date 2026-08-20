// Componente Modal de Autenticacao Simples
import { authService } from '../services/authService.js';

export function renderAuthModal(container, onClose, onAuthSuccess, showToast) {
  const isLogged = authService.isLoggedIn();
  const user = authService.getUser();

  container.innerHTML = `
    <div class="modal-overlay active" id="auth-modal-overlay">
      <div class="modal-sheet">
        <div class="modal-header">
          <h2 class="modal-title">${isLogged ? 'Sua Conta Cidadão' : 'Acesse o GovLocal'}</h2>
          <button class="close-modal-btn" id="btn-close-auth-modal">✕</button>
        </div>

        ${isLogged ? `
          <div style="text-align: center; padding: 10px 0 20px 0;">
            <div style="width: 64px; height: 64px; background: var(--primary-50); color: var(--primary-600); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800; margin: 0 auto 12px auto;">
              ${user.name.charAt(0)}
            </div>
            <h3 style="font-size: 1.1rem; font-weight: 700;">${user.name}</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted);">${user.email}</p>
          </div>
          <button id="btn-logout" class="btn-secondary" style="color: var(--danger-600); border-color: var(--danger-500);">Sair da Conta</button>
        ` : `
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
            Faça login simples para sincronizar seus sites favoritos e salvar suas preferências regionais.
          </p>

          <form id="auth-form">
            <div class="form-group">
              <label class="form-label">Nome Completo:</label>
              <input type="text" id="auth-name" class="form-input" placeholder="Ex: Maria Silva" />
            </div>

            <div class="form-group">
              <label class="form-label">E-mail Cidadão:</label>
              <input type="email" id="auth-email" class="form-input" placeholder="seu-email@exemplo.com" required />
            </div>

            <div class="form-group">
              <label class="form-label">Senha:</label>
              <input type="password" id="auth-password" class="form-input" placeholder="••••••••" required />
            </div>

            <button type="submit" class="btn-primary">Entrar no Aplicativo</button>
            <button type="button" id="btn-continue-guest" class="btn-secondary">Continuar como Visitante</button>
          </form>
        `}
      </div>
    </div>
  `;

  const overlay = container.querySelector('#auth-modal-overlay');
  const closeBtn = container.querySelector('#btn-close-auth-modal');

  const close = () => {
    overlay.classList.remove('active');
    setTimeout(() => { container.innerHTML = ''; onClose(); }, 250);
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  if (isLogged) {
    container.querySelector('#btn-logout').addEventListener('click', () => {
      authService.logout();
      showToast('Você saiu da sua conta.');
      onAuthSuccess();
      close();
    });
  } else {
    container.querySelector('#auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = container.querySelector('#auth-email').value;
      const name = container.querySelector('#auth-name').value;
      const pass = container.querySelector('#auth-password').value;

      try {
        authService.login(email, pass, name);
        showToast(`Bem-vindo, ${authService.getUser().name}!`);
        onAuthSuccess();
        close();
      } catch (err) {
        showToast(`⚠️ ${err.message}`);
      }
    });

    container.querySelector('#btn-continue-guest').addEventListener('click', () => {
      showToast('Navegando no modo visitante.');
      close();
    });
  }
}
