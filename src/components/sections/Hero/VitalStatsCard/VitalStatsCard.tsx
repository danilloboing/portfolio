import { Card } from '@/components/ui/Card/Card';
import type { VitalStatsCardProps } from './VitalStatsCard.types';

export function VitalStatsCard({ name, subtitle, rows }: VitalStatsCardProps): JSX.Element {
  return (
    <Card variant="dark" padding="lg" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <span className="text-title-lg text-ink">{name}</span>
        <span className="text-caption text-muted">{subtitle}</span>
      </header>
      <div className="border-t border-hairline" />
      <dl className="flex flex-col gap-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[120px_1fr] gap-md items-baseline">
            <dt className="text-caption-uppercase text-muted">{row.label}</dt>
            <dd className="text-body-md text-on-dark">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
