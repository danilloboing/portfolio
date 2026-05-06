import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { experiences } from '@/data/experience/experience';
import { useI18n } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';
export function Experience() {
    const { t } = useI18n();
    return (_jsx("section", { id: "experience", className: "bg-surface-soft border-b border-hairline px-lg py-section", "aria-labelledby": "experience-heading", children: _jsxs("div", { className: "mx-auto max-w-content flex flex-col gap-xl", children: [_jsxs("header", { className: "flex flex-col gap-xs", children: [_jsx("span", { className: "text-caption-uppercase text-primary", children: t.sections.experience.eyebrow }), _jsx("h2", { id: "experience-heading", className: "text-display-md text-ink", children: t.sections.experience.heading })] }), _jsx("div", { className: "grid gap-lg lg:grid-cols-2", children: experiences.map((experience) => (_jsx(ExperienceCard, { experience: experience }, experience.id))) })] }) }));
}
