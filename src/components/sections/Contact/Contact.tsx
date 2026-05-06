import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import { contactLinks } from './contact-data';
import type { ContactLinkId } from './contact-data';

export function Contact(): JSX.Element {
  const { t } = useI18n();
  const labels: Record<ContactLinkId, string> = {
    email: t.sections.contact.emailLabel,
    linkedin: t.sections.contact.linkedinLabel,
    github: t.sections.contact.githubLabel,
  };

  return (
    <section
      id="contact"
      className="bg-canvas px-lg py-section"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-content rounded-lg bg-primary text-on-yellow p-section flex flex-col gap-lg">
        <span className="text-caption-uppercase text-on-yellow/80">
          {t.sections.contact.eyebrow}
        </span>
        <h2 id="contact-heading" className="text-display-md text-on-yellow">
          {t.sections.contact.heading}
        </h2>
        <div className="flex flex-wrap gap-md">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-button text-on-yellow underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canvas"
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {labels[link.id]}
            </a>
          ))}
        </div>
        <div>
          <Button asLink href="mailto:danillo.boing@billor.us" variant="secondary">
            {t.sections.contact.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
