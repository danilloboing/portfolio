import type { StatCalloutProps, StatEmphasis } from './StatCallout.types';

const EMPHASIS_CLASSES: Record<StatEmphasis, string> = {
  yellow: 'text-primary',
  white: 'text-ink',
};

export function StatCallout({ value, label, emphasis = 'yellow' }: StatCalloutProps): JSX.Element {
  return (
    <div className="flex flex-col gap-xs">
      <span className={`text-stat ${EMPHASIS_CLASSES[emphasis]}`}>{value}</span>
      <span className="text-caption-uppercase text-muted">{label}</span>
    </div>
  );
}
