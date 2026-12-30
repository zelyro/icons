let ICONS = [];
let activePack = 'all';
let activeCat = 'all';
let activeColor = 'currentColor';
let selectedIcon = null;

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
  showToast._t = setTimeout(() => t.classList.remove('show'), 1400);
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
  navigator.clipboard.writeText(text).then(() => showToast(label));
}

function renderPackTabs() {
  const coreCount = ICONS.filter(i => i.pack === 'core').length;
  const saasCount = ICONS.filter(i => i.pack === 'saas').length;
  const techCount = ICONS.filter(i => i.pack === 'tech').length;
  const officeCount = ICONS.filter(i => i.pack === 'office').length;
  const mysticCount = ICONS.filter(i => i.pack === 'mystic').length;
  const defs = [
    { id: 'all', label: 'All', count: ICONS.length },
    { id: 'core', label: 'Core UI', count: coreCount },
    { id: 'saas', label: 'SaaS', count: saasCount },
    { id: 'tech', label: 'Tech & AI', count: techCount },
    { id: 'office', label: 'Office', count: officeCount },
    { id: 'mystic', label: 'Mystic', count: mysticCount }
  ];
  const host = $('packTabs');
  host.innerHTML = '';
  for (const d of defs) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pack-tab' + (activePack === d.id ? ' active' : '');
    b.innerHTML = '<span>' + d.label + '</span><span class="pill-count mono">' + d.count + '</span>';
    b.onclick = () => {
      activePack = d.id;
      activeCat = 'all';
      renderPackTabs();
      renderCats();
      renderGrid();
    };
    host.appendChild(b);
  }
}

const CAT_LABELS = { all: 'All', ai: 'AI', devtools: 'DevTools' };
function formatCatLabel(c) {
  return CAT_LABELS[c] || c.charAt(0).toUpperCase() + c.slice(1);
}

function renderCats() {
  const pool = activePack === 'all' ? ICONS : ICONS.filter(i => i.pack === activePack);
  const sortedCats = [...new Set(pool.map(i => i.category))].sort((a, b) => formatCatLabel(a).localeCompare(formatCatLabel(b)));
  const names = ['all', ...sortedCats];
  const host = $('cats');
  host.innerHTML = '';
  for (const c of names) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cat-btn' + (activeCat === c ? ' active' : '');
    const count = c === 'all' ? pool.length : pool.filter(i => i.category === c).length;
    b.innerHTML = '<span>' + formatCatLabel(c) + '</span><span class="cat-count mono">' + count + '</span>';
    b.onclick = () => {
      activeCat = c;
      renderCats();
      renderGrid();
    };
    host.appendChild(b);
  }
}

function updateInspector() {
  if (!selectedIcon) return;
  const s = Number($('size').value);
  const sw = Number($('stroke').value);
  const isSpin = $('spin').checked && selectedIcon.name === 'loader';
  $('inspTitle').textContent = selectedIcon.name;
  $('inspBadges').innerHTML =
    '<span class="tag tag-cat">' + selectedIcon.category + '</span>' +
    selectedIcon.tags.slice(0, 5).map(t => '<span class="tag">' + t + '</span>').join('');
  $('inspStage').innerHTML =
    buildSvg(selectedIcon, 84, sw, activeColor, isSpin ? 'spin' : '') +
    '<span class="stage-spec mono">24×24 · ' + getEffectiveStroke(s, sw) + 'px</span>';
  const sizesEl = $('inspSizes');
  if (sizesEl) {
    sizesEl.innerHTML = [16, 20, 24, 32]
      .map(px => '<div class="size-chip">' + buildSvg(selectedIcon, px, sw, activeColor, isSpin ? 'spin' : '') + '<span class="mono">' + px + '</span></div>')
      .join('');
  }
  $('inspCode').textContent = "import { " + selectedIcon.pascal + " } from '@zelyro/icons';";
}

function openInspector(icon, openOverlay) {
  selectedIcon = icon;
  updateInspector();
  if (openOverlay && window.innerWidth <= 1120) {
    $('inspector').classList.add('open');
    $('backdrop').classList.add('open');
  }
  renderGrid();
}

function closeInspector() {
  $('inspector').classList.remove('open');
  $('backdrop').classList.remove('open');
}

function renderGrid() {
  const q = $('search').value.trim().toLowerCase();
  $('searchClear').classList.toggle('visible', q.length > 0);
  const s = Number($('size').value);
  const sw = Number($('stroke').value);
  $('sizeVal').textContent = s + 'px';
  $('strokeVal').textContent = sw + 'px';
  $('colorVal').textContent = activeColor === 'currentColor' ? 'current' : activeColor;

  const list = ICONS.filter(i => {
    if (activePack !== 'all' && i.pack !== activePack) return false;
    if (activeCat !== 'all' && i.category !== activeCat) return false;
    if (!q) return true;
    return i.name.includes(q) || i.category.includes(q) || i.tags.some(t => t.includes(q));
  });

  $('resultsCount').innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + ICONS.length + ' icons';
  const grid = $('grid');
  grid.classList.toggle('compact', !$('showNames').checked);
  grid.innerHTML = '';

  if (!list.length) {
    grid.innerHTML = '<div class="empty">No icons found for <strong>"' + q.replace(/</g, '&lt;') + '"</strong>.</div>';
    return;
  }

  for (const icon of list) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile' + (selectedIcon && selectedIcon.name === icon.name ? ' active' : '');
    const isSpin = $('spin').checked && icon.name === 'loader';
    const dot = icon.pack === 'mystic'
      ? '<span class="tile-pack-dot" title="Mystic pack"></span>'
      : icon.pack === 'saas'
        ? '<span class="tile-pack-dot saas" title="SaaS pack"></span>'
        : icon.pack === 'tech'
          ? '<span class="tile-pack-dot tech" title="Tech & AI pack"></span>'
          : icon.pack === 'office'
            ? '<span class="tile-pack-dot office" title="Office pack"></span>'
            : '';
    b.innerHTML =
      dot +
      '<span class="tile-copy" role="button" tabindex="0" title="Copy SVG" aria-label="Copy ' + icon.name + ' SVG">' + COPY_MINI_SVG + '</span>' +
      '<div class="tile-icon">' + buildSvg(icon, s, sw, activeColor, isSpin ? 'spin' : '') + '</div>' +
      '<span class="tile-name">' + icon.name + '</span>';
    const copyEl = b.querySelector('.tile-copy');
    copyEl.onclick = (e) => {
      e.stopPropagation();
      const svgText = buildSvg(icon, Number($('size').value), Number($('stroke').value), activeColor);
      navigator.clipboard.writeText(svgText).then(() => {
        showToast('Copied ' + icon.name + ' SVG');
        copyEl.classList.add('copied');
        copyEl.innerHTML = CHECK_MINI_SVG;
        setTimeout(() => {
          copyEl.classList.remove('copied');
          copyEl.innerHTML = COPY_MINI_SVG;
        }, 1200);
      });
    };
    b.onclick = (e) => {
      if (e.shiftKey) {
        copyText(buildSvg(icon, Number($('size').value), Number($('stroke').value), activeColor), 'Copied ' + icon.name + ' SVG');
        return;
      }
      if (e.ctrlKey || e.metaKey) {
        copyText(icon.name, 'Copied "' + icon.name + '"');
        return;
      }
      openInspector(icon, true);
    };
    grid.appendChild(b);
  }
  updateInspector();
}

$('btnCopySvg').onclick = () => {
  if (!selectedIcon) return;
  copyText(buildSvg(selectedIcon, Number($('size').value), Number($('stroke').value), activeColor), 'Copied ' + selectedIcon.name + ' SVG');
};
$('btnCopyJsx').onclick = () => {
  if (!selectedIcon) return;
  const abs = $('absStroke').checked ? ' absoluteStrokeWidth' : '';
  copyText('<' + selectedIcon.pascal + ' size={' + $('size').value + '} strokeWidth={' + $('stroke').value + '}' + abs + ' />', 'Copied ' + selectedIcon.pascal + ' JSX');
};
$('btnCopyImport').onclick = () => {
  if (!selectedIcon) return;
  copyText("import { " + selectedIcon.pascal + " } from '@zelyro/icons';", 'Copied import statement');
};
$('btnDownload').onclick = () => {
  if (!selectedIcon) return;
  const svg = buildSvg(selectedIcon, Number($('size').value), Number($('stroke').value), activeColor);
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = selectedIcon.name + '.svg';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Downloaded ' + selectedIcon.name + '.svg');
};

$('closeInsp').onclick = closeInspector;
$('backdrop').onclick = closeInspector;
$('searchClear').onclick = () => {
  $('search').value = '';
  $('search').focus();
  renderGrid();
};
$('btnMobileCustomize').onclick = () => $('sidebar').classList.toggle('open');

document.querySelectorAll('.style-tab').forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.style !== '24-outlined') {
      showToast(btn.dataset.style.replace('-', ' · ') + ' is planned for the next release');
    }
  };
});

document.querySelectorAll('.swatch').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    activeColor = btn.dataset.color;
    renderGrid();
  };
});
$('colorPicker').oninput = () => {
  document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
  activeColor = $('colorPicker').value;
  renderGrid();
};
$('resetBtn').onclick = () => {
  $('size').value = 24;
  $('stroke').value = 1.75;
  $('absStroke').checked = false;
  $('showNames').checked = true;
  $('spin').checked = false;
  activeColor = 'currentColor';
  document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
  document.querySelector('.swatch-default').classList.add('active');
  renderGrid();
};

$('themeToggle').onclick = () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  updateThemeIcon();
};

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    $('search').focus();
  } else if (e.key === '/' && document.activeElement !== $('search')) {
    e.preventDefault();
    $('search').focus();
  } else if (e.key === 'Escape') {
    closeInspector();
  }
});

['search', 'size', 'stroke'].forEach(id => $(id).addEventListener('input', renderGrid));
['absStroke', 'showNames', 'spin'].forEach(id => $(id).addEventListener('change', renderGrid));

fetch('./icons.json')
  .then(r => r.json())
  .then(data => {
    ICONS = data;
    selectedIcon = ICONS.find(i => i.name === 'yin-yang') || ICONS[0];
    updateThemeIcon();
    renderPackTabs();
    renderCats();
    renderGrid();
  });
