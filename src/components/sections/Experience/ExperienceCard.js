import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
function formatPeriod(start, end, presentLabel) {
    const formattedEnd = end ?? presentLabel;
    return `${start} → ${formattedEnd}`;
}
export function ExperienceCard({ experience }) {
    const { locale, t } = useI18n();
    return (_jsxs(Card, { variant: "dark", padding: "xl", className: "flex flex-col gap-md", children: [_jsxs("header", { className: "flex flex-col gap-xxs", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-sm", children: [_jsxs("h3", { className: "text-title-lg text-ink", children: [experience.title[locale], " ", _jsxs("span", { className: "text-primary", children: ["\u00B7 ", experience.level] })] }), _jsx("span", { className: "text-caption text-muted", children: formatPeriod(experience.startDate, experience.endDate, t.meta.present) })] }), _jsx("span", { className: "text-body-sm text-body-strong", children: experience.company }), _jsxs("span", { className: "text-caption text-muted", children: [experience.companyMeta[locale], " \u00B7 ", experience.location[locale]] })] }), _jsx("ul", { className: "flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary", children: experience.bullets.map((bullet) => (_jsx("li", { children: bullet[locale] }, bullet.en))) }), _jsx("div", { className: "flex flex-wrap gap-xs", children: experience.stack.map((tech) => (_jsx(Badge, { variant: "dark", children: tech }, tech))) })] }));
}
