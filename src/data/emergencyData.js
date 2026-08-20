// Base de Dados de Telefones de Emergência e Utilidade Pública no Brasil
export const EMERGENCY_CONTACTS = [
  {
    id: 'pm-190',
    number: '190',
    name: 'Polícia Militar',
    description: 'Emergências policiais, assaltos, furtos, violência ou crimes em andamento.',
    category: 'Segurança',
    badgeColor: 'danger',
    priority: 1
  },
  {
    id: 'samu-192',
    number: '192',
    name: 'SAMU - Médico',
    description: 'Atendimento móvel de urgência médica, acidentes graves, paradas e infartos.',
    category: 'Saúde',
    badgeColor: 'danger',
    priority: 2
  },
  {
    id: 'bombeiros-193',
    number: '193',
    name: 'Corpo de Bombeiros',
    description: 'Incêndios, salvamentos, resgate de vítimas de trânsito e vazamento de gás.',
    category: 'Resgate',
    badgeColor: 'danger',
    priority: 3
  },
  {
    id: 'mulher-180',
    number: '180',
    name: 'Central da Mulher',
    description: 'Denúncia de violência contra a mulher, apoio psicológico e orientação jurídica.',
    category: 'Direitos',
    badgeColor: 'amber',
    priority: 4
  },
  {
    id: 'defesa-civil-199',
    number: '199',
    name: 'Defesa Civil',
    description: 'Alertas de alagamento, deslizamentos de terra, tempestades e desastres.',
    category: 'Resgate',
    badgeColor: 'amber',
    priority: 5
  },
  {
    id: 'direitos-humanos-100',
    number: '100',
    name: 'Disque Direitos Humanos',
    description: 'Denúncias de violações de direitos de crianças, idosos e pessoas com deficiência.',
    category: 'Direitos',
    badgeColor: 'amber',
    priority: 6
  },
  {
    id: 'prf-191',
    number: '191',
    name: 'Polícia Rodoviária Federal',
    description: 'Acidentes, socorro mecânico e ocorrências nas rodovias federais (BRs).',
    category: 'Trânsito',
    badgeColor: 'neutral',
    priority: 7
  },
  {
    id: 'disque-denuncia-181',
    number: '181',
    name: 'Disque Denúncia',
    description: 'Canal 100% anônimo para informação sobre foragidos, tráficos e crimes.',
    category: 'Segurança',
    badgeColor: 'neutral',
    priority: 8
  }
];

export const EMERGENCY_TIPS = [
  {
    title: 'O que informar na ligação?',
    icon: '📍',
    text: 'Mantenha a calma. Informe primeiro seu endereço exato ou ponto de referência, número de vítimas e o estado de consciência delas.'
  },
  {
    title: 'Não desligue sem autorização',
    icon: '📞',
    text: 'O atendente da polícia ou bombeiro pode te dar instruções vitais de primeiros socorros enquanto a viatura se desloca.'
  },
  {
    title: 'Localização via GPS',
    icon: '🗺️',
    text: 'Copie suas coordenadas de GPS acima no aplicativo para ler direto ao atendente de emergência.'
  }
];
