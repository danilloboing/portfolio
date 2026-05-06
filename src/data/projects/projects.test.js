import { describe, expect, it } from 'vitest';
import { projects } from './projects';
describe('projects', () => {
    it('should expose at least one project', () => {
        expect(projects.length).toBeGreaterThan(0);
    });
    it.each(projects)('project "$id" should have localized tagline + description', (project) => {
        expect(project.tagline.pt).not.toBe('');
        expect(project.tagline.en).not.toBe('');
        expect(project.description.pt).not.toBe('');
        expect(project.description.en).not.toBe('');
    });
    it.each(projects)('project "$id" bullets must be localized', (project) => {
        expect(project.bullets.length).toBeGreaterThan(0);
        for (const bullet of project.bullets) {
            expect(bullet.pt).not.toBe('');
            expect(bullet.en).not.toBe('');
        }
    });
    it.each(projects)('project "$id" must declare a stack', (project) => {
        expect(project.stack.length).toBeGreaterThan(0);
    });
    it.each(projects)('project "$id" impact, when present, must include both pt + en metric and a value', (project) => {
        if (project.impact === null)
            return;
        expect(project.impact.value).not.toBe('');
        expect(project.impact.metric.pt).not.toBe('');
        expect(project.impact.metric.en).not.toBe('');
    });
});
