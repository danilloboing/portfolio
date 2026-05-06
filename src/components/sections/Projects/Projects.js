import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { projects } from '@/data/projects/projects';
import { useI18n } from '@/i18n/I18nContext';
import { ProjectCard } from './ProjectCard';
export function Projects() {
    const { t } = useI18n();
    return (_jsx("section", { id: "projects", className: "bg-canvas border-b border-hairline px-lg py-section", "aria-labelledby": "projects-heading", children: _jsxs("div", { className: "mx-auto max-w-content flex flex-col gap-xl", children: [_jsxs("header", { className: "flex flex-col gap-xs", children: [_jsx("span", { className: "text-caption-uppercase text-primary", children: t.sections.projects.eyebrow }), _jsx("h2", { id: "projects-heading", className: "text-display-md text-ink", children: t.sections.projects.heading })] }), _jsx("div", { className: "grid gap-lg lg:grid-cols-2", children: projects.map((project) => (_jsx(ProjectCard, { project: project }, project.id))) })] }) }));
}
