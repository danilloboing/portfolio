import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StatCallout } from '@/components/ui/StatCallout/StatCallout';
import { useI18n } from '@/i18n/I18nContext';
import { statItems } from './stats-data';
export function Stats() {
    const { locale, t } = useI18n();
    return (_jsx("section", { id: "stats", className: "bg-canvas border-b border-hairline px-lg py-section", "aria-labelledby": "stats-heading", children: _jsxs("div", { className: "mx-auto max-w-content flex flex-col gap-xl", children: [_jsxs("header", { className: "flex flex-col gap-xs", children: [_jsx("span", { className: "text-caption-uppercase text-primary", children: t.sections.stats.eyebrow }), _jsx("h2", { id: "stats-heading", className: "text-display-md text-ink", children: t.sections.stats.heading })] }), _jsx("ul", { className: "grid gap-xl sm:grid-cols-2 lg:grid-cols-3", children: statItems.map((stat) => (_jsx("li", { children: _jsx(StatCallout, { value: stat.value, label: stat.label[locale] }) }, stat.value + stat.label.en))) })] }) }));
}
