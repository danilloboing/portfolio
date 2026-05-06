import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { skillGroups } from '@/data/skills/skills';
import { useI18n } from '@/i18n/I18nContext';
import { SkillGroup } from './SkillGroup';
export function Skills() {
    const { t } = useI18n();
    return (_jsx("section", { id: "skills", className: "bg-surface-soft border-b border-hairline px-lg py-section", "aria-labelledby": "skills-heading", children: _jsxs("div", { className: "mx-auto max-w-content flex flex-col gap-xl", children: [_jsxs("header", { className: "flex flex-col gap-xs", children: [_jsx("span", { className: "text-caption-uppercase text-primary", children: t.sections.skills.eyebrow }), _jsx("h2", { id: "skills-heading", className: "text-display-md text-ink", children: t.sections.skills.heading })] }), _jsx("div", { className: "grid gap-lg sm:grid-cols-2 lg:grid-cols-3", children: skillGroups.map((group) => (_jsx(SkillGroup, { group: group }, group.category))) })] }) }));
}
