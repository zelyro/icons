# Spec 010: File Formats & Office Suite Icon Catalog

- **Status:** Accepted
- **Target Version:** `v0.6.0`
- **Scope:** `10` new `24×24` outlined icons in **`office`** (`icons/24/outlined/office/<name>.svg`)
- **Domain Coverage:** Định dạng file văn phòng (`.DOC`, `.XLS`, `.PPT`, `.PDF`, `.CSV`, `.TXT`, `.ZIP`) và biểu tượng ứng dụng Office (`Word`, `Excel`, `PowerPoint`)
- **Design Benchmarks:** Tabler Icons (`file-type-*`), Phosphor Icons (`file-*`), Bootstrap Icons (`file-earmark-word` / `excel` / `ppt`)

## 1. Design & Naming Rules

All icons inherit [Spec 001](./001-icon-design-system.md) strictly:
- `24×24` canvas, `2px` safe padding, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Zero `<text>` elements — all extension glyphs (`DOC`, `XLS`, `PPT`, `PDF`, `CSV`, `TXT`, `ZIP`) and app emblems (`W`, `X`, `P`) are drawn as crisp geometric vector paths for consistent rendering across every OS and browser.
- Universal **`kebab-case`** names with bilingual search tags (English + accent-free Vietnamese) in `manifest.json`.

## 2. Catalog Scope (`office` — 10 new icons -> 152 total)

### Extension Badge Style (dog-eared sheet + vector label)
1. `file-doc` — File Word / `.doc` / `.docx` (`DOC`)
2. `file-xls` — File Excel / `.xls` / `.xlsx` (`XLS`)
3. `file-ppt` — File PowerPoint / `.ppt` / `.pptx` (`PPT`)
4. `file-pdf` — File PDF / `.pdf` (`PDF`)
5. `file-csv` — File dữ liệu bảng CSV / `.csv` (`CSV`)
6. `file-txt` — File văn bản thuần / `.txt` (`TXT`)
7. `file-zip` — File nén ZIP / `.zip` (`ZIP`)

### Office Emblem Style (full dog-eared sheet + bold letter mark)
8. `file-word` — Biểu tượng Word (`W`)
9. `file-excel` — Biểu tượng Excel (`X`)
10. `file-powerpoint` — Biểu tượng PowerPoint (`P`)

## 3. Acceptance Criteria (Definition of Done)

- [x] Spec 010 documented and linked from `SPEC.md`.
- [x] All 10 SVG files created under `icons/24/outlined/office/`.
- [x] `manifest.json` and `package.json` updated to `v0.6.0` (`152` icons).
- [x] `npm run validate`, `npm run build:preview`, and `npm run build` pass with 0 errors.
- [ ] Synced to Figma master file (`dUM1jhwDuAZalMMf1i0skx`).
- [ ] Deployed to Cloudflare Pages (`zelyro-icons`) and tagged `v0.6.0` for npm OIDC publish (only when explicitly requested).
