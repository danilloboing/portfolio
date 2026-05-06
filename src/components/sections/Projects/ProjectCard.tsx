import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ProjectCardProps } from './ProjectCard.types';

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const { locale, t } = useI18n();
  const statusLabel = project.status === 'in-production' ? t.meta.inProduction : project.status;

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">{project.name}</h3>
          <span className="text-caption text-muted">{project.period}</span>
        </div>
        <span className="text-body-sm text-body-strong">{project.tagline[locale]}</span>
        <span className="text-caption text-muted">{project.context[locale]}</span>
      </header>

      <p className="text-body-md text-body">{project.description[locale]}</p>

      <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
        {project.bullets.map((bullet) => (
          <li key={bullet.en}>{bullet[locale]}</li>
        ))}
      </ul>

      {project.impact && (
        <aside className="bg-surface-elevated rounded-md p-md flex flex-col gap-xs">
          <span className="text-stat text-primary leading-none">{project.impact.value}</span>
          <span className="text-body-sm text-body">{project.impact.metric[locale]}</span>
        </aside>
      )}

      <footer className="flex items-center justify-between flex-wrap gap-sm">
        <div className="flex flex-wrap gap-xs">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="dark">
              {tech}
            </Badge>
          ))}
        </div>
        <Badge variant="yellow" uppercase>
          {statusLabel}
        </Badge>
      </footer>
    </Card>
  );
}
