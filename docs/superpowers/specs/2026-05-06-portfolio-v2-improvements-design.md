# Portfolio v2 Improvements — Design Spec

**Date:** 2026-05-06
**Owner:** Danillo Boing
**Status:** Approved (awaiting implementation plan)
**Builds on:** `2026-05-05-portfolio-design.md`

## 1. Goal

Refine the portfolio so a recruiter scanning for 30 seconds learns who Danillo is, where he is, how much experience he has, what he ships, and what he has measurably accomplished. Improve trust signals (real outcomes over decorative SQL), reduce industry-specific framing, and tighten objectivity.

## 2. Non-Goals

- No redesign of the visual system (DESIGN.md tokens stay).
- No new sections (no About, no Education, no Blog).
- No availability badge (Danillo is not actively signaling availability on the portfolio).
- No interactive demos.
- No analytics, no contact form, no testimonials.

## 3. Positioning Shift

The portfolio positions Danillo as a general-purpose backend engineer who can work in any industry. Logistics / trucking / freight remain in the experience cards as job context, but never as an identity descriptor.

This rules out copy like "for US logistics", "trucking backends", "freight engineer". Concrete metrics from the Billor work (500+ trucks, 10–15pp fuel cost reduction) stay — they are achievements of the job, not of the person.

## 4. Hero Changes

### 4.1 Left column

| Slot | Before | After |
|---|---|---|
| Eyebrow | `Software Engineer · Backend / Fullstack` | unchanged |
| h1 (PT) | `Sistemas distribuídos para operações logísticas reais nos EUA.` | `Backends sólidos para produtos que escalam.` |
| h1 (EN) | `Distributed systems for real US logistics ops.` | `Solid backends for products that scale.` |
| Subtitle (PT) | `Construo backends em NestJS, Node.js e TypeScript que movem milhões em frete todo mês — da arquitetura à produção.` | `Da arquitetura à produção, com foco em qualidade e escala.` |
| Subtitle (EN) | `I ship NestJS, Node.js, and TypeScript backends that move millions in freight every month — from architecture to production.` | `From architecture to production, with focus on quality and scale.` |
| CTAs | `See projects` + `Download resume` | unchanged |

### 4.2 Right column — Vital Stats card

Replaces the decorative SQL code window. New component `VitalStatsCard` rendered inside `Hero` instead of the `<aside>` block.

Visual: dark Card variant, padding `lg`, vertical layout. Header line carries the name in `title-lg` + a muted role line in `caption`. A `border-t border-hairline` divider precedes a key/value list.

```
┌───────────────────────────────────────────┐
│ Danillo Boing                             │  title-lg, ink
│ Software Engineer @ Billor                │  caption, muted
│ ─────────────────────────────────────────  │
│ Location     Joinville, SC, Brazil        │
│ Experience   3+ years                     │
│ English      B2 Upper-Intermediate        │
│ Stack        NestJS · Node.js · TypeScript│
└───────────────────────────────────────────┘
```

Each row uses a 2-column grid with the label on the left in `text-caption-uppercase text-muted` (label in EN+PT i18n) and value on the right in `text-body-md text-on-dark`. The Stack row collapses 4 primary techs into a single sentence joined by ` · `; the same techs already appear as Skill badges further down — duplication is intentional, the card serves as the "scan me first" surface.

The `<pre>` SQL block is removed entirely.

## 5. Stats Band

Stats data updates:

| Item | Change |
|---|---|
| `2.5+ Years shipping production code` | `3+ Years shipping production code` |

All other six stat items remain. Both PT and EN labels updated.

## 6. Experience — Billor Unification

The two separate Billor cards are replaced by a single full-width card that carries a vertical mini-timeline with two role tiers.

### 6.1 Data model change

`Experience` becomes a richer record:

```typescript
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
  startDate: string;            // earliest tier start
  endDate: string | null;        // latest tier end (null = present)
  tiers: ExperienceRoleTier[];   // ordered most-recent first
  stack: readonly string[];      // union of all tiers' stacks
}
```

The flat `level` / `title` / `bullets` fields move into `tiers[]`. Existing consumers (cards, tests) are rewritten to render the timeline.

### 6.2 ExperienceCard render

```
┌────────────────────────────────────────────────────────────┐
│ Billor                                  2023 → Present     │
│ 500+ trucks · 200+ team members · Joinville, SC · Hybrid    │
│ ──────────────────────────────────────────────────────────  │
│ ●  Software Engineer L2          Apr 2025 → Present        │
│ │     • Tech owner of squad delivering Billor Driver...    │
│ │     • Leading in-house ELD development...                │
│ │     • Designed HOS compliance system...                  │
│ │     • Architecture decisions across services...           │
│ │                                                           │
│ ○  Software Engineer L1          Jul 2023 → Apr 2025       │
│       • Built core TMS backend services...                 │
│       • Developed HOPE financial modules...                │
│       • Contributed to React/JS frontends when needed...   │
│       • Cross-functional team work...                      │
│ ──────────────────────────────────────────────────────────  │
│ NestJS  Node.js  TypeScript  PostgreSQL  Redis  React.js  │
│ JavaScript  Docker                                         │
└────────────────────────────────────────────────────────────┘
```

Implementation details:

- The vertical line uses a `border-l border-hairline-strong` on a flex container.
- Current tier marker: `●` rendered as a 12×12 px filled circle in `bg-primary` (yellow).
- Past tier marker: `○` rendered as a 12×12 px outlined circle in `border-2 border-hairline-strong`.
- Each tier shows its title (with `· L2` accent in primary) plus its date range right-aligned.
- Bullets indent under their tier marker with `pl-lg`.
- Stack badges combine the union of techs across tiers, deduplicated, in an order that preserves first appearance.

### 6.3 Grid

Experience section moves from `lg:grid-cols-2` to a single column (`grid-cols-1`). The single Billor card spans the full content width.

## 7. Projects

### 7.1 Fuel Optimizer — Problem / Solution / Outcome

The current four algorithm-heavy bullets are replaced by three labeled blocks.

```typescript
export interface ProjectNarrative {
  problem: LocalizedString;
  solution: LocalizedString;
  outcomeHeadline: LocalizedString;
}

export interface Project {
  // ...existing fields except `bullets` change shown below...
  bullets: LocalizedString[] | null;     // becomes nullable; FRADA still uses it
  narrative: ProjectNarrative | null;    // new; Fuel Optimizer uses it
}
```

When `narrative` is present, the card renders the three labeled blocks instead of the bullet list. When `bullets` is present (and `narrative` is `null`), the card renders bullets as before. Exactly one of `narrative` or `bullets` must be set on every project — the data integrity test asserts this. The `impact` callout still renders if present, regardless of which mode the card is in.

PT/EN content for Fuel Optimizer:

- **Problem (PT):** Dispatchers escolhiam paradas de combustível manualmente. O custo do combustível chegava a 33–40% do valor da carga.
- **Problem (EN):** Dispatchers picked fueling stops by hand. Fuel cost was reaching 33–40% of load value.
- **Solution (PT):** Construí end-to-end um planejador automatizado de abastecimento integrado à rota do motorista, em produção na frota.
- **Solution (EN):** I built an end-to-end automated fueling planner integrated with the driver route, running in production across the fleet.
- **Outcome headline (PT):** Em uso ativo por dispatchers Billor.
- **Outcome headline (EN):** In active use by Billor dispatchers.

Stack stays. Status badge stays. Stat callout (`10–15pp` + metric) stays — it visually anchors the Outcome block.

The original four DP / pruning / validator bullets are dropped from this project's data.

### 7.2 FRADA — tagline expansion

The current tagline is expanded with the full acronym so a non-Brazilian reader understands what FRADA is.

| Field | Before | After |
|---|---|---|
| Tagline (PT) | `Plataforma digital para ONG de proteção animal` | `FRADA (Frente de Ação Pelos Direitos dos Animais) · Plataforma digital` |
| Tagline (EN) | `Digital platform for an animal-protection NGO` | `FRADA (Animal Rights Action Front) · Digital platform` |

Body description, bullets, stack, and status are unchanged. The card body (description) already explains the project context; this change is only to the tagline so the abbreviation is decoded at first read.

## 8. Skills

No structural change. The current `highlighted: boolean` flag continues to mark mastered tools (yellow badges). Years per tech are intentionally not added — Danillo asked us to keep it simple.

## 9. Footer

A new line is added in the muted-text rights block: PT "Atualizado em mai/2026", EN "Updated May 2026". The line sits next to the existing copyright text, separated by a middle dot:

```
© 2026 Danillo Boing · Construído com React + Tailwind. · Atualizado em mai/2026
```

For mobile (`md:flex` breakpoint stacks vertically) the update line wraps below the copyright.

## 10. GitHub Handle

`danilloboing` stays as the default in `src/components/sections/Contact/contact-data.ts` and `src/components/layout/Footer/Footer.tsx`. A `// TODO: confirm real GitHub handle before deploy` comment is added in both locations.

## 11. Translations

New i18n keys to add to `Translations`:

```typescript
interface VitalStatsTranslations {
  roleSuffix: string;            // "@ Billor" or empty
  labelLocation: string;
  labelExperience: string;
  labelEnglish: string;
  labelStack: string;
  experienceValue: string;       // "3+ years" / "3+ anos"
  englishValue: string;          // "B2 Upper-Intermediate"
}

interface ProjectNarrativeTranslations {
  problem: string;
  solution: string;
  outcome: string;
}

interface FooterTranslations {
  rights: string;
  sourceCode: string;
  updated: string;               // "Updated May 2026" / "Atualizado em mai/2026"
}

interface Translations {
  // ...existing...
  vital: VitalStatsTranslations;
  projectNarrative: ProjectNarrativeTranslations;
  // existing footer extended with `updated`
}
```

Hero `title` and `subtitle` strings change in both `pt.ts` and `en.ts`.

## 12. Tests

Test changes:

- `src/data/experience/experience.test.ts`: validator updates to assert `experiences[i].tiers.length >= 1`, every tier has bullets in pt+en, every tier has start preceding end, exactly one tier flagged `isCurrent: true` per record.
- `src/data/projects/projects.test.ts`: when `narrative` is present, assert problem/solution/outcomeHeadline in pt+en non-empty. Assert exactly one of `narrative` or `bullets` is non-null on every project.
- `src/components/sections/Hero/Hero.test.tsx`: assert VitalStatsCard renders the name "Danillo Boing", the location, and the experience text.
- `src/components/sections/Hero/VitalStatsCard/VitalStatsCard.test.tsx`: new test covering name render, label/value rows, stack line.
- `src/components/sections/Experience/Experience.test.tsx` + `ExperienceCard.test.tsx` (new file): assert single Billor card renders both tier titles, both date ranges, and the unified stack list.
- `src/components/sections/Projects/Projects.test.tsx`: assert Fuel Optimizer renders Problem/Solution/Outcome labels and the impact callout. Assert FRADA tagline contains "Frente de Ação".
- `src/components/sections/Stats/Stats.test.tsx`: assert "3+" appears.
- `src/components/layout/Footer/Footer.test.tsx`: assert "Updated" / "Atualizado" line renders.

## 13. Out of Scope (Deferred)

- About / mini-bio section.
- Education section on the page (resume PDF still has it).
- Per-tech years breakdown.
- Fuel Optimizer architecture or algorithm diagram.
- Availability badge.
- New tab targets on Contact links (already noted as v1 follow-up).
- Replacing GitHub default handle.
