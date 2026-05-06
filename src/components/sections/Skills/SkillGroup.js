import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
export function SkillGroup({ group }) {
    const { locale } = useI18n();
    return (_jsxs(Card, { variant: "dark", padding: "lg", className: "flex flex-col gap-sm", children: [_jsx("h3", { className: "text-caption-uppercase text-primary", children: group.label[locale] }), _jsx("div", { className: "flex flex-wrap gap-xs", children: group.skills.map((skill) => (_jsx(Badge, { variant: skill.highlighted ? 'yellow' : 'dark', children: skill.name }, skill.name))) })] }));
}
