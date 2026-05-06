export interface VitalRow {
  label: string;
  value: string;
}

export interface VitalStatsCardProps {
  name: string;
  role: string;
  rows: readonly VitalRow[];
}
