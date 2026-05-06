import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { SkillGroupProps } from './SkillGroup.types';

export function SkillGroup({ group }: SkillGroupProps): JSX.Element {
  const { locale } = useI18n();
  return (
    <Card variant="dark" padding="lg" className="flex flex-col gap-sm">
      <h3 className="text-caption-uppercase text-primary">{group.label[locale]}</h3>
      <div className="flex flex-wrap gap-xs">
        {group.skills.map((skill) => (
          <Badge key={skill.name} variant={skill.highlighted ? 'yellow' : 'dark'}>
            {skill.name}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
