import { Footer } from '@/components/layout/Footer/Footer';
import { TopNav } from '@/components/layout/TopNav/TopNav';
import { Contact } from '@/components/sections/Contact/Contact';
import { Experience } from '@/components/sections/Experience/Experience';
import { Hero } from '@/components/sections/Hero/Hero';
import { Projects } from '@/components/sections/Projects/Projects';
import { Skills } from '@/components/sections/Skills/Skills';
import { Stats } from '@/components/sections/Stats/Stats';
import { I18nProvider, useI18n } from '@/i18n/I18nContext';
import type { TopNavLink } from '@/components/layout/TopNav/TopNav.types';

function Shell(): JSX.Element {
  const { t } = useI18n();
  const links: readonly TopNavLink[] = [
    { href: '#experience', label: t.nav.experience },
    { href: '#projects', label: t.nav.projects },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <TopNav links={links} />
      <main id="main" className="flex flex-col pt-16">
        <Hero />
        <Stats />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export function App(): JSX.Element {
  return (
    <I18nProvider>
      <Shell />
    </I18nProvider>
  );
}
