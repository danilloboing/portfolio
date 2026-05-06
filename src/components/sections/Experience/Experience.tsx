import { experiences } from '@/data/experience/experience';
import { useI18n } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';

export function Experience(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      className="bg-surface-soft border-b border-hairline px-lg py-section"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">
            {t.sections.experience.eyebrow}
          </span>
          <h2 id="experience-heading" className="text-display-md text-ink">
            {t.sections.experience.heading}
          </h2>
        </header>
        <div className="grid gap-lg lg:grid-cols-2">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
