import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import { contactLinks } from './contact-data';
export function Contact() {
    const { t } = useI18n();
    const labels = {
        email: t.sections.contact.emailLabel,
        linkedin: t.sections.contact.linkedinLabel,
        github: t.sections.contact.githubLabel,
    };
    return (_jsx("section", { id: "contact", className: "bg-canvas px-lg py-section", "aria-labelledby": "contact-heading", children: _jsxs("div", { className: "mx-auto max-w-content rounded-lg bg-primary text-on-yellow p-section flex flex-col gap-lg", children: [_jsx("span", { className: "text-caption-uppercase text-on-yellow/80", children: t.sections.contact.eyebrow }), _jsx("h2", { id: "contact-heading", className: "text-display-md text-on-yellow", children: t.sections.contact.heading }), _jsx("div", { className: "flex flex-wrap gap-md", children: contactLinks.map((link) => (_jsx("a", { href: link.href, className: "text-button text-on-yellow underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canvas", target: link.href.startsWith('http') ? '_blank' : undefined, rel: link.href.startsWith('http') ? 'noreferrer' : undefined, children: labels[link.id] }, link.id))) }), _jsx("div", { children: _jsx(Button, { asLink: true, href: "mailto:danillo.boing@billor.us", variant: "secondary", children: t.sections.contact.cta }) })] }) }));
}
