import { projects } from '@/data/projects/projects';
import { useI18n } from '@/i18n/I18nContext';
import { ProjectCard } from './ProjectCard';

export function Projects(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="projects"
      className="bg-canvas border-b border-hairline px-lg py-section"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.projects.eyebrow}</span>
          <h2 id="projects-heading" className="text-display-md text-ink">
            {t.sections.projects.heading}
          </h2>
        </header>
        <div className="grid gap-lg lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
