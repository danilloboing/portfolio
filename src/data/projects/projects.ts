import type { Project } from './projects.types';

export const projects: readonly Project[] = [
  {
    id: 'fuel-optimizer',
    name: 'Fuel Optimizer',
    tagline: {
      pt: 'Planejador inteligente de abastecimento',
      en: 'Intelligent fueling planner',
    },
    description: {
      pt: 'Planejador automatizado de abastecimento que gera planos de menor custo para motoristas em postos Pilot Flying J ao longo da rota. Em uso ativo pelos dispatchers da frota Billor.',
      en: 'Automated fueling planner that generates minimum-cost plans for truck drivers across Pilot Flying J stations along their route. In active use by Billor fleet dispatchers.',
    },
    bullets: null,
    narrative: {
      problem: {
        pt: 'Dispatchers escolhiam paradas de combustível manualmente. O custo do combustível chegava a 33–40% do valor da carga.',
        en: 'Dispatchers picked fueling stops by hand. Fuel cost was reaching 33–40% of load value.',
      },
      solution: {
        pt: 'Construí end-to-end um planejador automatizado de abastecimento integrado à rota do motorista, em produção na frota.',
        en: 'I built an end-to-end automated fueling planner integrated with the driver route, running in production across the fleet.',
      },
      outcomeHeadline: {
        pt: 'Em uso ativo por dispatchers Billor.',
        en: 'In active use by Billor dispatchers.',
      },
    },
    context: {
      pt: 'Billor · Projeto solo · Em produção',
      en: 'Billor · Solo project · In production',
    },
    status: 'in-production',
    period: '2024 – Present',
    stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL'],
    impact: {
      metric: {
        pt: 'Redução do combustível como % do valor da carga: de 33–40% para 22–27%.',
        en: 'Fuel cost as % of load value dropped from 33–40% to 22–27%.',
      },
      value: '10–15pp',
    },
    links: [],
  },
  {
    id: 'frada',
    name: 'FRADA — NGO Digital Platform',
    tagline: {
      pt: 'FRADA (Frente de Ação Pelos Direitos dos Animais) · Plataforma digital',
      en: 'FRADA (Animal Rights Action Front) · Digital platform',
    },
    description: {
      pt: 'Continuei como engenheiro voluntário após o PetGuard — plataforma web que digitaliza e automatiza a gestão da FRADA — conquistar o 2º lugar nacional no Desafio de Projetos Integradores 2025 (UniSENAI, etapa nacional). A plataforma substituiu fluxos baseados em Instagram para denúncias, doações e adoções.',
      en: 'Continued as volunteer engineer after PetGuard — a web platform digitizing and automating FRADA management — won 2nd place nationally at Desafio de Projetos Integradores 2025 (UniSENAI, National Stage). The platform replaced Instagram-based workflows for reports, donations, and adoptions.',
    },
    bullets: [
      {
        pt: 'Responsável pela arquitetura e desenvolvimento da API em NestJS com estrutura modular e escalável.',
        en: 'Owned API architecture and development in NestJS with a modular, scalable structure.',
      },
      {
        pt: 'Definição de infraestrutura cloud: VMs, storage e integrações com serviços gerenciados.',
        en: 'Defined cloud infrastructure: VMs, storage, and managed-service integrations.',
      },
      {
        pt: 'Construí features de backend para gestão de usuários, denúncias de maus-tratos e fluxos de adoção.',
        en: 'Built backend features for user management, animal-abuse reports, and adoption workflows.',
      },
    ],
    narrative: null,
    context: {
      pt: 'FRADA · Voluntário · 2º lugar nacional',
      en: 'FRADA · Volunteer · 2nd national place',
    },
    status: 'in-production',
    period: '2025 – Present',
    stack: ['NestJS', 'Node.js', 'Vue.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Cloud'],
    impact: null,
    links: [],
  },
];
