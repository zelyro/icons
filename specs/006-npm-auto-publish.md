# Spec 006 — Automated npm Publishing (Trusted Publishing / OIDC)

**Status:** Proposed (ready to implement after package build step is added)
**Package:** `@zelyro/icons`
**Registry:** `https://www.npmjs.com/package/@zelyro/icons`
**Repository:** `https://github.com/zelyro/icons`

---

## 1. Objective

Automate publishing `@zelyro/icons` to npm from GitHub Actions using **npm Trusted Publishing (OIDC)** with `--provenance`:

- Zero long-lived `NPM_TOKEN` secrets stored in GitHub.
- Compliant with npm's 2FA enforcement (including restrictions on tokens that bypass 2FA starting Jan 2027).
- Verified build provenance badge linked directly to `zelyro/icons` commits and workflow runs.

## 2. When to Publish (Triggers & Conditions)

### MUST NOT publish on:
- Normal commits or pushes to `main`.
- Documentation changes (`README.md`, `AGENTS.md`, `specs/`).
- Preview gallery-only UI/CSS changes (`preview/`, `scripts/build-preview.mjs`).
- Unvalidated or work-in-progress icons.

### MUST publish ONLY when ALL conditions hold:
1. Relevant spec(s) under `specs/` are marked `Accepted`.
2. `npm run validate` passes with **0 errors**.
3. `npm run build:preview` and package build succeed cleanly.
4. `package.json` version and `manifest.json` version match the intended release version (`X.Y.Z`).
5. A maintainer or agent explicitly cuts a SemVer Git tag matching **`vX.Y.Z`** (e.g., `v0.3.0`) and pushes it to `origin`.

## 3. Semantic Versioning (SemVer) Policy

| Bump | Example | When to Use |
| :--- | :--- | :--- |
| **`patch`** (`0.2.x`) | `v0.2.1` | SVG path refinements, stroke tweaks, metadata/search tag fixes, minor build fixes |
| **`minor`** (`0.x.0`) | `v0.3.0` | New icons, new icon pack/category, new props or non-breaking API additions |
| **`major`** (`x.0.0`) | `v1.0.0` | Removing or renaming exported icons, breaking API/type/export changes |

## 4. Workflow Specification (`.github/workflows/publish.yml`)

- **Trigger:** `on.push.tags: ['v*']`
- **Permissions:**
  - `contents: read`
  - `id-token: write` *(required for npm OIDC Trusted Publishing & provenance)*
- **Steps:**
  1. Checkout repository (`actions/checkout`).
  2. Setup Node.js LTS (`actions/setup-node` with `registry-url: 'https://registry.npmjs.org'`).
  3. Verify tag matches `package.json` and `manifest.json` version.
  4. Run `npm run validate` (must pass with 0 errors).
  5. Run package build (SVG + ESM/CJS/TypeScript exports — defined in Spec 002).
  6. Run `npm publish --provenance --access public`.
- **No `NODE_AUTH_TOKEN` / `NPM_TOKEN` secret** is needed once Trusted Publishing is linked.

## 5. One-Time Bootstrap Checklist

Because npm requires a package to exist before configuring a Trusted Publisher:

1. Ensure `package.json` includes `files`, `exports`, `types`, and a package build script.
2. Run a **one-time manual publish** from a logged-in machine with 2FA/passkey:
   ```powershell
   npm login
   npm publish --access public
   ```
3. On `npmjs.com/package/@zelyro/icons` → **Settings** → **Trusted Publisher**, select **GitHub Actions**:
   - **Organization / User:** `zelyro`
   - **Repository:** `icons`
   - **Workflow filename:** `publish.yml`
4. Commit `.github/workflows/publish.yml` to `main`. All subsequent `v*` tag pushes publish automatically.

## 6. Post-Publish Verification & Rollback

- Verify package metadata via `npm view @zelyro/icons version`.
- Confirm the GitHub Actions run succeeded and the provenance badge appears on npmjs.com.
- Never force-unpublish released versions; if a release is broken, deprecate it (`npm deprecate @zelyro/icons@X.Y.Z "<reason>"`) and ship a `patch` fix.
