import type { LocalizedString } from '@/data/experience/experience.types';

export interface StatItem {
  value: string;
  label: LocalizedString;
}

export const statItems: readonly StatItem[] = [
  {
    value: '500+',
    label: { pt: 'Caminhões na frota US', en: 'Trucks in active US fleet' },
  },
  {
    value: '200+',
    label: { pt: 'Time multidisciplinar', en: 'Cross-functional team' },
  },
  {
    value: '~250',
    label: {
      pt: 'Settlements automatizados / semana',
      en: 'Weekly settlements automated',
    },
  },
  {
    value: '10–15pp',
    label: { pt: 'Redução do custo de combustível', en: 'Fuel cost reduction' },
  },
  {
    value: '2º',
    label: {
      pt: 'Lugar nacional Desafio Projetos 2025',
      en: 'National place — Desafio Projetos 2025',
    },
  },
  {
    value: '2.5+',
    label: { pt: 'Anos enviando código em produção', en: 'Years shipping production code' },
  },
];
