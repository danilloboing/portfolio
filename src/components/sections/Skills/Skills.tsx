import { skillGroups } from '@/data/skills/skills';
import { useI18n } from '@/i18n/I18nContext';
import { SkillGroup } from './SkillGroup';

export function Skills(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="skills"
      className="bg-surface-soft border-b border-hairline px-lg py-section"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.skills.eyebrow}</span>
          <h2 id="skills-heading" className="text-display-md text-ink">
            {t.sections.skills.heading}
          </h2>
        </header>
        <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillGroup key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
