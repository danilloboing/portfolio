import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import { VitalStatsCard } from './VitalStatsCard/VitalStatsCard';
import type { VitalRow } from './VitalStatsCard/VitalStatsCard.types';

export function Hero(): JSX.Element {
  const { t } = useI18n();

  const rows: readonly VitalRow[] = [
    { label: t.vital.labelLocation, value: t.vital.locationValue },
    { label: t.vital.labelExperience, value: t.vital.experienceValue },
    { label: t.vital.labelEnglish, value: t.vital.englishValue },
    { label: t.vital.labelStack, value: t.vital.stackValue },
  ];

  return (
    <section
      id="hero"
      className="bg-canvas border-b border-hairline px-lg py-xxl"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto max-w-content grid gap-xl md:grid-cols-12 items-center">
        <div className="md:col-span-7 flex flex-col gap-lg">
          <span className="text-caption-uppercase text-primary">{t.hero.eyebrow}</span>
          <h1 id="hero-title" className="text-display-xl text-ink">
            {t.hero.title}
          </h1>
          <p className="text-body-md text-body max-w-2xl">{t.hero.subtitle}</p>
          <div className="flex flex-wrap gap-sm">
            <Button asLink href="#projects">
              {t.hero.ctaPrimary}
            </Button>
            <Button asLink href="/resume.pdf" download variant="secondary">
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="md:col-span-5">
          <VitalStatsCard name={t.vital.name} subtitle={t.vital.role} rows={rows} />
        </div>
      </div>
    </section>
  );
}
