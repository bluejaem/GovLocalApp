// Catálogo Extenso de Portais Governamentais (.gov / .gov.br) do Brasil

export const GOV_CATEGORIES = [
  { id: 'all', name: 'Todos os Serviços', icon: '🌐' },
  { id: 'saude', name: 'Saúde & SUS', icon: '🩺' },
  { id: 'seguranca', name: 'Segurança & BO', icon: '🚔' },
  { id: 'transito', name: 'Trânsito & CNH', icon: '🚗' },
  { id: 'impostos', name: 'Impostos & CPF', icon: '💰' },
  { id: 'educacao', name: 'Educação & ENEM', icon: '🎓' },
  { id: 'trabalho', name: 'Trabalho & INSS', icon: '💼' },
  { id: 'cidadao', name: 'Serviços ao Cidadão', icon: '🏛️' }
];

export const GOV_SITES_DATABASE = [
  // --- NÍVEL FEDERAL ---
  {
    id: 'govbr-main',
    title: 'Portal Gov.br - Plataforma Única do Governo',
    domain: 'gov.br',
    url: 'https://www.gov.br',
    category: 'cidadao',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '🏛️',
    description: 'Acesso único a milhares de serviços públicos digitais, assinatura eletrônica, documentos e agendamentos federais.',
    tags: ['Documentos', 'Identidade Digital', 'Serviços'],
    rating: 4.9
  },
  {
    id: 'sus-digital',
    title: 'Meu SUS Digital (Conecte SUS)',
    domain: 'meususduto.saude.gov.br',
    url: 'https://meususdutodigital.saude.gov.br',
    category: 'saude',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '🩺',
    description: 'Histórico de vacinas, carteira nacional de vacinação, agendamentos do SUS, cartão do SUS e consultas médicas.',
    tags: ['Vacinas', 'Cartão SUS', 'Consultas'],
    rating: 4.8
  },
  {
    id: 'receita-federal',
    title: 'Receita Federal - e-CAC & CPF',
    domain: 'receita.fazenda.gov.br',
    url: 'https://www.gov.br/receitafederal',
    category: 'impostos',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '💰',
    description: 'Declaração de Imposto de Renda (IRPF), consulta e regularização de CPF, Certidões Negativas e atendimento e-CAC.',
    tags: ['CPF', 'IRPF', 'Impostos'],
    rating: 4.7
  },
  {
    id: 'meu-inss',
    title: 'Meu INSS - Aposentadorias e Extratos',
    domain: 'meu.inss.gov.br',
    url: 'https://meu.inss.gov.br',
    category: 'trabalho',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '💼',
    description: 'Solicitação de benefícios previdenciários, auxílio-doença, extrato CNIS, simulação de aposentadoria e perícias.',
    tags: ['INSS', 'Aposentadoria', 'CNIS'],
    rating: 4.6
  },
  {
    id: 'carteira-trabalho',
    title: 'Carteira de Trabalho Digital & Seguro Desemprego',
    domain: 'gov.br/trabalho',
    url: 'https://www.gov.br/pt-br/temas/carteira-de-trabalho-digital',
    category: 'trabalho',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '💼',
    description: 'Consulta de contratos de trabalho registrados, FGTS, abono salarial PIS/Pasep e solicitação de Seguro Desemprego.',
    tags: ['CLT', 'PIS', 'Seguro Desemprego'],
    rating: 4.8
  },
  {
    id: 'mec-enem',
    title: 'Portal do MEC & Inscrição ENEM / SISU',
    domain: 'enem.inep.gov.br',
    url: 'https://enem.inep.gov.br',
    category: 'educacao',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '🎓',
    description: 'Inscrições e notas do ENEM, acesso ao SISU, ProUni, FIES e consulta a diplomas de instituições credenciadas.',
    tags: ['ENEM', 'SISU', 'Faculdade'],
    rating: 4.7
  },
  {
    id: 'prf-online',
    title: 'Polícia Rodoviária Federal - DAT & Multas',
    domain: 'prf.gov.br',
    url: 'https://www.gov.br/prf',
    category: 'seguranca',
    scope: 'Federal',
    uf: 'BR',
    city: 'Nacional',
    icon: '🚔',
    description: 'Declaração de acidente de trânsito online (DAT), consulta de veículos guinchados e multas em rodovias BR.',
    tags: ['Acidentes', 'Multas BR', 'Rodovias'],
    rating: 4.5
  },

  // --- SÃO PAULO (SP) ---
  {
    id: 'sp-poupatempo',
    title: 'Poupatempo SP Digital',
    domain: 'poupatempo.sp.gov.br',
    url: 'https://www.poupatempo.sp.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'SP',
    city: 'São Paulo',
    icon: '🏛️',
    description: 'Agendamento de RG, renovação de CNH, atestado de antecedentes criminais e mais de 250 serviços presenciais e digitais.',
    tags: ['Poupatempo', 'RG', 'Agendamentos'],
    rating: 4.9
  },
  {
    id: 'sp-detran',
    title: 'Detran-SP - CNH, IPVA e Licenciamento',
    domain: 'detran.sp.gov.br',
    url: 'https://www.detran.sp.gov.br',
    category: 'transito',
    scope: 'Estadual',
    uf: 'SP',
    city: 'São Paulo',
    icon: '🚗',
    description: 'Consulta de pontos na CNH, pagamento de IPVA e taxa de licenciamento anual de veículos no estado de São Paulo.',
    tags: ['Detran SP', 'IPVA', 'Licenciamento'],
    rating: 4.6
  },
  {
    id: 'sp-policia-civil',
    title: 'Delegacia Eletrônica SP (BO Online)',
    domain: 'delegaciaeletronica.policiacivil.sp.gov.br',
    url: 'https://www.delegaciaeletronica.policiacivil.sp.gov.br',
    category: 'seguranca',
    scope: 'Estadual',
    uf: 'SP',
    city: 'São Paulo',
    icon: '🚔',
    description: 'Registro online de boletins de ocorrência para furto, roubo, perda de documentos, desaparecimento e violência doméstica.',
    tags: ['BO Online', 'Polícia Civil SP', 'Ocorrência'],
    rating: 4.8
  },
  {
    id: 'sp-capital-prefeitura',
    title: 'Prefeitura de São Paulo - SP156',
    domain: 'sp156.prefeitura.sp.gov.br',
    url: 'https://sp156.prefeitura.sp.gov.br',
    category: 'cidadao',
    scope: 'Municipal',
    uf: 'SP',
    city: 'São Paulo',
    icon: '🏢',
    description: 'Portal de atendimento ao cidadão da capital paulista: tapa-buraco, poda de árvores, iluminação e IPTU.',
    tags: ['IPTU', 'Prefeitura SP', 'SP156'],
    rating: 4.5
  },

  // --- RIO DE JANEIRO (RJ) ---
  {
    id: 'rj-detran',
    title: 'Detran-RJ - Serviços e Agendamentos',
    domain: 'detran.rj.gov.br',
    url: 'http://www.detran.rj.gov.br',
    category: 'transito',
    scope: 'Estadual',
    uf: 'RJ',
    city: 'Rio de Janeiro',
    icon: '🚗',
    description: 'Posto digital do Detran RJ para identidades, habilitação de condutores e vistoria veicular.',
    tags: ['Detran RJ', 'Vistoria', 'CNH'],
    rating: 4.4
  },
  {
    id: 'rj-policia-civil',
    title: 'Polícia Civil RJ - DEDIC (BO Online)',
    domain: 'policiacivil.rj.gov.br',
    url: 'https://www.policiacivil.rj.gov.br',
    category: 'seguranca',
    scope: 'Estadual',
    uf: 'RJ',
    city: 'Rio de Janeiro',
    icon: '🚔',
    description: 'Registro de ocorrências policiais pela internet no estado do Rio de Janeiro.',
    tags: ['BO Online', 'Polícia RJ'],
    rating: 4.5
  },
  {
    id: 'rj-prefeitura-carioca',
    title: 'Carioca Digital - Prefeitura do Rio',
    domain: 'carioca.rio.gov.br',
    url: 'https://carioca.rio.gov.br',
    category: 'cidadao',
    scope: 'Municipal',
    uf: 'RJ',
    city: 'Rio de Janeiro',
    icon: '🏛️',
    description: 'Serviços municipais da cidade do Rio de Janeiro: guias de IPTU, alvarás, multas de trânsito e agendamentos de saúde.',
    tags: ['IPTU Rio', 'Carioca Digital'],
    rating: 4.7
  },

  // --- MINAS GERAIS (MG) ---
  {
    id: 'mg-mgapp',
    title: 'Portal MG.GOV.BR & UAI Minas',
    domain: 'mg.gov.br',
    url: 'https://www.mg.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'MG',
    city: 'Belo Horizonte',
    icon: '🏛️',
    description: 'Central de serviços do estado de Minas Gerais: agendamentos na UAI, emissão de RG e certidões estaduais.',
    tags: ['UAI', 'Minas Gerais', 'Certidões'],
    rating: 4.8
  },
  {
    id: 'mg-detran',
    title: 'Detran-MG - Veículos e IPVA',
    domain: 'detran.mg.gov.br',
    url: 'https://www.detran.mg.gov.br',
    category: 'transito',
    scope: 'Estadual',
    uf: 'MG',
    city: 'Belo Horizonte',
    icon: '🚗',
    description: 'Consulta de IPVA de Minas Gerais, leilões de veículos e carteira de motorista.',
    tags: ['Detran MG', 'IPVA MG'],
    rating: 4.6
  },
  {
    id: 'mg-prefeitura-bh',
    title: 'Prefeitura de Belo Horizonte (PBH)',
    domain: 'pbh.gov.br',
    url: 'https://prefeitura.pbh.gov.br',
    category: 'cidadao',
    scope: 'Municipal',
    uf: 'MG',
    city: 'Belo Horizonte',
    icon: '🏛️',
    description: 'Portal de serviços da capital mineira: postos de saúde de BH, IPTU, passe livre e solicitações urbanas.',
    tags: ['PBH', 'Belo Horizonte', 'IPTU'],
    rating: 4.6
  },

  // --- RIO GRANDE DO SUL (RS) ---
  {
    id: 'rs-rsgov',
    title: 'Portal rs.gov.br - Governo do RS',
    domain: 'rs.gov.br',
    url: 'https://www.rs.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'RS',
    city: 'Porto Alegre',
    icon: '🏛️',
    description: 'Serviços unificados do Rio Grande do Sul: Nota Fiscal Gaúcha, Tudo Fácil e defesa civil.',
    tags: ['Tudo Fácil', 'Nota Gaúcha', 'RS'],
    rating: 4.8
  },
  {
    id: 'rs-detran',
    title: 'Detran-RS - Habilitação e Veículos',
    domain: 'detran.rs.gov.br',
    url: 'https://www.detran.rs.gov.br',
    category: 'transito',
    scope: 'Estadual',
    uf: 'RS',
    city: 'Porto Alegre',
    icon: '🚗',
    description: 'Consulta de infrações, pontuação e licenciamento de veículos gaúchos.',
    tags: ['Detran RS', 'IPVA RS'],
    rating: 4.5
  },

  // --- PARANÁ (PR) ---
  {
    id: 'pr-pii',
    title: 'Portal PIÁ - Paraná Inteligência Artificial',
    domain: 'pia.pr.gov.br',
    url: 'https://www.pia.pr.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'PR',
    city: 'Curitiba',
    icon: '🤖',
    description: 'Assistente inteligente do estado do Paraná para agendamento de RG, consultas do Nota Paraná e serviços de saúde.',
    tags: ['PIÁ', 'Nota Paraná', 'Curitiba'],
    rating: 4.9
  },

  // --- BAHIA (BA) ---
  {
    id: 'ba-sac',
    title: 'SAC Digital Bahia - Governo da Bahia',
    domain: 'sacdigital.ba.gov.br',
    url: 'https://www.sacdigital.ba.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'BA',
    city: 'Salvador',
    icon: '🏛️',
    description: 'Plataforma oficial do SAC para agendamento de RG, Detran BA e certidões estaduais na Bahia.',
    tags: ['SAC BA', 'Salvador', 'Bahia'],
    rating: 4.7
  },

  // --- DISTRITO FEDERAL (DF) ---
  {
    id: 'df-gov',
    title: 'Portal do Governo do Distrito Federal (GDF)',
    domain: 'df.gov.br',
    url: 'https://www.df.gov.br',
    category: 'cidadao',
    scope: 'Estadual',
    uf: 'DF',
    city: 'Brasília',
    icon: '🏛️',
    description: 'Serviços ao cidadão em Brasília: Na Hora DF, Na Hora Saúde, IPVA DF e agendamentos públicos.',
    tags: ['GDF', 'Brasília', 'Na Hora'],
    rating: 4.8
  }
];

export const BRAZIL_STATES = [
  { uf: 'TODOS', name: 'Todas as Regiões (Brasil)' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'BA', name: 'Bahia' },
  { uf: 'PE', name: 'Pernambuco' },
  { uf: 'CE', name: 'Ceará' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'ES', name: 'Espírito Santo' }
];
