import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { TopNav } from './TopNav';
const links = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
];
function renderNav() {
    render(_jsx(I18nProvider, { children: _jsx(TopNav, { links: links }) }));
}
describe('TopNav', () => {
    it('should render every nav link', () => {
        renderNav();
        expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
        expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
    });
    it('should expose locale toggle button that flips current locale on click', async () => {
        window.localStorage.setItem('portfolio.locale', 'en');
        renderNav();
        const toggle = screen.getByRole('button', { name: /switch language/i });
        expect(toggle).toHaveTextContent(/PT/);
        await userEvent.click(toggle);
        expect(window.localStorage.getItem('portfolio.locale')).toBe('pt');
    });
    it('should expose primary CTA link', () => {
        renderNav();
        expect(screen.getByRole('link', { name: /get in touch|falar comigo/i })).toBeInTheDocument();
    });
});
