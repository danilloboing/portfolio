import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { projects } from '@/data/projects/projects';
import { Projects } from './Projects';
describe('Projects section', () => {
    it('should render every project name', () => {
        render(_jsx(I18nProvider, { children: _jsx(Projects, {}) }));
        for (const project of projects) {
            expect(screen.getByRole('heading', { level: 3, name: project.name })).toBeInTheDocument();
        }
    });
    it('should render impact callout when project has impact', () => {
        render(_jsx(I18nProvider, { children: _jsx(Projects, {}) }));
        const fuel = projects.find((p) => p.id === 'fuel-optimizer');
        if (!fuel || !fuel.impact)
            throw new Error('expected fuel-optimizer to expose impact');
        expect(screen.getByText(fuel.impact.value)).toBeInTheDocument();
    });
});
