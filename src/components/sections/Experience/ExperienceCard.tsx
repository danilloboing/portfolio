import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ExperienceRoleTier, LocalizedString } from '@/data/experience/experience.types';
import type { ExperienceCardProps } from './ExperienceCard.types';
import type { Locale } from '@/i18n/I18nContext.types';

function formatTierPeriod(start: string, end: string | null, presentLabel: string): string {
  return `${start} → ${end ?? presentLabel}`;
}

interface TierMarkerProps {
  isCurrent: boolean;
}

function TierMarker({ isCurrent }: TierMarkerProps): JSX.Element {
  if (isCurrent) {
    return <span aria-hidden="true" className="block w-3 h-3 rounded-pill bg-primary" />;
  }
  return (
    <span
      aria-hidden="true"
      className="block w-3 h-3 rounded-pill border-2 border-hairline-strong"
    />
  );
}

interface TierBlockProps {
  tier: ExperienceRoleTier;
  presentLabel: string;
  locale: Locale;
  showConnector: boolean;
}

function TierBlock({ tier, presentLabel, locale, showConnector }: TierBlockProps): JSX.Element {
  return (
    <div className="grid grid-cols-[24px_1fr] gap-md">
      <div className="flex flex-col items-center pt-1">
        <TierMarker isCurrent={tier.isCurrent} />
        {showConnector && <div className="flex-1 w-px bg-hairline-strong mt-xs" />}
      </div>
      <div className="flex flex-col gap-xs pb-md">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h4 className="text-title-md text-ink">
            {tier.title[locale]} <span className="text-primary">· {tier.level}</span>
          </h4>
          <span className="text-caption text-muted">
            {formatTierPeriod(tier.startDate, tier.endDate, presentLabel)}
          </span>
        </div>
        <ul className="flex flex-col gap-xs text-body-md text-body list-disc pl-lg marker:text-primary">
          {tier.bullets.map((bullet: LocalizedString) => (
            <li key={bullet.en}>{bullet[locale]}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ExperienceCard({ experience }: ExperienceCardProps): JSX.Element {
  const { locale, t } = useI18n();
  const companyPeriod = `${experience.startDate} → ${experience.endDate ?? t.meta.present}`;

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-lg">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">{experience.company}</h3>
          <span className="text-caption text-muted">{companyPeriod}</span>
        </div>
        <span className="text-caption text-muted">
          {experience.companyMeta[locale]} · {experience.location[locale]}
        </span>
      </header>

      <div className="flex flex-col">
        {experience.tiers.map((tier, index) => (
          <TierBlock
            key={`${tier.level}-${tier.startDate}`}
            tier={tier}
            presentLabel={t.meta.present}
            locale={locale}
            showConnector={index < experience.tiers.length - 1}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-xs">
        {experience.stack.map((tech) => (
          <Badge key={tech} variant="dark">
            {tech}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
