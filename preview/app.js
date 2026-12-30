let ICONS = [];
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
