export const experiences = [
    {
        id: 'billor-l2',
        level: 'L2',
        title: {
            pt: 'Software Engineer L2',
            en: 'Software Engineer L2',
        },
        company: 'Billor',
        companyMeta: {
            pt: '500+ caminhões · 200+ pessoas no time',
            en: '500+ trucks · 200+ team members',
        },
        location: {
            pt: 'Joinville, SC · Híbrido',
            en: 'Joinville, SC · Hybrid',
        },
        startDate: '2025-04',
        endDate: null,
        bullets: [
            {
                pt: 'Tech owner da squad que entrega o Billor Driver, app mobile usado por motoristas em frotas ativas nos EUA.',
                en: 'Tech owner of the squad delivering Billor Driver — the mobile app used by truck drivers across active US fleets.',
            },
            {
                pt: 'Liderando o desenvolvimento do ELD (Electronic Logging Device) próprio para substituir uma solução de terceiros, reduzindo dependência externa e custo operacional.',
                en: 'Leading development of an in-house ELD (Electronic Logging Device) to replace a third-party solution, reducing external dependency and operational cost.',
            },
            {
                pt: 'Projetei e implementei um sistema de compliance com tracking em tempo real de violações de HOS (Hours of Service) e alertas automatizados que apoiam a tomada de decisão do time de safety.',
                en: 'Designed and implemented a compliance system with real-time HOS (Hours of Service) violation tracking and automated alerts, directly supporting the safety team’s decision-making.',
            },
            {
                pt: 'Responsável pelas decisões de arquitetura da squad — do design às estratégias de integração entre serviços backend e clientes mobile.',
                en: 'Responsible for architecture decisions for the squad — from design to integration strategies across backend services and mobile clients.',
            },
        ],
        stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
        id: 'billor-l1',
        level: 'L1',
        title: {
            pt: 'Software Engineer L1',
            en: 'Software Engineer L1',
        },
        company: 'Billor',
        companyMeta: {
            pt: 'Operação logística US',
            en: 'US logistics operation',
        },
        location: {
            pt: 'Joinville, SC · Híbrido',
            en: 'Joinville, SC · Hybrid',
        },
        startDate: '2023-07',
        endDate: '2025-04',
        bullets: [
            {
                pt: 'Construí e mantive serviços backend core do TMS (Transportation Management System), suportando milhões de dólares por mês em operações de frete com gestão de frota e cargas em tempo real.',
                en: 'Built and maintained core backend services for the TMS (Transportation Management System), supporting millions of dollars in monthly freight operations with real-time fleet and load management.',
            },
            {
                pt: 'Desenvolvi módulos chave do sistema financeiro (HOPE) que substituíram fluxos manuais em planilhas, automatizando ~250 settlements semanais de motoristas e processos de factoring.',
                en: 'Developed key modules in the financial system (HOPE) that replaced manual spreadsheet workflows, automating ~250 weekly driver settlements and factoring processes.',
            },
            {
                pt: 'Contribuí com frontend em React.js (TMS) e JavaScript (financeiro), entregando features fullstack quando necessário.',
                en: 'Contributed to frontend development using React.js (TMS) and JavaScript (financial system), delivering fullstack features when needed.',
            },
            {
                pt: 'Atuei em time multidisciplinar construindo sistemas fundacionais para uma trucking-tech sediada nos EUA.',
                en: 'Collaborated in a cross-functional team building foundational systems for a US-based trucking tech company.',
            },
        ],
        stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'React.js', 'JavaScript', 'Docker'],
    },
];
