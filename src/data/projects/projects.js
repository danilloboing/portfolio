export const projects = [
    {
        id: 'fuel-optimizer',
        name: 'Fuel Optimizer',
        tagline: {
            pt: 'Planejador inteligente de abastecimento',
            en: 'Intelligent fueling planner',
        },
        description: {
            pt: 'Engine de otimização que gera planos de abastecimento de menor custo para motoristas em postos Pilot Flying J ao longo da rota. Projetado e implementado de ponta a ponta como iniciativa solo, em uso ativo pelos dispatchers da frota Billor.',
            en: 'Optimization engine that generates minimum-cost fueling plans for truck drivers across Pilot Flying J stations along their route. Designed and implemented end-to-end as a solo initiative, in active use by Billor fleet dispatchers.',
        },
        bullets: [
            {
                pt: 'Algoritmo de Dynamic Programming com tabela de custo 2D (estações × níveis de combustível em passos de 1 galão) que avalia toda combinação válida de reabastecimento e backtracks para reconstruir a sequência ótima de paradas.',
                en: 'Dynamic Programming algorithm with a 2D cost table (stations × fuel levels in 1-gallon steps) that evaluates every valid refueling combination and backtracks to reconstruct the optimal stop sequence.',
            },
            {
                pt: 'Pipeline de pré-processamento com filtragem de estações, cálculo de crédito IFTA e preço efetivo, e dominance pruning (remove estações dominadas em janelas de 10 milhas) para reduzir o espaço do DP sem perda de qualidade.',
                en: 'Preprocessing pipeline with station filtering, IFTA credit and effective price calculation, and dominance pruning (removes dominated stations within 10-mile windows) to reduce DP search space without quality loss.',
            },
            {
                pt: 'Validador pós-otimização que simula a rota completa, capturando fuel-below-zero, tank overflow, violações de reserva e avisos de baixo combustível antes do plano ir para o motorista.',
                en: 'Post-optimization validator that simulates the full route, catching fuel-below-zero, tank overflow, reserve violations, and low-fuel warnings before the plan reaches the driver.',
            },
            {
                pt: 'Múltiplas camadas de preço por estação — do preço de bomba até o custo efetivo após créditos e desvio — garantindo que o DP otimize sobre economia real.',
                en: 'Multiple price layers per station — from pump price down to effective cost after credits and detour — ensuring the DP optimizes on real economics.',
            },
        ],
        context: {
            pt: 'Billor · Projeto solo · Em produção',
            en: 'Billor · Solo project · In production',
        },
        status: 'in-production',
        period: '2024 – Present',
        stack: ['NestJS', 'Node.js', 'TypeScript', 'Dynamic Programming', 'PostgreSQL'],
        impact: {
            metric: {
                pt: 'Redução do combustível como % do valor da carga: de 33–40% (sem otimizador) para 22–27% (com otimizador) em operações reais.',
                en: 'Fuel cost as % of load value dropped from 33–40% (without optimizer) to 22–27% (with optimizer) across real operations.',
            },
            value: '10–15pp',
        },
        links: [],
    },
    {
        id: 'frada',
        name: 'FRADA — NGO Digital Platform',
        tagline: {
            pt: 'Plataforma digital para ONG de proteção animal',
            en: 'Digital platform for an animal-protection NGO',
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
