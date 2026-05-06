import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Contact } from './Contact';
import { contactLinks } from './contact-data';
describe('Contact section', () => {
    it('should render every contact link', () => {
        render(_jsx(I18nProvider, { children: _jsx(Contact, {}) }));
        for (const link of contactLinks) {
            const matches = screen.getAllByRole('link');
            const found = matches.find((el) => el.getAttribute('href') === link.href);
            expect(found).toBeDefined();
            expect(found).toHaveAttribute('href', link.href);
        }
    });
    it('should render h2 heading', () => {
        render(_jsx(I18nProvider, { children: _jsx(Contact, {}) }));
        expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });
});
