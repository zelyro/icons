# AGENTS.md — `@zelyro/icons`

Operational guide for AI agents working in `zelyro/icons`. Follow these instructions end-to-end so the user does not have to run manual steps that tools/MCPs can perform directly.

## Project Overview

- **Repo:** `https://github.com/zelyro/icons` (branch: `main`)
- **Live Gallery:** `https://zelyro-icons.pages.dev` (Cloudflare Pages Direct Upload, project `zelyro-icons`)
- **Figma Master File:** `https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx` (`fileKey: dUM1jhwDuAZalMMf1i0skx`)
- **Stitch Design Project:** `16386029119867329188`
- **Methodology:** Spec-driven development (SDD) — see [`SPEC.md`](./SPEC.md) and `specs/`

## Clone & Local Setup

1. **Prerequisites:**
   - **Git** and **Node.js** (CI uses Node 24; Node 20+ works locally).
   - No runtime/dev dependencies are required (`package.json` only lists optional peer `react >=16.8.0`).
   - **Python 3** (optional, only for **Graphify** knowledge graph tooling).
2. **Clone the repository:**
   ```powershell
   git clone https://github.com/zelyro/icons.git
   cd icons
   ```
3. **Verify the local setup:**
   ```powershell
   npm run validate       # Validate all SVGs and manifest.json (0 errors)
   npm run build:preview  # Rebuild preview/index.html, app.js, icons.json
   npm run build          # Optional: build distributable package under dist/
   ```
4. **Graphify setup (optional, AST knowledge graph — no API key required):**
   ```powershell
   # Install CLI (prefer uv if available, otherwise pip)
   uv tool install graphifyy    # or: pip install graphifyy

   # Install AI assistant rules/workflows + skill for this workspace
   graphify antigravity install

   # Install git hooks in icons/ so graph updates automatically on commit/checkout/merge
   graphify hook install

   # Build the initial knowledge graph (outputs to graphify-out/, gitignored)
   graphify update .
   ```
   > Optional: only set `GEMINI_API_KEY` or `GOOGLE_API_KEY` if you want LLM-based semantic extraction for docs/images/PDFs.

## Standard Workflow (End-to-End)

1. **Spec first:** Document any new icon batch, visual rule, or UX feature in `specs/` and update `SPEC.md` before changing icons or scripts.
2. **Icon generation & rules:**
   - Canvas: `24×24` outlined SVGs (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
   - Naming: `kebab-case` filenames, PascalCase React names.
   - Include bilingual search tags (English + accent-free Vietnamese) in `manifest.json` where helpful.
3. **Validate & build preview:**
   ```powershell
   npm run validate       # node scripts/validate-icons.mjs (must pass with 0 errors)
   npm run build:preview  # node scripts/build-preview.mjs (outputs preview/index.html, app.js, icons.json)
   ```
4. **Sync Figma Master File** (when adding/updating icons):
   - Use the `figma_figma` MCP (`create_session` + `use_figma`) to keep `dUM1jhwDuAZalMMf1i0skx` in sync with `icons/` and `manifest.json`.
   - Load the `figma-use` skill before calling `use_figma`.
   - Set `fills = []` on wrapper auto-layout frames (they default to white), and verify visually with `get_screenshot`.
5. **Commit & push to GitHub:**
   - Stage updated specs, SVGs, `manifest.json`, scripts, `preview/`, and docs.
   - Commit using Conventional Commits (e.g., `feat: add ...`) and push to `origin main`.
6. **Deploy to Cloudflare Pages directly via MCP (do NOT stop at `wrangler login`):**
   - `zelyro-icons` is a **Direct Upload** Pages project (no Git auto-deploy, no GitHub Actions workflow — `.github/workflows/deploy-pages.yml` was intentionally removed).
   - Local `npx wrangler` is typically not logged in. **Always deploy directly using `cloudflare_cloudflare/execute`** when the MCP is available and authenticated (fall back to asking the user to run `npx wrangler pages deploy preview --project-name=zelyro-icons` only if the Cloudflare MCP is unavailable or unauthenticated).

## Cloudflare Pages Direct Upload Recipe (via `cloudflare_cloudflare` MCP)

1. Verify auth & resolve `accountId` via `cloudflare_cloudflare/whoami` or `GET /accounts`.
2. Read the exact current contents of:
   - `preview/index.html` (`text/html; charset=utf-8`)
   - `preview/app.js` (`application/javascript; charset=utf-8`)
   - `preview/icons.json` (`application/json; charset=utf-8`)
   - `preview/_headers` and `preview/_redirects` (`text/plain`)
3. Inside `cloudflare_cloudflare/execute`:
   - Pass the raw UTF-8 strings using `String.raw` (only when the file contains no backticks or `${`) — **never hand-type base64**.
   - Encode with `new TextEncoder().encode(...)`, compute each 32-hex SHA-256 key via `crypto.subtle.digest("SHA-256", bytes)`, and base64-encode bytes in chunks (`0x8000`) to avoid stack overflow.
   - Note: `execute` blocks `fetch()` to external URLs, so file content must be passed in the script body.
   - Always ensure changed files produce a new hash key (Cloudflare Pages skips overwriting existing content-addressed hash keys).
4. Execute the upload sequence:
   - `GET /accounts/${accountId}/pages/projects/zelyro-icons/upload-token` -> `jwt`
   - `POST /pages/assets/upload` with `Authorization: Bearer ${jwt}` and payload `[{ key, value, metadata: { contentType }, base64: true }]`
   - `POST /pages/assets/upsert-hashes` with `Authorization: Bearer ${jwt}` and `{ hashes }`
   - `POST /accounts/${accountId}/pages/projects/zelyro-icons/deployments` with `FormData`: `manifest` (JSON map `path -> key`), `branch: "main"`, `commit_message`, `_headers`, `_redirects`.
5. **Verify the live site after deploying:**
   - Check HTTP `200` for `https://zelyro-icons.pages.dev/`, `/app.js`, and `/icons.json`.
   - Run `node --check` on the downloaded live `app.js`.
   - Parse the downloaded live `icons.json` and confirm the total icon count and pack breakdown match `manifest.json`.
   - Report the production URL, deployment URL, deployment ID, and verified counts.

## When to Publish to npm (Release Policy)

Follow [Spec 006](./specs/006-npm-auto-publish.md). Use **GitHub Actions Trusted Publishing (OIDC)** (`publish.yml` with `--provenance`) — do **not** create or commit long-lived `NPM_TOKEN` secrets.

### Do NOT publish to npm when:
- Pushing regular changes to `main` (docs, `AGENTS.md`, `README.md`, `specs/`).
- Only tweaking the preview gallery UI/CSS (`preview/`, `scripts/build-preview.mjs`).
- Adding draft/WIP icons or before the user explicitly asks to release a version.

### Publish to npm ONLY when ALL of the following are true:
1. The user explicitly requests a release/publish (e.g., *"release v0.3.0"* or *"publish npm"*).
2. All relevant specs under `specs/` are `Accepted`.
3. `npm run validate` passes with **0 errors**, and `package.json` + `manifest.json` versions match the target SemVer:
   - `patch` (`0.2.x`): path refinements, stroke tweaks, tag/metadata fixes.
   - `minor` (`0.x.0`): new icons, new pack/category, non-breaking API additions.
   - `major` (`x.0.0`): breaking renames/removals or API changes.
4. The first-time manual bootstrap (`npm publish --access public`) and Trusted Publisher binding (`zelyro/icons` → `publish.yml`) have already been completed on `npmjs.com`.
5. Cut and push the matching tag (`git tag vX.Y.Z && git push origin vX.Y.Z`) to trigger `.github/workflows/publish.yml`.
6. After publish, verify with `npm view @zelyro/icons version` and confirm the GitHub Actions run is green.

## Conventions & Safety

- Keep `preview/` split into `index.html`, `app.js`, and `icons.json` (do not inline everything into a single HTML file).
- Do not commit secrets, API tokens, or personal credentials to the repository.
- Communicate with the user in Vietnamese unless they switch language.
