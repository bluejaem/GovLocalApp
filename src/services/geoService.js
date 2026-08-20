// Servico de Geolocalizacao e Mapeamento de Regiao

const GEO_STORAGE_KEY = 'govlocal_user_region';

export const geoService = {
  currentRegion: {
    uf: 'SP',
    city: 'São Paulo',
    isAutoDetected: false,
    lat: null,
    lon: null
  },

  init() {
    const saved = localStorage.getItem(GEO_STORAGE_KEY);
    if (saved) {
      try {
        this.currentRegion = JSON.parse(saved);
      } catch (e) {
        console.warn('Erro ao carregar região salva', e);
      }
    }
  },

  getRegion() {
    return this.currentRegion;
  },

  setRegion(uf, city, isAuto = false, lat = null, lon = null) {
    this.currentRegion = { uf, city, isAutoDetected: isAuto, lat, lon };
    localStorage.setItem(GEO_STORAGE_KEY, JSON.stringify(this.currentRegion));
  },

  // Detecta posicao GPS via browser e resolve a cidade/estado
  async detectGPSLocation() {
    if (!navigator.geolocation) {
      throw new Error('Geolocalização não é suportada por este navegador.');
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          try {
            // Geocodificacao Reversa via Nominatim OpenStreetMap API
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
            );
            const data = await response.json();

            let uf = 'SP';
            let city = 'São Paulo';

            if (data && data.address) {
              const state = data.address.state || '';
              city = data.address.city || data.address.town || data.address.municipality || 'São Paulo';

              // Mapeamento de nome de estado para UF
              uf = this.mapStateToUF(state);
            }

            this.setRegion(uf, city, true, lat, lon);
            resolve(this.currentRegion);
          } catch (err) {
            // Em caso de falha na API de geocodificacao, salva coords e usa fallback
            this.setRegion('SP', 'São Paulo', true, lat, lon);
            resolve(this.currentRegion);
          }
        },
        (error) => {
          let msg = 'Erro ao obter localização por GPS.';
          if (error.code === error.PERMISSION_DENIED) {
            msg = 'Permissão de GPS negada. Escolha seu estado manualmente.';
          }
          reject(new Error(msg));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  },

  mapStateToUF(stateName) {
    const statesMap = {
      'São Paulo': 'SP',
      'Rio de Janeiro': 'RJ',
      'Minas Gerais': 'MG',
      'Rio Grande do Sul': 'RS',
      'Paraná': 'PR',
      'Bahia': 'BA',
      'Pernambuco': 'PE',
      'Ceará': 'CE',
      'Distrito Federal': 'DF',
      'Santa Catarina': 'SC',
      'Goiás': 'GO',
      'Espírito Santo': 'ES',
      'Maranhão': 'MA',
      'Amazonas': 'AM',
      'Pará': 'PA'
    };

    for (const [key, uf] of Object.entries(statesMap)) {
      if (stateName.toLowerCase().includes(key.toLowerCase())) {
        return uf;
      }
    }
    return 'SP';
  }
};

geoService.init();
