<div align="center">

# @zelyro/icons

**Minimal, consistent, and accessible `24×24` outlined SVG icons.**  
Blending the precision of **Lucide**, the developer ergonomics of **Ant Design Icons**, and the restraint of **Heroicons**.

[![Version](https://img.shields.io/badge/version-v0.7.0-6063ee?style=flat-square)](./package.json)
[![Icons](https://img.shields.io/badge/icons-159_outlined-4cd7f6?style=flat-square)](https://zelyro-icons.pages.dev)
[![npm](https://img.shields.io/npm/v/@zelyro/icons?color=cb3837&style=flat-square)](https://www.npmjs.com/package/@zelyro/icons)
[![License](https://img.shields.io/badge/license-MIT-a078ff?style=flat-square)](./LICENSE)
[![Methodology](https://img.shields.io/badge/methodology-SDD-10b981?style=flat-square)](./SPEC.md)

[Live Gallery](https://zelyro-icons.pages.dev) · [Figma Master File](https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx) · [Specifications](./SPEC.md) · [Agent Guide](./AGENTS.md)

</div>

---

## Features

- **Spec-driven design:** Every icon follows [`Spec 001`](./specs/001-icon-design-system.md) (`24×24` grid, `1.75px` rounded stroke, `currentColor`, zero hardcoded colors).
- **Zero runtime dependencies:** Tree-shakeable ESM + CJS outputs with generated TypeScript declarations (`.d.ts`).
- **Dual import style:** Root imports (Lucide style) and sub-path imports (Heroicons style).
- **Bilingual gallery search:** Search across English and accent-free Vietnamese keywords on [zelyro-icons.pages.dev](https://zelyro-icons.pages.dev).
- **Accessible by default:** Decorative icons set `aria-hidden="true"`, and automatically switch to `role="img"` when `aria-label` is provided.
- **Editable source:** Master components synced with [Figma](https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx).

---

## Installation

```bash
npm install @zelyro/icons
```

---

## Usage

### React Components (Root Import)

```tsx
import { ArrowRight, Loader, LayoutDashboard, YinYang } from '@zelyro/icons';
// Optional CSS for the `spin` prop:
import '@zelyro/icons/styles.css';

export function Example() {
  return (
    <>
      <ArrowRight size={20} strokeWidth={1.75} absoluteStrokeWidth />
      <Loader spin size={18} />
      <LayoutDashboard color="#6063ee" />
      <YinYang aria-label="Yin Yang balance" />
    </>
  );
}
```

### Sub-path Import (Heroicons Style)

```tsx
import { ArrowRight, YinYang } from '@zelyro/icons/24/outlined';
```

### Raw SVG & Metadata

```text
@zelyro/icons/svg/24/outlined/<name>.svg
@zelyro/icons/manifest.json
```

---

## Component Props (`ZelyroIconProps`)

Extends standard `React.SVGProps<SVGSVGElement>`:

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `size` | `number \| string` | `24` | Icon width and height |
| `color` | `string` | `'currentColor'` | Stroke color |
| `strokeWidth` | `number \| string` | `1.75` | Stroke thickness in pixels |
| `absoluteStrokeWidth` | `boolean` | `false` | Keeps stroke visually constant when scaling `size` |
| `spin` | `boolean` | `false` | Applies continuous rotation (requires `@zelyro/icons/styles.css`) |
| `rotate` | `number` | `undefined` | Static rotation angle in degrees |
| `aria-label` | `string` | `undefined` | Switches icon from `aria-hidden="true"` to `role="img"` |

---

## Icon Catalog (`v0.7.0` — 159 Icons)

| Pack | Category | Count | Icons |
| :--- | :--- | :---: | :--- |
| **Core UI** (`36`) | `navigation` | 8 | `arrow-up`, `arrow-down`, `arrow-left`, `arrow-right`, `chevron-up`, `chevron-down`, `chevron-left`, `chevron-right` |
| | `actions` | 10 | `plus`, `minus`, `x`, `check`, `search`, `copy`, `trash`, `edit`, `download`, `upload` |
| | `interface` | 10 | `menu`, `settings`, `home`, `user`, `bell`, `eye`, `eye-off`, `lock`, `external-link`, `layers` |
| | `status` | 5 | `info`, `alert-circle`, `alert-triangle`, `check-circle`, `loader` |
| | `theme` | 3 | `sun`, `moon`, `monitor` |
| **SaaS** (`56`) | `analytics` | 9 | `layout-dashboard`, `bar-chart`, `pie-chart`, `trending-up`, `activity`, `gauge`, `target`, `kanban`, `line-chart` |
| | `organization` | 13 | `users`, `user-plus`, `user-check`, `shield`, `shield-check`, `key`, `building`, `user-minus`, `user-cog`, `id-card`, `award`, `graduation-cap`, `badge-check` |
| | `commerce` | 14 | `briefcase`, `wallet`, `credit-card`, `receipt`, `shopping-cart`, `tag`, `percent`, `shopping-bag`, `store`, `handshake`, `banknote`, `calculator`, `landmark`, `coins` |
| | `operations` | 12 | `package`, `warehouse`, `truck`, `calendar`, `clock`, `clipboard-list`, `package-plus`, `package-check`, `arrow-left-right`, `barcode`, `qr-code`, `repeat` |
| | `documents` | 8 | `file-text`, `file-spreadsheet`, `folder`, `database`, `filter`, `sliders`, `file-check`, `history` |
| **Tech & AI** (`24`) | `media` | 6 | `play`, `pause`, `volume-2`, `image`, `video`, `music` |
| | `communication` | 6 | `mail`, `message-square`, `phone`, `send`, `share-2`, `globe` |
| | `devtools` | 6 | `code`, `terminal`, `git-branch`, `bug`, `cpu`, `zap` |
| | `ai` | 6 | `bot`, `brain`, `wand-2`, `message-circle-code`, `scan`, `network` |
| **Office** (`35`) | `office` | 35 | `printer`, `paperclip`, `pin`, `bookmark`, `notebook`, `book-open`, `presentation`, `table`, `file-archive`, `file-signature`, `stamp`, `scissors`, `link`, `align-left`, `list-todo`, `inbox`, `archive`, `folder-plus`, `file-doc`, `file-xls`, `file-ppt`, `file-pdf`, `file-csv`, `file-txt`, `file-zip`, `file-word`, `file-excel`, `file-powerpoint`, `file-json`, `file-xml`, `file-sql`, `file-md`, `file-svg`, `file-png`, `file-jpg` |
| **Mystic** (`8`) | `mystic` | 8 | `yin-yang`, `moon-star`, `sparkles`, `flame`, `lotus`, `sword`, `compass`, `scroll` |

---

## Specifications

| Spec | Title | Status |
| :--- | :--- | :--- |
| [001](./specs/001-icon-design-system.md) | Icon Design System | `Accepted` |
| [002](./specs/002-package-architecture.md) | Package & Build Architecture | `Accepted` |
| [003](./specs/003-mvp-v0.1.0-catalog.md) | MVP v0.1.0 Icon Catalog | `Accepted` |
| [004](./specs/004-cloudflare-pages-deployment.md) | Cloudflare Pages Deployment | `Accepted` |
| [005](./specs/005-saas-management-catalog.md) | SaaS & Management Icon Catalog | `Accepted` |
| [006](./specs/006-npm-auto-publish.md) | Automated npm Publishing (OIDC) | `Accepted` |
| [007](./specs/007-tech-media-ai-catalog.md) | Media, Communication, DevTools & AI Catalog | `Accepted` |
| [008](./specs/008-erp-modules-catalog.md) | ERP Modules Icon Catalog Expansion | `Accepted` |
| [009](./specs/009-office-productivity-catalog.md) | Office & Productivity Icon Catalog | `Accepted` |
| [010](./specs/010-file-formats-catalog.md) | File Formats & Office Suite Catalog | `Accepted` |
| [011](./specs/011-dev-file-formats-catalog.md) | Technical & Media File Formats Catalog | `Accepted` |

---

## Development

```bash
npm run validate       # Validate all SVGs & manifest.json against Spec 001
npm run build          # Build dist/ (ESM, CJS, .d.ts, SVG, CSS, manifest)
npm run build:preview  # Rebuild preview/ interactive gallery
```

---

## Roadmap

- [x] Core UI (`36`), SaaS (`56`), Tech & AI (`24`), Office (`35`), and Mystic (`8`) `24×24` outlined packs
- [x] Figma Master File sync & Stitch-designed responsive gallery on Cloudflare Pages
- [x] Zero-dependency ESM/CJS/TypeScript package build & OIDC publish workflow
- [x] Public npm releases (`@zelyro/icons`) via GitHub Actions Trusted Publishing (OIDC)
- [ ] Additional styles: `24 · Twotone`, `24 · Filled`
- [ ] Optical sizes: `20 · Mini`, `16 · Micro`

---

## License

MIT © [Zelyro](https://github.com/zelyro)
