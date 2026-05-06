import { describe, expect, it } from 'vitest';
import { experiences } from './experience';
describe('experiences', () => {
    it('should expose at least one record', () => {
        expect(experiences.length).toBeGreaterThan(0);
    });
    it.each(experiences)('record "$id" should have non-empty pt + en title', (exp) => {
        expect(exp.title.pt).not.toBe('');
        expect(exp.title.en).not.toBe('');
    });
    it.each(experiences)('record "$id" should have at least one bullet localized in pt + en', (exp) => {
        expect(exp.bullets.length).toBeGreaterThan(0);
        for (const bullet of exp.bullets) {
            expect(bullet.pt).not.toBe('');
            expect(bullet.en).not.toBe('');
        }
    });
    it.each(experiences)('record "$id" should have a non-empty stack', (exp) => {
        expect(exp.stack.length).toBeGreaterThan(0);
    });
    it.each(experiences)('record "$id" startDate must precede endDate', (exp) => {
        if (exp.endDate === null)
            return;
        expect(exp.startDate < exp.endDate).toBe(true);
    });
});
