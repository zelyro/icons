# @zelyro/icons

Minimal, consistent, and accessible SVG icons built for **[Zelyro](https://github.com/zelyro)** — inspired by **Lucide Icons**, **Ant Design Icons**, and **Heroicons**.

> Developed using **Spec-driven development (SDD)**. See [`SPEC.md`](./SPEC.md) for active specifications.

## Links

- **Live Gallery:** https://zelyro-icons.pages.dev
- **Figma Master File:** https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx
- **Specifications:** [`SPEC.md`](./SPEC.md)

## Status

**`v0.2.0`** — **76** `24×24` outlined icons across 3 packs:
- **Core UI (36):** `navigation`, `actions`, `interface`, `status`, `theme`
- **SaaS (32):** `analytics`, `organization`, `commerce`, `operations`, `documents`
- **Mystic (8):** `yin-yang`, `moon-star`, `sparkles`, `flame`, `lotus`, `sword`, `compass`, `scroll`

## Install

```bash
npm install @zelyro/icons
```

## Usage (React)

```tsx
import { ArrowRight, Loader, LayoutDashboard, YinYang } from '@zelyro/icons';
// Optional CSS for the `spin` prop:
import '@zelyro/icons/styles.css';

export function Example() {
  return (
    <>
      <ArrowRight size={20} strokeWidth={1.75} absoluteStrokeWidth />
      <Loader spin size={18} />
      <LayoutDashboard rotate={0} />
      <YinYang aria-label="Yin Yang balance" />
    </>
  );
}
```

Heroicons-style sub-path import:

```tsx
import { YinYang } from '@zelyro/icons/24/outlined';
```

Raw SVG files are also included under `@zelyro/icons/svg/24/outlined/<name>.svg`.

## Scripts

```bash
npm run validate       # Validate all SVGs & manifest.json against Spec 001
npm run build          # Build dist/ (ESM, CJS, .d.ts, SVG, CSS, manifest)
npm run build:preview  # Rebuild preview/ interactive gallery
```

## License

MIT
