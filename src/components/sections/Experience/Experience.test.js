import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { experiences } from '@/data/experience/experience';
import { Experience } from './Experience';
describe('Experience section', () => {
    it('should render every experience title', () => {
        render(_jsx(I18nProvider, { children: _jsx(Experience, {}) }));
        for (const exp of experiences) {
            expect(screen.getByRole('heading', { level: 3, name: new RegExp(exp.title.en, 'i') })).toBeInTheDocument();
        }
    });
    it('should render section heading', () => {
        render(_jsx(I18nProvider, { children: _jsx(Experience, {}) }));
        expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });
});
