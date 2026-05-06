import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { LocalizedString } from '@/data/experience/experience.types';
import type { Project, ProjectNarrative } from '@/data/projects/projects.types';
import type { Locale } from '@/i18n/I18nContext.types';
import type { ProjectCardProps } from './ProjectCard.types';

interface NarrativeBlockProps {
  narrative: ProjectNarrative;
  locale: Locale;
  labels: { problem: string; solution: string; outcome: string };
}

function NarrativeBlock({ narrative, locale, labels }: NarrativeBlockProps): JSX.Element {
  return (
    <div className="flex flex-col gap-md">
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.problem}</span>
        <p className="text-body-md text-body">{narrative.problem[locale]}</p>
      </div>
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.solution}</span>
        <p className="text-body-md text-body">{narrative.solution[locale]}</p>
      </div>
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.outcome}</span>
        <p className="text-body-md text-body">{narrative.outcomeHeadline[locale]}</p>
      </div>
    </div>
  );
}

interface BulletsBlockProps {
  bullets: Project['bullets'];
  locale: Locale;
}

function BulletsBlock({ bullets, locale }: BulletsBlockProps): JSX.Element | null {
  if (bullets === null) return null;
  return (
    <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
      {bullets.map((bullet: LocalizedString) => (
        <li key={bullet.en}>{bullet[locale]}</li>
      ))}
    </ul>
  );
}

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

      {project.narrative ? (
        <NarrativeBlock
          narrative={project.narrative}
          locale={locale}
          labels={{
            problem: t.projectNarrative.problem,
            solution: t.projectNarrative.solution,
            outcome: t.projectNarrative.outcome,
          }}
        />
      ) : (
        <BulletsBlock bullets={project.bullets} locale={locale} />
      )}

      {project.impact && (
        <aside className="bg-surface-elevated rounded-md p-md flex flex-col gap-xs">
          <span className="text-stat text-primary leading-none">{project.impact.value}</span>
          <span className="text-body-sm text-body">{project.impact.metric[locale]}</span>
        </aside>
      )}

      <div className="flex items-center justify-between flex-wrap gap-sm">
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
      </div>
    </Card>
  );
}
