# Portfolio v2 Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the v2 portfolio improvements: vital-stats card, unified Billor timeline, Problem/Solution/Outcome narrative for Fuel Optimizer, FRADA acronym expansion, generic dev positioning copy, 3+ years stat, footer last-updated stamp.

**Architecture:** Data model evolves first (Experience grows `tiers[]`, Project gains nullable `narrative`/`bullets`). i18n strings update next. UI components consume the new data, with VitalStatsCard as a new primitive replacing the decorative SQL block. Tests follow TDD where new behavior is added; existing tests are updated to match new data shapes.

**Tech Stack:** React 18, TypeScript (strict), Tailwind v3, Vitest 1, React Testing Library.

**Reference docs:**
- Spec: `docs/superpowers/specs/2026-05-06-portfolio-v2-improvements-design.md`
- Original portfolio spec: `docs/superpowers/specs/2026-05-05-portfolio-design.md`
- DESIGN.md tokens (unchanged)

**File summary (everything touched):**
- Modify: `src/i18n/I18nContext.types.ts`, `src/i18n/en.ts`, `src/i18n/pt.ts`
- Modify: `src/data/experience/experience.types.ts`, `src/data/experience/experience.ts`, `src/data/experience/experience.test.ts`
- Modify: `src/data/projects/projects.types.ts`, `src/data/projects/projects.ts`, `src/data/projects/projects.test.ts`
- Modify: `src/components/sections/Hero/Hero.tsx`, `src/components/sections/Hero/Hero.test.tsx`
- Create: `src/components/sections/Hero/VitalStatsCard/VitalStatsCard.tsx`, `VitalStatsCard.types.ts`, `VitalStatsCard.test.tsx`
- Modify: `src/components/sections/Experience/Experience.tsx`, `Experience.test.tsx`, `ExperienceCard.tsx`
- Create: `src/components/sections/Experience/ExperienceCard.test.tsx`
- Modify: `src/components/sections/Projects/Projects.tsx`, `Projects.test.tsx`, `ProjectCard.tsx`
- Modify: `src/components/sections/Stats/stats-data.ts`
- Modify: `src/components/sections/Contact/contact-data.ts`
- Modify: `src/components/layout/Footer/Footer.tsx`, `Footer.test.tsx`

**Conventions:**
- Types live in `<Name>.types.ts` next to source. Never inline.
- Tailwind utilities use the existing token classes.
- Commit each task with conventional commit prefix.

---

## Task 1: i18n types — extend Translations

**Files:**
- Modify: `src/i18n/I18nContext.types.ts`

- [ ] **Step 1: Replace `src/i18n/I18nContext.types.ts` with the extended interface**

```typescript
export type Locale = 'pt' | 'en';

export interface NavTranslations {
  experience: string;
  projects: string;
  skills: string;
  contact: string;
  getInTouch: string;
}

export interface HeroTranslations {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface SectionTranslations {
  heading: string;
  eyebrow: string;
}

export interface ContactSectionTranslations extends SectionTranslations {
  cta: string;
  emailLabel: string;
  linkedinLabel: string;
  githubLabel: string;
}

export interface MetaTranslations {
  present: string;
  soloProject: string;
  downloadResume: string;
  inProduction: string;
  toggleLocale: string;
}

export interface FooterTranslations {
  rights: string;
  sourceCode: string;
  updated: string;
}

export interface VitalStatsTranslations {
  name: string;
  role: string;
  labelLocation: string;
  labelExperience: string;
  labelEnglish: string;
  labelStack: string;
  locationValue: string;
  experienceValue: string;
  englishValue: string;
  stackValue: string;
}

export interface ProjectNarrativeTranslations {
  problem: string;
  solution: string;
  outcome: string;
}

export interface Translations {
  nav: NavTranslations;
  hero: HeroTranslations;
  sections: {
    experience: SectionTranslations;
    projects: SectionTranslations;
    skills: SectionTranslations;
    stats: SectionTranslations;
    contact: ContactSectionTranslations;
  };
  meta: MetaTranslations;
  footer: FooterTranslations;
  vital: VitalStatsTranslations;
  projectNarrative: ProjectNarrativeTranslations;
}

export interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

import type { ReactNode } from 'react';

export interface I18nProviderProps {
  children: ReactNode;
}
```

- [ ] **Step 2: Run typecheck (will fail — pt.ts and en.ts now miss keys)**

Run: `npm run typecheck`
Expected: FAIL — properties `vital`, `projectNarrative` missing in `pt`/`en`, plus `footer.updated` missing.

This is expected. Do not commit yet — Task 2 fills it.

---

## Task 2: i18n strings — pt.ts and en.ts

**Files:**
- Modify: `src/i18n/en.ts`, `src/i18n/pt.ts`

- [ ] **Step 1: Replace `src/i18n/en.ts`**

```typescript
import type { Translations } from './I18nContext.types';

export const en: Translations = {
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Stack',
    contact: 'Contact',
    getInTouch: 'Get in touch',
  },
  hero: {
    eyebrow: 'Software Engineer · Backend / Fullstack',
    title: 'Solid backends for products that scale.',
    subtitle: 'From architecture to production, with focus on quality and scale.',
    ctaPrimary: 'See projects',
    ctaSecondary: 'Download resume',
  },
  sections: {
    experience: { heading: 'Experience', eyebrow: 'Where I ship' },
    projects: { heading: 'Projects', eyebrow: 'Selected work' },
    skills: { heading: 'Stack', eyebrow: 'Daily tools' },
    stats: { heading: 'By the numbers', eyebrow: 'Impact, measured' },
    contact: {
      heading: "Let's talk",
      eyebrow: 'Open to backend / staff-track roles',
      cta: 'Email me',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
  meta: {
    present: 'Present',
    soloProject: 'Solo project',
    downloadResume: 'Download resume (PDF)',
    inProduction: 'In production',
    toggleLocale: 'Switch language',
  },
  footer: {
    rights: 'Built with React + Tailwind. Tokens from ClickHouse-inspired design.',
    sourceCode: 'Source',
    updated: 'Updated May 2026',
  },
  vital: {
    name: 'Danillo Boing',
    role: 'Software Engineer @ Billor',
    labelLocation: 'Location',
    labelExperience: 'Experience',
    labelEnglish: 'English',
    labelStack: 'Stack',
    locationValue: 'Joinville, SC, Brazil',
    experienceValue: '3+ years',
    englishValue: 'B2 Upper-Intermediate',
    stackValue: 'NestJS · Node.js · TypeScript · PostgreSQL',
  },
  projectNarrative: {
    problem: 'Problem',
    solution: 'Solution',
    outcome: 'Outcome',
  },
};
```

- [ ] **Step 2: Replace `src/i18n/pt.ts`**

```typescript
import type { Translations } from './I18nContext.types';

export const pt: Translations = {
  nav: {
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Stack',
    contact: 'Contato',
    getInTouch: 'Falar comigo',
  },
  hero: {
    eyebrow: 'Engenheiro de Software · Backend / Fullstack',
    title: 'Backends sólidos para produtos que escalam.',
    subtitle: 'Da arquitetura à produção, com foco em qualidade e escala.',
    ctaPrimary: 'Ver projetos',
    ctaSecondary: 'Baixar currículo',
  },
  sections: {
    experience: { heading: 'Experiência', eyebrow: 'Onde entrego' },
    projects: { heading: 'Projetos', eyebrow: 'Trabalhos selecionados' },
    skills: { heading: 'Stack', eyebrow: 'Ferramentas do dia a dia' },
    stats: { heading: 'Em números', eyebrow: 'Impacto, medido' },
    contact: {
      heading: 'Vamos conversar',
      eyebrow: 'Aberto a vagas backend / staff',
      cta: 'Me enviar e-mail',
      emailLabel: 'E-mail',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
  meta: {
    present: 'Atual',
    soloProject: 'Projeto solo',
    downloadResume: 'Baixar currículo (PDF)',
    inProduction: 'Em produção',
    toggleLocale: 'Trocar idioma',
  },
  footer: {
    rights: 'Construído com React + Tailwind. Tokens inspirados na ClickHouse.',
    sourceCode: 'Código',
    updated: 'Atualizado em mai/2026',
  },
  vital: {
    name: 'Danillo Boing',
    role: 'Engenheiro de Software @ Billor',
    labelLocation: 'Localização',
    labelExperience: 'Experiência',
    labelEnglish: 'Inglês',
    labelStack: 'Stack',
    locationValue: 'Joinville, SC, Brasil',
    experienceValue: '3+ anos',
    englishValue: 'B2 Upper-Intermediate',
    stackValue: 'NestJS · Node.js · TypeScript · PostgreSQL',
  },
  projectNarrative: {
    problem: 'Problema',
    solution: 'Solução',
    outcome: 'Resultado',
  },
};
```

- [ ] **Step 3: Run typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 4: Run tests**

Run: `npm test`
Expected: 70 tests passing (existing tests not yet broken; consumer changes come later).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/
git commit -m "feat(i18n): extend translations with vital-stats, project narrative, and footer updated label

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 3: Stats data — bump to 3+ years

**Files:**
- Modify: `src/components/sections/Stats/stats-data.ts`

- [ ] **Step 1: Replace the last item in `statItems`**

Open `src/components/sections/Stats/stats-data.ts`. Replace the last entry:

```typescript
  {
    value: '2.5+',
    label: { pt: 'Anos enviando código em produção', en: 'Years shipping production code' },
  },
```

with:

```typescript
  {
    value: '3+',
    label: { pt: 'Anos enviando código em produção', en: 'Years shipping production code' },
  },
```

- [ ] **Step 2: Run tests**

Run: `npm test -- Stats`
Expected: 2 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Stats/stats-data.ts
git commit -m "chore(stats): bump experience callout from 2.5+ to 3+ years

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 4: Footer — add "updated" line (TDD)

**Files:**
- Modify: `src/components/layout/Footer/Footer.tsx`, `src/components/layout/Footer/Footer.test.tsx`

- [ ] **Step 1: Update test `src/components/layout/Footer/Footer.test.tsx` to assert updated label**

Append a new test inside the existing `describe('Footer', ...)` block. Final test file:

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Footer } from './Footer';

describe('Footer', () => {
  it('should render copyright with current year', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it('should expose source-code link', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    expect(screen.getByRole('link', { name: /source|código/i })).toBeInTheDocument();
  });

  it('should render the updated label', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    expect(screen.getByText(/updated|atualizado/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Footer`
Expected: 1 of 3 fails — "updated" not present yet.

- [ ] **Step 3: Update `src/components/layout/Footer/Footer.tsx`**

Replace the entire file:

```typescript
import { useI18n } from '@/i18n/I18nContext';

// TODO: confirm real GitHub handle before deploy
const SOURCE_HREF = 'https://github.com/danilloboing/portfolio';

export function Footer(): JSX.Element {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-canvas border-t border-hairline px-lg py-xl">
      <div className="mx-auto max-w-content flex flex-col md:flex-row items-start md:items-center justify-between gap-sm">
        <p className="text-body-sm text-muted">
          © {year} Danillo Boing · {t.footer.rights} · {t.footer.updated}
        </p>
        <a
          href={SOURCE_HREF}
          target="_blank"
          rel="noreferrer"
          className="text-body-sm text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          {t.footer.sourceCode}
        </a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Run tests, verify pass**

Run: `npm test -- Footer`
Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Footer/
git commit -m "feat(footer): add last-updated stamp next to copyright

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 5: VitalStatsCard primitive (TDD)

**Files:**
- Create: `src/components/sections/Hero/VitalStatsCard/VitalStatsCard.tsx`
- Create: `src/components/sections/Hero/VitalStatsCard/VitalStatsCard.types.ts`
- Create: `src/components/sections/Hero/VitalStatsCard/VitalStatsCard.test.tsx`

- [ ] **Step 1: Create `VitalStatsCard.types.ts`**

```typescript
export interface VitalRow {
  label: string;
  value: string;
}

export interface VitalStatsCardProps {
  name: string;
  role: string;
  rows: readonly VitalRow[];
}
```

- [ ] **Step 2: Create failing test `VitalStatsCard.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VitalStatsCard } from './VitalStatsCard';

const sampleRows = [
  { label: 'Location', value: 'Joinville, SC, Brazil' },
  { label: 'Experience', value: '3+ years' },
  { label: 'English', value: 'B2 Upper-Intermediate' },
  { label: 'Stack', value: 'NestJS · Node.js · TypeScript' },
];

describe('VitalStatsCard', () => {
  it('should render the name and role headers', () => {
    render(
      <VitalStatsCard name="Danillo Boing" role="Software Engineer @ Billor" rows={sampleRows} />
    );
    expect(screen.getByText('Danillo Boing')).toBeInTheDocument();
    expect(screen.getByText('Software Engineer @ Billor')).toBeInTheDocument();
  });

  it('should render every row label and value', () => {
    render(
      <VitalStatsCard name="Danillo Boing" role="Software Engineer @ Billor" rows={sampleRows} />
    );
    for (const row of sampleRows) {
      expect(screen.getByText(row.label)).toBeInTheDocument();
      expect(screen.getByText(row.value)).toBeInTheDocument();
    }
  });

  it('should render labels in muted caption-uppercase typography', () => {
    render(
      <VitalStatsCard name="Danillo Boing" role="Software Engineer @ Billor" rows={sampleRows} />
    );
    const label = screen.getByText('Location');
    expect(label.className).toMatch(/text-caption-uppercase/);
    expect(label.className).toMatch(/text-muted/);
  });
});
```

- [ ] **Step 3: Run test to verify failure**

Run: `npm test -- VitalStatsCard`
Expected: FAIL — module not found.

- [ ] **Step 4: Create `VitalStatsCard.tsx`**

```typescript
import { Card } from '@/components/ui/Card/Card';
import type { VitalStatsCardProps } from './VitalStatsCard.types';

export function VitalStatsCard({ name, role, rows }: VitalStatsCardProps): JSX.Element {
  return (
    <Card variant="dark" padding="lg" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <span className="text-title-lg text-ink">{name}</span>
        <span className="text-caption text-muted">{role}</span>
      </header>
      <div className="border-t border-hairline" />
      <dl className="flex flex-col gap-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[120px_1fr] gap-md items-baseline">
            <dt className="text-caption-uppercase text-muted">{row.label}</dt>
            <dd className="text-body-md text-on-dark">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- VitalStatsCard`
Expected: 3 tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Hero/VitalStatsCard/
git commit -m "feat(hero): add VitalStatsCard primitive for at-a-glance candidate info

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 6: Hero — replace SQL aside with VitalStatsCard

**Files:**
- Modify: `src/components/sections/Hero/Hero.tsx`
- Modify: `src/components/sections/Hero/Hero.test.tsx`

- [ ] **Step 1: Replace `Hero.tsx`**

```typescript
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import { VitalStatsCard } from './VitalStatsCard/VitalStatsCard';
import type { VitalRow } from './VitalStatsCard/VitalStatsCard.types';

export function Hero(): JSX.Element {
  const { t } = useI18n();

  const rows: readonly VitalRow[] = [
    { label: t.vital.labelLocation, value: t.vital.locationValue },
    { label: t.vital.labelExperience, value: t.vital.experienceValue },
    { label: t.vital.labelEnglish, value: t.vital.englishValue },
    { label: t.vital.labelStack, value: t.vital.stackValue },
  ];

  return (
    <section
      id="hero"
      className="bg-canvas border-b border-hairline px-lg py-xxl"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto max-w-content grid gap-xl md:grid-cols-12 items-center">
        <div className="md:col-span-7 flex flex-col gap-lg">
          <span className="text-caption-uppercase text-primary">{t.hero.eyebrow}</span>
          <h1 id="hero-title" className="text-display-xl text-ink">
            {t.hero.title}
          </h1>
          <p className="text-body-md text-body max-w-2xl">{t.hero.subtitle}</p>
          <div className="flex flex-wrap gap-sm">
            <Button asLink href="#projects">
              {t.hero.ctaPrimary}
            </Button>
            <Button asLink href="/resume.pdf" download variant="secondary">
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="md:col-span-5">
          <VitalStatsCard name={t.vital.name} role={t.vital.role} rows={rows} />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Update `Hero.test.tsx`**

Replace the file:

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Hero } from './Hero';

function renderHero(): void {
  render(
    <I18nProvider>
      <Hero />
    </I18nProvider>
  );
}

describe('Hero', () => {
  it('should render h1 with title from translations', () => {
    renderHero();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('should render primary and secondary CTAs', () => {
    renderHero();
    expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(2);
  });

  it('should expose download attribute on resume CTA', () => {
    renderHero();
    const resume = screen.getAllByRole('link').find((link) => link.hasAttribute('download'));
    expect(resume).toBeDefined();
    expect(resume).toHaveAttribute('href', '/resume.pdf');
  });

  it('should render the VitalStatsCard with the candidate name', () => {
    renderHero();
    expect(screen.getByText('Danillo Boing')).toBeInTheDocument();
  });

  it('should render the experience row in the vital stats card', () => {
    renderHero();
    expect(screen.getByText(/3\+ years|3\+ anos/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run tests, verify pass**

Run: `npm test -- Hero`
Expected: 5 tests pass.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Hero/
git commit -m "feat(hero): replace SQL aside with VitalStatsCard for scannable candidate info

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 7: Experience type — introduce ExperienceRoleTier

**Files:**
- Modify: `src/data/experience/experience.types.ts`

- [ ] **Step 1: Replace `experience.types.ts`**

```typescript
export interface LocalizedString {
  pt: string;
  en: string;
}

export type ExperienceLevel = 'L1' | 'L2';

export interface ExperienceRoleTier {
  level: ExperienceLevel;
  title: LocalizedString;
  startDate: string;
  endDate: string | null;
  bullets: LocalizedString[];
  isCurrent: boolean;
}

export interface Experience {
  id: string;
  company: string;
  companyMeta: LocalizedString;
  location: LocalizedString;
  startDate: string;
  endDate: string | null;
  tiers: readonly ExperienceRoleTier[];
  stack: readonly string[];
}
```

- [ ] **Step 2: Run typecheck (will fail — experience.ts data and consumers are stale)**

Run: `npm run typecheck`
Expected: FAIL — `experience.ts` references removed fields, `ExperienceCard.tsx` accesses `experience.bullets`/`experience.title`/`experience.level`.

This is expected. Tasks 8 and 9 fix it.

---

## Task 8: Experience data — unify Billor into one record with tiers

**Files:**
- Modify: `src/data/experience/experience.ts`

- [ ] **Step 1: Replace `experience.ts`**

```typescript
import type { Experience } from './experience.types';

export const experiences: readonly Experience[] = [
  {
    id: 'billor',
    company: 'Billor',
    companyMeta: {
      pt: '500+ caminhões · 200+ pessoas no time',
      en: '500+ trucks · 200+ team members',
    },
    location: {
      pt: 'Joinville, SC · Híbrido',
      en: 'Joinville, SC · Hybrid',
    },
    startDate: '2023-07',
    endDate: null,
    tiers: [
      {
        level: 'L2',
        title: {
          pt: 'Software Engineer L2',
          en: 'Software Engineer L2',
        },
        startDate: '2025-04',
        endDate: null,
        isCurrent: true,
        bullets: [
          {
            pt: 'Tech owner da squad que entrega o Billor Driver, app mobile usado por motoristas em frotas ativas nos EUA.',
            en: 'Tech owner of the squad delivering Billor Driver — the mobile app used by truck drivers across active US fleets.',
          },
          {
            pt: 'Liderando o desenvolvimento do ELD (Electronic Logging Device) próprio para substituir uma solução de terceiros, reduzindo dependência externa e custo operacional.',
            en: 'Leading development of an in-house ELD (Electronic Logging Device) to replace a third-party solution, reducing external dependency and operational cost.',
          },
          {
            pt: 'Projetei e implementei um sistema de compliance com tracking em tempo real de violações de HOS (Hours of Service) e alertas automatizados que apoiam a tomada de decisão do time de safety.',
            en: 'Designed and implemented a compliance system with real-time HOS (Hours of Service) violation tracking and automated alerts, directly supporting the safety team’s decision-making.',
          },
          {
            pt: 'Responsável pelas decisões de arquitetura da squad — do design às estratégias de integração entre serviços backend e clientes mobile.',
            en: 'Responsible for architecture decisions for the squad — from design to integration strategies across backend services and mobile clients.',
          },
        ],
      },
      {
        level: 'L1',
        title: {
          pt: 'Software Engineer L1',
          en: 'Software Engineer L1',
        },
        startDate: '2023-07',
        endDate: '2025-04',
        isCurrent: false,
        bullets: [
          {
            pt: 'Construí e mantive serviços backend core do TMS (Transportation Management System), suportando milhões de dólares por mês em operações de frete com gestão de frota e cargas em tempo real.',
            en: 'Built and maintained core backend services for the TMS (Transportation Management System), supporting millions of dollars in monthly freight operations with real-time fleet and load management.',
          },
          {
            pt: 'Desenvolvi módulos chave do sistema financeiro (HOPE) que substituíram fluxos manuais em planilhas, automatizando ~250 settlements semanais de motoristas e processos de factoring.',
            en: 'Developed key modules in the financial system (HOPE) that replaced manual spreadsheet workflows, automating ~250 weekly driver settlements and factoring processes.',
          },
          {
            pt: 'Contribuí com frontend em React.js (TMS) e JavaScript (financeiro), entregando features fullstack quando necessário.',
            en: 'Contributed to frontend development using React.js (TMS) and JavaScript (financial system), delivering fullstack features when needed.',
          },
          {
            pt: 'Atuei em time multidisciplinar construindo sistemas fundacionais para uma trucking-tech sediada nos EUA.',
            en: 'Collaborated in a cross-functional team building foundational systems for a US-based trucking tech company.',
          },
        ],
      },
    ],
    stack: [
      'NestJS',
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'React.js',
      'JavaScript',
      'Docker',
    ],
  },
];
```

- [ ] **Step 2: Typecheck — expect ExperienceCard / Experience tests to still fail**

Run: `npm run typecheck`
Expected: FAIL — only `ExperienceCard.tsx` and `experience.test.ts` accessing old shape.

---

## Task 9: Experience integrity tests — adapt to tiers

**Files:**
- Modify: `src/data/experience/experience.test.ts`

- [ ] **Step 1: Replace `experience.test.ts`**

```typescript
import { describe, expect, it } from 'vitest';
import { experiences } from './experience';

describe('experiences', () => {
  it('should expose at least one record', () => {
    expect(experiences.length).toBeGreaterThan(0);
  });

  it.each(experiences)('record "$id" should declare at least one tier', (exp) => {
    expect(exp.tiers.length).toBeGreaterThan(0);
  });

  it.each(experiences)(
    'record "$id" should mark exactly one tier as current',
    (exp) => {
      const currents = exp.tiers.filter((t) => t.isCurrent);
      expect(currents.length).toBe(1);
    }
  );

  it.each(experiences)('record "$id" tiers must have non-empty pt + en titles', (exp) => {
    for (const tier of exp.tiers) {
      expect(tier.title.pt).not.toBe('');
      expect(tier.title.en).not.toBe('');
    }
  });

  it.each(experiences)(
    'record "$id" tiers must each have at least one localized bullet',
    (exp) => {
      for (const tier of exp.tiers) {
        expect(tier.bullets.length).toBeGreaterThan(0);
        for (const bullet of tier.bullets) {
          expect(bullet.pt).not.toBe('');
          expect(bullet.en).not.toBe('');
        }
      }
    }
  );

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
```

- [ ] **Step 2: Run tests, expect to pass**

Run: `npm test -- experience.test`
Expected: 7 test groups pass (1 + 6 each-loops). Total tests count varies.

---

## Task 10: ExperienceCard — render timeline of tiers

**Files:**
- Modify: `src/components/sections/Experience/ExperienceCard.tsx`
- Create: `src/components/sections/Experience/ExperienceCard.test.tsx`

- [ ] **Step 1: Replace `ExperienceCard.tsx`**

```typescript
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ExperienceRoleTier } from '@/data/experience/experience.types';
import type { ExperienceCardProps } from './ExperienceCard.types';

function formatTierPeriod(
  start: string,
  end: string | null,
  presentLabel: string
): string {
  return `${start} → ${end ?? presentLabel}`;
}

function TierMarker({ isCurrent }: { isCurrent: boolean }): JSX.Element {
  if (isCurrent) {
    return (
      <span
        aria-hidden="true"
        className="block w-3 h-3 rounded-pill bg-primary"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="block w-3 h-3 rounded-pill border-2 border-hairline-strong"
    />
  );
}

function TierBlock({
  tier,
  presentLabel,
  locale,
  showConnector,
}: {
  tier: ExperienceRoleTier;
  presentLabel: string;
  locale: 'pt' | 'en';
  showConnector: boolean;
}): JSX.Element {
  return (
    <div className="grid grid-cols-[24px_1fr] gap-md">
      <div className="flex flex-col items-center pt-1">
        <TierMarker isCurrent={tier.isCurrent} />
        {showConnector && <div className="flex-1 w-px bg-hairline-strong mt-xs" />}
      </div>
      <div className="flex flex-col gap-xs pb-md">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h4 className="text-title-md text-ink">
            {tier.title[locale]} <span className="text-primary">· {tier.level}</span>
          </h4>
          <span className="text-caption text-muted">
            {formatTierPeriod(tier.startDate, tier.endDate, presentLabel)}
          </span>
        </div>
        <ul className="flex flex-col gap-xs text-body-md text-body list-disc pl-lg marker:text-primary">
          {tier.bullets.map((bullet) => (
            <li key={bullet.en}>{bullet[locale]}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ExperienceCard({ experience }: ExperienceCardProps): JSX.Element {
  const { locale, t } = useI18n();
  const companyPeriod = `${experience.startDate} → ${experience.endDate ?? t.meta.present}`;

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-lg">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">{experience.company}</h3>
          <span className="text-caption text-muted">{companyPeriod}</span>
        </div>
        <span className="text-caption text-muted">
          {experience.companyMeta[locale]} · {experience.location[locale]}
        </span>
      </header>

      <div className="flex flex-col">
        {experience.tiers.map((tier, index) => (
          <TierBlock
            key={`${tier.level}-${tier.startDate}`}
            tier={tier}
            presentLabel={t.meta.present}
            locale={locale}
            showConnector={index < experience.tiers.length - 1}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-xs">
        {experience.stack.map((tech) => (
          <Badge key={tech} variant="dark">
            {tech}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
```

- [ ] **Step 2: Create `ExperienceCard.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';
import type { Experience } from '@/data/experience/experience.types';

const fixture: Experience = {
  id: 'test-co',
  company: 'TestCo',
  companyMeta: { pt: 'Equipe enxuta', en: 'Lean team' },
  location: { pt: 'Remote', en: 'Remote' },
  startDate: '2022-01',
  endDate: null,
  tiers: [
    {
      level: 'L2',
      title: { pt: 'Senior Engineer', en: 'Senior Engineer' },
      startDate: '2024-01',
      endDate: null,
      isCurrent: true,
      bullets: [{ pt: 'Liderou squad', en: 'Led squad' }],
    },
    {
      level: 'L1',
      title: { pt: 'Mid Engineer', en: 'Mid Engineer' },
      startDate: '2022-01',
      endDate: '2024-01',
      isCurrent: false,
      bullets: [{ pt: 'Construiu feature', en: 'Shipped feature' }],
    },
  ],
  stack: ['NestJS', 'PostgreSQL'],
};

function renderCard(): void {
  render(
    <I18nProvider>
      <ExperienceCard experience={fixture} />
    </I18nProvider>
  );
}

describe('ExperienceCard', () => {
  it('should render the company header', () => {
    renderCard();
    expect(screen.getByRole('heading', { level: 3, name: 'TestCo' })).toBeInTheDocument();
  });

  it('should render every tier title with its level accent', () => {
    renderCard();
    expect(screen.getByRole('heading', { level: 4, name: /Senior Engineer/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: /Mid Engineer/ })).toBeInTheDocument();
  });

  it('should render every tier date range', () => {
    renderCard();
    expect(screen.getByText(/2024-01 →/)).toBeInTheDocument();
    expect(screen.getByText(/2022-01 → 2024-01/)).toBeInTheDocument();
  });

  it('should render every stack badge', () => {
    renderCard();
    expect(screen.getByText('NestJS')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run tests, verify pass**

Run: `npm test -- ExperienceCard`
Expected: 4 tests pass.

- [ ] **Step 4: Update `Experience.test.tsx` to match new shape**

Replace the file:

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { experiences } from '@/data/experience/experience';
import { Experience } from './Experience';

describe('Experience section', () => {
  it('should render every company name', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    for (const exp of experiences) {
      expect(screen.getByRole('heading', { level: 3, name: exp.company })).toBeInTheDocument();
    }
  });

  it('should render every tier title across all experiences', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    for (const exp of experiences) {
      for (const tier of exp.tiers) {
        expect(
          screen.getByRole('heading', { level: 4, name: new RegExp(tier.title.en, 'i') })
        ).toBeInTheDocument();
      }
    }
  });

  it('should render the section heading', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
```

- [ ] **Step 5: Update `Experience.tsx` grid to single column**

Replace `Experience.tsx`:

```typescript
import { experiences } from '@/data/experience/experience';
import { useI18n } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';

export function Experience(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      className="bg-surface-soft border-b border-hairline px-lg py-xxl"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">
            {t.sections.experience.eyebrow}
          </span>
          <h2 id="experience-heading" className="text-display-md text-ink">
            {t.sections.experience.heading}
          </h2>
        </header>
        <div className="flex flex-col gap-lg">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run all tests, verify pass**

Run: `npm test -- Experience`
Expected: every test in the Experience test files passes.

- [ ] **Step 7: Run typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 8: Commit**

```bash
git add src/data/experience/ src/components/sections/Experience/
git commit -m "feat(experience): unify Billor into single card with mini-timeline of role tiers

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 11: Project type — narrative + nullable bullets

**Files:**
- Modify: `src/data/projects/projects.types.ts`

- [ ] **Step 1: Replace `projects.types.ts`**

```typescript
import type { LocalizedString } from '@/data/experience/experience.types';

export type ProjectStatus = 'in-production' | 'in-development' | 'archived';

export interface ProjectImpact {
  metric: LocalizedString;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectNarrative {
  problem: LocalizedString;
  solution: LocalizedString;
  outcomeHeadline: LocalizedString;
}

export interface Project {
  id: string;
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  bullets: LocalizedString[] | null;
  narrative: ProjectNarrative | null;
  context: LocalizedString;
  status: ProjectStatus;
  period: string;
  stack: readonly string[];
  impact: ProjectImpact | null;
  links: readonly ProjectLink[];
}
```

- [ ] **Step 2: Typecheck — projects.ts data is now stale**

Run: `npm run typecheck`
Expected: FAIL — projects.ts records lack `narrative`, may have non-null `bullets` only.

---

## Task 12: Projects data — Fuel Optimizer narrative + FRADA tagline

**Files:**
- Modify: `src/data/projects/projects.ts`

- [ ] **Step 1: Replace `projects.ts`**

```typescript
import type { Project } from './projects.types';

export const projects: readonly Project[] = [
  {
    id: 'fuel-optimizer',
    name: 'Fuel Optimizer',
    tagline: {
      pt: 'Planejador inteligente de abastecimento',
      en: 'Intelligent fueling planner',
    },
    description: {
      pt: 'Planejador automatizado de abastecimento que gera planos de menor custo para motoristas em postos Pilot Flying J ao longo da rota. Em uso ativo pelos dispatchers da frota Billor.',
      en: 'Automated fueling planner that generates minimum-cost plans for truck drivers across Pilot Flying J stations along their route. In active use by Billor fleet dispatchers.',
    },
    bullets: null,
    narrative: {
      problem: {
        pt: 'Dispatchers escolhiam paradas de combustível manualmente. O custo do combustível chegava a 33–40% do valor da carga.',
        en: 'Dispatchers picked fueling stops by hand. Fuel cost was reaching 33–40% of load value.',
      },
      solution: {
        pt: 'Construí end-to-end um planejador automatizado de abastecimento integrado à rota do motorista, em produção na frota.',
        en: 'I built an end-to-end automated fueling planner integrated with the driver route, running in production across the fleet.',
      },
      outcomeHeadline: {
        pt: 'Em uso ativo por dispatchers Billor.',
        en: 'In active use by Billor dispatchers.',
      },
    },
    context: {
      pt: 'Billor · Projeto solo · Em produção',
      en: 'Billor · Solo project · In production',
    },
    status: 'in-production',
    period: '2024 – Present',
    stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL'],
    impact: {
      metric: {
        pt: 'Redução do combustível como % do valor da carga: de 33–40% para 22–27%.',
        en: 'Fuel cost as % of load value dropped from 33–40% to 22–27%.',
      },
      value: '10–15pp',
    },
    links: [],
  },
  {
    id: 'frada',
    name: 'FRADA — NGO Digital Platform',
    tagline: {
      pt: 'FRADA (Frente de Ação Pelos Direitos dos Animais) · Plataforma digital',
      en: 'FRADA (Animal Rights Action Front) · Digital platform',
    },
    description: {
      pt: 'Continuei como engenheiro voluntário após o PetGuard — plataforma web que digitaliza e automatiza a gestão da FRADA — conquistar o 2º lugar nacional no Desafio de Projetos Integradores 2025 (UniSENAI, etapa nacional). A plataforma substituiu fluxos baseados em Instagram para denúncias, doações e adoções.',
      en: 'Continued as volunteer engineer after PetGuard — a web platform digitizing and automating FRADA management — won 2nd place nationally at Desafio de Projetos Integradores 2025 (UniSENAI, National Stage). The platform replaced Instagram-based workflows for reports, donations, and adoptions.',
    },
    bullets: [
      {
        pt: 'Responsável pela arquitetura e desenvolvimento da API em NestJS com estrutura modular e escalável.',
        en: 'Owned API architecture and development in NestJS with a modular, scalable structure.',
      },
      {
        pt: 'Definição de infraestrutura cloud: VMs, storage e integrações com serviços gerenciados.',
        en: 'Defined cloud infrastructure: VMs, storage, and managed-service integrations.',
      },
      {
        pt: 'Construí features de backend para gestão de usuários, denúncias de maus-tratos e fluxos de adoção.',
        en: 'Built backend features for user management, animal-abuse reports, and adoption workflows.',
      },
    ],
    narrative: null,
    context: {
      pt: 'FRADA · Voluntário · 2º lugar nacional',
      en: 'FRADA · Volunteer · 2nd national place',
    },
    status: 'in-production',
    period: '2025 – Present',
    stack: ['NestJS', 'Node.js', 'Vue.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Cloud'],
    impact: null,
    links: [],
  },
];
```

- [ ] **Step 2: Typecheck**

Run: `npm run typecheck`
Expected: still failing on `ProjectCard.tsx` (consumer not yet updated).

---

## Task 13: Projects integrity tests — narrative xor bullets

**Files:**
- Modify: `src/data/projects/projects.test.ts`

- [ ] **Step 1: Replace `projects.test.ts`**

```typescript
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

  it.each(projects)(
    'project "$id" bullets, when present, must be localized',
    (project) => {
      if (project.bullets === null) return;
      for (const bullet of project.bullets) {
        expect(bullet.pt).not.toBe('');
        expect(bullet.en).not.toBe('');
      }
    }
  );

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
```

- [ ] **Step 2: Run tests**

Run: `npm test -- projects.test`
Expected: all assertions pass against the new data.

---

## Task 14: ProjectCard — render narrative when present

**Files:**
- Modify: `src/components/sections/Projects/ProjectCard.tsx`
- Modify: `src/components/sections/Projects/Projects.test.tsx`

- [ ] **Step 1: Replace `ProjectCard.tsx`**

```typescript
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { Project, ProjectNarrative } from '@/data/projects/projects.types';
import type { ProjectCardProps } from './ProjectCard.types';

function NarrativeBlock({
  narrative,
  locale,
  labels,
}: {
  narrative: ProjectNarrative;
  locale: 'pt' | 'en';
  labels: { problem: string; solution: string; outcome: string };
}): JSX.Element {
  return (
    <div className="flex flex-col gap-md">
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.problem}</span>
        <p className="text-body-md text-body">{narrative.problem[locale]}</p>
      </div>
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.solution}</span>
        <p className="text-body-md text-body">{narrative.solution[locale]}</p>
      </div>
      <div className="flex flex-col gap-xxs">
        <span className="text-caption-uppercase text-primary">{labels.outcome}</span>
        <p className="text-body-md text-body">{narrative.outcomeHeadline[locale]}</p>
      </div>
    </div>
  );
}

function BulletsBlock({
  bullets,
  locale,
}: {
  bullets: Project['bullets'];
  locale: 'pt' | 'en';
}): JSX.Element | null {
  if (bullets === null) return null;
  return (
    <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
      {bullets.map((bullet) => (
        <li key={bullet.en}>{bullet[locale]}</li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  const { locale, t } = useI18n();
  const statusLabel = project.status === 'in-production' ? t.meta.inProduction : project.status;

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">{project.name}</h3>
          <span className="text-caption text-muted">{project.period}</span>
        </div>
        <span className="text-body-sm text-body-strong">{project.tagline[locale]}</span>
        <span className="text-caption text-muted">{project.context[locale]}</span>
      </header>

      <p className="text-body-md text-body">{project.description[locale]}</p>

      {project.narrative ? (
        <NarrativeBlock
          narrative={project.narrative}
          locale={locale}
          labels={{
            problem: t.projectNarrative.problem,
            solution: t.projectNarrative.solution,
            outcome: t.projectNarrative.outcome,
          }}
        />
      ) : (
        <BulletsBlock bullets={project.bullets} locale={locale} />
      )}

      {project.impact && (
        <aside className="bg-surface-elevated rounded-md p-md flex flex-col gap-xs">
          <span className="text-stat text-primary leading-none">{project.impact.value}</span>
          <span className="text-body-sm text-body">{project.impact.metric[locale]}</span>
        </aside>
      )}

      <div className="flex items-center justify-between flex-wrap gap-sm">
        <div className="flex flex-wrap gap-xs">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="dark">
              {tech}
            </Badge>
          ))}
        </div>
        <Badge variant="yellow" uppercase>
          {statusLabel}
        </Badge>
      </div>
    </Card>
  );
}
```

- [ ] **Step 2: Replace `Projects.test.tsx`**

```typescript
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
```

- [ ] **Step 3: Run tests**

Run: `npm test -- Projects`
Expected: 4 tests pass.

- [ ] **Step 4: Run typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 5: Commit**

```bash
git add src/data/projects/ src/components/sections/Projects/
git commit -m "feat(projects): Problem/Solution/Outcome narrative + FRADA acronym expansion

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 15: Contact data — TODO comment for GitHub handle

**Files:**
- Modify: `src/components/sections/Contact/contact-data.ts`

- [ ] **Step 1: Add TODO comment above the github entry**

Open `src/components/sections/Contact/contact-data.ts`. Replace it with:

```typescript
export type ContactLinkId = 'email' | 'linkedin' | 'github';

export interface ContactLink {
  id: ContactLinkId;
  href: string;
}

export const contactLinks: readonly ContactLink[] = [
  { id: 'email', href: 'mailto:danillo.boing@billor.us' },
  { id: 'linkedin', href: 'https://linkedin.com/in/danilloboing' },
  // TODO: confirm real GitHub handle before deploy
  { id: 'github', href: 'https://github.com/danilloboing' },
];
```

- [ ] **Step 2: Run tests**

Run: `npm test -- Contact`
Expected: 2 tests pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Contact/contact-data.ts
git commit -m "chore(contact): mark GitHub handle TODO before deploy

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 16: Final pipeline + visual smoke

**Files:** none (verification-only)

- [ ] **Step 1: Run typecheck, lint, full test suite**

```bash
npm run typecheck
npm run lint
npm test
```

Expected: every command exits 0. Test count grows from 70 to roughly 80 (new VitalStatsCard, ExperienceCard tests, Footer updated test, Projects narrative tests).

- [ ] **Step 2: Run production build**

```bash
npm run build
```

Expected: dist/ produced, no errors.

- [ ] **Step 3: Boot dev server and walk the page**

```bash
npm run dev
```

Open `http://localhost:5173`. Verify:
- Hero shows new h1 ("Backends sólidos para produtos que escalam." in PT) and new subtitle.
- Right column renders the VitalStatsCard with name, role, location, experience, English, stack.
- Stats band reads `3+`.
- Experience renders one Billor card with the timeline (filled marker on top, outlined below).
- Fuel Optimizer card shows Problem / Solution / Outcome labels in primary color, plus the `10–15pp` callout.
- FRADA tagline expands the acronym.
- Footer shows "Updated May 2026" / "Atualizado em mai/2026" alongside the rights line.
- Toggle PT ↔ EN swaps every string above.

Stop server (`Ctrl-C`).

- [ ] **Step 4: Final commit (if any visual fixes were necessary)**

```bash
git status
# If there are stray changes, stage and commit:
git add -A
git commit -m "chore: final visual + pipeline pass

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

If everything was already clean, skip this step.

---

## Self-Review Notes

- **Spec coverage:** every numbered section in the spec maps to at least one task — Hero copy (Tasks 2, 6), VitalStatsCard (5, 6), Stats bump (3), Experience tiers (7, 8, 9, 10), Project narrative + FRADA (11, 12, 13, 14), Skills (no task — spec says no change), Footer updated (4), GitHub TODO (15), final QA (16).
- **No placeholders:** every code-changing step shows the exact file content.
- **Type consistency:** `ExperienceRoleTier`, `ProjectNarrative`, `VitalRow`, `VitalStatsCardProps`, `ContactLinkId` are introduced once and consumed under those exact names. `bullets: LocalizedString[] | null` is consistent across types, data, tests, and the consumer ProjectCard.
- **Open follow-ups (out of scope):** GitHub handle confirmation is a deploy-time TODO, not implementation work — left as a code comment as specified.
