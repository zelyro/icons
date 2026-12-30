# Spec 011: Technical & Media File Formats Catalog

- **Status:** Accepted
- **Target Version:** `v0.7.0`
- **Scope:** `7` new `24×24` outlined icons in **`office`** (`icons/24/outlined/office/<name>.svg`)
- **Domain Coverage:** Định dạng file kỹ thuật & media (`JSON`, `XML`, `SQL`, `MD`, `SVG`, `PNG`, `JPG`)

## 1. Design & Naming Rules

All icons inherit [Spec 001](./001-icon-design-system.md) and [Spec 010](./010-file-formats-catalog.md):
- `24×24` canvas, `2px` safe padding, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Zero `<text>` elements — all glyphs are pure geometric vector paths.
- Universal **`kebab-case`** names with bilingual search tags (English + accent-free Vietnamese) in `manifest.json`.

## 2. Catalog Scope (`office` — 7 new icons -> 159 total)

1. `file-json` — File dữ liệu JSON (`{}`)
2. `file-xml` — File dữ liệu XML (`XML`)
3. `file-sql` — File truy vấn / cơ sở dữ liệu SQL (`SQL`)
4. `file-md` — File Markdown (`MD`)
5. `file-svg` — File vector SVG (`SVG`)
6. `file-png` — File ảnh PNG (`PNG`)
7. `file-jpg` — File ảnh JPG / JPEG (`JPG`)

## 3. Acceptance Criteria (Definition of Done)

- [x] Spec 011 documented and linked from `SPEC.md`.
- [x] All 7 SVG files created under `icons/24/outlined/office/`.
- [x] `manifest.json` and `package.json` updated to `v0.7.0` (`159` icons).
- [x] `npm run validate`, `npm run build:preview`, and `npm run build` pass with 0 errors.
- [ ] Synced to Figma master file (`dUM1jhwDuAZalMMf1i0skx`).
- [ ] Deployed to Cloudflare Pages (`zelyro-icons`) and tagged `v0.7.0` for npm OIDC publish (when requested).
