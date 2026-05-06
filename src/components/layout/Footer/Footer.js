import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useI18n } from '@/i18n/I18nContext';
const SOURCE_HREF = 'https://github.com/danilloboing/portfolio';
export function Footer() {
    const { t } = useI18n();
    const year = new Date().getFullYear();
    return (_jsx("footer", { className: "bg-canvas border-t border-hairline px-lg py-xl", children: _jsxs("div", { className: "mx-auto max-w-content flex flex-col md:flex-row items-start md:items-center justify-between gap-sm", children: [_jsxs("p", { className: "text-body-sm text-muted", children: ["\u00A9 ", year, " Danillo Boing. ", t.footer.rights] }), _jsx("a", { href: SOURCE_HREF, target: "_blank", rel: "noreferrer", className: "text-body-sm text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm", children: t.footer.sourceCode })] }) }));
}
