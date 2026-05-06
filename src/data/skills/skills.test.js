import { describe, expect, it } from 'vitest';
import { skillGroups } from './skills';
describe('skillGroups', () => {
    it('should expose every category exactly once', () => {
        const categories = skillGroups.map((g) => g.category);
        const unique = new Set(categories);
        expect(unique.size).toBe(categories.length);
    });
    it.each(skillGroups)('group "$category" must have a localized label', (group) => {
        expect(group.label.pt).not.toBe('');
        expect(group.label.en).not.toBe('');
    });
    it.each(skillGroups)('group "$category" must list at least one skill', (group) => {
        expect(group.skills.length).toBeGreaterThan(0);
    });
    it('should mark at least one skill as highlighted overall', () => {
        const highlighted = skillGroups.flatMap((g) => g.skills).filter((s) => s.highlighted);
        expect(highlighted.length).toBeGreaterThan(0);
    });
});
