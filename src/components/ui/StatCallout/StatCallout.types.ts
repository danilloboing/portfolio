export type StatEmphasis = 'yellow' | 'white';

export interface StatCalloutProps {
  value: string;
  label: string;
  emphasis?: StatEmphasis;
}
