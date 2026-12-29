# Spec 005: SaaS & Management Icon Catalog

- **Status:** Accepted
- **Target Version:** `v0.2.0`
- **Scope:** `32` new `24×24` outlined icons across `5` business/SaaS categories (`analytics`, `organization`, `commerce`, `operations`, `documents`)
- **Reference Benchmark:** [icons-blush.vercel.app](https://icons-blush.vercel.app/) (enterprise SaaS/ERP/HRM/CRM domain coverage)

## 1. Design & Naming Rules

All icons inherit [Spec 001](./001-icon-design-system.md) strictly:
- `24×24` canvas, `2px` safe padding, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Universal **`kebab-case`** names with **no** app/brand prefixes (e.g., `warehouse`, not `esvn-warehouse`; `receipt`, not `becoxy-invoice`).
- Bilingual-friendly search tags (English + common Vietnamese SaaS keywords without diacritics where helpful) in `manifest.json`.

## 2. Catalog Scope (32)

### Analytics & Dashboard (`analytics` — 6)
1. `layout-dashboard`
2. `bar-chart`
3. `pie-chart`
4. `trending-up`
5. `activity`
6. `gauge`

### Organization & HRM (`organization` — 7)
7. `users`
8. `user-plus`
9. `user-check`
10. `shield`
11. `shield-check`
12. `key`
13. `building`

### Commerce & Finance (`commerce` — 7)
14. `briefcase`
15. `wallet`
16. `credit-card`
17. `receipt`
18. `shopping-cart`
19. `tag`
20. `percent`

### Operations & Inventory (`operations` — 6)
21. `package`
22. `warehouse`
23. `truck`
24. `calendar`
25. `clock`
26. `clipboard-list`

### Data & Documents (`documents` — 6)
27. `file-text`
28. `file-spreadsheet`
29. `folder`
30. `database`
31. `filter`
32. `sliders`

## 3. Gallery UX Upgrades (inspired by reference review)

- **New Tier-1 Pack tab:** `SaaS` (`All (76)` · `Core UI (36)` · `SaaS (32)` · `Mystic (8)`).
- **Hover Quick-Copy button** on every icon tile (top-right corner) that copies SVG directly, flips to a green checkmark, and triggers a confirmation toast.
- **Clear (`×`) button** inside the search input when a query is active.

## 4. Acceptance Criteria (Definition of Done)

- [x] Spec 005 documented and linked from `SPEC.md`.
- [ ] All 32 SVG files created under `icons/24/outlined/<category>/<name>.svg`.
- [ ] `manifest.json` updated to `76` icons (`version: "0.2.0"`).
- [ ] `npm run validate` passes with 0 errors.
- [ ] `npm run build:preview` outputs updated `preview/` with `SaaS` tab, hover quick-copy, and search clear button.
- [ ] All 32 new icons synced as editable components in the Figma master file (`dUM1jhwDuAZalMMf1i0skx`).
- [ ] Deployed to Cloudflare Pages (`zelyro-icons`).
