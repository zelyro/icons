import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));

const items = manifest.icons.map((meta) => {
  const svgPath = path.join(ROOT, 'icons', String(meta.size), meta.theme, meta.category, `${meta.name}.svg`);
  const svg = fs.readFileSync(svgPath, 'utf8').trim();
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').trim();
  const pascal = meta.name
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');
  const SAAS_CATS = new Set(['analytics', 'organization', 'commerce', 'operations', 'documents']);
  const TECH_CATS = new Set(['media', 'communication', 'devtools', 'ai']);
  const pack = meta.category === 'mystic' ? 'mystic' : meta.category === 'office' ? 'office' : SAAS_CATS.has(meta.category) ? 'saas' : TECH_CATS.has(meta.category) ? 'tech' : 'core';
  return { ...meta, pack, pascal, inner };
});

const outDir = path.join(ROOT, 'preview');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icons.json'), JSON.stringify(items), 'utf8');

const brandMarkInner = `<defs>
    <linearGradient id="z-bg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E1F36" />
      <stop offset="100%" stop-color="#0E0E16" />
    </linearGradient>
    <linearGradient id="z-border" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4CD7F6" stop-opacity="0.72" />
      <stop offset="50%" stop-color="#6063EE" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#A078FF" stop-opacity="0.72" />
    </linearGradient>
    <linearGradient id="z-diag" x1="22" y1="9.5" x2="10" y2="22.5" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4CD7F6" />
      <stop offset="50%" stop-color="#7073FF" />
      <stop offset="100%" stop-color="#A078FF" />
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="30" height="30" rx="8.5" fill="url(#z-bg)" stroke="url(#z-border)" stroke-width="1.5" />
  <rect x="8.5" y="8.25" width="15" height="3.25" rx="1.625" fill="#4CD7F6" />
  <rect x="8.5" y="20.5" width="15" height="3.25" rx="1.625" fill="#A078FF" />
  <path d="M21.85 9.85 10.15 22.15" stroke="url(#z-diag)" stroke-width="3.25" stroke-linecap="round" />`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">\n  ${brandMarkInner}\n</svg>\n`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 32 32" fill="none">\n  ${brandMarkInner}\n</svg>\n`;
fs.writeFileSync(path.join(outDir, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(outDir, 'logo.svg'), logoSvg, 'utf8');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Zelyro Icons — @zelyro/icons v${manifest.version}</title>
  <meta name="description" content="Minimal, consistent, and accessible 24×24 outlined SVG icons by Zelyro." />
  <meta name="theme-color" content="#13131b" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      color-scheme: dark;
      --bg: #13131b;
      --surface-lowest: #0d0d15;
      --surface-low: #1b1b23;
      --surface: #1f1f27;
      --surface-high: #292932;
      --surface-highest: #34343d;
      --border: #2c2c38;
      --border-strong: #464554;
      --text: #e4e1ed;
      --text-secondary: #c7c4d7;
      --text-muted: #908fa0;
      --primary: #c0c1ff;
      --primary-solid: #6063ee;
      --primary-soft: rgba(128, 131, 255, 0.14);
      --secondary: #4cd7f6;
      --secondary-soft: rgba(76, 215, 246, 0.12);
      --tertiary: #d0bcff;
      --tertiary-soft: rgba(160, 120, 255, 0.14);
      --nav-bg: rgba(19, 19, 27, 0.86);
      --grid-line: rgba(199, 196, 215, 0.08);
      --shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    [data-theme="light"] {
      color-scheme: light;
      --bg: #fcf8ff;
      --surface-lowest: #ffffff;
      --surface-low: #f5f2fe;
      --surface: #efecf8;
      --surface-high: #e9e6f3;
      --surface-highest: #e4e1ed;
      --border: #dcd8ea;
      --border-strong: #c7c4d7;
      --text: #1b1b23;
      --text-secondary: #464554;
      --text-muted: #767586;
      --primary: #4648d4;
      --primary-solid: #4648d4;
      --primary-soft: rgba(70, 72, 212, 0.1);
      --secondary: #00687a;
      --secondary-soft: rgba(0, 104, 122, 0.09);
      --tertiary: #6b38d4;
      --tertiary-soft: rgba(107, 56, 212, 0.1);
      --nav-bg: rgba(252, 248, 255, 0.88);
      --grid-line: rgba(27, 27, 35, 0.07);
      --shadow: 0 20px 50px rgba(27, 27, 35, 0.16);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { background: var(--bg); color: var(--text); }
    body {
      font-family: "Hanken Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
      transition: background 140ms ease-out, color 140ms ease-out;
    }
    .mono { font-family: "DM Mono", monospace; font-variant-numeric: tabular-nums; }
    .num { font-variant-numeric: tabular-nums; }
    :where(button, a, input):focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }

    /* Subtle Scrollbars */
    .sidebar::-webkit-scrollbar,
    .grid::-webkit-scrollbar,
    .inspector::-webkit-scrollbar { width: 6px; height: 6px; }
    .sidebar::-webkit-scrollbar-track,
    .grid::-webkit-scrollbar-track,
    .inspector::-webkit-scrollbar-track { background: transparent; }
    .sidebar::-webkit-scrollbar-thumb,
    .grid::-webkit-scrollbar-thumb,
    .inspector::-webkit-scrollbar-thumb { background: var(--border); border-radius: 999px; }
    .sidebar::-webkit-scrollbar-thumb:hover,
    .grid::-webkit-scrollbar-thumb:hover,
    .inspector::-webkit-scrollbar-thumb:hover { background: var(--border-strong); }

    /* Topbar */
    .topbar {
      flex-shrink: 0;
      position: sticky;
      top: 0;
      z-index: 30;
      height: 58px;
      background: var(--nav-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      gap: 12px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text);
      text-decoration: none;
      font-family: "DM Sans", sans-serif;
      font-weight: 700;
      font-size: 16px;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    .brand-sep { color: var(--text-muted); font-weight: 500; }
    .ver {
      font-size: 11px;
      font-weight: 500;
      color: var(--tertiary);
      background: var(--tertiary-soft);
      border: 1px solid rgba(160, 120, 255, 0.28);
      padding: 2px 7px;
      border-radius: 999px;
    }
    .nav-right { display: flex; align-items: center; gap: 6px; }
    .nav-link {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
      text-decoration: none;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 120ms ease-out, color 120ms ease-out;
    }
    .nav-link:hover { background: var(--surface-high); color: var(--text); }
    .icon-btn {
      width: 34px;
      height: 34px;
      padding: 0;
      justify-content: center;
      border-color: var(--border);
      background: var(--surface-low);
    }
    .mobile-only { display: none; }

    /* Primary 3-column Dense Dev Tool Shell (Desktop 1440px) */
    .shell {
      flex: 1;
      display: grid;
      grid-template-columns: 268px minmax(0, 1fr) 336px;
      height: calc(100vh - 58px);
      min-height: 0;
      overflow: hidden;
    }

    /* Left Sidebar */
    .sidebar {
      border-right: 1px solid var(--border);
      background: var(--surface-lowest);
      padding: 14px 14px 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      height: 100%;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--border) transparent;
    }
    .sec-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .cats-section {
      padding-top: 14px;
      border-top: 1px solid var(--border);
    }
    .sec-title {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
    .reset-btn {
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-muted);
      background: none;
      border: none;
      cursor: pointer;
    }
    .reset-btn:hover { color: var(--primary); }

    .cat-list { display: flex; flex-direction: column; gap: 2px; }
    .cat-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5.5px 10px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-secondary);
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      transition: all 110ms ease-out;
    }
    .cat-btn:hover { background: var(--surface-low); color: var(--text); }
    .cat-btn.active {
      background: var(--primary-soft);
      border-color: rgba(128, 131, 255, 0.28);
      color: var(--primary);
      font-weight: 600;
    }
    .cat-count { font-size: 11px; opacity: 0.72; }

    .customizer {
      background: var(--surface-low);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ctrl-label {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 5px;
    }
    .ctrl-val { color: var(--secondary); font-size: 11.5px; }
    input[type="range"] {
      width: 100%;
      accent-color: var(--primary-solid);
      cursor: pointer;
    }
    .swatches { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; }
    .swatch {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      border-radius: 999px;
      border: 1.5px solid transparent;
      cursor: pointer;
    }
    .swatch.active { box-shadow: 0 0 0 2px var(--surface-low), 0 0 0 3.5px var(--primary); }
    .swatch-default { background: conic-gradient(var(--text) 0 50%, var(--text-muted) 50% 100%); border: 1.5px solid var(--border-strong); }
    .color-picker {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      border-radius: 999px;
      border: 1.5px solid var(--border-strong);
      padding: 0;
      background: none;
      cursor: pointer;
      overflow: hidden;
      -webkit-appearance: none;
      appearance: none;
    }
    .color-picker::-webkit-color-swatch-wrapper { padding: 0; }
    .color-picker::-webkit-color-swatch { border: none; border-radius: 999px; }
    .color-picker::-moz-color-swatch { border: none; border-radius: 999px; }
    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      color: var(--text-secondary);
      cursor: pointer;
    }
    .toggle-row input { accent-color: var(--secondary); cursor: pointer; }

    /* Center Workspace */
    .workspace {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      height: 100%;
      overflow: hidden;
      padding: 18px 22px 0;
      gap: 14px;
    }

    /* Tier 1: Icon Set / Pack Tabs */
    .pack-tabs {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 4px;
      border-bottom: 1px solid var(--border);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .pack-tabs::-webkit-scrollbar { display: none; }
    .pack-tab {
      position: relative;
      background: none;
      border: none;
      color: var(--text-muted);
      font-family: "DM Sans", sans-serif;
      font-size: 13.5px;
      font-weight: 600;
      padding: 10px 14px 12px;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: color 120ms ease-out;
    }
    .pack-tab:hover { color: var(--text); }
    .pack-tab.active { color: var(--primary); }
    .pack-tab.active::after {
      content: "";
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: -1px;
      height: 2px;
      border-radius: 2px;
      background: var(--primary);
    }
    .pill-count {
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--surface);
      color: var(--text-secondary);
    }
    .pack-tab.active .pill-count {
      background: var(--primary-soft);
      color: var(--primary);
    }

    /* Search + Tier 2 Style Tabs Toolbar */
    .toolbar {
      flex-shrink: 0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }
    .search-wrap { position: relative; flex: 1 1 260px; }
    .search-icon {
      position: absolute;
      left: 13px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
      display: flex;
    }
    .search-input {
      width: 100%;
      height: 40px;
      background: var(--surface-lowest);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 0 64px 0 38px;
      font-size: 13.5px;
      font-family: inherit;
      outline: none;
      transition: border-color 120ms ease-out, box-shadow 120ms ease-out;
    }
    .search-input::placeholder { color: var(--text-muted); }
    .search-input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-soft); }
    .search-clear {
      position: absolute;
      right: 54px;
      top: 50%;
      transform: translateY(-50%);
      width: 22px;
      height: 22px;
      border-radius: 999px;
      border: none;
      background: var(--surface-high);
      color: var(--text-secondary);
      display: none;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .search-clear:hover { color: var(--text); background: var(--border-strong); }
    .search-clear.visible { display: inline-flex; }
    .kbd {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 10.5px;
      color: var(--text-muted);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 2px 6px;
      pointer-events: none;
    }

    /* Tier 2: Style & Optical Size Tabs */
    .style-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 1px;
    }
    .style-tabs::-webkit-scrollbar { display: none; }
    .style-tab {
      font-size: 11.5px;
      font-weight: 600;
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface-low);
      color: var(--text-muted);
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }
    .style-tab.active {
      background: var(--secondary-soft);
      border-color: rgba(76, 215, 246, 0.38);
      color: var(--secondary);
    }
    .soon-tag {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 1px 4px;
      border-radius: 4px;
      background: var(--surface-high);
      color: var(--text-muted);
    }

    .results-row {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-muted);
    }
    .results-row strong { color: var(--text); }

    /* Compact High-Density Icon Grid */
    .grid {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      align-content: start;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(108px, 1fr));
      gap: 8px;
      padding: 2px 6px 32px 0;
      scrollbar-width: thin;
      scrollbar-color: var(--border) transparent;
    }
    .grid.compact {
      grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
      gap: 7px;
    }
    .tile {
      position: relative;
      background: var(--surface-low);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px 8px 11px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      color: var(--text);
      transition: background 110ms ease-out, border-color 110ms ease-out;
    }
    .tile-select {
      width: 100%;
      padding: 0;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .tile-select:focus-visible { outline: 2px solid var(--secondary); outline-offset: 3px; border-radius: 7px; }
    .grid.compact .tile {
      padding: 14px 4px;
      gap: 0;
    }
    .grid.compact .tile-name { display: none; }
    .tile:hover {
      background: var(--surface);
      border-color: var(--border-strong);
    }
    .tile:focus-visible { background: var(--surface); border-color: var(--primary); }
    .tile.active {
      background: var(--primary-soft);
      border-color: var(--primary);
    }
    .tile-icon {
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tile-name {
      font-size: 11px;
      color: var(--text-muted);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tile.active .tile-name { color: var(--primary); }
    .tile-pack-dot {
      position: absolute;
      top: 7px;
      left: 7px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--tertiary);
      opacity: 0.75;
    }
    .tile-pack-dot.saas { background: var(--secondary); }
    .tile-pack-dot.tech { background: #34d399; }
    .tile-pack-dot.office { background: #fbbf24; }
    .tile-copy {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface-lowest);
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      transition: opacity 120ms ease, color 120ms ease, border-color 120ms ease, background 120ms ease;
    }
    .tile:hover .tile-copy, .tile:focus-within .tile-copy, .tile-copy.copied { opacity: 1; }
    .tile-copy:hover { color: var(--primary); border-color: var(--primary); background: var(--surface-high); }
    .tile-copy.copied { color: #10b981; border-color: rgba(16, 185, 129, 0.5); background: rgba(16, 185, 129, 0.12); }
    .empty {
      grid-column: 1 / -1;
      text-align: center;
      padding: 56px 16px;
      color: var(--text-muted);
      border: 1px dashed var(--border);
      border-radius: 12px;
      font-size: 13.5px;
    }
    .empty p { margin-bottom: 14px; }
    .empty-action { min-height: 36px; }

    @keyframes zspin { to { transform: rotate(360deg); } }
    .spin { animation: zspin 1s linear infinite; }

    /* Right Docked Inspector Panel (Desktop) */
    .inspector {
      border-left: 1px solid var(--border);
      background: var(--surface-lowest);
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      height: 100%;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--border) transparent;
    }
    .insp-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }
    .insp-title {
      font-family: "DM Mono", monospace;
      font-size: 18px;
      font-weight: 500;
      color: var(--text);
    }
    .insp-badges { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
    .tag {
      font-size: 11px;
      color: var(--text-secondary);
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 2px 8px;
      border-radius: 999px;
    }
    .tag-cat { color: var(--tertiary); background: var(--tertiary-soft); border-color: rgba(160, 120, 255, 0.28); text-transform: capitalize; }
    .close-insp {
      display: none;
      width: 30px; height: 30px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text-secondary);
      cursor: pointer; place-items: center;
    }
    .preview-stage {
      height: 196px;
      border-radius: 14px;
      border: 1px solid var(--border);
      background-color: var(--surface-low);
      background-image:
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 16px 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .stage-spec {
      position: absolute;
      bottom: 8px;
      right: 10px;
      font-size: 10.5px;
      color: var(--secondary);
      background: var(--secondary-soft);
      padding: 2px 6px;
      border-radius: 5px;
    }
    .size-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .size-chip {
      background: var(--surface-low);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 4px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      color: var(--text);
    }
    .size-chip span {
      font-size: 10px;
      color: var(--text-muted);
    }
    .shortcut-hint {
      font-size: 11px;
      color: var(--text-muted);
    }
    .shortcut-hint kbd {
      font-family: "DM Mono", monospace;
      font-size: 10px;
      padding: 1px 5px;
      border-radius: 4px;
      background: var(--surface-low);
      border: 1px solid var(--border);
      color: var(--text-secondary);
    }
    .code-block {
      display: block;
      background: var(--surface-low);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 11px 12px;
      font-size: 11.5px;
      color: var(--text-secondary);
      overflow-x: auto;
      white-space: nowrap;
    }
    .snippet-stack { display: flex; flex-direction: column; gap: 8px; }
    .snippet-group { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
    .snippet-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--text-muted); font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
    .snippet-copy, .toolbar-action {
      min-height: 30px;
      padding: 5px 9px;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface);
      color: var(--text-secondary);
      font: 600 10.5px/1 inherit;
      cursor: pointer;
      transition: color 120ms ease-out, border-color 120ms ease-out, background 120ms ease-out;
    }
    .snippet-copy:hover, .toolbar-action:hover { color: var(--primary); border-color: var(--primary); background: var(--surface-high); }
    .result-actions { display: flex; align-items: center; gap: 8px; }
    .btn-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .btn {
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      padding: 9px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background 120ms ease-out, border-color 120ms ease-out;
    }
    .btn:hover { background: var(--surface-high); border-color: var(--border-strong); }
    .btn-primary { background: var(--primary-solid); border-color: transparent; color: #fff; grid-column: 1 / -1; }
    .btn-primary:hover { filter: brightness(1.08); }
    .btn-full { grid-column: 1 / -1; }

    .insp-footer {
      margin-top: auto;
      padding-top: 14px;
      border-top: 1px solid var(--border);
      font-size: 11.5px;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .insp-footer a { color: var(--text-secondary); text-decoration: none; }
    .insp-footer a:hover { color: var(--primary); }

    .toast {
      position: fixed;
      top: 72px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      z-index: 80;
      background: var(--text);
      color: var(--bg);
      font-size: 12.5px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 999px;
      opacity: 0;
      pointer-events: none;
      box-shadow: var(--shadow);
      transition: opacity 160ms ease, transform 160ms ease;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 45;
      background: rgba(0, 0, 0, 0.52);
    }
    .backdrop.open { display: block; }

    /* Tablet (<= 1120px) */
    @media (max-width: 1120px) {
      body { height: auto; overflow: auto; }
      .shell { grid-template-columns: 1fr; height: auto; min-height: calc(100vh - 58px); overflow: visible; }
      .sidebar {
        height: auto;
        overflow-y: visible;
        border-right: none;
        border-bottom: 1px solid var(--border);
        padding: 14px 18px;
        gap: 14px;
      }
      .cat-list { flex-direction: row; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; }
      .cat-list::-webkit-scrollbar { display: none; }
      .cat-btn { width: auto; border-color: var(--border); background: var(--surface-low); white-space: nowrap; gap: 6px; }
      .customizer { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); align-items: center; }
      .workspace { height: auto; overflow: visible; padding: 16px 18px 260px; }
      .grid { flex: none; overflow-y: visible; padding: 0; grid-template-columns: repeat(4, minmax(0, 1fr)); }
      .inspector {
        height: auto;
        overflow-y: visible;
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 50;
        border-left: none;
        border-top: 1px solid var(--border-strong);
        box-shadow: var(--shadow);
        border-radius: 18px 18px 0 0;
        padding: 16px 18px 20px;
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr);
        gap: 16px;
        transform: translateY(105%);
        transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
      }
      .inspector.open { transform: translateY(0); }
      .preview-stage { height: 120px; grid-row: 1 / 4; }
      .close-insp { display: grid; }
      .insp-footer { display: none; }
    }

    /* Mobile (<= 640px) */
    @media (max-width: 640px) {
      .desktop-only { display: none; }
      .mobile-only { display: inline-flex; }
      .topbar { padding: 0 14px; }
      .sidebar { display: none; padding: 14px; }
      .sidebar.open { display: flex; }
      .workspace { padding: 12px 14px 40px; }
      .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      .tile { padding: 14px 6px 10px; }
      .tile-copy { opacity: 1; }
      .inspector {
        grid-template-columns: 1fr;
        max-height: 82vh;
        overflow-y: auto;
      }
      .preview-stage { height: 112px; grid-row: auto; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        ${brandMarkInner}
      </svg>
      <span>zelyro <span class="brand-sep">/</span> icons</span>
      <span class="ver mono">v${manifest.version}</span>
    </a>

    <div class="nav-right">
      <a class="nav-link desktop-only" href="${manifest.figmaUrl}" target="_blank" rel="noreferrer">Figma</a>
      <a class="nav-link desktop-only" href="https://github.com/zelyro/icons/blob/main/SPEC.md" target="_blank" rel="noreferrer">Specs</a>
      <a class="nav-link desktop-only" href="https://github.com/zelyro/icons" target="_blank" rel="noreferrer">GitHub</a>
      <button class="nav-link mobile-only" id="btnMobileCustomize" type="button">Customize</button>
      <button class="nav-link icon-btn" id="themeToggle" type="button" aria-label="Toggle theme"></button>
    </div>
  </header>

  <div class="shell">
    <aside class="sidebar" id="sidebar">
      <div class="customizer">
        <div class="sec-head" style="margin-bottom: 0;">
          <span class="sec-title">Customizer</span>
          <button class="reset-btn" id="resetBtn" type="button">Reset</button>
        </div>

        <div>
          <div class="ctrl-label"><span>Color</span><span class="ctrl-val mono" id="colorVal">current</span></div>
          <div class="swatches">
            <button class="swatch swatch-default active" data-color="currentColor" title="currentColor" type="button"></button>
            <button class="swatch" data-color="#8083FF" style="background:#8083FF" title="Indigo" type="button"></button>
            <button class="swatch" data-color="#4CD7F6" style="background:#4CD7F6" title="Cyan" type="button"></button>
            <button class="swatch" data-color="#A078FF" style="background:#A078FF" title="Violet" type="button"></button>
            <button class="swatch" data-color="#34D399" style="background:#34D399" title="Emerald" type="button"></button>
            <button class="swatch" data-color="#FBBF24" style="background:#FBBF24" title="Amber" type="button"></button>
            <button class="swatch" data-color="#FB7185" style="background:#FB7185" title="Rose" type="button"></button>
            <input class="color-picker" id="colorPicker" type="color" value="#8083FF" title="Custom color" />
          </div>
        </div>

        <div>
          <div class="ctrl-label"><span>Size</span><span class="ctrl-val mono" id="sizeVal">24px</span></div>
          <input id="size" type="range" min="16" max="48" step="2" value="24" />
        </div>

        <div>
          <div class="ctrl-label"><span>Stroke width</span><span class="ctrl-val mono" id="strokeVal">1.75px</span></div>
          <input id="stroke" type="range" min="1" max="2.5" step="0.25" value="1.75" />
        </div>

        <label class="toggle-row">
          <span>Absolute stroke width</span>
          <input id="absStroke" type="checkbox" />
        </label>
        <label class="toggle-row">
          <span>Show icon names</span>
          <input id="showNames" type="checkbox" checked />
        </label>
        <label class="toggle-row">
          <span>Spin loader preview</span>
          <input id="spin" type="checkbox" />
        </label>
      </div>

      <div class="cats-section">
        <div class="sec-head">
          <span class="sec-title">Categories</span>
        </div>
        <div class="cat-list" id="cats"></div>
      </div>
    </aside>

    <main class="workspace">
      <!-- Tier 1: Icon Set / Pack Tabs -->
      <div class="pack-tabs" id="packTabs" role="tablist" aria-label="Icon sets"></div>

      <!-- Search + Tier 2 Style Tabs -->
      <div class="toolbar">
        <div class="search-wrap">
          <span class="search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4.1-4.1"/></svg>
          </span>
          <input id="search" class="search-input" type="search" autocomplete="off" aria-label="Search icons by name or keyword" placeholder="Search icons by name or keyword..." />
          <button id="searchClear" class="search-clear" type="button" aria-label="Clear search">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <span class="kbd mono">Ctrl K</span>
        </div>

        <div class="style-tabs" id="styleTabs" role="tablist" aria-label="Icon styles and optical sizes">
          <button class="style-tab active" type="button" data-style="24-outlined">24 · Outlined</button>
          <button class="style-tab" type="button" data-style="24-twotone">24 · Twotone <span class="soon-tag">Soon</span></button>
          <button class="style-tab" type="button" data-style="24-filled">24 · Filled <span class="soon-tag">Soon</span></button>
          <button class="style-tab" type="button" data-style="20-mini">20 · Mini <span class="soon-tag">Soon</span></button>
          <button class="style-tab" type="button" data-style="16-micro">16 · Micro <span class="soon-tag">Soon</span></button>
        </div>
      </div>

      <div class="results-row">
        <span id="resultsCount" class="num" aria-live="polite">Showing <strong>${items.length}</strong> of ${items.length} icons</span>
        <div class="result-actions">
          <button class="toolbar-action" id="btnCopyLink" type="button">Copy link</button>
          <span class="desktop-only shortcut-hint">Open an icon to inspect its code</span>
        </div>
      </div>

      <div class="grid" id="grid"></div>
    </main>

    <aside class="inspector" id="inspector" aria-label="Icon inspector">
      <div class="preview-stage" id="inspStage">
        <span class="stage-spec mono" id="inspSpec">24×24 · 1.75</span>
      </div>
      <div class="size-strip desktop-only" id="inspSizes" aria-label="Optical size preview"></div>
      <div style="display:flex;flex-direction:column;gap:12px;min-width:0;">
        <div class="insp-head">
          <div>
            <div class="insp-title" id="inspTitle">yin-yang</div>
            <div class="insp-badges" id="inspBadges"></div>
          </div>
          <button class="close-insp" id="closeInsp" type="button" aria-label="Close inspector">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="snippet-stack" aria-label="Code snippets">
          <div class="snippet-group">
            <div class="snippet-head"><span>Root import</span><button class="snippet-copy" id="btnCopyImport" type="button">Copy</button></div>
            <code class="code-block mono" id="inspImportRoot"></code>
          </div>
          <div class="snippet-group">
            <div class="snippet-head"><span>Sub-path import</span><button class="snippet-copy" id="btnCopySubpath" type="button">Copy</button></div>
            <code class="code-block mono" id="inspImportSubpath"></code>
          </div>
          <div class="snippet-group">
            <div class="snippet-head"><span>React JSX</span><button class="snippet-copy" id="btnCopyJsx" type="button">Copy</button></div>
            <code class="code-block mono" id="inspJsx"></code>
          </div>
        </div>

        <div class="btn-grid">
          <button class="btn btn-primary" id="btnCopySvg" type="button">Copy SVG</button>
          <button class="btn" id="btnDownload" type="button">Download .svg</button>
        </div>
        </div>

      <div class="insp-footer">
        <span>Built by <a href="https://github.com/zelyro" target="_blank" rel="noreferrer"><strong>Zelyro</strong></a> · MIT</span>
        <a href="${manifest.figmaUrl}" target="_blank" rel="noreferrer">Edit in Figma</a>
      </div>
    </aside>
  </div>

  <div class="backdrop" id="backdrop"></div>
  <div class="toast" id="toast">Copied!</div>

  <script src="/app.js"></script>
</body>
</html>
`;

const appJs = `let ICONS = [];
let activePack = 'all';
let activeCat = 'all';
let activeColor = 'currentColor';
let selectedIcon = null;
let explicitIconRoute = false;

const $ = (id) => document.getElementById(id);
const SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2m-6.4-15.4 1.4 1.4m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4"/></svg>';
const MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';
const COPY_MINI_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const CHECK_MINI_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 1600);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function updateThemeIcon() {
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  $('themeToggle').innerHTML = light ? MOON_SVG : SUN_SVG;
}

function getEffectiveStroke(s, sw) {
  return $('absStroke').checked ? Number(((sw * 24) / s).toFixed(2)) : sw;
}

function buildSvg(icon, s, sw, col, cls) {
  const eff = getEffectiveStroke(s, sw);
  const c = cls ? ' class="' + cls + '"' : '';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + eff + '" stroke-linecap="round" stroke-linejoin="round"' + c + '>' + icon.inner + '</svg>';
}

function copyText(text, label) {
  const done = () => showToast(label);
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try { if (document.execCommand('copy')) done(); else showToast('Copy failed — select the code manually'); } catch { showToast('Copy failed — select the code manually'); }
  area.remove();
}

function syncUrl(forceIconPath = false) {
  const useIconPath = forceIconPath || explicitIconRoute;
  if (useIconPath && selectedIcon) explicitIconRoute = true;
  const params = new URLSearchParams();
  if (activePack !== 'all') params.set('pack', activePack);
  if (activeCat !== 'all') params.set('category', activeCat);
  const q = $('search').value.trim();
  if (q) params.set('q', q);
  const path = useIconPath && selectedIcon ? '/icon/' + encodeURIComponent(selectedIcon.name) : '/';
  const query = params.toString();
  history.replaceState(null, '', path + (query ? '?' + query : ''));
}

function safeDecode(value) {
  try { return decodeURIComponent(value); } catch { return ''; }
}

function restoreUrlState() {
  const params = new URLSearchParams(window.location.search);
  const pack = params.get('pack');
  const category = params.get('category');
  const query = params.get('q');
  if (pack && ['core', 'saas', 'tech', 'office', 'mystic'].includes(pack)) activePack = pack;
  if (query) $('search').value = query;
  const routePrefix = '/icon/';
  const routeIndex = window.location.pathname.indexOf(routePrefix);
  const routeIcon = routeIndex >= 0 ? safeDecode(window.location.pathname.slice(routeIndex + routePrefix.length).split('/')[0]) : '';
  const candidate = params.get('icon') || routeIcon;
  explicitIconRoute = Boolean(candidate || routeIcon);
  selectedIcon = ICONS.find(i => i.name === candidate) || ICONS.find(i => i.name === 'yin-yang') || ICONS[0];
  const categoryPool = activePack === 'all' ? ICONS : ICONS.filter(i => i.pack === activePack);
  if (category && categoryPool.some(i => i.category === category)) activeCat = category;
}

function renderPackTabs() {
  const defs = [
    { id: 'all', label: 'All' }, { id: 'core', label: 'Core UI' }, { id: 'saas', label: 'SaaS' },
    { id: 'tech', label: 'Tech & AI' }, { id: 'office', label: 'Office' }, { id: 'mystic', label: 'Mystic' }
  ].map(d => ({ ...d, count: d.id === 'all' ? ICONS.length : ICONS.filter(i => i.pack === d.id).length }));
  const host = $('packTabs');
  host.innerHTML = '';
  for (const d of defs) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pack-tab' + (activePack === d.id ? ' active' : '');
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(activePack === d.id));
    b.innerHTML = '<span>' + d.label + '</span><span class="pill-count mono">' + d.count + '</span>';
    b.onclick = () => { activePack = d.id; activeCat = 'all'; renderPackTabs(); renderCats(); renderGrid(); };
    host.appendChild(b);
  }
}

const CAT_LABELS = { all: 'All', ai: 'AI', devtools: 'DevTools' };
function formatCatLabel(c) { return CAT_LABELS[c] || c.charAt(0).toUpperCase() + c.slice(1); }

function renderCats() {
  const pool = activePack === 'all' ? ICONS : ICONS.filter(i => i.pack === activePack);
  const names = ['all', ...[...new Set(pool.map(i => i.category))].sort((a, b) => formatCatLabel(a).localeCompare(formatCatLabel(b)))];
  const host = $('cats'); host.innerHTML = '';
  for (const c of names) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cat-btn' + (activeCat === c ? ' active' : '');
    b.setAttribute('aria-pressed', String(activeCat === c));
    const count = c === 'all' ? pool.length : pool.filter(i => i.category === c).length;
    b.innerHTML = '<span>' + formatCatLabel(c) + '</span><span class="cat-count mono">' + count + '</span>';
    b.onclick = () => { activeCat = c; renderCats(); renderGrid(); };
    host.appendChild(b);
  }
}

function getSnippets(icon) {
  const root = "import { " + icon.pascal + " } from '@zelyro/icons';";
  const subpath = "import { " + icon.pascal + " } from '@zelyro/icons/24/outlined';";
  const colorProp = activeColor !== 'currentColor' ? ' color="' + activeColor + '"' : '';
  const abs = $('absStroke').checked ? ' absoluteStrokeWidth' : '';
  const jsx = '<' + icon.pascal + ' size={' + $('size').value + '}' + colorProp + ' strokeWidth={' + $('stroke').value + '}' + abs + ' />';
  return { root, subpath, jsx };
}

function updateInspector() {
  if (!selectedIcon) return;
  const s = Number($('size').value), sw = Number($('stroke').value);
  const isSpin = $('spin').checked && selectedIcon.name === 'loader';
  $('inspTitle').textContent = selectedIcon.name;
  $('inspBadges').innerHTML = '<span class="tag tag-cat">' + escapeHtml(selectedIcon.category) + '</span>' + selectedIcon.tags.slice(0, 5).map(t => '<span class="tag">' + escapeHtml(t) + '</span>').join('');
  $('inspStage').innerHTML = buildSvg(selectedIcon, 84, sw, activeColor, isSpin ? 'spin' : '') + '<span class="stage-spec mono">24×24 · ' + getEffectiveStroke(s, sw) + 'px</span>';
  $('inspSizes').innerHTML = [16, 20, 24, 32].map(px => '<div class="size-chip">' + buildSvg(selectedIcon, px, sw, activeColor, isSpin ? 'spin' : '') + '<span class="mono">' + px + '</span></div>').join('');
  const snippets = getSnippets(selectedIcon);
  $('inspImportRoot').textContent = snippets.root;
  $('inspImportSubpath').textContent = snippets.subpath;
  $('inspJsx').textContent = snippets.jsx;
}

function openInspector(icon, openOverlay) {
  selectedIcon = icon;
  updateInspector();
  syncUrl(true);
  document.querySelectorAll('#grid .tile').forEach(el => {
    el.classList.toggle('active', el.dataset.icon === icon.name);
  });
  if (openOverlay && window.innerWidth <= 1120) { $('inspector').classList.add('open'); $('backdrop').classList.add('open'); }
}

function closeInspector() { $('inspector').classList.remove('open'); $('backdrop').classList.remove('open'); }

function renderGrid() {
  const q = $('search').value.trim().toLowerCase();
  $('searchClear').classList.toggle('visible', q.length > 0);
  const s = Number($('size').value), sw = Number($('stroke').value);
  $('sizeVal').textContent = s + 'px'; $('strokeVal').textContent = sw + 'px'; $('colorVal').textContent = activeColor === 'currentColor' ? 'current' : activeColor;
  const list = ICONS.filter(i => (activePack === 'all' || i.pack === activePack) && (activeCat === 'all' || i.category === activeCat) && (!q || i.name.includes(q) || i.category.includes(q) || i.tags.some(t => t.includes(q))));
  $('resultsCount').innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + ICONS.length + ' icons';
  const grid = $('grid'); grid.classList.toggle('compact', !$('showNames').checked); grid.innerHTML = '';
  syncUrl();
  if (!list.length) {
    grid.innerHTML = '<div class="empty"><p>No icons found' + (q ? ' for <strong>"' + escapeHtml(q) + '"</strong>' : ' for this filter') + '.</p><button class="btn empty-action" type="button" id="emptyReset">Reset filters</button></div>';
    $('emptyReset').onclick = () => { activePack = 'all'; activeCat = 'all'; $('search').value = ''; renderPackTabs(); renderCats(); renderGrid(); $('search').focus(); };
    return;
  }
  for (const icon of list) {
    const card = document.createElement('div'); card.className = 'tile' + (selectedIcon && selectedIcon.name === icon.name ? ' active' : '');
    card.dataset.icon = icon.name;
    const packClass = icon.pack === 'saas' ? ' saas' : icon.pack === 'tech' ? ' tech' : icon.pack === 'office' ? ' office' : '';
    card.innerHTML = (icon.pack !== 'core' ? '<span class="tile-pack-dot' + packClass + '" title="' + escapeHtml(icon.pack) + ' pack"></span>' : '') +
      '<button class="tile-copy" type="button" title="Copy ' + escapeHtml(icon.name) + ' SVG" aria-label="Copy ' + escapeHtml(icon.name) + ' SVG">' + COPY_MINI_SVG + '</button>' +
      '<button class="tile-select" type="button" aria-label="Open ' + escapeHtml(icon.name) + ' inspector"><span class="tile-icon">' + buildSvg(icon, s, sw, activeColor, $('spin').checked && icon.name === 'loader' ? 'spin' : '') + '</span><span class="tile-name">' + escapeHtml(icon.name) + '</span></button>';
    const copyEl = card.querySelector('.tile-copy');
    copyEl.onclick = () => { copyText(buildSvg(icon, s, sw, activeColor), 'Copied ' + icon.name + ' SVG'); copyEl.classList.add('copied'); copyEl.innerHTML = CHECK_MINI_SVG; setTimeout(() => { copyEl.classList.remove('copied'); copyEl.innerHTML = COPY_MINI_SVG; }, 1200); };
    card.querySelector('.tile-select').onclick = () => openInspector(icon, true);
    grid.appendChild(card);
  }
  updateInspector();
}

$('btnCopySvg').onclick = () => selectedIcon && copyText(buildSvg(selectedIcon, Number($('size').value), Number($('stroke').value), activeColor), 'Copied ' + selectedIcon.name + ' SVG');
$('btnCopyImport').onclick = () => selectedIcon && copyText(getSnippets(selectedIcon).root, 'Copied root import');
$('btnCopySubpath').onclick = () => selectedIcon && copyText(getSnippets(selectedIcon).subpath, 'Copied sub-path import');
$('btnCopyJsx').onclick = () => selectedIcon && copyText(getSnippets(selectedIcon).jsx, 'Copied ' + selectedIcon.pascal + ' JSX');
$('btnCopyLink').onclick = () => { syncUrl(true); copyText(window.location.href, 'Copied shareable link'); };
$('btnDownload').onclick = () => { if (!selectedIcon) return; const url = URL.createObjectURL(new Blob([buildSvg(selectedIcon, Number($('size').value), Number($('stroke').value), activeColor)], { type: 'image/svg+xml' })); const a = document.createElement('a'); a.href = url; a.download = selectedIcon.name + '.svg'; a.click(); URL.revokeObjectURL(url); showToast('Downloaded ' + selectedIcon.name + '.svg'); };

$('closeInsp').onclick = closeInspector; $('backdrop').onclick = closeInspector;
$('searchClear').onclick = () => { $('search').value = ''; $('search').focus(); renderGrid(); };
$('btnMobileCustomize').onclick = () => $('sidebar').classList.toggle('open');

document.querySelectorAll('.style-tab').forEach(btn => btn.onclick = () => { if (btn.dataset.style !== '24-outlined') showToast(btn.dataset.style.replace('-', ' · ') + ' is planned for the next release'); });
document.querySelectorAll('.swatch').forEach(btn => btn.onclick = () => { document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active')); btn.classList.add('active'); activeColor = btn.dataset.color; if (activeColor.startsWith('#')) $('colorPicker').value = activeColor; renderGrid(); });
$('colorPicker').oninput = () => { document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active')); activeColor = $('colorPicker').value; renderGrid(); };
$('resetBtn').onclick = () => { $('size').value = 24; $('stroke').value = 1.75; $('absStroke').checked = false; $('showNames').checked = true; $('spin').checked = false; activeColor = 'currentColor'; $('colorPicker').value = '#8083FF'; activePack = 'all'; activeCat = 'all'; explicitIconRoute = false; $('search').value = ''; document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active')); document.querySelector('.swatch-default').classList.add('active'); renderPackTabs(); renderCats(); renderGrid(); };
$('themeToggle').onclick = () => { const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; document.documentElement.setAttribute('data-theme', next); updateThemeIcon(); };

window.addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('search').focus(); } else if (e.key === '/' && document.activeElement !== $('search')) { e.preventDefault(); $('search').focus(); } else if (e.key === 'Escape') { closeInspector(); $('sidebar').classList.remove('open'); } });
['search', 'size', 'stroke'].forEach(id => $(id).addEventListener('input', () => renderGrid()));
['absStroke', 'showNames', 'spin'].forEach(id => $(id).addEventListener('change', () => renderGrid()));

fetch('/icons.json').then(r => r.json()).then(data => { ICONS = data; restoreUrlState(); updateThemeIcon(); renderPackTabs(); renderCats(); renderGrid(); }).catch(() => { $('grid').innerHTML = '<div class="empty"><p>Could not load the icon catalog.</p><button class="btn empty-action" type="button" onclick="location.reload()">Retry</button></div>'; });
`;

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(outDir, 'app.js'), appJs, 'utf8');
console.log(`Built preview/ (index.html + app.js + icons.json) with ${items.length} icons.`);
