import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { skillGroups } from '@/data/skills/skills';
import { Skills } from './Skills';
describe('Skills section', () => {
    it('should render every skill group label (en default)', () => {
        render(_jsx(I18nProvider, { children: _jsx(Skills, {}) }));
        for (const group of skillGroups) {
            expect(screen.getByText(group.label.en)).toBeInTheDocument();
        }
    });
    it('should render every individual skill', () => {
        render(_jsx(I18nProvider, { children: _jsx(Skills, {}) }));
        for (const group of skillGroups) {
            for (const skill of group.skills) {
                expect(screen.getAllByText(skill.name).length).toBeGreaterThan(0);
            }
        }
    });
});
