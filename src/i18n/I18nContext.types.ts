export type Locale = 'pt' | 'en';

export interface NavTranslations {
  experience: string;
  projects: string;
  skills: string;
  contact: string;
  getInTouch: string;
}

export interface HeroTranslations {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface SectionTranslations {
  heading: string;
  eyebrow: string;
}

export interface ContactSectionTranslations extends SectionTranslations {
  cta: string;
  emailLabel: string;
  linkedinLabel: string;
  githubLabel: string;
}

export interface MetaTranslations {
  present: string;
  soloProject: string;
  downloadResume: string;
  inProduction: string;
  toggleLocale: string;
}

export interface FooterTranslations {
  rights: string;
  sourceCode: string;
  updated: string;
}

export interface VitalStatsTranslations {
  name: string;
  role: string;
  labelLocation: string;
  labelExperience: string;
  labelEnglish: string;
  labelStack: string;
  locationValue: string;
  experienceValue: string;
  englishValue: string;
  stackValue: string;
}

export interface ProjectNarrativeTranslations {
  problem: string;
  solution: string;
  outcome: string;
}

export interface Translations {
  nav: NavTranslations;
  hero: HeroTranslations;
  sections: {
    experience: SectionTranslations;
    projects: SectionTranslations;
    skills: SectionTranslations;
    stats: SectionTranslations;
    contact: ContactSectionTranslations;
  };
  meta: MetaTranslations;
  footer: FooterTranslations;
  vital: VitalStatsTranslations;
  projectNarrative: ProjectNarrativeTranslations;
}

export interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

import type { ReactNode } from 'react';

export interface I18nProviderProps {
  children: ReactNode;
}
