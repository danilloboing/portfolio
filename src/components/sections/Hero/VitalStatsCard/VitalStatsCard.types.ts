export interface VitalRow {
  label: string;
  value: string;
}

export interface VitalStatsCardProps {
  name: string;
  subtitle: string;
  rows: readonly VitalRow[];
}
