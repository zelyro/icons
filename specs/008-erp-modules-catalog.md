# Spec 008: ERP Modules Icon Catalog Expansion

- **Status:** Accepted
- **Target Version:** `v0.4.0`
- **Scope:** `24` new `24×24` outlined icons across the existing `5` SaaS categories (`analytics`, `organization`, `commerce`, `operations`, `documents`)
- **Domain Coverage:** HRM / Nhân sự, Admin & RBAC / Quản trị, Purchasing / Mua hàng, Sales & CRM / Bán hàng, Accounting & Finance / Kế toán, Inventory & Warehouse / Kho vận

## 1. Design & Naming Rules

All icons inherit [Spec 001](./001-icon-design-system.md) strictly:
- `24×24` canvas, `2px` safe padding, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Reuses `network` (`ai`), `mail` (`communication`), `message-square` (`communication`), and `terminal` (`devtools`) introduced in [Spec 007](./007-tech-media-ai-catalog.md) to avoid duplicates.
- Bilingual search tags (English + accent-free Vietnamese keywords) in `manifest.json`.

## 2. Catalog Scope (24 new icons -> 124 total)

### Analytics & Sales Pipeline (`analytics` — +3 -> 9)
1. `target`
2. `kanban`
3. `line-chart`

### Organization, HRM & Admin (`organization` — +6 -> 13)
4. `user-minus`
5. `user-cog`
6. `id-card`
7. `award`
8. `graduation-cap`
9. `badge-check`

### Commerce, Purchasing, Sales & Accounting (`commerce` — +7 -> 14)
10. `shopping-bag`
11. `store`
12. `handshake`
13. `banknote`
14. `calculator`
15. `landmark`
16. `coins`

### Operations & Warehouse (`operations` — +6 -> 12)
17. `package-plus`
18. `package-check`
19. `arrow-left-right`
20. `barcode`
21. `qr-code`
22. `repeat`

### Documents & Audit (`documents` — +2 -> 8)
23. `file-check`
24. `history`

## 3. Acceptance Criteria (Definition of Done)

- [x] Spec 008 documented and linked from `SPEC.md`.
- [x] All 24 unique SVG files created under `icons/24/outlined/<category>/<name>.svg`.
- [x] `manifest.json` and `package.json` updated to `v0.4.0` (`124` icons).
- [x] `npm run validate`, `npm run build:preview`, and `npm run build` pass with 0 errors.
- [x] Synced to Figma master file (`dUM1jhwDuAZalMMf1i0skx`).
- [ ] Pushed to `origin main` and deployed to Cloudflare Pages (`zelyro-icons`).
