import { useI18n } from '@/i18n/I18nContext';

// TODO: confirm real GitHub handle before deploy
const SOURCE_HREF = 'https://github.com/danilloboing/portfolio';

export function Footer(): JSX.Element {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-canvas border-t border-hairline px-lg py-xl">
      <div className="mx-auto max-w-content flex flex-col md:flex-row items-start md:items-center justify-between gap-sm">
        <p className="text-body-sm text-muted">
          © {year} Danillo Boing · {t.footer.rights} · {t.footer.updated}
        </p>
        <a
          href={SOURCE_HREF}
          target="_blank"
          rel="noreferrer"
          className="text-body-sm text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          {t.footer.sourceCode}
        </a>
      </div>
    </footer>
  );
}
