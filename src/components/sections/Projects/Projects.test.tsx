import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { projects } from '@/data/projects/projects';
import { Projects } from './Projects';

describe('Projects section', () => {
  it('should render every project name', () => {
    render(
      <I18nProvider>
        <Projects />
      </I18nProvider>
    );
    for (const project of projects) {
      expect(screen.getByRole('heading', { level: 3, name: project.name })).toBeInTheDocument();
    }
  });

  it('should render Problem / Solution / Outcome labels for narrative projects', () => {
    render(
      <I18nProvider>
        <Projects />
      </I18nProvider>
    );
    expect(screen.getAllByText(/Problem|Problema/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Solution|Solução/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Outcome|Resultado/).length).toBeGreaterThan(0);
  });

  it('should render the impact callout for projects that have impact', () => {
    render(
      <I18nProvider>
        <Projects />
      </I18nProvider>
    );
    const fuel = projects.find((p) => p.id === 'fuel-optimizer');
    if (!fuel?.impact) throw new Error('expected fuel-optimizer to expose impact');
    expect(screen.getByText(fuel.impact.value)).toBeInTheDocument();
  });

  it('should expand the FRADA acronym in the tagline', () => {
    render(
      <I18nProvider>
        <Projects />
      </I18nProvider>
    );
    expect(screen.getByText(/Animal Rights Action Front|Frente de Ação/)).toBeInTheDocument();
  });
});
