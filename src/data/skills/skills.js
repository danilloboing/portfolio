export const skillGroups = [
    {
        category: 'backend',
        label: { pt: 'Backend', en: 'Backend' },
        skills: [
            { name: 'NestJS', highlighted: true },
            { name: 'Node.js', highlighted: true },
            { name: 'TypeScript', highlighted: true },
            { name: 'REST APIs', highlighted: false },
            { name: 'Microservices', highlighted: false },
        ],
    },
    {
        category: 'frontend',
        label: { pt: 'Frontend', en: 'Frontend' },
        skills: [
            { name: 'React.js', highlighted: true },
            { name: 'Vue.js', highlighted: false },
            { name: 'JavaScript', highlighted: false },
            { name: 'Tailwind CSS', highlighted: false },
            { name: 'Vite', highlighted: false },
        ],
    },
    {
        category: 'databases',
        label: { pt: 'Bancos de dados', en: 'Databases' },
        skills: [
            { name: 'PostgreSQL', highlighted: true },
            { name: 'Redis', highlighted: false },
        ],
    },
    {
        category: 'devops',
        label: { pt: 'DevOps / Infra', en: 'DevOps / Infra' },
        skills: [
            { name: 'Docker', highlighted: true },
            { name: 'GCP', highlighted: false },
        ],
    },
    {
        category: 'testing',
        label: { pt: 'Testes', en: 'Testing' },
        skills: [
            { name: 'Jest', highlighted: false },
            { name: 'NestJS Testing', highlighted: false },
        ],
    },
];
