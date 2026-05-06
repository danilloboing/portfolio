import type { Translations } from './I18nContext.types';

export const pt: Translations = {
  nav: {
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Stack',
    contact: 'Contato',
    getInTouch: 'Falar comigo',
  },
  hero: {
    eyebrow: 'Engenheiro de Software · Backend / Fullstack',
    title: 'Backends sólidos para produtos que escalam.',
    subtitle: 'Da arquitetura à produção, com foco em qualidade e escala.',
    ctaPrimary: 'Ver projetos',
    ctaSecondary: 'Baixar currículo',
  },
  sections: {
    experience: { heading: 'Experiência', eyebrow: 'Onde entrego' },
    projects: { heading: 'Projetos', eyebrow: 'Trabalhos selecionados' },
    skills: { heading: 'Stack', eyebrow: 'Ferramentas do dia a dia' },
    stats: { heading: 'Em números', eyebrow: 'Impacto, medido' },
    contact: {
      heading: 'Vamos conversar',
      eyebrow: 'Aberto a vagas backend / staff',
      cta: 'Me enviar e-mail',
      emailLabel: 'E-mail',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
  meta: {
    present: 'Atual',
    soloProject: 'Projeto solo',
    downloadResume: 'Baixar currículo (PDF)',
    inProduction: 'Em produção',
    toggleLocale: 'Trocar idioma',
  },
  footer: {
    rights: 'Construído com React + Tailwind. Tokens inspirados na ClickHouse.',
    sourceCode: 'Código',
    updated: 'Atualizado em mai/2026',
  },
  vital: {
    name: 'Danillo Boing',
    role: 'Engenheiro de Software @ Billor',
    labelLocation: 'Localização',
    labelExperience: 'Experiência',
    labelEnglish: 'Inglês',
    labelStack: 'Stack',
    locationValue: 'Joinville, SC, Brasil',
    experienceValue: '3+ anos',
    englishValue: 'B2 Upper-Intermediate',
    stackValue: 'NestJS · Node.js · TypeScript · PostgreSQL',
  },
  projectNarrative: {
    problem: 'Problema',
    solution: 'Solução',
    outcome: 'Resultado',
  },
};
