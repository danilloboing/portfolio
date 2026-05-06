import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Stats } from './Stats';
import { statItems } from './stats-data';
describe('Stats', () => {
    it('should render every stat value', () => {
        render(_jsx(I18nProvider, { children: _jsx(Stats, {}) }));
        for (const stat of statItems) {
            expect(screen.getByText(stat.value)).toBeInTheDocument();
        }
    });
    it('should render section heading from translations', () => {
        render(_jsx(I18nProvider, { children: _jsx(Stats, {}) }));
        expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });
});
