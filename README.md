# 🏛️ GovLocal App

**GovLocal** é uma aplicação web mobile-first voltada à cidadania digital e segurança pública. O aplicativo utiliza a geolocalização do usuário (GPS) para identificar automaticamente seu estado e município, apresentando um catálogo curado e oficial de serviços públicos (`.gov.br`), portais municipais e estaduais, além de uma central de emergência com discagem direta.

---

## 📱 Principais Funcionalidades

- **📍 Geolocalização Automática via GPS:** Identificação do estado e cidade atual via *Reverse Geocoding* (OpenStreetMap).
- **🌐 Catálogo de Portais Públicos:** Acesso rápido a portais de Saúde (SUS), Segurança (BO Online), Trânsito (Detran/CNH), Impostos (Receita/CPF), Trabalho (INSS/CLT) e Educação (ENEM/MEC).
- **🚨 Central de Emergência (Disca-Fácil):** Telefones de utilidade pública e resgate (190, 192, 193, 180, 199, etc.) com cópia facilitada das coordenadas de GPS para o atendente.
- **⭐ Favoritos & Sessão:** Salvamento local de portais favoritos do cidadão via `localStorage`.
- **💻 Modo Responsivo & Simulador Desktop:** Permite testar o fluxo com moldura de smartphone diretamente no navegador do computador.

---

## 🛠️ Stack Tecnológica

- **Frontend:** Vanilla JavaScript (ES Modules), HTML5 semântico, CSS3 (Design System com CSS Variables).
- **Bundler & Dev Server:** [Vite](https://vitejs.dev/)
- **Geocodificação Reversa:** API Nominatim (OpenStreetMap)
- **Armazenamento:** LocalStorage (Persistência no cliente)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 16 ou superior).

### Instalação e Execução

1. **Instalar as dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. O projeto estará acessível em `http://localhost:3000`.

---

## 📂 Estrutura do Projeto

```text
GovLocalApp/
├── index.html            # Ponto de entrada HTML
├── package.json          # Dependências e scripts
├── vite.config.js        # Configuração do Vite
├── public/
│   ├── favicon.svg       # Ícone do aplicativo
│   └── manifest.json     # Web App Manifest (PWA)
└── src/
    ├── app.js            # Controlador principal da SPA
    ├── components/       # Componentes de interface
    ├── css/              # Folhas de estilo modulares
    ├── data/             # Base de dados estática (.gov e emergência)
    └── services/         # Serviços de autenticação e geolocalização
```

---

## 📄 Licença

Este projeto é desenvolvido para fins extensionistas e educacionais.
