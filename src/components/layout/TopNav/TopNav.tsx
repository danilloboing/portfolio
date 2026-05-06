import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import type { TopNavProps } from './TopNav.types';

export function TopNav({ links }: TopNavProps): JSX.Element {
  const { locale, t, toggleLocale } = useI18n();
  const otherLocale = locale === 'pt' ? 'EN' : 'PT';

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 bg-surface-card/90 backdrop-blur-md border-b border-hairline-strong">
      <nav
        className="mx-auto flex h-full max-w-content items-center justify-between px-lg"
        aria-label="Primary"
      >
        <a href="#hero" className="text-title-md text-ink no-underline">
          DBoing<span className="text-primary">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-nav text-body hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-sm">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.meta.toggleLocale}
            className="text-nav text-body hover:text-ink px-sm py-xs rounded-md border border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {otherLocale}
          </button>
          <Button asLink href="#contact" size="md">
            {t.nav.getInTouch}
          </Button>
        </div>
      </nav>
    </header>
  );
}
