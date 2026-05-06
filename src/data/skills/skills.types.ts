import type { LocalizedString } from '@/data/experience/experience.types';

export type SkillCategory = 'backend' | 'frontend' | 'databases' | 'devops' | 'testing';

export interface Skill {
  name: string;
  highlighted: boolean;
}

export interface SkillGroup {
  category: SkillCategory;
  label: LocalizedString;
  skills: readonly Skill[];
}
