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
  <title>Zelyro Icons — v0.1.0 Gallery</title>
  <style>
    :root {
      --bg: #07070d;
      --surface: #0f0f1a;
      --surface-hover: #171728;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(129, 140, 248, 0.45);
      --text: #f4f4f8;
      --muted: #9898b0;
      --accent: #818cf8;
      --accent-bg: rgba(99, 102, 241, 0.14);
    }
    [data-theme="light"] {
      --bg: #f8fafc;
      --surface: #ffffff;
      --surface-hover: #f1f5f9;
      --border: rgba(15, 23, 42, 0.09);
      --border-strong: rgba(79, 70, 229, 0.45);
      --text: #0f172a;
      --muted: #64748b;
      --accent: #4f46e5;
      --accent-bg: rgba(79, 70, 229, 0.09);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(900px 380px at 50% -10%, rgba(99, 102, 241, 0.16), transparent 60%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding: 40px 20px 80px;
      transition: background 0.2s ease, color 0.2s ease;
    }
    .wrap { max-width: 1120px; margin: 0 auto; }
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 28px;
    }
    .brand { display: flex; flex-direction: column; gap: 6px; }
    .brand-row { display: flex; align-items: center; gap: 10px; }
    h1 { font-size: 28px; font-weight: 700; letter-spacing: -0.025em; }
    .badge {
      font-size: 11.5px; font-weight: 600;
      padding: 3px 9px; border-radius: 999px;
      background: var(--accent-bg); color: var(--accent);
      border: 1px solid var(--border-strong);
    }
    .subtitle { color: var(--muted); font-size: 14px; }
    .header-actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn {
      font-size: 13px; font-weight: 550;
      padding: 8px 14px; border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface); color: var(--text);
      cursor: pointer; text-decoration: none;
      display: inline-flex; align-items: center; gap: 6px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    .btn:hover { border-color: var(--border-strong); background: var(--surface-hover); }

    .controls {
      display: flex; flex-wrap: wrap; gap: 12px; align-items: center;
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 16px; padding: 14px 16px; margin-bottom: 20px;
    }
    .search {
      flex: 1 1 240px;
      background: var(--bg); color: var(--text);
      border: 1px solid var(--border); border-radius: 10px;
      padding: 9px 14px; font-size: 14px; outline: none;
    }
    .search:focus { border-color: var(--border-strong); }
    .ctrl-group {
      display: flex; align-items: center; gap: 8px;
      font-size: 12.5px; color: var(--muted);
    }
    .ctrl-group input[type="range"] { accent-color: var(--accent); width: 90px; }

    .cats { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
    .cat {
      font-size: 12.5px; font-weight: 550;
      padding: 6px 12px; border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface); color: var(--muted);
      cursor: pointer; text-transform: capitalize;
    }
    .cat.active {
      background: var(--accent-bg); color: var(--accent);
      border-color: var(--border-strong);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
      gap: 12px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px 10px 12px;
      display: flex; flex-direction: column; align-items: center; gap: 12px;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }
    .card:hover {
      transform: translateY(-2px);
      border-color: var(--border-strong);
      background: var(--surface-hover);
    }
    .icon-box {
      height: 52px; display: flex; align-items: center; justify-content: center;
      color: var(--text);
    }
    .icon-name {
      font-size: 11.5px; color: var(--muted);
      text-align: center; word-break: break-word;
    }
    .copy-row { display: flex; gap: 6px; width: 100%; }
    .copy-btn {
      flex: 1; font-size: 11px; font-weight: 600;
      padding: 5px 0; border-radius: 7px;
      border: 1px solid var(--border);
      background: transparent; color: var(--muted);
      cursor: pointer;
    }
    .copy-btn:hover { color: var(--accent); border-color: var(--border-strong); }

    @keyframes zspin { to { transform: rotate(360deg); } }
    .spin { animation: zspin 1.1s linear infinite; }

    .toast {
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #6366f1; color: #fff;
      font-size: 13px; font-weight: 600;
      padding: 9px 18px; border-radius: 999px;
      opacity: 0; pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .empty { text-align: center; color: var(--muted); padding: 48px 0; grid-column: 1 / -1; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <div class="brand-row">
          <h1>Zelyro Icons</h1>
          <span class="badge">v${manifest.version} • ${items.length} icons</span>
        </div>
        <p class="subtitle">24×24 outlined icons inspired by Lucide, Ant Design Icons &amp; Heroicons.</p>
      </div>
      <div class="header-actions">
        <a class="btn" href="${manifest.figmaUrl}" target="_blank" rel="noreferrer">Open in Figma</a>
        <a class="btn" href="https://github.com/zelyro/icons" target="_blank" rel="noreferrer">GitHub</a>
        <button class="btn" id="themeToggle" type="button">Light mode</button>
      </div>
    </header>

    <div class="controls">
      <input id="search" class="search" type="search" placeholder="Search icons (e.g. arrow, eye, loader, theme)..." />
      <label class="ctrl-group">Size <input id="size" type="range" min="16" max="48" step="4" value="24" /> <span id="sizeVal">24px</span></label>
      <label class="ctrl-group">Stroke <input id="stroke" type="range" min="1" max="2.5" step="0.25" value="1.75" /> <span id="strokeVal">1.75</span></label>
      <label class="ctrl-group"><input id="spin" type="checkbox" /> Spin loader</label>
    </div>

    <div class="cats" id="cats"></div>
    <div class="grid" id="grid"></div>
  </div>
  <div class="toast" id="toast">Copied!</div>

  <script>
    const ICONS = ${JSON.stringify(items)};
    let activeCat = 'all';
    const grid = document.getElementById('grid');
    const cats = document.getElementById('cats');
    const search = document.getElementById('search');
    const size = document.getElementById('size');
    const stroke = document.getElementById('stroke');
    const spin = document.getElementById('spin');
    const sizeVal = document.getElementById('sizeVal');
    const strokeVal = document.getElementById('strokeVal');
    const toast = document.getElementById('toast');
    const themeToggle = document.getElementById('themeToggle');

    const categories = ['all', ...new Set(ICONS.map(i => i.category))];

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => toast.classList.remove('show'), 1400);
    }

    function renderCats() {
      cats.innerHTML = '';
      for (const c of categories) {
        const b = document.createElement('button');
        b.className = 'cat' + (c === activeCat ? ' active' : '');
        const count = c === 'all' ? ICONS.length : ICONS.filter(i => i.category === c).length;
        b.textContent = c + ' (' + count + ')';
        b.onclick = () => { activeCat = c; renderCats(); renderGrid(); };
        cats.appendChild(b);
      }
    }

    function copyText(text, label) {
      navigator.clipboard.writeText(text).then(() => showToast(label));
    }

    function renderGrid() {
      const q = search.value.trim().toLowerCase();
      const s = Number(size.value);
      const sw = Number(stroke.value);
      sizeVal.textContent = s + 'px';
      strokeVal.textContent = sw;

      const list = ICONS.filter(i => {
        if (activeCat !== 'all' && i.category !== activeCat) return false;
        if (!q) return true;
        return i.name.includes(q) || i.category.includes(q) || i.tags.some(t => t.includes(q));
      });

      grid.innerHTML = '';
      if (!list.length) {
        grid.innerHTML = '<div class="empty">No matching icons found.</div>';
        return;
      }

      for (const icon of list) {
        const card = document.createElement('div');
        card.className = 'card';
        const isSpin = spin.checked && icon.name === 'loader';
        const svgMarkup = '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' + (isSpin ? ' class="spin"' : '') + '>' + icon.inner + '</svg>';
        const copySvg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' + icon.inner + '</svg>';
        const jsx = '<' + icon.pascal + ' size={' + s + '} strokeWidth={' + sw + '} />';

        card.innerHTML =
          '<div class="icon-box">' + svgMarkup + '</div>' +
          '<div class="icon-name">' + icon.name + '</div>' +
          '<div class="copy-row">' +
            '<button class="copy-btn" data-copy="svg">SVG</button>' +
            '<button class="copy-btn" data-copy="jsx">JSX</button>' +
          '</div>';

        card.querySelector('[data-copy="svg"]').onclick = () => copyText(copySvg, 'Copied ' + icon.name + ' SVG');
        card.querySelector('[data-copy="jsx"]').onclick = () => copyText(jsx, 'Copied ' + icon.pascal + ' JSX');
        grid.appendChild(card);
      }
    }

    themeToggle.onclick = () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      themeToggle.textContent = next === 'light' ? 'Dark mode' : 'Light mode';
    };

    search.oninput = renderGrid;
    size.oninput = renderGrid;
    stroke.oninput = renderGrid;
    spin.onchange = renderGrid;

    renderCats();
    renderGrid();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'preview', 'index.html'), html, 'utf8');
console.log(`Built preview/index.html with ${items.length} icons.`);
