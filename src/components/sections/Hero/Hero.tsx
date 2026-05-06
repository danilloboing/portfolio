import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';

export function Hero(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      className="bg-canvas border-b border-hairline px-lg py-section"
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

        <aside
          className="md:col-span-5 rounded-lg border border-hairline bg-surface-card p-lg font-mono text-code text-body"
          aria-hidden="true"
        >
          <pre className="whitespace-pre-wrap leading-snug">{`SELECT
  fleet,
  AVG(fuel_pct_of_load) AS pct
FROM operations
WHERE optimizer = 'on'
GROUP BY fleet;
-- 33–40% → 22–27%`}</pre>
        </aside>
      </div>
    </section>
  );
}
