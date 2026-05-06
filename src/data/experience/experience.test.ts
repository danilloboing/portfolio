import { describe, expect, it } from 'vitest';
import { experiences } from './experience';

describe('experiences', () => {
  it('should expose at least one record', () => {
    expect(experiences.length).toBeGreaterThan(0);
  });

  it.each(experiences)('record "$id" should declare at least one tier', (exp) => {
    expect(exp.tiers.length).toBeGreaterThan(0);
  });

  it.each(experiences)('record "$id" should mark exactly one tier as current', (exp) => {
    const currents = exp.tiers.filter((t) => t.isCurrent);
    expect(currents.length).toBe(1);
  });

  it.each(experiences)('record "$id" tiers must have non-empty pt + en titles', (exp) => {
    for (const tier of exp.tiers) {
      expect(tier.title.pt).not.toBe('');
      expect(tier.title.en).not.toBe('');
    }
  });

  it.each(experiences)('record "$id" tiers must each have at least one localized bullet', (exp) => {
    for (const tier of exp.tiers) {
      expect(tier.bullets.length).toBeGreaterThan(0);
      for (const bullet of tier.bullets) {
        expect(bullet.pt).not.toBe('');
        expect(bullet.en).not.toBe('');
      }
    }
  });

  it.each(experiences)(
    'record "$id" tier startDate must precede endDate when endDate is set',
    (exp) => {
      for (const tier of exp.tiers) {
        if (tier.endDate === null) continue;
        expect(tier.startDate < tier.endDate).toBe(true);
      }
    }
  );

  it.each(experiences)('record "$id" should have a non-empty stack', (exp) => {
    expect(exp.stack.length).toBeGreaterThan(0);
  });
});
