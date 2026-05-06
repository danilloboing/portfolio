import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Footer } from '@/components/layout/Footer/Footer';
import { TopNav } from '@/components/layout/TopNav/TopNav';
import { Contact } from '@/components/sections/Contact/Contact';
import { Experience } from '@/components/sections/Experience/Experience';
import { Hero } from '@/components/sections/Hero/Hero';
import { Projects } from '@/components/sections/Projects/Projects';
import { Skills } from '@/components/sections/Skills/Skills';
import { Stats } from '@/components/sections/Stats/Stats';
import { I18nProvider, useI18n } from '@/i18n/I18nContext';
function Shell() {
    const { t } = useI18n();
    const links = [
        { href: '#experience', label: t.nav.experience },
        { href: '#projects', label: t.nav.projects },
        { href: '#skills', label: t.nav.skills },
        { href: '#contact', label: t.nav.contact },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(TopNav, { links: links }), _jsxs("main", { id: "main", className: "flex flex-col", children: [_jsx(Hero, {}), _jsx(Stats, {}), _jsx(Experience, {}), _jsx(Projects, {}), _jsx(Skills, {}), _jsx(Contact, {})] }), _jsx(Footer, {})] }));
}
export function App() {
    return (_jsx(I18nProvider, { children: _jsx(Shell, {}) }));
}
