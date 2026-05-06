export interface LocalizedString {
  pt: string;
  en: string;
}

export type ExperienceLevel = 'L1' | 'L2';

export interface Experience {
  id: string;
  level: ExperienceLevel;
  title: LocalizedString;
  company: string;
  companyMeta: LocalizedString;
  location: LocalizedString;
  startDate: string;
  endDate: string | null;
  bullets: LocalizedString[];
  stack: readonly string[];
}
