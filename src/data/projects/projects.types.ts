import type { LocalizedString } from '@/data/experience/experience.types';

export type ProjectStatus = 'in-production' | 'in-development' | 'archived';

export interface ProjectImpact {
  metric: LocalizedString;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  bullets: LocalizedString[];
  context: LocalizedString;
  status: ProjectStatus;
  period: string;
  stack: readonly string[];
  impact: ProjectImpact | null;
  links: readonly ProjectLink[];
}
