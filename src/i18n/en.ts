import type { Translations } from './I18nContext.types';

export const en: Translations = {
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Stack',
    contact: 'Contact',
    getInTouch: 'Get in touch',
  },
  hero: {
    eyebrow: 'Software Engineer · Backend / Fullstack',
    title: 'Solid backends for products that scale.',
    subtitle: 'From architecture to production, with focus on quality and scale.',
    ctaPrimary: 'See projects',
    ctaSecondary: 'Download resume',
  },
  sections: {
    experience: { heading: 'Experience', eyebrow: 'Where I ship' },
    projects: { heading: 'Projects', eyebrow: 'Selected work' },
    skills: { heading: 'Stack', eyebrow: 'Daily tools' },
    stats: { heading: 'By the numbers', eyebrow: 'Impact, measured' },
    contact: {
      heading: "Let's talk",
      eyebrow: 'Open to backend / staff-track roles',
      cta: 'Email me',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
  meta: {
    present: 'Present',
    soloProject: 'Solo project',
    downloadResume: 'Download resume (PDF)',
    inProduction: 'In production',
    toggleLocale: 'Switch language',
  },
  footer: {
    rights: 'Built with React + Tailwind. Tokens from ClickHouse-inspired design.',
    sourceCode: 'Source',
    updated: 'Updated May 2026',
  },
  vital: {
    name: 'Danillo Boing',
    role: 'Software Engineer @ Billor',
    labelLocation: 'Location',
    labelExperience: 'Experience',
    labelEnglish: 'English',
    labelStack: 'Stack',
    locationValue: 'Joinville, SC, Brazil',
    experienceValue: '3+ years',
    englishValue: 'B2 Upper-Intermediate',
    stackValue: 'NestJS · Node.js · TypeScript · PostgreSQL',
  },
  projectNarrative: {
    problem: 'Problem',
    solution: 'Solution',
    outcome: 'Outcome',
  },
};
