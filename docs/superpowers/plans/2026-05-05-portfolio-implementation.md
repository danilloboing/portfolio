# Portfolio SPA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a single-page React portfolio for Danillo Boing styled by the ClickHouse-inspired DESIGN.md tokens, deployed on Vercel.

**Architecture:** Vite + React 18 + TypeScript (strict) + Tailwind v3. Single-page anchor scroll, no router. Custom Context API for PT/EN i18n. Static data modules typed per domain, colocation by feature folder.

**Tech Stack:** Vite 5, React 18, TypeScript 5, Tailwind 3, Vitest 1, React Testing Library, ESLint flat config, Prettier, `@fontsource-variable/inter`, `@fontsource/jetbrains-mono`.

**Reference docs:**

- Spec: `docs/superpowers/specs/2026-05-05-portfolio-design.md`
- Design tokens: `DESIGN.md` (colors, typography, spacing, components)

**File structure recap (key files):**

- `index.html`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `tsconfig.json`, `eslint.config.js`, `.prettierrc.json`, `vercel.json`, `package.json`, `vitest.config.ts`
- `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`
- `src/i18n/{I18nContext.tsx, I18nContext.types.ts, pt.ts, en.ts}`
- `src/data/experience/{experience.ts, experience.types.ts}`
- `src/data/projects/{projects.ts, projects.types.ts}`
- `src/data/skills/{skills.ts, skills.types.ts}`
- `src/components/ui/{Button,Card,Badge,StatCallout}/<Name>.tsx + <Name>.types.ts`
- `src/components/layout/{TopNav,Footer}/<Name>.tsx (+ types when typed)`
- `src/components/sections/{Hero,Stats,Experience,Projects,Skills,Contact}/...`

**Conventions:**

- Type/interface declarations always live in `<Name>.types.ts` next to source. No inline types in `.tsx`.
- One export per file (where reasonable for components).
- Tailwind utilities use tokens defined in `tailwind.config.ts`. No raw hex in JSX.
- Tests sit beside the file under test (`Button.tsx` + `Button.test.tsx`). Vitest globals enabled.

---

## Task 1: Bootstrap Vite + React + TypeScript

**Files:**

- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `.gitignore`

- [ ] **Step 1: Initialize Vite project (manual scaffold to avoid extra defaults)**

Run from `/Users/danilloboing/Documents/danillo/portfolio`:

```bash
npm init -y
npm pkg set name="portfolio" version="0.1.0" private=true type="module"
npm pkg set scripts.dev="vite" scripts.build="tsc -b && vite build" scripts.preview="vite preview" scripts.typecheck="tsc -b --noEmit"
```

- [ ] **Step 2: Install runtime + dev deps**

```bash
npm install react@^18.3.1 react-dom@^18.3.1
npm install -D vite@^5.4.0 @vitejs/plugin-react@^4.3.0 typescript@^5.5.0 @types/react@^18.3.0 @types/react-dom@^18.3.0
```

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "useDefineForClassFields": true,
    "verbatimModuleSyntax": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Create `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": [
    "vite.config.ts",
    "vitest.config.ts",
    "tailwind.config.ts",
    "postcss.config.js",
    "eslint.config.js"
  ]
}
```

- [ ] **Step 5: Create `vite.config.ts`**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  build: { sourcemap: true, target: 'es2022' },
});
```

- [ ] **Step 6: Create `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0a0a0a" />
    <title>Danillo Boing — Software Engineer</title>
    <meta
      name="description"
      content="Software Engineer focused on backend (NestJS, Node.js, TypeScript). Distributed systems, real US logistics operations."
    />
  </head>
  <body class="bg-canvas text-ink antialiased">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-canvas focus:px-3 focus:py-2 focus:rounded-md"
      >Skip to content</a
    >
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Create `src/main.tsx`**

```typescript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root not found');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 8: Create `src/App.tsx` (placeholder)**

```typescript
export function App(): JSX.Element {
  return (
    <main id="main" className="min-h-dvh grid place-items-center">
      <h1 className="text-display-lg">Portfolio scaffold</h1>
    </main>
  );
}
```

- [ ] **Step 9: Create `src/styles/tokens.css` (placeholder, real content in Task 3)**

```css
/* base resets and tailwind layers added in Task 3 */
```

- [ ] **Step 10: Create `.gitignore`**

```
node_modules
dist
.DS_Store
.vercel
.env
.env.*
!.env.example
coverage
*.log
.eslintcache
.vite
```

- [ ] **Step 11: Verify TS compiles**

Run: `npm run typecheck`
Expected: exits 0 (no errors).

- [ ] **Step 12: Commit**

```bash
git add package.json package-lock.json tsconfig.json tsconfig.node.json vite.config.ts index.html src/main.tsx src/App.tsx src/styles/tokens.css .gitignore
git commit -m "chore: bootstrap Vite + React + TypeScript scaffold"
```

---

## Task 2: Tailwind v3 + DESIGN.md tokens

**Files:**

- Create: `tailwind.config.ts`, `postcss.config.js`
- Modify: `src/styles/tokens.css`, `package.json` (deps)

- [ ] **Step 1: Install Tailwind + PostCSS**

```bash
npm install -D tailwindcss@^3.4.0 postcss@^8.4.0 autoprefixer@^10.4.0
```

- [ ] **Step 2: Install fonts**

```bash
npm install @fontsource-variable/inter @fontsource/jetbrains-mono
```

- [ ] **Step 3: Create `postcss.config.js`**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 4: Create `tailwind.config.ts` mapping every DESIGN.md token**

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#faff69',
          active: '#e6eb52',
          disabled: '#3a3a1f',
        },
        canvas: '#0a0a0a',
        surface: {
          soft: '#121212',
          card: '#1a1a1a',
          elevated: '#242424',
          'yellow-band': '#faff69',
        },
        ink: '#ffffff',
        body: { DEFAULT: '#cccccc', strong: '#e6e6e6' },
        muted: { DEFAULT: '#888888', soft: '#5a5a5a' },
        hairline: { DEFAULT: '#2a2a2a', strong: '#3a3a3a' },
        'on-primary': '#0a0a0a',
        'on-yellow': '#0a0a0a',
        'on-dark': '#ffffff',
        accent: {
          emerald: '#22c55e',
          rose: '#ef4444',
          blue: '#3b82f6',
        },
        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      fontFamily: {
        sans: [
          '"Inter Variable"',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-xl': ['72px', { lineHeight: '1.05', letterSpacing: '-2.5px', fontWeight: '700' }],
        'display-lg': ['56px', { lineHeight: '1.1', letterSpacing: '-2px', fontWeight: '700' }],
        'display-md': ['40px', { lineHeight: '1.15', letterSpacing: '-1.5px', fontWeight: '700' }],
        'display-sm': ['32px', { lineHeight: '1.2', letterSpacing: '-1px', fontWeight: '700' }],
        'title-lg': ['24px', { lineHeight: '1.3', letterSpacing: '-0.3px', fontWeight: '700' }],
        'title-md': ['18px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '600' }],
        'title-sm': ['16px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '600' }],
        stat: ['56px', { lineHeight: '1.0', letterSpacing: '-1.5px', fontWeight: '700' }],
        'body-md': ['16px', { lineHeight: '1.55', letterSpacing: '0', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.55', letterSpacing: '0', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
        'caption-uppercase': [
          '12px',
          { lineHeight: '1.4', letterSpacing: '1.5px', fontWeight: '600' },
        ],
        code: ['14px', { lineHeight: '1.55', letterSpacing: '0', fontWeight: '400' }],
        button: ['14px', { lineHeight: '1', letterSpacing: '0', fontWeight: '600' }],
        nav: ['14px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        pill: '9999px',
      },
      spacing: {
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px',
        section: '96px',
      },
      maxWidth: { content: '1280px' },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 5: Replace `src/styles/tokens.css`**

```css
@import '@fontsource-variable/inter/index.css';
@import '@fontsource/jetbrains-mono/400.css';

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    color-scheme: dark;
  }

  html {
    scroll-behavior: smooth;
    background-color: theme('colors.canvas');
    color: theme('colors.ink');
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }

  body {
    font-family: theme('fontFamily.sans');
    font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
  }

  ::selection {
    background-color: theme('colors.primary.DEFAULT');
    color: theme('colors.on-primary');
  }
}
```

- [ ] **Step 6: Update `src/App.tsx` to verify tokens render**

```typescript
export function App(): JSX.Element {
  return (
    <main id="main" className="min-h-dvh grid place-items-center bg-canvas text-ink p-section">
      <div className="text-center space-y-md">
        <h1 className="text-display-xl text-ink">Portfolio scaffold</h1>
        <p className="text-body-md text-body">Tokens loaded from DESIGN.md.</p>
        <button className="bg-primary text-on-primary text-button rounded-md px-lg py-sm">Yellow CTA</button>
      </div>
    </main>
  );
}
```

- [ ] **Step 7: Run dev server, eyeball tokens**

Run: `npm run dev`
Open `http://localhost:5173`. Expect black canvas, white headline, yellow button. Stop server with Ctrl-C.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json tailwind.config.ts postcss.config.js src/styles/tokens.css src/App.tsx
git commit -m "feat: configure Tailwind with DESIGN.md tokens"
```

---

## Task 3: Vitest + React Testing Library setup

**Files:**

- Create: `vitest.config.ts`, `src/test/setup.ts`
- Modify: `package.json`, `tsconfig.json` (include test setup)

- [ ] **Step 1: Install test deps**

```bash
npm install -D vitest@^1.6.0 @vitest/coverage-v8@^1.6.0 jsdom@^24.0.0 @testing-library/react@^16.0.0 @testing-library/jest-dom@^6.4.0 @testing-library/user-event@^14.5.0
```

- [ ] **Step 2: Create `vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.types.ts', 'src/main.tsx', 'src/test/**'],
    },
  },
});
```

- [ ] **Step 3: Create `src/test/setup.ts`**

```typescript
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});
```

- [ ] **Step 4: Add scripts to `package.json`**

```bash
npm pkg set scripts.test="vitest run" scripts.test:watch="vitest" scripts.test:coverage="vitest run --coverage"
```

- [ ] **Step 5: Add a smoke test `src/App.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('should render scaffold heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
```

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: 1 file, 1 test passed.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/test/setup.ts src/App.test.tsx
git commit -m "chore: configure Vitest + React Testing Library"
```

---

## Task 4: ESLint + Prettier

**Files:**

- Create: `eslint.config.js`, `.prettierrc.json`, `.prettierignore`
- Modify: `package.json`

- [ ] **Step 1: Install lint/format deps**

```bash
npm install -D eslint@^9.9.0 typescript-eslint@^8.0.0 eslint-plugin-react@^7.35.0 eslint-plugin-react-hooks@^5.1.0 eslint-plugin-jsx-a11y@^6.10.0 eslint-plugin-react-refresh@^0.4.9 prettier@^3.3.0 globals@^15.9.0
```

- [ ] **Step 2: Create `eslint.config.js` (flat config)**

```javascript
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'node_modules'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        project: ['./tsconfig.json', './tsconfig.node.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: { react: { version: '18.3' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
    },
  }
);
```

- [ ] **Step 3: Create `.prettierrc.json`**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

- [ ] **Step 4: Create `.prettierignore`**

```
dist
coverage
node_modules
package-lock.json
```

- [ ] **Step 5: Add lint/format scripts**

```bash
npm pkg set scripts.lint="eslint ." scripts.format="prettier --write ." scripts.format:check="prettier --check ."
```

- [ ] **Step 6: Run lint to verify config**

Run: `npm run lint`
Expected: 0 errors (warnings ok). Fix anything that surfaces inline.

- [ ] **Step 7: Run format**

Run: `npm run format`
Expected: rewrites a few files (config + sources).

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json eslint.config.js .prettierrc.json .prettierignore src/
git commit -m "chore: configure ESLint flat config + Prettier"
```

---

## Task 5: i18n types + locale strings

**Files:**

- Create: `src/i18n/I18nContext.types.ts`, `src/i18n/pt.ts`, `src/i18n/en.ts`

- [ ] **Step 1: Create `src/i18n/I18nContext.types.ts`**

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
}

export interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}
```

- [ ] **Step 2: Create `src/i18n/en.ts`**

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
    title: 'Distributed systems for real US logistics ops.',
    subtitle:
      'I ship NestJS, Node.js, and TypeScript backends that move millions in freight every month — from architecture to production.',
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
  },
};
```

- [ ] **Step 3: Create `src/i18n/pt.ts`**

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
    title: 'Sistemas distribuídos para operações logísticas reais nos EUA.',
    subtitle:
      'Construo backends em NestJS, Node.js e TypeScript que movem milhões em frete todo mês — da arquitetura à produção.',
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
  },
};
```

- [ ] **Step 4: Typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/
git commit -m "feat(i18n): add locale types and PT/EN translation strings"
```

---

## Task 6: I18nContext (TDD)

**Files:**

- Create: `src/i18n/I18nContext.tsx`, `src/i18n/I18nContext.test.tsx`

- [ ] **Step 1: Write failing test `src/i18n/I18nContext.test.tsx`**

```typescript
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nProvider, useI18n } from './I18nContext';

const STORAGE_KEY = 'portfolio.locale';

function Probe(): JSX.Element {
  const { locale, t, toggleLocale } = useI18n();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="cta">{t.hero.ctaPrimary}</span>
      <button onClick={toggleLocale}>toggle</button>
    </div>
  );
}

describe('I18nProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should default to en when navigator language is not pt', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
    render(<I18nProvider><Probe /></I18nProvider>);
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
  });

  it('should default to pt when navigator language starts with pt', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
    render(<I18nProvider><Probe /></I18nProvider>);
    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
  });

  it('should restore locale from localStorage when valid', () => {
    window.localStorage.setItem(STORAGE_KEY, 'pt');
    render(<I18nProvider><Probe /></I18nProvider>);
    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
  });

  it('should toggle locale and persist to localStorage', async () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
    render(<I18nProvider><Probe /></I18nProvider>);
    expect(screen.getByTestId('locale')).toHaveTextContent('en');

    await userEvent.click(screen.getByText('toggle'));

    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('pt');
  });

  it('should sync html lang attribute with locale', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
    render(<I18nProvider><Probe /></I18nProvider>);
    expect(document.documentElement.lang).toBe('pt');
  });

  it('should throw when useI18n called outside provider', () => {
    function Outside(): JSX.Element {
      useI18n();
      return <div />;
    }
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Outside />)).toThrow(/I18nProvider/);
    consoleError.mockRestore();
  });
});
```

- [ ] **Step 2: Run test to verify failure**

Run: `npm test -- I18nContext`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `src/i18n/I18nContext.tsx`**

```typescript
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { I18nContextValue, Locale, Translations } from './I18nContext.types';
import { en } from './en';
import { pt } from './pt';

const STORAGE_KEY = 'portfolio.locale';
const TRANSLATIONS: Record<Locale, Translations> = { pt, en };

const I18nContext = createContext<I18nContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === 'pt' || value === 'en';
}

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) return stored;
  return window.navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps): JSX.Element {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === 'pt' ? 'en' : 'pt'));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, t: TRANSLATIONS[locale], setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within an I18nProvider');
  return ctx;
}
```

- [ ] **Step 4: Run tests, verify pass**

Run: `npm test -- I18nContext`
Expected: 6 tests passed.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/I18nContext.tsx src/i18n/I18nContext.test.tsx
git commit -m "feat(i18n): add I18nProvider with localStorage + navigator fallback"
```

---

## Task 7: Data types — Experience / Projects / Skills

**Files:**

- Create: `src/data/experience/experience.types.ts`, `src/data/projects/projects.types.ts`, `src/data/skills/skills.types.ts`

- [ ] **Step 1: Create `src/data/experience/experience.types.ts`**

```typescript
export interface LocalizedString {
  pt: string;
  en: string;
}

export type ExperienceLevel = 'L1' | 'L2';

export interface Experience {
  id: string;
  level: ExperienceLevel;
  title: LocalizedString;
  company: string;
  companyMeta: LocalizedString;
  location: LocalizedString;
  startDate: string;
  endDate: string | null;
  bullets: LocalizedString[];
  stack: readonly string[];
}
```

- [ ] **Step 2: Create `src/data/projects/projects.types.ts`**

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

export interface Project {
  id: string;
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  bullets: LocalizedString[];
  context: LocalizedString;
  status: ProjectStatus;
  period: string;
  stack: readonly string[];
  impact: ProjectImpact | null;
  links: readonly ProjectLink[];
}
```

- [ ] **Step 3: Create `src/data/skills/skills.types.ts`**

```typescript
import type { LocalizedString } from '@/data/experience/experience.types';

export type SkillCategory = 'backend' | 'frontend' | 'databases' | 'devops' | 'testing';

export interface Skill {
  name: string;
  highlighted: boolean;
}

export interface SkillGroup {
  category: SkillCategory;
  label: LocalizedString;
  skills: readonly Skill[];
}
```

- [ ] **Step 4: Typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat(data): add Experience, Project, and Skill domain types"
```

---

## Task 8: Data content from resume

**Files:**

- Create: `src/data/experience/experience.ts`, `src/data/projects/projects.ts`, `src/data/skills/skills.ts`

- [ ] **Step 1: Create `src/data/experience/experience.ts`**

```typescript
import type { Experience } from './experience.types';

export const experiences: readonly Experience[] = [
  {
    id: 'billor-l2',
    level: 'L2',
    title: {
      pt: 'Software Engineer L2',
      en: 'Software Engineer L2',
    },
    company: 'Billor',
    companyMeta: {
      pt: '500+ caminhões · 200+ pessoas no time',
      en: '500+ trucks · 200+ team members',
    },
    location: {
      pt: 'Joinville, SC · Híbrido',
      en: 'Joinville, SC · Hybrid',
    },
    startDate: '2025-04',
    endDate: null,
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
    stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'billor-l1',
    level: 'L1',
    title: {
      pt: 'Software Engineer L1',
      en: 'Software Engineer L1',
    },
    company: 'Billor',
    companyMeta: {
      pt: 'Operação logística US',
      en: 'US logistics operation',
    },
    location: {
      pt: 'Joinville, SC · Híbrido',
      en: 'Joinville, SC · Hybrid',
    },
    startDate: '2023-07',
    endDate: '2025-04',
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
    stack: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'React.js', 'JavaScript', 'Docker'],
  },
];
```

- [ ] **Step 2: Create `src/data/projects/projects.ts`**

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
      pt: 'Engine de otimização que gera planos de abastecimento de menor custo para motoristas em postos Pilot Flying J ao longo da rota. Projetado e implementado de ponta a ponta como iniciativa solo, em uso ativo pelos dispatchers da frota Billor.',
      en: 'Optimization engine that generates minimum-cost fueling plans for truck drivers across Pilot Flying J stations along their route. Designed and implemented end-to-end as a solo initiative, in active use by Billor fleet dispatchers.',
    },
    bullets: [
      {
        pt: 'Algoritmo de Dynamic Programming com tabela de custo 2D (estações × níveis de combustível em passos de 1 galão) que avalia toda combinação válida de reabastecimento e backtracks para reconstruir a sequência ótima de paradas.',
        en: 'Dynamic Programming algorithm with a 2D cost table (stations × fuel levels in 1-gallon steps) that evaluates every valid refueling combination and backtracks to reconstruct the optimal stop sequence.',
      },
      {
        pt: 'Pipeline de pré-processamento com filtragem de estações, cálculo de crédito IFTA e preço efetivo, e dominance pruning (remove estações dominadas em janelas de 10 milhas) para reduzir o espaço do DP sem perda de qualidade.',
        en: 'Preprocessing pipeline with station filtering, IFTA credit and effective price calculation, and dominance pruning (removes dominated stations within 10-mile windows) to reduce DP search space without quality loss.',
      },
      {
        pt: 'Validador pós-otimização que simula a rota completa, capturando fuel-below-zero, tank overflow, violações de reserva e avisos de baixo combustível antes do plano ir para o motorista.',
        en: 'Post-optimization validator that simulates the full route, catching fuel-below-zero, tank overflow, reserve violations, and low-fuel warnings before the plan reaches the driver.',
      },
      {
        pt: 'Múltiplas camadas de preço por estação — do preço de bomba até o custo efetivo após créditos e desvio — garantindo que o DP otimize sobre economia real.',
        en: 'Multiple price layers per station — from pump price down to effective cost after credits and detour — ensuring the DP optimizes on real economics.',
      },
    ],
    context: {
      pt: 'Billor · Projeto solo · Em produção',
      en: 'Billor · Solo project · In production',
    },
    status: 'in-production',
    period: '2024 – Present',
    stack: ['NestJS', 'Node.js', 'TypeScript', 'Dynamic Programming', 'PostgreSQL'],
    impact: {
      metric: {
        pt: 'Redução do combustível como % do valor da carga: de 33–40% (sem otimizador) para 22–27% (com otimizador) em operações reais.',
        en: 'Fuel cost as % of load value dropped from 33–40% (without optimizer) to 22–27% (with optimizer) across real operations.',
      },
      value: '10–15pp',
    },
    links: [],
  },
  {
    id: 'frada',
    name: 'FRADA — NGO Digital Platform',
    tagline: {
      pt: 'Plataforma digital para ONG de proteção animal',
      en: 'Digital platform for an animal-protection NGO',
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

- [ ] **Step 3: Create `src/data/skills/skills.ts`**

```typescript
import type { SkillGroup } from './skills.types';

export const skillGroups: readonly SkillGroup[] = [
  {
    category: 'backend',
    label: { pt: 'Backend', en: 'Backend' },
    skills: [
      { name: 'NestJS', highlighted: true },
      { name: 'Node.js', highlighted: true },
      { name: 'TypeScript', highlighted: true },
      { name: 'REST APIs', highlighted: false },
      { name: 'Microservices', highlighted: false },
    ],
  },
  {
    category: 'frontend',
    label: { pt: 'Frontend', en: 'Frontend' },
    skills: [
      { name: 'React.js', highlighted: true },
      { name: 'Vue.js', highlighted: false },
      { name: 'JavaScript', highlighted: false },
      { name: 'Tailwind CSS', highlighted: false },
      { name: 'Vite', highlighted: false },
    ],
  },
  {
    category: 'databases',
    label: { pt: 'Bancos de dados', en: 'Databases' },
    skills: [
      { name: 'PostgreSQL', highlighted: true },
      { name: 'Redis', highlighted: false },
    ],
  },
  {
    category: 'devops',
    label: { pt: 'DevOps / Infra', en: 'DevOps / Infra' },
    skills: [
      { name: 'Docker', highlighted: true },
      { name: 'GCP', highlighted: false },
    ],
  },
  {
    category: 'testing',
    label: { pt: 'Testes', en: 'Testing' },
    skills: [
      { name: 'Jest', highlighted: false },
      { name: 'NestJS Testing', highlighted: false },
    ],
  },
];
```

- [ ] **Step 4: Typecheck**

Run: `npm run typecheck`
Expected: exits 0.

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat(data): populate experience, projects, and skills from resume"
```

---

## Task 9: Data integrity tests

**Files:**

- Create: `src/data/experience/experience.test.ts`, `src/data/projects/projects.test.ts`, `src/data/skills/skills.test.ts`

- [ ] **Step 1: Write failing test `src/data/experience/experience.test.ts`**

```typescript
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

  it.each(experiences)(
    'record "$id" should have at least one bullet localized in pt + en',
    (exp) => {
      expect(exp.bullets.length).toBeGreaterThan(0);
      for (const bullet of exp.bullets) {
        expect(bullet.pt).not.toBe('');
        expect(bullet.en).not.toBe('');
      }
    }
  );

  it.each(experiences)('record "$id" should have a non-empty stack', (exp) => {
    expect(exp.stack.length).toBeGreaterThan(0);
  });

  it.each(experiences)('record "$id" startDate must precede endDate', (exp) => {
    if (exp.endDate === null) return;
    expect(exp.startDate < exp.endDate).toBe(true);
  });
});
```

- [ ] **Step 2: Write `src/data/projects/projects.test.ts`**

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

- [ ] **Step 3: Write `src/data/skills/skills.test.ts`**

```typescript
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
```

- [ ] **Step 4: Run tests to verify they pass against current data**

Run: `npm test -- src/data`
Expected: all green.

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "test(data): assert i18n + structural integrity for experience/projects/skills"
```

---

## Task 10: Button primitive (TDD)

**Files:**

- Create: `src/components/ui/Button/Button.tsx`, `src/components/ui/Button/Button.types.ts`, `src/components/ui/Button/Button.test.tsx`

- [ ] **Step 1: Create `src/components/ui/Button/Button.types.ts`**

```typescript
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'icon';
export type ButtonSize = 'sm' | 'md';

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    asLink?: false;
    href?: undefined;
  };

export type ButtonAsLinkProps = ButtonBaseProps & {
  asLink: true;
  href: string;
  download?: boolean | string;
  target?: '_self' | '_blank';
  rel?: string;
};

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;
```

- [ ] **Step 2: Write failing test `src/components/ui/Button/Button.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('should render primary variant by default with yellow background classes', () => {
    render(<Button>CTA</Button>);
    const button = screen.getByRole('button', { name: 'CTA' });
    expect(button.className).toMatch(/bg-primary/);
    expect(button.className).toMatch(/text-on-primary/);
  });

  it('should render secondary variant with surface-card background', () => {
    render(<Button variant="secondary">More</Button>);
    expect(screen.getByRole('button').className).toMatch(/bg-surface-card/);
  });

  it('should render as anchor when asLink is true', () => {
    render(
      <Button asLink href="/resume.pdf" download>
        Resume
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Resume' });
    expect(link).toHaveAttribute('href', '/resume.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('should call onClick when clicked', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Click' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should expose focus-visible ring classes', () => {
    render(<Button>Focus</Button>);
    expect(screen.getByRole('button').className).toMatch(/focus-visible:ring-2/);
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- Button`
Expected: FAIL — module not found.

- [ ] **Step 4: Implement `src/components/ui/Button/Button.tsx`**

```typescript
import type { ButtonProps, ButtonSize, ButtonVariant } from './Button.types';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-active disabled:bg-primary-disabled disabled:text-muted',
  secondary: 'bg-surface-card text-on-dark hover:bg-surface-elevated',
  text: 'bg-transparent text-on-dark hover:underline',
  icon: 'bg-surface-card text-on-dark hover:bg-surface-elevated rounded-pill aspect-square',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-md text-button',
  md: 'h-10 px-lg text-button',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-xs rounded-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed';

function buildClassName(variant: ButtonVariant, size: ButtonSize, extra: string | undefined): string {
  return [BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], extra ?? ''].filter(Boolean).join(' ');
}

export function Button(props: ButtonProps): JSX.Element {
  const variant: ButtonVariant = props.variant ?? 'primary';
  const size: ButtonSize = props.size ?? 'md';
  const className = buildClassName(variant, size, props.className);

  if (props.asLink) {
    const { children, href, download, target, rel } = props;
    return (
      <a className={className} href={href} download={download} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  const { children, variant: _v, size: _s, className: _c, asLink: _a, href: _h, ...rest } = props;
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- Button`
Expected: 5 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/Button/
git commit -m "feat(ui): add Button primitive with primary/secondary/text/icon variants"
```

---

## Task 11: Card primitive

**Files:**

- Create: `src/components/ui/Card/Card.tsx`, `src/components/ui/Card/Card.types.ts`, `src/components/ui/Card/Card.test.tsx`

- [ ] **Step 1: Create `src/components/ui/Card/Card.types.ts`**

```typescript
import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'dark' | 'yellow' | 'elevated' | 'code-window';
export type CardPadding = 'lg' | 'xl';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
}
```

- [ ] **Step 2: Write failing test `src/components/ui/Card/Card.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('should render dark variant by default', () => {
    render(<Card data-testid="card">content</Card>);
    expect(screen.getByTestId('card').className).toMatch(/bg-surface-card/);
  });

  it('should render yellow variant with on-yellow text', () => {
    render(
      <Card variant="yellow" data-testid="card">
        content
      </Card>
    );
    const card = screen.getByTestId('card');
    expect(card.className).toMatch(/bg-primary/);
    expect(card.className).toMatch(/text-on-yellow/);
  });

  it('should render code-window variant with mono font', () => {
    render(
      <Card variant="code-window" data-testid="card">
        code
      </Card>
    );
    expect(screen.getByTestId('card').className).toMatch(/font-mono/);
  });

  it('should default to xl padding', () => {
    render(<Card data-testid="card">content</Card>);
    expect(screen.getByTestId('card').className).toMatch(/p-xl/);
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- Card`
Expected: FAIL.

- [ ] **Step 4: Implement `src/components/ui/Card/Card.tsx`**

```typescript
import type { CardPadding, CardProps, CardVariant } from './Card.types';

const VARIANT_CLASSES: Record<CardVariant, string> = {
  dark: 'bg-surface-card text-on-dark border border-hairline',
  yellow: 'bg-primary text-on-yellow',
  elevated: 'bg-surface-elevated text-on-dark border border-hairline-strong',
  'code-window': 'bg-surface-card text-on-dark border border-hairline font-mono text-code',
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  lg: 'p-lg',
  xl: 'p-xl',
};

export function Card({ variant = 'dark', padding = 'xl', children, className, ...rest }: CardProps): JSX.Element {
  const composed = ['rounded-lg', VARIANT_CLASSES[variant], PADDING_CLASSES[padding], className ?? '']
    .filter(Boolean)
    .join(' ');
  return (
    <div className={composed} {...rest}>
      {children}
    </div>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- Card`
Expected: 4 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/Card/
git commit -m "feat(ui): add Card primitive with dark/yellow/elevated/code-window variants"
```

---

## Task 12: Badge primitive

**Files:**

- Create: `src/components/ui/Badge/Badge.tsx`, `src/components/ui/Badge/Badge.types.ts`, `src/components/ui/Badge/Badge.test.tsx`

- [ ] **Step 1: Create `src/components/ui/Badge/Badge.types.ts`**

```typescript
import type { ReactNode } from 'react';

export type BadgeVariant = 'dark' | 'yellow';

export interface BadgeProps {
  variant?: BadgeVariant;
  uppercase?: boolean;
  children: ReactNode;
  className?: string;
}
```

- [ ] **Step 2: Write failing test `src/components/ui/Badge/Badge.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('should render dark variant by default with caption typography', () => {
    render(<Badge>NestJS</Badge>);
    const badge = screen.getByText('NestJS');
    expect(badge.className).toMatch(/bg-surface-card/);
    expect(badge.className).toMatch(/text-caption/);
  });

  it('should render yellow uppercase variant for emphasis labels', () => {
    render(
      <Badge variant="yellow" uppercase>
        New
      </Badge>
    );
    const badge = screen.getByText('New');
    expect(badge.className).toMatch(/bg-primary/);
    expect(badge.className).toMatch(/text-caption-uppercase/);
    expect(badge.className).toMatch(/uppercase/);
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- Badge`
Expected: FAIL.

- [ ] **Step 4: Implement `src/components/ui/Badge/Badge.tsx`**

```typescript
import type { BadgeProps, BadgeVariant } from './Badge.types';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  dark: 'bg-surface-card text-on-dark',
  yellow: 'bg-primary text-on-primary',
};

export function Badge({ variant = 'dark', uppercase = false, children, className }: BadgeProps): JSX.Element {
  const typography = uppercase ? 'text-caption-uppercase uppercase' : 'text-caption';
  const composed = [
    'inline-flex items-center rounded-pill px-sm py-xxs',
    VARIANT_CLASSES[variant],
    typography,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  return <span className={composed}>{children}</span>;
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- Badge`
Expected: 2 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/Badge/
git commit -m "feat(ui): add Badge primitive with dark/yellow variants"
```

---

## Task 13: StatCallout primitive

**Files:**

- Create: `src/components/ui/StatCallout/StatCallout.tsx`, `src/components/ui/StatCallout/StatCallout.types.ts`, `src/components/ui/StatCallout/StatCallout.test.tsx`

- [ ] **Step 1: Create `src/components/ui/StatCallout/StatCallout.types.ts`**

```typescript
export type StatEmphasis = 'yellow' | 'white';

export interface StatCalloutProps {
  value: string;
  label: string;
  emphasis?: StatEmphasis;
}
```

- [ ] **Step 2: Write failing test `src/components/ui/StatCallout/StatCallout.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatCallout } from './StatCallout';

describe('StatCallout', () => {
  it('should render the value with stat typography in yellow by default', () => {
    render(<StatCallout value="500+" label="Trucks" />);
    const value = screen.getByText('500+');
    expect(value.className).toMatch(/text-stat/);
    expect(value.className).toMatch(/text-primary/);
  });

  it('should render the label in caption-uppercase muted text', () => {
    render(<StatCallout value="500+" label="Trucks" />);
    const label = screen.getByText('Trucks');
    expect(label.className).toMatch(/text-caption-uppercase/);
    expect(label.className).toMatch(/text-muted/);
  });

  it('should switch emphasis to white text when requested', () => {
    render(<StatCallout value="500+" label="Trucks" emphasis="white" />);
    expect(screen.getByText('500+').className).toMatch(/text-ink/);
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- StatCallout`
Expected: FAIL.

- [ ] **Step 4: Implement `src/components/ui/StatCallout/StatCallout.tsx`**

```typescript
import type { StatCalloutProps, StatEmphasis } from './StatCallout.types';

const EMPHASIS_CLASSES: Record<StatEmphasis, string> = {
  yellow: 'text-primary',
  white: 'text-ink',
};

export function StatCallout({ value, label, emphasis = 'yellow' }: StatCalloutProps): JSX.Element {
  return (
    <div className="flex flex-col gap-xs">
      <span className={`text-stat ${EMPHASIS_CLASSES[emphasis]}`}>{value}</span>
      <span className="text-caption-uppercase text-muted">{label}</span>
    </div>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- StatCallout`
Expected: 3 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/StatCallout/
git commit -m "feat(ui): add StatCallout primitive with yellow/white emphasis"
```

---

## Task 14: TopNav with locale toggle

**Files:**

- Create: `src/components/layout/TopNav/TopNav.tsx`, `src/components/layout/TopNav/TopNav.types.ts`, `src/components/layout/TopNav/TopNav.test.tsx`

- [ ] **Step 1: Create `src/components/layout/TopNav/TopNav.types.ts`**

```typescript
export interface TopNavLink {
  href: string;
  label: string;
}

export interface TopNavProps {
  links: readonly TopNavLink[];
}
```

- [ ] **Step 2: Write failing test `src/components/layout/TopNav/TopNav.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { TopNav } from './TopNav';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
];

function renderNav(): void {
  render(
    <I18nProvider>
      <TopNav links={links} />
    </I18nProvider>
  );
}

describe('TopNav', () => {
  it('should render every nav link', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
  });

  it('should expose locale toggle button that flips current locale on click', async () => {
    window.localStorage.setItem('portfolio.locale', 'en');
    renderNav();
    const toggle = screen.getByRole('button', { name: /switch language/i });
    expect(toggle).toHaveTextContent(/PT/);
    await userEvent.click(toggle);
    expect(window.localStorage.getItem('portfolio.locale')).toBe('pt');
  });

  it('should expose primary CTA button', () => {
    renderNav();
    expect(screen.getByRole('link', { name: /get in touch|falar comigo/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- TopNav`
Expected: FAIL.

- [ ] **Step 4: Implement `src/components/layout/TopNav/TopNav.tsx`**

```typescript
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import type { TopNavProps } from './TopNav.types';

export function TopNav({ links }: TopNavProps): JSX.Element {
  const { locale, t, toggleLocale } = useI18n();
  const otherLocale = locale === 'pt' ? 'EN' : 'PT';

  return (
    <header className="sticky top-0 z-40 h-16 bg-canvas/90 backdrop-blur border-b border-hairline">
      <nav
        className="mx-auto flex h-full max-w-content items-center justify-between px-lg"
        aria-label="Primary"
      >
        <a href="#hero" className="text-title-md text-ink no-underline">
          DBoing<span className="text-primary">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-nav text-body hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-sm">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.meta.toggleLocale}
            className="text-nav text-body hover:text-ink px-sm py-xs rounded-md border border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {otherLocale}
          </button>
          <Button asLink href="#contact" size="md">
            {t.nav.getInTouch}
          </Button>
        </div>
      </nav>
    </header>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- TopNav`
Expected: 3 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/TopNav/
git commit -m "feat(layout): add TopNav with locale toggle and primary CTA"
```

---

## Task 15: Hero section

**Files:**

- Create: `src/components/sections/Hero/Hero.tsx`, `src/components/sections/Hero/Hero.test.tsx`

- [ ] **Step 1: Write failing test `src/components/sections/Hero/Hero.test.tsx`**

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
});
```

- [ ] **Step 2: Run test, verify failure**

Run: `npm test -- Hero`
Expected: FAIL.

- [ ] **Step 3: Implement `src/components/sections/Hero/Hero.tsx`**

```typescript
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';

export function Hero(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      className="bg-canvas border-b border-hairline px-lg py-section"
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

        <aside
          className="md:col-span-5 rounded-lg border border-hairline bg-surface-card p-lg font-mono text-code text-body"
          aria-hidden="true"
        >
          <pre className="whitespace-pre-wrap leading-snug">{`SELECT
  fleet,
  AVG(fuel_pct_of_load) AS pct
FROM operations
WHERE optimizer = 'on'
GROUP BY fleet;
-- 33–40% → 22–27%`}</pre>
        </aside>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run tests, verify pass**

Run: `npm test -- Hero`
Expected: 3 tests passed.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Hero/
git commit -m "feat(section): add Hero with title, CTAs, and code-window aside"
```

---

## Task 16: Stats section

**Files:**

- Create: `src/components/sections/Stats/Stats.tsx`, `src/components/sections/Stats/stats-data.ts`, `src/components/sections/Stats/Stats.test.tsx`

- [ ] **Step 1: Create `src/components/sections/Stats/stats-data.ts`**

```typescript
import type { LocalizedString } from '@/data/experience/experience.types';

export interface StatItem {
  value: string;
  label: LocalizedString;
}

export const statItems: readonly StatItem[] = [
  {
    value: '500+',
    label: { pt: 'Caminhões na frota US', en: 'Trucks in active US fleet' },
  },
  {
    value: '200+',
    label: { pt: 'Time multidisciplinar', en: 'Cross-functional team' },
  },
  {
    value: '~250',
    label: { pt: 'Settlements automatizados / semana', en: 'Weekly settlements automated' },
  },
  {
    value: '10–15pp',
    label: { pt: 'Redução do custo de combustível', en: 'Fuel cost reduction' },
  },
  {
    value: '2º',
    label: {
      pt: 'Lugar nacional Desafio Projetos 2025',
      en: 'National place — Desafio Projetos 2025',
    },
  },
  {
    value: '2.5+',
    label: { pt: 'Anos enviando código em produção', en: 'Years shipping production code' },
  },
];
```

- [ ] **Step 2: Write failing test `src/components/sections/Stats/Stats.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Stats } from './Stats';
import { statItems } from './stats-data';

describe('Stats', () => {
  it('should render every stat value', () => {
    render(
      <I18nProvider>
        <Stats />
      </I18nProvider>
    );
    for (const stat of statItems) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
    }
  });

  it('should render section heading from translations', () => {
    render(
      <I18nProvider>
        <Stats />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- Stats`
Expected: FAIL.

- [ ] **Step 4: Implement `src/components/sections/Stats/Stats.tsx`**

```typescript
import { StatCallout } from '@/components/ui/StatCallout/StatCallout';
import { useI18n } from '@/i18n/I18nContext';
import { statItems } from './stats-data';

export function Stats(): JSX.Element {
  const { locale, t } = useI18n();

  return (
    <section
      id="stats"
      className="bg-canvas border-b border-hairline px-lg py-section"
      aria-labelledby="stats-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.stats.eyebrow}</span>
          <h2 id="stats-heading" className="text-display-md text-ink">
            {t.sections.stats.heading}
          </h2>
        </header>
        <ul className="grid gap-xl sm:grid-cols-2 lg:grid-cols-3">
          {statItems.map((stat) => (
            <li key={stat.value + stat.label.en}>
              <StatCallout value={stat.value} label={stat.label[locale]} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- Stats`
Expected: 2 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Stats/
git commit -m "feat(section): add Stats band with measured-impact callouts"
```

---

## Task 17: Experience section

**Files:**

- Create: `src/components/sections/Experience/Experience.tsx`, `src/components/sections/Experience/ExperienceCard.tsx`, `src/components/sections/Experience/ExperienceCard.types.ts`, `src/components/sections/Experience/Experience.test.tsx`

- [ ] **Step 1: Create `ExperienceCard.types.ts`**

```typescript
import type { Experience } from '@/data/experience/experience.types';

export interface ExperienceCardProps {
  experience: Experience;
}
```

- [ ] **Step 2: Create `ExperienceCard.tsx`**

```typescript
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ExperienceCardProps } from './ExperienceCard.types';

function formatPeriod(start: string, end: string | null, presentLabel: string): string {
  const formattedEnd = end ?? presentLabel;
  return `${start} → ${formattedEnd}`;
}

export function ExperienceCard({ experience }: ExperienceCardProps): JSX.Element {
  const { locale, t } = useI18n();

  return (
    <Card variant="dark" padding="xl" className="flex flex-col gap-md">
      <header className="flex flex-col gap-xxs">
        <div className="flex items-center justify-between flex-wrap gap-sm">
          <h3 className="text-title-lg text-ink">
            {experience.title[locale]} <span className="text-primary">· {experience.level}</span>
          </h3>
          <span className="text-caption text-muted">
            {formatPeriod(experience.startDate, experience.endDate, t.meta.present)}
          </span>
        </div>
        <span className="text-body-sm text-body-strong">{experience.company}</span>
        <span className="text-caption text-muted">
          {experience.companyMeta[locale]} · {experience.location[locale]}
        </span>
      </header>

      <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
        {experience.bullets.map((bullet) => (
          <li key={bullet.en}>{bullet[locale]}</li>
        ))}
      </ul>

      <footer className="flex flex-wrap gap-xs">
        {experience.stack.map((tech) => (
          <Badge key={tech} variant="dark">
            {tech}
          </Badge>
        ))}
      </footer>
    </Card>
  );
}
```

- [ ] **Step 3: Write failing test `Experience.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { experiences } from '@/data/experience/experience';
import { Experience } from './Experience';

describe('Experience section', () => {
  it('should render every experience title', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    for (const exp of experiences) {
      expect(screen.getByRole('heading', { level: 3, name: new RegExp(exp.title.en, 'i') })).toBeInTheDocument();
    }
  });

  it('should render section heading', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
```

- [ ] **Step 4: Run test, verify failure**

Run: `npm test -- Experience`
Expected: FAIL.

- [ ] **Step 5: Implement `Experience.tsx`**

```typescript
import { experiences } from '@/data/experience/experience';
import { useI18n } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';

export function Experience(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      className="bg-surface-soft border-b border-hairline px-lg py-section"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.experience.eyebrow}</span>
          <h2 id="experience-heading" className="text-display-md text-ink">
            {t.sections.experience.heading}
          </h2>
        </header>
        <div className="grid gap-lg lg:grid-cols-2">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run tests, verify pass**

Run: `npm test -- Experience`
Expected: 2 tests passed.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/Experience/
git commit -m "feat(section): add Experience with localized timeline cards"
```

---

## Task 18: Projects section

**Files:**

- Create: `src/components/sections/Projects/Projects.tsx`, `src/components/sections/Projects/ProjectCard.tsx`, `src/components/sections/Projects/ProjectCard.types.ts`, `src/components/sections/Projects/Projects.test.tsx`

- [ ] **Step 1: Create `ProjectCard.types.ts`**

```typescript
import type { Project } from '@/data/projects/projects.types';

export interface ProjectCardProps {
  project: Project;
}
```

- [ ] **Step 2: Create `ProjectCard.tsx`**

```typescript
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { ProjectCardProps } from './ProjectCard.types';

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

      <ul className="flex flex-col gap-sm text-body-md text-body list-disc pl-lg marker:text-primary">
        {project.bullets.map((bullet) => (
          <li key={bullet.en}>{bullet[locale]}</li>
        ))}
      </ul>

      {project.impact && (
        <aside className="bg-surface-elevated rounded-md p-md flex flex-col gap-xs">
          <span className="text-stat text-primary leading-none">{project.impact.value}</span>
          <span className="text-body-sm text-body">{project.impact.metric[locale]}</span>
        </aside>
      )}

      <footer className="flex items-center justify-between flex-wrap gap-sm">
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
      </footer>
    </Card>
  );
}
```

- [ ] **Step 3: Write failing test `Projects.test.tsx`**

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

  it('should render impact callout when project has impact', () => {
    render(
      <I18nProvider>
        <Projects />
      </I18nProvider>
    );
    const fuel = projects.find((p) => p.id === 'fuel-optimizer');
    if (!fuel || !fuel.impact) throw new Error('expected fuel-optimizer to expose impact');
    expect(screen.getByText(fuel.impact.value)).toBeInTheDocument();
  });
});
```

- [ ] **Step 4: Run test, verify failure**

Run: `npm test -- Projects`
Expected: FAIL.

- [ ] **Step 5: Implement `Projects.tsx`**

```typescript
import { projects } from '@/data/projects/projects';
import { useI18n } from '@/i18n/I18nContext';
import { ProjectCard } from './ProjectCard';

export function Projects(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="projects"
      className="bg-canvas border-b border-hairline px-lg py-section"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.projects.eyebrow}</span>
          <h2 id="projects-heading" className="text-display-md text-ink">
            {t.sections.projects.heading}
          </h2>
        </header>
        <div className="grid gap-lg lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run tests, verify pass**

Run: `npm test -- Projects`
Expected: 2 tests passed.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/Projects/
git commit -m "feat(section): add Projects with impact callouts and stack badges"
```

---

## Task 19: Skills section

**Files:**

- Create: `src/components/sections/Skills/Skills.tsx`, `src/components/sections/Skills/SkillGroup.tsx`, `src/components/sections/Skills/SkillGroup.types.ts`, `src/components/sections/Skills/Skills.test.tsx`

- [ ] **Step 1: Create `SkillGroup.types.ts`**

```typescript
import type { SkillGroup as SkillGroupModel } from '@/data/skills/skills.types';

export interface SkillGroupProps {
  group: SkillGroupModel;
}
```

- [ ] **Step 2: Create `SkillGroup.tsx`**

```typescript
import { Badge } from '@/components/ui/Badge/Badge';
import { Card } from '@/components/ui/Card/Card';
import { useI18n } from '@/i18n/I18nContext';
import type { SkillGroupProps } from './SkillGroup.types';

export function SkillGroup({ group }: SkillGroupProps): JSX.Element {
  const { locale } = useI18n();
  return (
    <Card variant="dark" padding="lg" className="flex flex-col gap-sm">
      <h3 className="text-caption-uppercase text-primary">{group.label[locale]}</h3>
      <div className="flex flex-wrap gap-xs">
        {group.skills.map((skill) => (
          <Badge key={skill.name} variant={skill.highlighted ? 'yellow' : 'dark'}>
            {skill.name}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
```

- [ ] **Step 3: Write failing test `Skills.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { skillGroups } from '@/data/skills/skills';
import { Skills } from './Skills';

describe('Skills section', () => {
  it('should render every skill group label (en default)', () => {
    render(
      <I18nProvider>
        <Skills />
      </I18nProvider>
    );
    for (const group of skillGroups) {
      expect(screen.getByText(group.label.en)).toBeInTheDocument();
    }
  });

  it('should render every individual skill', () => {
    render(
      <I18nProvider>
        <Skills />
      </I18nProvider>
    );
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        expect(screen.getAllByText(skill.name).length).toBeGreaterThan(0);
      }
    }
  });
});
```

- [ ] **Step 4: Run test, verify failure**

Run: `npm test -- Skills`
Expected: FAIL.

- [ ] **Step 5: Implement `Skills.tsx`**

```typescript
import { skillGroups } from '@/data/skills/skills';
import { useI18n } from '@/i18n/I18nContext';
import { SkillGroup } from './SkillGroup';

export function Skills(): JSX.Element {
  const { t } = useI18n();

  return (
    <section
      id="skills"
      className="bg-surface-soft border-b border-hairline px-lg py-section"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-content flex flex-col gap-xl">
        <header className="flex flex-col gap-xs">
          <span className="text-caption-uppercase text-primary">{t.sections.skills.eyebrow}</span>
          <h2 id="skills-heading" className="text-display-md text-ink">
            {t.sections.skills.heading}
          </h2>
        </header>
        <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillGroup key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run tests, verify pass**

Run: `npm test -- Skills`
Expected: 2 tests passed.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/Skills/
git commit -m "feat(section): add Skills section with grouped tech badges"
```

---

## Task 20: Contact section

**Files:**

- Create: `src/components/sections/Contact/Contact.tsx`, `src/components/sections/Contact/contact-data.ts`, `src/components/sections/Contact/Contact.test.tsx`

- [ ] **Step 1: Create `contact-data.ts`**

```typescript
export interface ContactLink {
  id: 'email' | 'linkedin' | 'github';
  href: string;
}

export const contactLinks: readonly ContactLink[] = [
  { id: 'email', href: 'mailto:danillo.boing@billor.us' },
  { id: 'linkedin', href: 'https://linkedin.com/in/danilloboing' },
  { id: 'github', href: 'https://github.com/danilloboing' },
];
```

> **Note:** Replace the `github` href with the user's actual GitHub handle if it differs. The resume only lists LinkedIn explicitly, so confirm before merge.

- [ ] **Step 2: Write failing test `Contact.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Contact } from './Contact';
import { contactLinks } from './contact-data';

describe('Contact section', () => {
  it('should render every contact link', () => {
    render(
      <I18nProvider>
        <Contact />
      </I18nProvider>
    );
    for (const link of contactLinks) {
      expect(screen.getByRole('link', { name: new RegExp(link.id, 'i') })).toHaveAttribute('href', link.href);
    }
  });

  it('should render h2 heading', () => {
    render(
      <I18nProvider>
        <Contact />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test, verify failure**

Run: `npm test -- Contact`
Expected: FAIL.

- [ ] **Step 4: Implement `Contact.tsx`**

```typescript
import { Button } from '@/components/ui/Button/Button';
import { useI18n } from '@/i18n/I18nContext';
import { contactLinks } from './contact-data';

export function Contact(): JSX.Element {
  const { t } = useI18n();
  const labels = {
    email: t.sections.contact.emailLabel,
    linkedin: t.sections.contact.linkedinLabel,
    github: t.sections.contact.githubLabel,
  } as const;

  return (
    <section
      id="contact"
      className="bg-canvas px-lg py-section"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-content rounded-lg bg-primary text-on-yellow p-section flex flex-col gap-lg">
        <span className="text-caption-uppercase text-on-yellow/80">{t.sections.contact.eyebrow}</span>
        <h2 id="contact-heading" className="text-display-md text-on-yellow">
          {t.sections.contact.heading}
        </h2>
        <div className="flex flex-wrap gap-md">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-button text-on-yellow underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-yellow"
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {labels[link.id]}
            </a>
          ))}
        </div>
        <div>
          <Button asLink href="mailto:danillo.boing@billor.us" variant="secondary">
            {t.sections.contact.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm test -- Contact`
Expected: 2 tests passed.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Contact/
git commit -m "feat(section): add Contact CTA band with email, LinkedIn, GitHub"
```

---

## Task 21: Footer

**Files:**

- Create: `src/components/layout/Footer/Footer.tsx`, `src/components/layout/Footer/Footer.test.tsx`

- [ ] **Step 1: Write failing test `Footer.test.tsx`**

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
});
```

- [ ] **Step 2: Run test, verify failure**

Run: `npm test -- Footer`
Expected: FAIL.

- [ ] **Step 3: Implement `Footer.tsx`**

```typescript
import { useI18n } from '@/i18n/I18nContext';

const SOURCE_HREF = 'https://github.com/danilloboing/portfolio';

export function Footer(): JSX.Element {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-canvas border-t border-hairline px-lg py-xl">
      <div className="mx-auto max-w-content flex flex-col md:flex-row items-start md:items-center justify-between gap-sm">
        <p className="text-body-sm text-muted">
          © {year} Danillo Boing. {t.footer.rights}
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
Expected: 2 tests passed.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Footer/
git commit -m "feat(layout): add Footer with copyright and source link"
```

---

## Task 22: App composition

**Files:**

- Modify: `src/App.tsx`, `src/App.test.tsx`

- [ ] **Step 1: Replace `src/App.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('should render every primary section landmark', () => {
    render(<App />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('should expose anchor sections expected by the nav', () => {
    render(<App />);
    for (const id of ['hero', 'experience', 'projects', 'skills', 'stats', 'contact']) {
      expect(document.getElementById(id)).not.toBeNull();
    }
  });
});
```

- [ ] **Step 2: Replace `src/App.tsx`**

```typescript
import { Footer } from '@/components/layout/Footer/Footer';
import { TopNav } from '@/components/layout/TopNav/TopNav';
import { Contact } from '@/components/sections/Contact/Contact';
import { Experience } from '@/components/sections/Experience/Experience';
import { Hero } from '@/components/sections/Hero/Hero';
import { Projects } from '@/components/sections/Projects/Projects';
import { Skills } from '@/components/sections/Skills/Skills';
import { Stats } from '@/components/sections/Stats/Stats';
import { I18nProvider, useI18n } from '@/i18n/I18nContext';
import type { TopNavLink } from '@/components/layout/TopNav/TopNav.types';

function Shell(): JSX.Element {
  const { t } = useI18n();
  const links: readonly TopNavLink[] = [
    { href: '#experience', label: t.nav.experience },
    { href: '#projects',   label: t.nav.projects },
    { href: '#skills',     label: t.nav.skills },
    { href: '#contact',    label: t.nav.contact },
  ];

  return (
    <>
      <TopNav links={links} />
      <main id="main" className="flex flex-col">
        <Hero />
        <Stats />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export function App(): JSX.Element {
  return (
    <I18nProvider>
      <Shell />
    </I18nProvider>
  );
}
```

- [ ] **Step 3: Run full test suite**

Run: `npm test`
Expected: every test green.

- [ ] **Step 4: Run dev server, eyeball every section**

Run: `npm run dev`
Open `http://localhost:5173`. Walk every anchor (#hero, #stats, #experience, #projects, #skills, #contact). Toggle locale (PT ↔ EN). Verify yellow CTA contrast, focus rings on tab. Stop server.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: compose full SPA with provider, nav, sections, and footer"
```

---

## Task 23: Resume PDF + Vercel config

**Files:**

- Create: `public/resume.pdf` (copy of source PDF), `vercel.json`, `README.md`

- [ ] **Step 1: Copy resume PDF**

```bash
cp /Users/danilloboing/Downloads/danillo_boing_resume.docx.pdf public/resume.pdf
```

- [ ] **Step 2: Create `vercel.json`**

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [{ "source": "/(.*)", "destination": "/" }],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

- [ ] **Step 3: Create `README.md`**

```markdown
# Portfolio — Danillo Boing

Single-page portfolio (Vite + React + TypeScript + Tailwind). Visual system inspired by ClickHouse — see `DESIGN.md`.

## Scripts

- `npm run dev` — Vite dev server.
- `npm run build` — Production build to `dist/`.
- `npm run preview` — Preview the production build.
- `npm test` — Run Vitest once.
- `npm run test:watch` — Watch mode.
- `npm run typecheck` — TypeScript noEmit check.
- `npm run lint` — ESLint.
- `npm run format` — Prettier write.

## Structure

- Co-located by domain: each component lives in its own folder with a sibling `<Name>.types.ts`.
- i18n via custom React Context (`src/i18n/`).
- Static data modules under `src/data/{experience,projects,skills}`.

## Deploy

Pointed at Vercel. Build command `npm run build`, output `dist/`. The `vercel.json` rewrites unknown paths to `/` so the SPA works without a router.

## Spec & plan

See `docs/superpowers/specs/` and `docs/superpowers/plans/`.
```

- [ ] **Step 4: Verify production build**

Run: `npm run build`
Expected: `dist/` created. No errors. Check console for unused-classes/font warnings — none expected.

- [ ] **Step 5: Verify preview locally**

Run: `npm run preview`
Open `http://localhost:4173`. Stop server.

- [ ] **Step 6: Commit**

```bash
git add public/resume.pdf vercel.json README.md
git commit -m "chore: add resume PDF, Vercel config, and README"
```

---

## Task 24: Final hardening pass

**Files:**

- Modify: any file flagged below.

- [ ] **Step 1: Run full check pipeline**

Run: `npm run typecheck && npm run lint && npm test`
Expected: every command exits 0.

- [ ] **Step 2: Lighthouse smoke (manual)**

Build + preview (`npm run build && npm run preview`), open Chrome DevTools Lighthouse, run "Performance" + "Accessibility" report on `http://localhost:4173`. Target: Performance ≥ 95, Accessibility ≥ 95. Fix obvious regressions surfaced (missing alt, contrast, etc).

- [ ] **Step 3: Spot-check focus path**

In preview, tab from the top of the page. Every interactive element should reveal a yellow focus ring (`focus-visible:ring-primary`). Fix any that don't.

- [ ] **Step 4: Locale persistence sanity**

In preview, click the locale toggle, refresh, verify it sticks. Switch back, refresh, verify.

- [ ] **Step 5: Mobile breakpoint check**

In Chrome DevTools, set viewport to 375 × 812. Verify nav collapses cleanly (links may hide behind `md:flex` — acceptable since CTAs + toggle remain visible). Verify no horizontal scroll.

- [ ] **Step 6: Final commit (if any fixes were made)**

```bash
git add -A
git commit -m "chore: final accessibility, performance, and breakpoint pass"
```

---

## Self-Review Notes

- Every spec section has a corresponding task: stack (Tasks 1–4), structure (every component task), data model (Tasks 7–9), i18n (Tasks 5–6), tokens (Task 2), UI primitives (Tasks 10–13), sections (Tasks 14–22), accessibility (Tasks 14, 22, 24), performance (Task 24), deploy (Task 23).
- No placeholders or TBDs — every code block is final implementation-ready code.
- Type/property names checked end to end: `Translations`, `LocalizedString`, `Experience`, `Project`, `SkillGroup`, `I18nContextValue`, `Locale`, `BadgeProps`, etc, are consistent across declaration sites and consumers.
- One open content gap is the GitHub handle in `contact-data.ts` and the source link in `Footer.tsx` — both default to `danilloboing` but the engineer should confirm with the user before merge (called out in Task 20 step 1).
