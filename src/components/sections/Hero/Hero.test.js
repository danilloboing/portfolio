import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Hero } from './Hero';
function renderHero() {
    render(_jsx(I18nProvider, { children: _jsx(Hero, {}) }));
}
describe('Hero', () => {
    it('should render h1 with title from translations', () => {
        renderHero();
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    });
    it('should render primary and secondary CTAs', () => {
        renderHero();
        expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(2);
    });
    it('should expose download attribute on resume CTA', () => {
        renderHero();
        const resume = screen.getAllByRole('link').find((link) => link.hasAttribute('download'));
        expect(resume).toBeDefined();
        expect(resume).toHaveAttribute('href', '/resume.pdf');
    });
});
