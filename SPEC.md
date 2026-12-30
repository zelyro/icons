# Zelyro Icons — Specifications

**Status:** Accepted (v0.1.0 implemented)
**Repository:** `zelyro/icons`
**Live Gallery:** https://zelyro-icons.pages.dev
**Figma Master File:** https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx
**Methodology:** Spec-driven development (SDD)

Every feature, visual rule, icon batch, and package output in `zelyro/icons` starts as a specification document under `specs/`. Implementation only begins once the relevant spec is marked **Accepted**.

## Specification Index

| ID | Title | Status | Summary |
| :--- | :--- | :--- | :--- |
| [001](./specs/001-icon-design-system.md) | Icon Design System | `Accepted` | Grid, keylines, stroke rules, Lucide/AntD/Heroicons benchmarks, sizes, naming |
| [002](./specs/002-package-architecture.md) | Package & Build Architecture | `Accepted` | Directory layout, validator, Lucide/AntD/Heroicons API, sub-path exports |
| [003](./specs/003-mvp-v0.1.0-catalog.md) | MVP v0.1.0 Icon Catalog | `Accepted` | Initial 36 core icons across 5 categories and acceptance criteria |
| [004](./specs/004-cloudflare-pages-deployment.md) | Cloudflare Pages Deployment | `Accepted` | Static gallery hosting, headers, redirects, Wrangler & CI config |
| [005](./specs/005-saas-management-catalog.md) | SaaS & Management Icon Catalog | `Accepted` | 32 new SaaS/ERP/HRM/CRM icons across 5 categories + gallery UX upgrades |
| [006](./specs/006-npm-auto-publish.md) | Automated npm Publishing (OIDC) | `Accepted` | Token-less GitHub Actions publish on `v*` tags, SemVer policy, provenance |
| [007](./specs/007-tech-media-ai-catalog.md) | Media, Communication, DevTools & AI Catalog | `Accepted` | 24 new icons bringing total to 100 (`v0.3.0`) + `Tech` gallery tab |
| [008](./specs/008-erp-modules-catalog.md) | ERP Modules Icon Catalog Expansion | `Accepted` | 24 new HRM/Admin/Purchasing/Sales/Accounting/Warehouse icons (124 total, `v0.4.0`) |
| [009](./specs/009-office-productivity-catalog.md) | Office & Productivity Icon Catalog | `Accepted` | 18 new Office/Workspace/Document icons (142 total, `v0.5.0`) + `Office` tab |
| [010](./specs/010-file-formats-catalog.md) | File Formats & Office Suite Catalog | `Accepted` | 10 new Word/Excel/PPT/PDF/CSV/TXT/ZIP icons (152 total, `v0.6.0`) |
| [011](./specs/011-dev-file-formats-catalog.md) | Technical & Media File Formats Catalog | `Accepted` | 7 new JSON/XML/SQL/MD/SVG/PNG/JPG icons (159 total, `v0.7.0`) |

## Decisions To Confirm

1. **Primary style for v0.1.0:** `outline` only, or `outline` + `duotone`?
2. **Default stroke width:** `1.5`, `1.75` *(recommended)*, or `2`?
3. **First framework target:** `SVG + React (TypeScript)` *(recommended)*, or add `Vue` in v0.1.0?
4. **Design workflow:** Generate source SVGs directly from spec *(fast)*, sync with **Figma** as master canvas, or both?
