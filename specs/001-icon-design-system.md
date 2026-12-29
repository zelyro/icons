# Spec 001: Icon Design System

- **Status:** Draft (updated with Lucide, Ant Design Icons & Heroicons references)
- **Applies to:** All SVG source files in `icons/`

## 0. Industry Benchmarks

Zelyro Icons blends the strengths of three proven ecosystems:

- **From [Lucide Icons](https://lucide.dev/):**
  - Clean `24×24` stroke geometry with `2px` safe padding and uniform optical weight.
  - Lightweight, tree-shakeable SVG-first components with `size`, `strokeWidth`, and `absoluteStrokeWidth`.
  - Accessible defaults (`aria-hidden="true"` when no label is provided).
- **From [Ant Design Icons](https://ant.design/components/icon):**
  - Structured multi-theme roadmap: **`outlined`**, **`filled`**, and **`twotone`** (dual-color support via `twoToneColor`).
  - Convenient built-in utility props: `spin` and `rotate`.
  - Clear semantic category grouping (`navigation`, `actions`, `interface`, `status`, `theme`).
- **From [Heroicons](https://heroicons.com/):**
  - Dedicated optical sizing roadmap (`24` standard → optional `20` mini / `16` micro simplified silhouettes).
  - Clean sub-path exports (e.g., `@zelyro/icons/24/outlined`) and Tailwind-friendly `className` + `currentColor` ergonomics (`size-5`, `text-*`).
  - Developer-first gallery UX with instant keyword search and one-click **Copy SVG** / **Copy JSX**.

## 1. Canvas & Grid

- **Artboard size:** `24px × 24px`
- **ViewBox:** `viewBox="0 0 24 24"` (fixed, integer dimensions)
- **Live area:** `20px × 20px` (minimum `2px` padding on all sides)
- **Optical overflow:** Allowed up to `0.5px` into padding for sharp diagonal tips or circles to preserve visual balance (Lucide convention).

### Optical Keylines

To keep perceived weight uniform across shapes:

| Shape | Target Size inside `24×24` |
| :--- | :--- |
| Square | `18 × 18` (`x: 3..21, y: 3..21`) |
| Circle | `20 × 20` diameter (`r: 10`, centered at `12, 12`) |
| Vertical rectangle | `14 × 20` (`x: 5..19, y: 2..22`) |
| Horizontal rectangle | `20 × 14` (`x: 2..22, y: 5..19`) |

## 2. Stroke & Geometry Rules (`outlined`)

| Property | Required Value |
| :--- | :--- |
| `fill` | `"none"` |
| `stroke` | `"currentColor"` |
| `stroke-width` | `"1.75"` *(configurable via prop at runtime)* |
| `stroke-linecap` | `"round"` |
| `stroke-linejoin` | `"round"` |

- Prefer clean geometric primitives (`<path>`, `<circle>`, `<rect>`, `<line>`, `<polyline>`).
- Keep path coordinates concise (at most 2 decimal places).
- Outer rectangular corner radius: `rx="2"` (smaller inner shapes: `rx="1"`).
- Minimum gap between two separate strokes: `2px` (ensures legibility at `16px`).

## 3. Theme & Optical Size Roadmap (Ant Design + Heroicons-inspired)

| Theme | Size | Target Version | Description |
| :--- | :--- | :--- | :--- |
| **`outlined`** | `24×24` | `v0.1.0` | Primary single-weight stroke style (Lucide precision) |
| **`twotone`** | `24×24` | `v0.2.0` | Primary stroke layer + secondary fill layer (`opacity="0.18"` or `twoToneColor`) |
| **`filled`** | `24×24` | `v0.3.0` | Solid geometric silhouettes for active/compact UI states |
| **`mini` / `micro`** | `20×20` / `16×16` | `v0.4.0` | Simplified optical variants for tight buttons, badges, and dense tables (Heroicons pattern) |

Folder convention scales cleanly per size & theme: `icons/<size>/<theme>/<category>/<name>.svg` (starting with `icons/24/outlined/...`).

## 4. Naming Convention

- Use lowercase **`kebab-case`** only: `/^[a-z0-9]+(-[a-z0-9]+)*$/`.
- Names describe the **visual object or universal action**, not a single app feature (e.g., `trash`, not `delete-user`).
- Directional modifiers go at the end: `arrow-left`, `arrow-right`, `chevron-up`, `chevron-down`.
- State modifiers go at the end: `eye`, `eye-off`, `bell`, `bell-off`.
- No redundant prefixes or suffixes (`home`, not `icon-home` or `home-outlined`).

## 5. SVG Source Hygiene Rules

Every source SVG **MUST**:
- Have a single root `<svg>` element with `xmlns="http://www.w3.org/2000/svg"` and `viewBox="0 0 24 24"`.
- Contain **no** hardcoded hex/rgb colors (only `currentColor` or `none`).
- Contain **no** `<style>`, `<script>`, `<image>`, `<foreignObject>`, `<filter>`, or embedded fonts.
- Contain **no** editor metadata (`id` bloat, `data-*` attributes, Figma/Illustrator comments).
- Remain crisp and recognizable at **`16px`**, **`20px`**, and **`24px`**.
