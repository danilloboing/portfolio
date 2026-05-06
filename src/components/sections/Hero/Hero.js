import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
export function Hero() {
    const { t } = useI18n();
    return (_jsx("section", { id: "hero", className: "bg-canvas border-b border-hairline px-lg py-section", "aria-labelledby": "hero-title", children: _jsxs("div", { className: "mx-auto max-w-content grid gap-xl md:grid-cols-12 items-center", children: [_jsxs("div", { className: "md:col-span-7 flex flex-col gap-lg", children: [_jsx("span", { className: "text-caption-uppercase text-primary", children: t.hero.eyebrow }), _jsx("h1", { id: "hero-title", className: "text-display-xl text-ink", children: t.hero.title }), _jsx("p", { className: "text-body-md text-body max-w-2xl", children: t.hero.subtitle }), _jsxs("div", { className: "flex flex-wrap gap-sm", children: [_jsx(Button, { asLink: true, href: "#projects", children: t.hero.ctaPrimary }), _jsx(Button, { asLink: true, href: "/resume.pdf", download: true, variant: "secondary", children: t.hero.ctaSecondary })] })] }), _jsx("aside", { className: "md:col-span-5 rounded-lg border border-hairline bg-surface-card p-lg font-mono text-code text-body", "aria-hidden": "true", children: _jsx("pre", { className: "whitespace-pre-wrap leading-snug", children: `SELECT
  fleet,
  AVG(fuel_pct_of_load) AS pct
FROM operations
WHERE optimizer = 'on'
GROUP BY fleet;
-- 33–40% → 22–27%` }) })] }) }));
}
