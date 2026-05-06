import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Footer } from './Footer';
describe('Footer', () => {
    it('should render copyright with current year', () => {
        render(_jsx(I18nProvider, { children: _jsx(Footer, {}) }));
        const year = new Date().getFullYear().toString();
        expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
    });
    it('should expose source-code link', () => {
        render(_jsx(I18nProvider, { children: _jsx(Footer, {}) }));
        expect(screen.getByRole('link', { name: /source|código/i })).toBeInTheDocument();
    });
});
