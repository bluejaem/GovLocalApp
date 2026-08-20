// Componente de Navegacao Inferior estilo App Mobile (Bottom Nav Bar)

export function renderBottomNav(container, activeTab, onTabChange) {
  container.innerHTML = `
    <nav class="bottom-nav">
      <button class="nav-item ${activeTab === 'home' ? 'active' : ''}" data-tab="home">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Início</span>
      </button>

      <button class="nav-item ${activeTab === 'mapper' ? 'active' : ''}" data-tab="mapper">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>Sites .gov</span>
      </button>

      <button class="nav-item emergency-tab ${activeTab === 'emergency' ? 'active' : ''}" data-tab="emergency">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>Emergência</span>
      </button>

      <button class="nav-item ${activeTab === 'favorites' ? 'active' : ''}" data-tab="favorites">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        <span>Favoritos</span>
      </button>

      <button class="nav-item ${activeTab === 'profile' ? 'active' : ''}" data-tab="profile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Perfil</span>
      </button>
    </nav>
  `;

  container.querySelectorAll('.nav-item').forEach(button => {
    button.addEventListener('click', (e) => {
      const tab = e.currentTarget.getAttribute('data-tab');
      onTabChange(tab);
    });
  });
}
