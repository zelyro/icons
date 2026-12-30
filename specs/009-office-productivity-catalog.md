# Spec 009: Office & Productivity Icon Catalog

- **Status:** Accepted
- **Target Version:** `v0.5.0`
- **Scope:** `18` new `24×24` outlined icons in new category & pack **`office`** (`icons/24/outlined/office/<name>.svg`)
- **Domain Coverage:** Văn phòng, soạn thảo, văn thư, trình chiếu, bảng biểu, in ấn, ký số, lưu trữ hồ sơ

## 1. Design & Naming Rules

All icons inherit [Spec 001](./001-icon-design-system.md) strictly:
- `24×24` canvas, `2px` safe padding, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Universal **`kebab-case`** names with bilingual search tags (English + accent-free Vietnamese) in `manifest.json`.

## 2. Catalog Scope (`office` — 18 icons -> 142 total)

1. `printer` — In ấn / Máy in
2. `paperclip` — Đính kèm / Kẹp giấy
3. `pin` — Ghim tài liệu / Pin
4. `bookmark` — Đánh dấu / Dấu trang
5. `notebook` — Sổ tay / Ghi chép
6. `book-open` — Tài liệu hướng dẫn / Sách / Wiki
7. `presentation` — Trình chiếu / Slide
8. `table` — Bảng biểu / Grid
9. `file-archive` — File nén / ZIP / RAR
10. `file-signature` — Ký số / Văn bản ký tên
11. `stamp` — Đóng dấu / Phê duyệt / Công văn
12. `scissors` — Cắt / Chỉnh sửa
13. `link` — Liên kết / Chèn URL
14. `align-left` — Căn lề / Soạn thảo
15. `list-todo` — Công việc cần làm / Checklist
16. `inbox` — Hộp thư đến / Văn thư đến
17. `archive` — Lưu trữ / Hồ sơ lưu
18. `folder-plus` — Tạo thư mục mới

## 3. Acceptance Criteria (Definition of Done)

- [x] Spec 009 documented and linked from `SPEC.md`.
- [x] All 18 SVG files created under `icons/24/outlined/office/`.
- [x] `office` pack wired in `scripts/build.mjs` and `scripts/build-preview.mjs` (`Office` tab).
- [x] `manifest.json` and `package.json` updated to `v0.5.0` (`142` icons).
- [x] `npm run validate`, `npm run build:preview`, and `npm run build` pass with 0 errors.
- [ ] Synced to Figma master file (`dUM1jhwDuAZalMMf1i0skx`).
- [ ] Deployed to Cloudflare Pages (`zelyro-icons`) and tagged `v0.5.0` for npm OIDC publish.
