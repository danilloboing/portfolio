import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
export function TopNav({ links }) {
    const { locale, t, toggleLocale } = useI18n();
    const otherLocale = locale === 'pt' ? 'EN' : 'PT';
    return (_jsx("header", { className: "sticky top-0 z-40 h-16 bg-canvas/90 backdrop-blur border-b border-hairline", children: _jsxs("nav", { className: "mx-auto flex h-full max-w-content items-center justify-between px-lg", "aria-label": "Primary", children: [_jsxs("a", { href: "#hero", className: "text-title-md text-ink no-underline", children: ["DBoing", _jsx("span", { className: "text-primary", children: "." })] }), _jsx("ul", { className: "hidden md:flex items-center gap-lg", children: links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-nav text-body hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm", children: link.label }) }, link.href))) }), _jsxs("div", { className: "flex items-center gap-sm", children: [_jsx("button", { type: "button", onClick: toggleLocale, "aria-label": t.meta.toggleLocale, className: "text-nav text-body hover:text-ink px-sm py-xs rounded-md border border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", children: otherLocale }), _jsx(Button, { asLink: true, href: "#contact", size: "md", children: t.nav.getInTouch })] })] }) }));
}
