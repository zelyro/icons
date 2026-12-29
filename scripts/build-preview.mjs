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
  return { ...meta, pascal, svg, inner };
});

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Zelyro Icons — Minimal, consistent SVG icons</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root {
      color-scheme: dark;
      --bg: #09090b;
      --bg-elevated: #0f0f12;
      --surface: #121215;
      --surface-hover: #18181c;
      --border: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(255, 255, 255, 0.18);
      --text: #fafafa;
      --text-secondary: #a1a1aa;
      --text-muted: #71717a;
      --accent: #818cf8;
      --accent-solid: #6366f1;
      --accent-soft: rgba(99, 102, 241, 0.14);
      --nav-bg: rgba(9, 9, 11, 0.78);
      --grid-line: rgba(255, 255, 255, 0.06);
      --code-bg: #0b0b0e;
      --shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
    }
    [data-theme="light"] {
      color-scheme: light;
      --bg: #ffffff;
      --bg-elevated: #fafafa;
      --surface: #ffffff;
      --surface-hover: #f4f4f5;
      --border: #e4e4e7;
      --border-hover: #a1a1aa;
      --text: #09090b;
      --text-secondary: #52525b;
      --text-muted: #71717a;
      --accent: #4f46e5;
      --accent-solid: #4f46e5;
      --accent-soft: rgba(79, 70, 229, 0.09);
      --nav-bg: rgba(255, 255, 255, 0.84);
      --grid-line: rgba(9, 9, 11, 0.06);
      --code-bg: #f4f4f5;
      --shadow: 0 24px 60px rgba(9, 9, 11, 0.16);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { background: var(--bg); color: var(--text); }
    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
      transition: background 0.18s ease, color 0.18s ease;
    }

    /* Sticky frosted topbar (Heroicons / Lucide style) */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: var(--nav-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-inner {
      max-width: 1320px;
      margin: 0 auto;
      height: 60px;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text);
      font-weight: 700;
      font-size: 15.5px;
      letter-spacing: -0.02em;
    }
    .brand-sub { color: var(--text-muted); font-weight: 500; }
    .version-pill {
      font-size: 11px;
      font-weight: 500;
      font-family: "JetBrains Mono", monospace;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid rgba(129, 140, 248, 0.25);
      padding: 2px 7px;
      border-radius: 999px;
      margin-left: 2px;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .nav-link {
      font-size: 13.5px;
      font-weight: 500;
      color: var(--text-secondary);
      text-decoration: none;
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease;
    }
    .nav-link:hover {
      color: var(--text);
      background: var(--surface-hover);
    }
    .icon-btn {
      width: 34px;
      height: 34px;
      padding: 0;
      justify-content: center;
      border-color: var(--border);
    }

    /* Compact Hero Header (Heroicons inspired) */
    .hero {
      max-width: 1320px;
      margin: 0 auto;
      padding: 40px 24px 28px;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
    }
    .hero h1 {
      font-size: clamp(28px, 3.6vw, 38px);
      font-weight: 700;
      letter-spacing: -0.035em;
      line-height: 1.1;
      margin-bottom: 10px;
    }
    .hero p {
      color: var(--text-secondary);
      font-size: 15px;
      max-width: 580px;
      line-height: 1.6;
    }
    .hero-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .meta-chip {
      font-size: 12px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      padding: 6px 11px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .meta-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #22c55e;
    }

    /* Main Workspace Layout: Sidebar + Content (Lucide style) */
    .layout {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0 24px 80px;
      display: grid;
      grid-template-columns: 248px minmax(0, 1fr);
      gap: 32px;
      align-items: start;
    }

    /* Left Sidebar */
    .sidebar {
      position: sticky;
      top: 84px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .panel {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
    }
    .panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .panel-title {
      font-size: 11.5px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
    }
    .reset-btn {
      font-size: 11.5px;
      font-weight: 500;
      color: var(--text-muted);
      background: none;
      border: none;
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 4px;
    }
    .reset-btn:hover { color: var(--text); }

    .ctrl {
      display: flex;
      flex-direction: column;
      gap: 7px;
      margin-bottom: 14px;
    }
    .ctrl:last-child { margin-bottom: 0; }
    .ctrl-label {
      display: flex;
      justify-content: space-between;
      font-size: 12.5px;
      color: var(--text-secondary);
    }
    .ctrl-val {
      font-family: "JetBrains Mono", monospace;
      font-size: 11.5px;
      color: var(--text);
    }
    input[type="range"] {
      width: 100%;
      accent-color: var(--accent-solid);
      cursor: pointer;
      height: 4px;
    }

    .swatches {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .swatch {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      position: relative;
      transition: transform 0.12s ease;
    }
    .swatch:hover { transform: scale(1.1); }
    .swatch.active {
      box-shadow: 0 0 0 2px var(--bg-elevated), 0 0 0 4px var(--accent);
    }
    .swatch-current {
      background: conic-gradient(from 0deg, var(--text) 0 50%, var(--text-muted) 50% 100%);
      border: 1px solid var(--border);
    }
    .color-picker {
      width: 22px;
      height: 22px;
      border: 1px solid var(--border);
      border-radius: 50%;
      padding: 0;
      background: none;
      cursor: pointer;
      overflow: hidden;
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 4px 0;
    }
    .toggle-row input { accent-color: var(--accent-solid); cursor: pointer; }

    /* Category List */
    .cat-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .cat-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      text-transform: capitalize;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .cat-item:hover { background: var(--surface-hover); color: var(--text); }
    .cat-item.active {
      background: var(--accent-soft);
      color: var(--accent);
    }
    .cat-count {
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      opacity: 0.78;
    }

    /* Search Bar */
    .search-wrap {
      position: relative;
      margin-bottom: 18px;
    }
    .search-icon {
      position: absolute;
      left: 15px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
      display: flex;
    }
    .search-input {
      width: 100%;
      height: 46px;
      background: var(--bg-elevated);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 0 76px 0 44px;
      font-size: 14px;
      font-family: inherit;
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .search-input::placeholder { color: var(--text-muted); }
    .search-input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }
    .kbd {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      color: var(--text-muted);
      background: var(--surface-hover);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 3px 7px;
      pointer-events: none;
    }

    .results-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
      font-size: 12.5px;
      color: var(--text-muted);
    }
    .results-bar strong { color: var(--text); font-weight: 600; }

    /* Clean Icon Grid (Heroicons / Lucide tactile square tiles) */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
      gap: 10px;
    }
    .tile {
      position: relative;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      aspect-ratio: 1 / 1;
      padding: 16px 8px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      cursor: pointer;
      color: var(--text);
      transition: border-color 0.14s ease, background 0.14s ease, transform 0.14s ease;
    }
    .tile:hover {
      border-color: var(--border-hover);
      background: var(--surface-hover);
      transform: translateY(-1px);
    }
    .tile.selected {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .tile-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 44px;
      transition: transform 0.15s ease;
    }
    .tile:hover .tile-icon { transform: scale(1.08); }
    .tile-name {
      font-size: 11px;
      color: var(--text-muted);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: center;
    }
    .tile:hover .tile-name { color: var(--text-secondary); }
    .tile-hint {
      position: absolute;
      top: 7px;
      right: 7px;
      font-size: 9.5px;
      font-weight: 600;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid rgba(129, 140, 248, 0.25);
      padding: 1px 5px;
      border-radius: 5px;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    .tile:hover .tile-hint { opacity: 1; }

    .empty {
      grid-column: 1 / -1;
      text-align: center;
      padding: 64px 20px;
      color: var(--text-muted);
      border: 1px dashed var(--border);
      border-radius: 14px;
      font-size: 14px;
    }

    @keyframes zspin { to { transform: rotate(360deg); } }
    .spin { animation: zspin 1.1s linear infinite; }

    /* Lucide-style Icon Inspector Drawer */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      z-index: 40;
      background: rgba(0, 0, 0, 0.5);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }
    .drawer-backdrop.open { opacity: 1; pointer-events: auto; }
    .drawer {
      position: fixed;
      left: 50%;
      bottom: 20px;
      transform: translateX(-50%) translateY(24px);
      z-index: 50;
      width: min(860px, calc(100% - 28px));
      background: var(--bg-elevated);
      border: 1px solid var(--border-hover);
      border-radius: 18px;
      box-shadow: var(--shadow);
      padding: 20px;
      display: grid;
      grid-template-columns: 168px minmax(0, 1fr);
      gap: 22px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .drawer.open {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    .preview-stage {
      height: 168px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background-color: var(--surface);
      background-image:
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 14px 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text);
    }
    .drawer-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }
    .drawer-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }
    .drawer-title {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-family: "JetBrains Mono", monospace;
    }
    .drawer-sub {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .tag {
      font-size: 11px;
      color: var(--text-secondary);
      background: var(--surface-hover);
      border: 1px solid var(--border);
      padding: 2px 8px;
      border-radius: 999px;
    }
    .tag-cat {
      color: var(--accent);
      background: var(--accent-soft);
      border-color: rgba(129, 140, 248, 0.25);
      text-transform: capitalize;
    }
    .close-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-secondary);
      cursor: pointer;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .close-btn:hover { color: var(--text); border-color: var(--border-hover); }

    .code-box {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      font-family: "JetBrains Mono", monospace;
      font-size: 12px;
      color: var(--text-secondary);
      overflow-x: auto;
      white-space: nowrap;
    }
    .action-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: auto;
    }
    .btn {
      font-size: 12.5px;
      font-weight: 600;
      padding: 8px 13px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.14s ease, border-color 0.14s ease;
    }
    .btn:hover { background: var(--surface-hover); border-color: var(--border-hover); }
    .btn-primary {
      background: var(--accent-solid);
      border-color: transparent;
      color: #fff;
    }
    .btn-primary:hover { background: #4f46e5; }

    /* Toast */
    .toast {
      position: fixed;
      top: 76px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      z-index: 60;
      background: var(--text);
      color: var(--bg);
      font-size: 12.5px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 999px;
      opacity: 0;
      pointer-events: none;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
      transition: opacity 0.18s ease, transform 0.18s ease;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    footer {
      border-top: 1px solid var(--border);
      padding: 24px;
      text-align: center;
      font-size: 12.5px;
      color: var(--text-muted);
    }
    footer a { color: var(--text-secondary); text-decoration: none; }
    footer a:hover { color: var(--text); }

    @media (max-width: 860px) {
      .layout { grid-template-columns: 1fr; gap: 20px; }
      .sidebar { position: static; flex-direction: column; }
      .cat-list { flex-direction: row; flex-wrap: wrap; gap: 6px; }
      .cat-item { width: auto; border: 1px solid var(--border); padding: 5px 10px; }
      .drawer { grid-template-columns: 1fr; }
      .preview-stage { height: 124px; }
      .brand-sub { display: none; }
    }
  </style>
</head>
<body>
  <nav class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="#">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#zBrandGrad)"/>
          <path d="M7.5 8h9l-9 8h9" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <defs>
            <linearGradient id="zBrandGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#06B6D4"/>
              <stop offset="52%" stop-color="#4F46E5"/>
              <stop offset="100%" stop-color="#A855F7"/>
            </linearGradient>
          </defs>
        </svg>
        <span>zelyro<span class="brand-sub"> / icons</span></span>
        <span class="version-pill">v${manifest.version}</span>
      </a>

      <div class="nav-links">
        <a class="nav-link" href="${manifest.figmaUrl}" target="_blank" rel="noreferrer">Figma</a>
        <a class="nav-link" href="https://github.com/zelyro/icons/blob/main/SPEC.md" target="_blank" rel="noreferrer">Specs</a>
        <a class="nav-link" href="https://github.com/zelyro/icons" target="_blank" rel="noreferrer">GitHub</a>
        <button class="nav-link icon-btn" id="themeToggle" type="button" aria-label="Toggle color theme"></button>
      </div>
    </div>
  </nav>

  <header class="hero">
    <div>
      <h1>Beautiful, consistent icons.</h1>
      <p>Clean 24×24 outlined SVG icons crafted with Spec-driven development — blending the precision of Lucide, the ergonomics of Ant Design Icons, and the restraint of Heroicons.</p>
    </div>
    <div class="hero-meta">
      <span class="meta-chip"><span class="meta-dot"></span> ${items.length} outlined icons</span>
      <span class="meta-chip">24×24 grid · 1.75px stroke</span>
    </div>
  </header>

  <main class="layout">
    <aside class="sidebar">
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">Customizer</span>
          <button class="reset-btn" id="resetBtn" type="button">Reset</button>
        </div>

        <div class="ctrl">
          <div class="ctrl-label"><span>Color</span><span class="ctrl-val" id="colorVal">current</span></div>
          <div class="swatches" id="swatches">
            <button class="swatch swatch-current active" data-color="currentColor" title="currentColor" type="button"></button>
            <button class="swatch" data-color="#818cf8" style="background:#818cf8" title="Indigo" type="button"></button>
            <button class="swatch" data-color="#22d3ee" style="background:#22d3ee" title="Cyan" type="button"></button>
            <button class="swatch" data-color="#34d399" style="background:#34d399" title="Emerald" type="button"></button>
            <button class="swatch" data-color="#fb7185" style="background:#fb7185" title="Rose" type="button"></button>
            <button class="swatch" data-color="#fbbf24" style="background:#fbbf24" title="Amber" type="button"></button>
            <input class="color-picker" id="colorPicker" type="color" value="#818cf8" title="Custom color" />
          </div>
        </div>

        <div class="ctrl">
          <div class="ctrl-label"><span>Size</span><span class="ctrl-val" id="sizeVal">24px</span></div>
          <input id="size" type="range" min="16" max="48" step="2" value="24" />
        </div>

        <div class="ctrl">
          <div class="ctrl-label"><span>Stroke width</span><span class="ctrl-val" id="strokeVal">1.75px</span></div>
          <input id="stroke" type="range" min="1" max="2.5" step="0.25" value="1.75" />
        </div>

        <label class="toggle-row">
          <span>Absolute stroke width</span>
          <input id="absStroke" type="checkbox" />
        </label>
        <label class="toggle-row">
          <span>Spin loader preview</span>
          <input id="spin" type="checkbox" />
        </label>
      </section>

      <section class="panel">
        <div class="panel-head" style="margin-bottom: 10px;">
          <span class="panel-title">Categories</span>
        </div>
        <div class="cat-list" id="cats"></div>
      </section>
    </aside>

    <section>
      <div class="search-wrap">
        <span class="search-icon" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"/><path d="m20 20-4.1-4.1"/>
          </svg>
        </span>
        <input id="search" class="search-input" type="search" autocomplete="off" placeholder="Search ${items.length} icons by name or keyword..." />
        <span class="kbd">Ctrl K</span>
      </div>

      <div class="results-bar">
        <span id="resultsCount">Showing <strong>${items.length}</strong> icons</span>
        <span>Click any icon to inspect, copy SVG / JSX, or download</span>
      </div>

      <div class="grid" id="grid"></div>
    </section>
  </main>

  <div class="drawer-backdrop" id="backdrop"></div>
  <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">
    <div class="preview-stage" id="drawerStage"></div>
    <div class="drawer-body">
      <div class="drawer-top">
        <div>
          <div class="drawer-title" id="drawerTitle">icon-name</div>
          <div class="drawer-sub" id="drawerMeta"></div>
        </div>
        <button class="close-btn" id="closeDrawer" type="button" aria-label="Close inspector">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="code-box" id="drawerCode"></div>
      <div class="action-row">
        <button class="btn btn-primary" id="btnCopySvg" type="button">Copy SVG</button>
        <button class="btn" id="btnCopyJsx" type="button">Copy JSX</button>
        <button class="btn" id="btnCopyImport" type="button">Copy Import</button>
        <button class="btn" id="btnDownload" type="button">Download .svg</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast">Copied!</div>

  <footer>
    Built by <a href="https://github.com/zelyro" target="_blank" rel="noreferrer"><strong>Zelyro</strong></a> ·
    MIT License ·
    <a href="${manifest.figmaUrl}" target="_blank" rel="noreferrer">Edit in Figma</a>
  </footer>

  <script>
    const ICONS = ${JSON.stringify(items)};
    let activeCat = 'all';
    let activeColor = 'currentColor';
    let selectedIcon = null;

    const $ = (id) => document.getElementById(id);
    const grid = $('grid');
    const cats = $('cats');
    const search = $('search');
    const size = $('size');
    const stroke = $('stroke');
    const absStroke = $('absStroke');
    const spin = $('spin');
    const sizeVal = $('sizeVal');
    const strokeVal = $('strokeVal');
    const colorVal = $('colorVal');
    const colorPicker = $('colorPicker');
    const resultsCount = $('resultsCount');
    const toast = $('toast');
    const themeToggle = $('themeToggle');
    const drawer = $('drawer');
    const backdrop = $('backdrop');
    const drawerStage = $('drawerStage');
    const drawerTitle = $('drawerTitle');
    const drawerMeta = $('drawerMeta');
    const drawerCode = $('drawerCode');

    const categories = ['all', ...new Set(ICONS.map(i => i.category))];

    const SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2m-6.4-15.4 1.4 1.4m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4"/></svg>';
    const MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';

    function updateThemeBtn() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      themeToggle.innerHTML = isLight ? MOON_SVG : SUN_SVG;
    }

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => toast.classList.remove('show'), 1400);
    }

    function getEffectiveStroke(s, sw) {
      return absStroke.checked ? Number(((sw * 24) / s).toFixed(2)) : sw;
    }

    function buildSvg(icon, s, sw, col, extraClass = '') {
      const eff = getEffectiveStroke(s, sw);
      const cls = extraClass ? ' class="' + extraClass + '"' : '';
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + eff + '" stroke-linecap="round" stroke-linejoin="round"' + cls + '>' + icon.inner + '</svg>';
    }

    function copyText(text, msg) {
      navigator.clipboard.writeText(text).then(() => showToast(msg));
    }

    function renderCats() {
      cats.innerHTML = '';
      for (const c of categories) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cat-item' + (c === activeCat ? ' active' : '');
        const count = c === 'all' ? ICONS.length : ICONS.filter(i => i.category === c).length;
        b.innerHTML = '<span>' + c + '</span><span class="cat-count">' + count + '</span>';
        b.onclick = () => { activeCat = c; renderCats(); renderGrid(); };
        cats.appendChild(b);
      }
    }

    function openDrawer(icon) {
      selectedIcon = icon;
      const s = Number(size.value);
      const sw = Number(stroke.value);
      const isSpin = spin.checked && icon.name === 'loader';
      drawerTitle.textContent = icon.name;
      drawerMeta.innerHTML =
        '<span class="tag tag-cat">' + icon.category + '</span>' +
        icon.tags.map(t => '<span class="tag">' + t + '</span>').join('');
      drawerStage.innerHTML = buildSvg(icon, 76, sw, activeColor, isSpin ? 'spin' : '');
      drawerCode.textContent = 'import { ' + icon.pascal + ' } from "@zelyro/icons";  // <' + icon.pascal + ' size={' + s + '} strokeWidth={' + sw + '} />';
      drawer.classList.add('open');
      backdrop.classList.add('open');
      renderGrid();
    }

    function closeDrawer() {
      selectedIcon = null;
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      renderGrid();
    }

    function renderGrid() {
      const q = search.value.trim().toLowerCase();
      const s = Number(size.value);
      const sw = Number(stroke.value);
      sizeVal.textContent = s + 'px';
      strokeVal.textContent = sw + 'px';
      colorVal.textContent = activeColor === 'currentColor' ? 'current' : activeColor;

      const list = ICONS.filter(i => {
        if (activeCat !== 'all' && i.category !== activeCat) return false;
        if (!q) return true;
        return i.name.includes(q) || i.category.includes(q) || i.tags.some(t => t.includes(q));
      });

      resultsCount.innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + ICONS.length + ' icons';
      grid.innerHTML = '';

      if (!list.length) {
        grid.innerHTML = '<div class="empty">No icons match <strong>"' + q.replace(/</g, '&lt;') + '"</strong>. Try another keyword.</div>';
        return;
      }

      for (const icon of list) {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tile' + (selectedIcon && selectedIcon.name === icon.name ? ' selected' : '');
        const isSpin = spin.checked && icon.name === 'loader';
        tile.innerHTML =
          '<span class="tile-hint">Inspect</span>' +
          '<div class="tile-icon">' + buildSvg(icon, s, sw, activeColor, isSpin ? 'spin' : '') + '</div>' +
          '<span class="tile-name">' + icon.name + '</span>';
        tile.onclick = () => openDrawer(icon);
        grid.appendChild(tile);
      }

      if (selectedIcon) {
        const isSpin = spin.checked && selectedIcon.name === 'loader';
        drawerStage.innerHTML = buildSvg(selectedIcon, 76, sw, activeColor, isSpin ? 'spin' : '');
        drawerCode.textContent = 'import { ' + selectedIcon.pascal + ' } from "@zelyro/icons";  // <' + selectedIcon.pascal + ' size={' + s + '} strokeWidth={' + sw + '} />';
      }
    }

    $('btnCopySvg').onclick = () => {
      if (!selectedIcon) return;
      copyText(buildSvg(selectedIcon, Number(size.value), Number(stroke.value), activeColor), 'Copied ' + selectedIcon.name + ' SVG');
    };
    $('btnCopyJsx').onclick = () => {
      if (!selectedIcon) return;
      const abs = absStroke.checked ? ' absoluteStrokeWidth' : '';
      copyText('<' + selectedIcon.pascal + ' size={' + size.value + '} strokeWidth={' + stroke.value + '}' + abs + ' />', 'Copied ' + selectedIcon.pascal + ' JSX');
    };
    $('btnCopyImport').onclick = () => {
      if (!selectedIcon) return;
      copyText("import { " + selectedIcon.pascal + " } from '@zelyro/icons';", 'Copied import statement');
    };
    $('btnDownload').onclick = () => {
      if (!selectedIcon) return;
      const svg = buildSvg(selectedIcon, Number(size.value), Number(stroke.value), activeColor);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = selectedIcon.name + '.svg';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded ' + selectedIcon.name + '.svg');
    };

    $('closeDrawer').onclick = closeDrawer;
    backdrop.onclick = closeDrawer;

    document.querySelectorAll('.swatch').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        activeColor = btn.dataset.color;
        renderGrid();
      };
    });
    colorPicker.oninput = () => {
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      activeColor = colorPicker.value;
      renderGrid();
    };

    $('resetBtn').onclick = () => {
      size.value = 24;
      stroke.value = 1.75;
      absStroke.checked = false;
      spin.checked = false;
      activeColor = 'currentColor';
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      document.querySelector('.swatch-current').classList.add('active');
      renderGrid();
    };

    themeToggle.onclick = () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      updateThemeBtn();
    };

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        search.focus();
      } else if (e.key === '/' && document.activeElement !== search) {
        e.preventDefault();
        search.focus();
      } else if (e.key === 'Escape') {
        closeDrawer();
      }
    });

    search.oninput = renderGrid;
    size.oninput = renderGrid;
    stroke.oninput = renderGrid;
    absStroke.onchange = renderGrid;
    spin.onchange = renderGrid;

    updateThemeBtn();
    renderCats();
    renderGrid();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'preview', 'index.html'), html, 'utf8');
console.log(`Built redesigned preview/index.html with ${items.length} icons.`);
