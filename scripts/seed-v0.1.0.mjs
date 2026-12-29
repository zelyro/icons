import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

const ICONS = [
  // Navigation (8)
  {
    name: 'arrow-up', category: 'navigation',
    tags: ['arrow', 'up', 'north', 'top', 'direction'],
    body: '<path d="M12 19V5" /><path d="m6 11 6-6 6 6" />'
  },
  {
    name: 'arrow-down', category: 'navigation',
    tags: ['arrow', 'down', 'south', 'bottom', 'direction'],
    body: '<path d="M12 5v14" /><path d="m18 13-6 6-6-6" />'
  },
  {
    name: 'arrow-left', category: 'navigation',
    tags: ['arrow', 'left', 'back', 'previous', 'direction'],
    body: '<path d="M19 12H5" /><path d="m11 18-6-6 6-6" />'
  },
  {
    name: 'arrow-right', category: 'navigation',
    tags: ['arrow', 'right', 'next', 'forward', 'direction'],
    body: '<path d="M5 12h14" /><path d="m13 6 6 6-6 6" />'
  },
  {
    name: 'chevron-up', category: 'navigation',
    tags: ['chevron', 'up', 'collapse', 'arrow'],
    body: '<path d="m6 15 6-6 6 6" />'
  },
  {
    name: 'chevron-down', category: 'navigation',
    tags: ['chevron', 'down', 'expand', 'dropdown', 'arrow'],
    body: '<path d="m6 9 6 6 6-6" />'
  },
  {
    name: 'chevron-left', category: 'navigation',
    tags: ['chevron', 'left', 'back', 'previous'],
    body: '<path d="m15 18-6-6 6-6" />'
  },
  {
    name: 'chevron-right', category: 'navigation',
    tags: ['chevron', 'right', 'next', 'forward'],
    body: '<path d="m9 18 6-6-6-6" />'
  },

  // Actions (10)
  {
    name: 'plus', category: 'actions',
    tags: ['plus', 'add', 'create', 'new'],
    body: '<path d="M12 5v14" /><path d="M5 12h14" />'
  },
  {
    name: 'minus', category: 'actions',
    tags: ['minus', 'remove', 'subtract', 'dash'],
    body: '<path d="M5 12h14" />'
  },
  {
    name: 'x', category: 'actions',
    tags: ['close', 'cancel', 'dismiss', 'remove', 'cross'],
    body: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />'
  },
  {
    name: 'check', category: 'actions',
    tags: ['check', 'done', 'success', 'confirm', 'tick'],
    body: '<path d="m5 12.5 4.5 4.5L19 7.5" />'
  },
  {
    name: 'search', category: 'actions',
    tags: ['search', 'find', 'magnifier', 'lookup', 'filter'],
    body: '<circle cx="11" cy="11" r="7" /><path d="m20 20-4.1-4.1" />'
  },
  {
    name: 'copy', category: 'actions',
    tags: ['copy', 'duplicate', 'clipboard', 'clone'],
    body: '<rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />'
  },
  {
    name: 'trash', category: 'actions',
    tags: ['trash', 'delete', 'remove', 'bin', 'discard'],
    body: '<path d="M4 7h16" /><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" /><path d="M10 11v6" /><path d="M14 11v6" />'
  },
  {
    name: 'edit', category: 'actions',
    tags: ['edit', 'pencil', 'modify', 'write', 'update'],
    body: '<path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />'
  },
  {
    name: 'download', category: 'actions',
    tags: ['download', 'save', 'export', 'arrow-down'],
    body: '<path d="M12 4v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1" />'
  },
  {
    name: 'upload', category: 'actions',
    tags: ['upload', 'import', 'share', 'arrow-up'],
    body: '<path d="M12 15V4" /><path d="m7.5 8.5 4.5-4.5 4.5 4.5" /><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1" />'
  },

  // Interface (10)
  {
    name: 'menu', category: 'interface',
    tags: ['menu', 'hamburger', 'navigation', 'bars', 'list'],
    body: '<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />'
  },
  {
    name: 'settings', category: 'interface',
    tags: ['settings', 'gear', 'cog', 'preferences', 'config'],
    body: '<circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />'
  },
  {
    name: 'home', category: 'interface',
    tags: ['home', 'house', 'dashboard', 'main'],
    body: '<path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5" /><path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6" />'
  },
  {
    name: 'user', category: 'interface',
    tags: ['user', 'person', 'profile', 'account', 'avatar'],
    body: '<circle cx="12" cy="8" r="4" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" />'
  },
  {
    name: 'bell', category: 'interface',
    tags: ['bell', 'notification', 'alert', 'ring'],
    body: '<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9Z" /><path d="M10.2 20a2 2 0 0 0 3.6 0" />'
  },
  {
    name: 'eye', category: 'interface',
    tags: ['eye', 'view', 'show', 'visible', 'preview'],
    body: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" />'
  },
  {
    name: 'eye-off', category: 'interface',
    tags: ['eye-off', 'hide', 'hidden', 'invisible', 'password'],
    body: '<path d="M9.9 5.7A9.4 9.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16.5 16.5 0 0 1-3.1 4" /><path d="M6.6 6.6A16.5 16.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.3 9.3 0 0 0 4.3-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /><path d="m3 3 18 18" />'
  },
  {
    name: 'lock', category: 'interface',
    tags: ['lock', 'security', 'password', 'private', 'secure'],
    body: '<rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /><path d="M12 15v2" />'
  },
  {
    name: 'external-link', category: 'interface',
    tags: ['external', 'link', 'open', 'new-tab', 'out'],
    body: '<path d="M15 4h5v5" /><path d="M10 14 20 4" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />'
  },
  {
    name: 'layers', category: 'interface',
    tags: ['layers', 'stack', 'ui', 'design', 'components'],
    body: '<path d="m12 3 9 4.5L12 12 3 7.5 12 3Z" /><path d="m3 12 9 4.5 9-4.5" /><path d="m3 16.5 9 4.5 9-4.5" />'
  },

  // Status (5)
  {
    name: 'info', category: 'status',
    tags: ['info', 'information', 'help', 'about', 'circle'],
    body: '<circle cx="12" cy="12" r="9.5" /><path d="M12 16v-4" /><path d="M12 8h.01" />'
  },
  {
    name: 'alert-circle', category: 'status',
    tags: ['alert', 'warning', 'error', 'exclamation', 'circle'],
    body: '<circle cx="12" cy="12" r="9.5" /><path d="M12 8v4.5" /><path d="M12 16h.01" />'
  },
  {
    name: 'alert-triangle', category: 'status',
    tags: ['alert', 'warning', 'danger', 'caution', 'triangle'],
    body: '<path d="M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4" /><path d="M12 17h.01" />'
  },
  {
    name: 'check-circle', category: 'status',
    tags: ['check', 'success', 'verified', 'done', 'circle'],
    body: '<circle cx="12" cy="12" r="9.5" /><path d="m8.5 12.2 2.4 2.4 4.8-4.8" />'
  },
  {
    name: 'loader', category: 'status',
    tags: ['loader', 'spinner', 'loading', 'progress', 'sync'],
    body: '<path d="M12 3v3" /><path d="M12 18v3" /><path d="m5.6 5.6 2.1 2.1" /><path d="m16.3 16.3 2.1 2.1" /><path d="M3 12h3" /><path d="M18 12h3" /><path d="m5.6 18.4 2.1-2.1" /><path d="m16.3 7.7 2.1-2.1" />'
  },

  // Theme (3)
  {
    name: 'sun', category: 'theme',
    tags: ['sun', 'light', 'mode', 'day', 'brightness'],
    body: '<circle cx="12" cy="12" r="4" /><path d="M12 3v2" /><path d="M12 19v2" /><path d="m5.6 5.6 1.4 1.4" /><path d="m17 17 1.4 1.4" /><path d="M3 12h2" /><path d="M19 12h2" /><path d="m5.6 18.4 1.4-1.4" /><path d="m17 7 1.4-1.4" />'
  },
  {
    name: 'moon', category: 'theme',
    tags: ['moon', 'dark', 'mode', 'night', 'theme'],
    body: '<path d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.5 8.5 0 1 0 10.7 10.7Z" />'
  },
  {
    name: 'monitor', category: 'theme',
    tags: ['monitor', 'system', 'screen', 'desktop', 'display'],
    body: '<rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8" /><path d="M12 16v4" />'
  },

  // Mystic / Xianxia (8)
  {
    name: 'yin-yang', category: 'mystic',
    tags: ['yin-yang', 'taijitu', 'balance', 'dao', 'mystic', 'eastern', 'am-duong'],
    body: '<circle cx="12" cy="12" r="9.5" /><path d="M12 2.5a4.75 4.75 0 0 1 0 9.5 4.75 4.75 0 0 0 0 9.5" /><circle cx="12" cy="7.25" r="1.25" fill="currentColor" stroke="none" /><circle cx="12" cy="16.75" r="1.25" />'
  },
  {
    name: 'moon-star', category: 'mystic',
    tags: ['moon', 'star', 'night', 'celestial', 'mystic', 'fantasy'],
    body: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" /><path d="M17.5 4.5v3.5" /><path d="M15.75 6.25h3.5" />'
  },
  {
    name: 'sparkles', category: 'mystic',
    tags: ['sparkles', 'magic', 'qi', 'aura', 'star', 'mystic', 'xianxia'],
    body: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />'
  },
  {
    name: 'flame', category: 'mystic',
    tags: ['flame', 'fire', 'spirit', 'element', 'mystic', 'xianxia'],
    body: '<path d="M12 21a7 7 0 0 0 7-7c0-4-3-6.5-4.5-10-1 2.2-2.2 3.2-3.5 3.5C11 5.2 10 3.8 9 2.5 7 6.5 5 9.5 5 14a7 7 0 0 0 7 7Z" /><path d="M12 21a3 3 0 0 0 3-3c0-1.7-1.2-2.8-2.3-4.5-.8 1.2-1.8 1.9-2.7 2.5A3 3 0 0 0 12 21Z" />'
  },
  {
    name: 'lotus', category: 'mystic',
    tags: ['lotus', 'flower', 'zen', 'meditation', 'spirit', 'mystic', 'eastern'],
    body: '<path d="M12 4.5c2.2 2.4 3.2 5.3 3.2 8.2 0 2.5-1.2 4.8-3.2 6.3-2-1.5-3.2-3.8-3.2-6.3 0-2.9 1-5.8 3.2-8.2Z" /><path d="M12 19c-3.4-.5-6.2-2.3-7.8-5.5 1.8-.8 3.7-.7 5.3.2" /><path d="M12 19c3.4-.5 6.2-2.3 7.8-5.5-1.8-.8-3.7-.7-5.3.2" /><path d="M4.5 19h15" />'
  },
  {
    name: 'sword', category: 'mystic',
    tags: ['sword', 'blade', 'weapon', 'flying-sword', 'xianxia', 'mystic', 'fantasy'],
    body: '<path d="M19.5 4.5 10 14" /><path d="M19.5 4.5l-1 4.5L11 16.5 7.5 13 15 5.5l4.5-1Z" /><path d="M6.5 11.5 12.5 17.5" /><path d="M8.5 15.5 5 19" /><path d="M4 18l2 2" />'
  },
  {
    name: 'compass', category: 'mystic',
    tags: ['compass', 'bagua', 'feng-shui', 'array', 'direction', 'mystic'],
    body: '<circle cx="12" cy="12" r="9.5" /><polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" /><circle cx="12" cy="12" r="1" />'
  },
  {
    name: 'scroll', category: 'mystic',
    tags: ['scroll', 'manual', 'talisman', 'scripture', 'mystic', 'xianxia', 'fantasy'],
    body: '<path d="M8 5a2 2 0 0 0-2 2v11a2 2 0 0 1-2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 1 2-2H8Z" /><path d="M19 5a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1h-3" /><path d="M9.5 9.5h4.5" /><path d="M9.5 13h4.5" /><path d="M9.5 16.5h2.5" />'
  }
];

const manifestIcons = [];

for (const icon of ICONS) {
  const dir = path.join(ROOT, 'icons', '24', 'outlined', icon.category);
  fs.mkdirSync(dir, { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${icon.body}\n</svg>\n`;
  fs.writeFileSync(path.join(dir, `${icon.name}.svg`), svg, 'utf8');
  manifestIcons.push({
    name: icon.name,
    size: 24,
    theme: 'outlined',
    category: icon.category,
    tags: icon.tags
  });
}

fs.writeFileSync(
  path.join(ROOT, 'manifest.json'),
  JSON.stringify(
    {
      name: '@zelyro/icons',
      version: '0.1.0',
      figmaUrl: 'https://www.figma.com/design/dUM1jhwDuAZalMMf1i0skx',
      count: manifestIcons.length,
      icons: manifestIcons
    },
    null,
    2
  ) + '\n',
  'utf8'
);

console.log(`Generated ${ICONS.length} SVGs and manifest.json.`);
