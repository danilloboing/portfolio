# Portfolio SPA — Design Spec

**Date:** 2026-05-05
**Owner:** Danillo Boing
**Status:** Approved (awaiting implementation plan)

## 1. Goal

Build a single-page portfolio that showcases professional experience, projects, and stack. Visual identity follows the ClickHouse-inspired design system documented in `DESIGN.md` (near-black canvas + electric yellow brand voltage).

## 2. Non-Goals

- No CMS or runtime content fetching. All content is static, shipped at build time.
- No blog, no testimonials, no certificates section.
- No interactive demos (Fuel Optimizer rendered as static card with metrics).
- No SSR. Pure client-rendered SPA.
- No analytics in v1 (can be added later without architectural impact).

## 3. Stack Decisions

| Concern              | Choice                                        | Rationale                                                            |
| -------------------- | --------------------------------------------- | -------------------------------------------------------------------- |
| Bundler / dev server | Vite                                          | Fast HMR, zero-config TS, small output.                              |
| UI lib               | React 18                                      | Standard, ecosystem, user familiarity.                               |
| Language             | TypeScript (strict)                           | Type safety, project standard.                                       |
| Styling              | Tailwind CSS v3                               | Token mapping from DESIGN.md, utility velocity, tiny prod CSS.       |
| i18n                 | Custom Context API (no library)               | 2 locales, fixed string set; lib = overkill + bundle.                |
| Routing              | None — anchor scroll                          | SPA scroll matches design (vertical bands).                          |
| Testing              | Vitest + React Testing Library                | Vite-native, Jest-compatible API.                                    |
| Lint                 | ESLint flat config + jsx-a11y + react-hooks   | Standard frontend hygiene.                                           |
| Format               | Prettier                                      | Standard.                                                            |
| Fonts                | `@fontsource-variable/inter` + JetBrains Mono | Self-hosted, no FOIT, no third-party runtime.                        |
| Hosting              | Vercel                                        | Zero-config Vite detect, free, SPA-friendly, preview deploys per PR. |

## 4. Sections (Single-Page Scroll)

1. **Hero** — h1 (display-xl), subtitle, primary CTA "View projects" + secondary CTA "Download resume".
2. **Stats band** — yellow stat callouts (500+ trucks, 200+ team, ~250 settlements automated, 10–15pp fuel cost reduction, etc).
3. **Experience** — Billor L2 (Apr 2025 – present) and L1 (Jul 2023 – Apr 2025) as dark feature cards with bullets and stack badges.
4. **Projects** — Fuel Optimizer (in production, solo) and FRADA / PetGuard (volunteer, 2nd place national hackathon) as dark cards. Static — no detail modals/routes.
5. **Skills** — Grouped tech stack (Backend / Frontend / Databases / DevOps / Testing) as badge clusters.
6. **Contact** — LinkedIn, email, GitHub links + resume download.
7. **Footer** — copyright, GH link, repo source link.

Top nav (sticky, 64px, canvas bg) carries logo wordmark "DBoing" left, anchor links center, language toggle (PT / EN) + "Get in touch" `button-primary` right.

## 5. Project Structure

Colocation by domain. No global `src/types/`. Every component lives in its own folder with sibling `.types.ts` when typed Props or local types exist.

```
portfolio/
├── public/
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopNav/
│   │   │   │   ├── TopNav.tsx
│   │   │   │   └── TopNav.types.ts
│   │   │   └── Footer/
│   │   │       └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero/Hero.tsx
│   │   │   ├── Experience/
│   │   │   │   ├── Experience.tsx
│   │   │   │   ├── ExperienceCard.tsx
│   │   │   │   └── ExperienceCard.types.ts
│   │   │   ├── Projects/
│   │   │   │   ├── Projects.tsx
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   └── ProjectCard.types.ts
│   │   │   ├── Skills/
│   │   │   │   ├── Skills.tsx
│   │   │   │   ├── SkillGroup.tsx
│   │   │   │   └── SkillGroup.types.ts
│   │   │   ├── Stats/Stats.tsx
│   │   │   └── Contact/Contact.tsx
│   │   └── ui/
│   │       ├── Button/{Button.tsx, Button.types.ts}
│   │       ├── Card/{Card.tsx, Card.types.ts}
│   │       ├── Badge/{Badge.tsx, Badge.types.ts}
│   │       └── StatCallout/{StatCallout.tsx, StatCallout.types.ts}
│   ├── data/
│   │   ├── experience/{experience.ts, experience.types.ts}
│   │   ├── projects/{projects.ts, projects.types.ts}
│   │   └── skills/{skills.ts, skills.types.ts}
│   ├── i18n/
│   │   ├── I18nContext.tsx
│   │   ├── I18nContext.types.ts
│   │   ├── pt.ts
│   │   └── en.ts
│   ├── styles/
│   │   └── tokens.css            # font-face, base resets
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── vercel.json
├── package.json
└── README.md
```

**Convention:** every component is a folder with `<Name>.tsx`. Local types live in `<Name>.types.ts` next to it. No inline type/interface declarations in `.tsx` files — Props always extracted, regardless of complexity.

## 6. Data Model

### 6.1 Experience

```typescript
// data/experience/experience.types.ts
export type ExperienceLevel = 'L1' | 'L2';

export interface LocalizedString {
  pt: string;
  en: string;
}

export interface Experience {
  id: string;
  level: ExperienceLevel;
  title: LocalizedString;
  company: string;
  companyMeta: LocalizedString;
  location: LocalizedString;
  startDate: string; // ISO YYYY-MM
  endDate: string | null; // null = present
  bullets: LocalizedString[];
  stack: string[];
}
```

### 6.2 Projects

```typescript
// data/projects/projects.types.ts
import type { LocalizedString } from '../experience/experience.types';

export type ProjectStatus = 'in-production' | 'in-development' | 'archived';

export interface ProjectImpact {
  metric: LocalizedString;
  value: string; // "10–15pp", "33→22%"
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  bullets: LocalizedString[];
  context: LocalizedString;
  status: ProjectStatus;
  period: string;
  stack: string[];
  impact: ProjectImpact | null;
  links: ProjectLink[];
}
```

`LocalizedString` is shared. Move it to `src/data/shared.types.ts` if reused beyond two domains; keep in `experience.types.ts` initially to avoid premature shared module.

### 6.3 Skills

```typescript
// data/skills/skills.types.ts
import type { LocalizedString } from '../experience/experience.types';

export type SkillCategory = 'backend' | 'frontend' | 'databases' | 'devops' | 'testing';

export interface Skill {
  name: string;
  highlighted: boolean;
}

export interface SkillGroup {
  category: SkillCategory;
  label: LocalizedString;
  skills: Skill[];
}
```

## 7. i18n

Custom Context API. Two locales: `pt` and `en`. Strings split into:

- **Static chrome strings** (nav, headings, CTAs, meta) → `i18n/pt.ts` + `i18n/en.ts`, type-checked against `Translations` interface.
- **Dynamic content strings** (bullet text, project descriptions, etc) → inline `LocalizedString` (`{ pt, en }`) on data records.

```typescript
// i18n/I18nContext.types.ts
export type Locale = 'pt' | 'en';

export interface Translations {
  nav: {
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    getInTouch: string;
  };
  hero: { title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string };
  sections: {
    experience: { heading: string; eyebrow: string };
    projects: { heading: string; eyebrow: string };
    skills: { heading: string; eyebrow: string };
    stats: { heading: string; eyebrow: string };
    contact: { heading: string; eyebrow: string; cta: string };
  };
  meta: { present: string; soloProject: string; downloadResume: string; inProduction: string };
  footer: { rights: string; sourceCode: string };
}

export interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}
```

**Locale resolution order on first load:**

1. `localStorage.getItem('portfolio.locale')` if valid.
2. `navigator.language.startsWith('pt')` → `'pt'`, else `'en'`.

Persisted on every change. `<html lang>` updates with locale.

**Toggle UI:** single button in TopNav showing the _other_ locale (e.g. shows "PT" when current is `en`). Click swaps.

## 8. Design Tokens

Tokens from `DESIGN.md` mapped 1:1 into `tailwind.config.ts` `theme.extend`:

- `colors.primary` (`#faff69`) + `primary.active` + `primary.disabled`
- `colors.canvas` (`#0a0a0a`)
- `colors.surface.{soft,card,elevated}`
- `colors.{ink,body,muted,hairline,accent}`
- `fontSize` tokens for `display-xl/lg/md/sm`, `stat`, `title-lg/md/sm`, `body-md/sm`, `caption`, `caption-uppercase`, `code`, `button`, `nav`
- `borderRadius.{xs,sm,md,lg,pill}`
- `spacing.{xxs,xs,sm,md,lg,xl,xxl,section}`
- Font families: `sans` → Inter; `mono` → JetBrains Mono.

Inter loaded via `@fontsource-variable/inter` (variable axis 100–900). JetBrains Mono via `@fontsource/jetbrains-mono` (weights 400 only — code blocks).

## 9. UI Primitives

### Button

Variants: `primary` (yellow bg / black text), `secondary` (surface-card / ink), `text` (transparent / underline), `icon` (36px circular). Sizes: `sm` (32px) / `md` (40px). Renders as `<button>` by default; `asLink + href` renders `<a>`.

### Card

Variants: `dark` (surface-card), `yellow` (primary fill, black ink), `elevated` (surface-elevated nested), `code-window` (surface-card + mono interior). Padding: `lg` (24px) / `xl` (32px).

### Badge

Variants: `dark` (surface-card pill, ink) / `yellow` (primary pill, on-primary). Optional `uppercase` flag for caption-uppercase styling.

### StatCallout

Big yellow number (typography `stat`, 56px / 700 / -1.5px) over small label (typography `caption-uppercase`). Variant `emphasis: white` swaps yellow → ink for muted contexts.

## 10. Stats Content

| Value        | Label PT                             | Label EN                               |
| ------------ | ------------------------------------ | -------------------------------------- |
| `500+`       | Caminhões na frota US                | Trucks in active US fleet              |
| `200+`       | Time multidisciplinar                | Cross-functional team                  |
| `~250`       | Settlements semanais automatizados   | Weekly settlements automated           |
| `10–15pp`    | Redução custo combustível            | Fuel cost reduction                    |
| `2º` / `2nd` | Lugar nacional Desafio Projetos 2025 | National place — Desafio Projetos 2025 |
| `2.5+`       | Anos engenharia em produção          | Years shipping production code         |

Source: resume + Fuel Optimizer impact metrics. All claims map to documented work.

## 11. Accessibility

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- Skip-to-content link on focus.
- Focus rings: `focus-visible:ring-2 focus-visible:ring-primary` on every interactive element.
- `<html lang>` syncs with locale.
- Reduced motion: smooth scroll respects `prefers-reduced-motion`.
- Color contrast: yellow `#faff69` on canvas `#0a0a0a` = 18.6:1 (AAA). Body `#cccccc` on canvas = 11.6:1 (AAA).
- Touch targets ≥ 40px (Button md, TextInput).

## 12. Performance

- Bundle JS gzip target < 80 kB (React 18 + app code).
- LCP target < 1.5s desktop / < 2.5s mobile (slow 4G).
- Single Vite chunk, no route splitting (single page).
- Inter variable subset (`latin` only) self-hosted.
- No images in v1 (all visual identity via type + color). Icons inline SVG.

## 13. Testing Strategy

- **Unit:** I18nContext (locale persistence, navigator fallback, type completeness check), data validators (every Experience/Project has both `pt` and `en` populated).
- **Component:** Button (variants render correct classes), Card variants, StatCallout.
- **Smoke:** App renders without crash; sections present; toggle changes language.
- No E2E in v1 (Playwright optional later for visual regression).
- Coverage target: 70% lines on `src/i18n` + `src/data` (highest churn risk).

## 14. Deploy

- Vercel project pointing at repo `main` branch.
- Build command: `npm run build`. Output dir: `dist/`.
- `vercel.json` rewrite (`/(.*) → /`) as SPA safety net even though no router is used.
- Preview deploys on every PR.
- Custom domain deferred (use `*.vercel.app` initially).

## 15. Tooling Conventions

- ESLint flat config (`eslint.config.js`).
- Prettier config in `package.json` or `.prettierrc`.
- `tsc --noEmit` runs in CI / pre-push.
- Commit style: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
- No Husky in v1 — keep tooling lean. Add later if needed.

## 16. Out of Scope (Future)

- Blog / writing section.
- Custom domain.
- Analytics (Plausible self-hosted preferred when added).
- Project detail modals or routes.
- Dark/light theme toggle (the system is dark-only by design).
- Visual regression tests.
- Animations beyond smooth scroll (subtle entrance reveal can be added if budget allows).
