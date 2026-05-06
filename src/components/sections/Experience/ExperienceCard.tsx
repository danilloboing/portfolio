import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ExperienceCardProps } from './ExperienceCard.types';

function formatPeriod(start: string, end: string | null, presentLabel: string): string {
  const formattedEnd = end ?? presentLabel;
  return `${start} → ${formattedEnd}`;
}

export function ExperienceCard({ experience }: ExperienceCardProps): JSX.Element {
  const { locale, t } = useI18n();

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">
            {experience.title[locale]} <span className="text-primary">· {experience.level}</span>
          </h3>
          <span className="text-caption text-muted">
            {formatPeriod(experience.startDate, experience.endDate, t.meta.present)}
          </span>
        </div>
        <span className="text-body-sm text-body-strong">{experience.company}</span>
        <span className="text-caption text-muted">
          {experience.companyMeta[locale]} · {experience.location[locale]}
        </span>
      </header>

      <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
        {experience.bullets.map((bullet) => (
          <li key={bullet.en}>{bullet[locale]}</li>
        ))}
      </ul>

      <footer className="flex flex-wrap gap-xs">
        {experience.stack.map((tech) => (
          <Badge key={tech} variant="dark">
            {tech}
          </Badge>
        ))}
      </footer>
    </Card>
  );
}
