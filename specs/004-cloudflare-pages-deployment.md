# Spec 004: Cloudflare Pages Deployment

- **Status:** Accepted
- **Applies to:** Hosting the Zelyro Icons gallery / preview site on Cloudflare Pages

## 1. Deployment Target

- **Platform:** Cloudflare Pages
- **Project name:** `zelyro-icons`
- **Production branch:** `main`
- **Build output directory:** `preview`
- **Build command:** *(none required for static preview; switch to `npm run build:site` once `apps/docs` or generated gallery is added)*

## 2. Configuration Files

| File | Purpose |
| :--- | :--- |
| `wrangler.jsonc` | Cloudflare Pages CLI / Wrangler configuration (`pages_build_output_dir: "./preview"`) |
| `preview/_headers` | Security headers and cache rules for static assets & SVGs |
| `preview/_redirects` | Clean routing rules (SPA fallback ready) |
| `preview/index.html` | Deployable gallery entry point |
| `.github/workflows/deploy-pages.yml` | Optional CI/CD deploy workflow via Wrangler |

## 3. Two Supported Deploy Modes

1. **Cloudflare Dashboard Git Integration (Recommended — zero secrets):**
   - Connect repo `zelyro/icons` in Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: *(leave empty)*
   - Build output directory: `preview`
2. **Manual CLI / GitHub Actions:**
   - Local: `npx wrangler pages deploy preview --project-name=zelyro-icons`
   - CI: Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to GitHub repo secrets.
