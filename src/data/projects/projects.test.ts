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

  it.each(projects)(
    'project "$id" must have exactly one of narrative or bullets set',
    (project) => {
      const hasNarrative = project.narrative !== null;
      const hasBullets = project.bullets !== null && project.bullets.length > 0;
      expect(hasNarrative !== hasBullets).toBe(true);
    }
  );

  it.each(projects)('project "$id" bullets, when present, must be localized', (project) => {
    if (project.bullets === null) return;
    for (const bullet of project.bullets) {
      expect(bullet.pt).not.toBe('');
      expect(bullet.en).not.toBe('');
    }
  });

  it.each(projects)(
    'project "$id" narrative, when present, must include localized problem/solution/outcomeHeadline',
    (project) => {
      if (project.narrative === null) return;
      const { problem, solution, outcomeHeadline } = project.narrative;
      expect(problem.pt).not.toBe('');
      expect(problem.en).not.toBe('');
      expect(solution.pt).not.toBe('');
      expect(solution.en).not.toBe('');
      expect(outcomeHeadline.pt).not.toBe('');
      expect(outcomeHeadline.en).not.toBe('');
    }
  );

  it.each(projects)('project "$id" must declare a stack', (project) => {
    expect(project.stack.length).toBeGreaterThan(0);
  });

  it.each(projects)(
    'project "$id" impact, when present, must include both pt + en metric and a value',
    (project) => {
      if (project.impact === null) return;
      expect(project.impact.value).not.toBe('');
      expect(project.impact.metric.pt).not.toBe('');
      expect(project.impact.metric.en).not.toBe('');
    }
  );
});
