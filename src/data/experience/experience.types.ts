export interface LocalizedString {
  pt: string;
  en: string;
}

export type ExperienceLevel = 'L1' | 'L2';

export interface ExperienceRoleTier {
  level: ExperienceLevel;
  title: LocalizedString;
  startDate: string;
  endDate: string | null;
  bullets: LocalizedString[];
  isCurrent: boolean;
}

export interface Experience {
  id: string;
  company: string;
  companyMeta: LocalizedString;
  location: LocalizedString;
  startDate: string;
  endDate: string | null;
  tiers: readonly ExperienceRoleTier[];
  stack: readonly string[];
}
