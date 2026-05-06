import { StatCallout } from '@/components/ui/StatCallout/StatCallout';
import { useI18n } from '@/i18n/I18nContext';
import { statItems } from './stats-data';

export function Stats(): JSX.Element {
  const { locale, t } = useI18n();

  return (
    <section
      id="stats"
      className="bg-canvas border-b border-hairline px-lg py-section"
      aria-labelledby="stats-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.stats.eyebrow}</span>
          <h2 id="stats-heading" className="text-display-md text-ink">
            {t.sections.stats.heading}
          </h2>
        </header>
        <ul className="grid gap-xl sm:grid-cols-2 lg:grid-cols-3">
          {statItems.map((stat) => (
            <li key={stat.value + stat.label.en}>
              <StatCallout value={stat.value} label={stat.label[locale]} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
