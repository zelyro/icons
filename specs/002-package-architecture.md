# Spec 002: Package & Build Architecture

- **Status:** Draft (updated with Lucide, Ant Design Icons & Heroicons API conventions)
- **Applies to:** Repository structure, validation tooling, build outputs

## 1. Repository Structure

```text
zelyro/icons/
├── SPEC.md                        # Spec index & decision log
├── specs/                         # Versioned specifications
│   ├── 001-icon-design-system.md
│   ├── 002-package-architecture.md
│   └── 003-mvp-v0.1.0-catalog.md
├── icons/                         # Single source of truth (raw SVGs)
│   └── 24/
│       └── outlined/
│           └── <category>/<name>.svg
├── manifest.json                  # Metadata (name, theme, category, tags, aliases)
├── scripts/
│   ├── validate-icons.mjs         # Automated Spec 001 checker
│   └── build.mjs                  # Optimizes SVGs & generates outputs
├── src/
│   ├── createIcon.tsx             # Shared icon factory (Lucide + AntD props)
│   └── styles.css                 # Minimal keyframes for `spin` prop (optional)
├── dist/                          # Generated artifacts (gitignored)
│   ├── svg/                       # Optimized SVG files
│   ├── react/                     # Tree-shakeable React TS components
│   └── manifest.json
├── preview/                       # Local HTML gallery (search, size, spin/rotate, dark/light)
├── package.json
├── tsconfig.json
├── LICENSE                        # MIT
└── README.md
```

## 2. Automated Validation (`validate-icons.mjs`)

Every commit / CI run **MUST** verify:
1. File names match Spec 001 kebab-case rule and are unique within each theme.
2. Root `<svg>` has `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"` (for `outlined`).
3. Zero forbidden tags (`<style>`, `<script>`, `<image>`, `<foreignObject>`, `<filter>`).
4. Zero hardcoded colors (`#[0-9a-fA-F]{3,8}`, `rgb(`, `hsl(`).
5. Every SVG file has a corresponding entry in `manifest.json` with valid `theme`, `category`, and at least 2 search `tags`.

## 3. React Component API (`@zelyro/icons`)

Combines **Lucide's** clean stroke ergonomics with **Ant Design's** developer-friendly helpers:

```tsx
import { ArrowRight, Loader, Layers } from '@zelyro/icons';

// Lucide-style stroke control
<ArrowRight size={20} strokeWidth={1.75} absoluteStrokeWidth />

// Ant Design-style helpers
<Loader spin size={18} />
<ArrowRight rotate={90} />

// Accessibility: decorative by default (aria-hidden="true")
// Automatically exposes role="img" when `aria-label` is passed
<Layers aria-label="Component layers" />
```

### Props Interface (`ZelyroIconProps`)

Extends `React.SVGProps<SVGSVGElement>`:

| Prop | Type | Default | Inspired by |
| :--- | :--- | :--- | :--- |
| `size` | `number \| string` | `24` | Lucide |
| `strokeWidth` | `number \| string` | `1.75` | Lucide |
| `absoluteStrokeWidth` | `boolean` | `false` | Lucide |
| `color` | `string` | `'currentColor'` | Lucide / AntD |
| `twoToneColor` | `string` | `undefined` | AntD *(used by `twotone` theme in v0.2.0)* |
| `spin` | `boolean` | `false` | AntD |
| `rotate` | `number` | `undefined` | AntD |
| `className` | `string` | `undefined` | Standard |

### Export & Build Requirements

- **Tree-shakeable** (`"sideEffects": false`).
- **Dual import style:**
  - Root import: `import { ArrowRight } from '@zelyro/icons'` (Lucide style)
  - Sub-path import: `import { ArrowRight } from '@zelyro/icons/24/outlined'` (Heroicons style, ready for future `20/mini`, `16/micro`, `24/filled`, `24/twotone`)
- **ESM + CJS** dual output with generated `.d.ts` TypeScript declarations.
- **Zero runtime dependencies** (React as `peerDependencies`).
- Also exports raw SVG assets in `dist/svg/24/outlined/` for non-React projects.

## 4. Release & Versioning

- **License:** MIT
- **Versioning:** Semantic Versioning (`v0.1.0` initial MVP).
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- **Publishing:** Ready for npm scope `@zelyro/icons` once npm account/org is active.
