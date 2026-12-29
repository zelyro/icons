# Spec 007 — Media, Communication, DevTools & AI Icon Catalog (`v0.3.0`)

**Status:** Accepted
**Target Version:** `v0.3.0` (76 → **100** `24×24` outlined icons)
**New Pack:** `studio` (or split under tab **`Tech & Media`**)

---

## 1. Objective

Expand `@zelyro/icons` to a milestone **100 clean `24×24` outlined icons** by adding 24 high-frequency icons across 4 modern product categories:

| Category | Count | Icons |
| :--- | :---: | :--- |
| **`media`** | 6 | `play`, `pause`, `volume-2`, `image`, `video`, `music` |
| **`communication`** | 6 | `mail`, `message-square`, `phone`, `send`, `share-2`, `globe` |
| **`devtools`** | 6 | `code`, `terminal`, `git-branch`, `bug`, `cpu`, `zap` |
| **`ai`** | 6 | `bot`, `brain`, `wand-2`, `message-circle-code`, `scan`, `network` |

## 2. Design & Metadata Rules

- Follows [`Spec 001`](./001-icon-design-system.md): `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Zero hardcoded colors, zero forbidden tags.
- `kebab-case` SVG filenames under `icons/24/outlined/<category>/<name>.svg`.
- Bilingual search tags (English + accent-free Vietnamese) in `manifest.json`.

## 3. Gallery & Build Updates

- Add Tier-1 pack tab **`Tech (24)`** alongside `All (100)`, `Core UI (36)`, `SaaS (32)`, `Mystic (8)`.
- Keep existing desktop inner-only scroll layout, hover quick-copy SVG, and search clear button.
- Update `manifest.json` & `package.json` version to **`0.3.0`**, rebuild `preview/` and `dist/`.
- Deploy updated gallery directly to Cloudflare Pages (`zelyro-icons.pages.dev`) via MCP.

## 4. Next Planned Milestones (Following `v0.3.0`)

- **Spec 008:** `24 · Filled` & `24 · Twotone` style variants
- **Spec 009:** `20 · Mini` & `16 · Micro` optical size variants
