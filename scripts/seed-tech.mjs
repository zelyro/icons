import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const ICONS = [
  // media (6)
  {
    name: 'play',
    category: 'media',
    tags: ['play', 'start', 'video', 'audio', 'phat'],
    inner: '<polygon points="6 4 20 12 6 20 6 4" />',
  },
  {
    name: 'pause',
    category: 'media',
    tags: ['pause', 'stop', 'media', 'tam-dung'],
    inner: '<rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" />',
  },
  {
    name: 'volume-2',
    category: 'media',
    tags: ['volume', 'sound', 'audio', 'speaker', 'am-thanh', 'loa'],
    inner: '<path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" />',
  },
  {
    name: 'image',
    category: 'media',
    tags: ['image', 'photo', 'picture', 'gallery', 'anh', 'hinh'],
    inner: '<rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="m21 15-4.5-4.5L7 20" />',
  },
  {
    name: 'video',
    category: 'media',
    tags: ['video', 'camera', 'record', 'movie', 'quay-phim'],
    inner: '<rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" />',
  },
  {
    name: 'music',
    category: 'media',
    tags: ['music', 'audio', 'song', 'melody', 'nhac', 'am-nhac'],
    inner: '<path d="M9 18V6l11-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" />',
  },

  // communication (6)
  {
    name: 'mail',
    category: 'communication',
    tags: ['mail', 'email', 'inbox', 'message', 'thu', 'lien-he'],
    inner: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6 8.5-6" />',
  },
  {
    name: 'message-square',
    category: 'communication',
    tags: ['message', 'chat', 'comment', 'feedback', 'tin-nhan', 'binh-luan'],
    inner: '<path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z" />',
  },
  {
    name: 'phone',
    category: 'communication',
    tags: ['phone', 'call', 'contact', 'support', 'dien-thoai', 'goi'],
    inner: '<path d="M20.5 16.5v2.5a2 2 0 0 1-2.2 2A18 18 0 0 1 3 5.7 2 2 0 0 1 5 3.5h2.5a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8.5 11a14 14 0 0 0 4.5 4.5l1.1-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />',
  },
  {
    name: 'send',
    category: 'communication',
    tags: ['send', 'submit', 'message', 'paper-plane', 'gui'],
    inner: '<path d="M21 3 10 14" /><path d="m21 3-6.5 18-4.5-7L3 9.5Z" />',
  },
  {
    name: 'share-2',
    category: 'communication',
    tags: ['share', 'social', 'network', 'export', 'chia-se'],
    inner: '<circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.8 7.6-4.1" /><path d="m8.2 13.2 7.6 4.1" />',
  },
  {
    name: 'globe',
    category: 'communication',
    tags: ['globe', 'web', 'world', 'language', 'internet', 'the-gioi'],
    inner: '<circle cx="12" cy="12" r="9" /><path d="M3.2 9h17.6" /><path d="M3.2 15h17.6" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" />',
  },

  // devtools (6)
  {
    name: 'code',
    category: 'devtools',
    tags: ['code', 'dev', 'programming', 'syntax', 'ma-nguon'],
    inner: '<path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m13.5 5-3 14" />',
  },
  {
    name: 'terminal',
    category: 'devtools',
    tags: ['terminal', 'console', 'cli', 'shell', 'command', 'dong-lenh'],
    inner: '<path d="m5 7 5 5-5 5" /><path d="M12 17h7" />',
  },
  {
    name: 'git-branch',
    category: 'devtools',
    tags: ['git', 'branch', 'version', 'repo', 'nhanh'],
    inner: '<circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M6 8.5v7" /><path d="M18 8.5c0 4-3 5-9.5 5" />',
  },
  {
    name: 'bug',
    category: 'devtools',
    tags: ['bug', 'debug', 'issue', 'error', 'fix', 'loi'],
    inner: '<rect x="8" y="7" width="8" height="11" rx="4" /><path d="M12 7V4" /><path d="M9.5 5.5 8 4" /><path d="M14.5 5.5 16 4" /><path d="M4 12h4M16 12h4" /><path d="m5 17 3-2M19 17l-3-2M5 8l3 1.5M19 8l-3 1.5" />',
  },
  {
    name: 'cpu',
    category: 'devtools',
    tags: ['cpu', 'chip', 'processor', 'hardware', 'server', 'vi-xu-ly'],
    inner: '<rect x="6.5" y="6.5" width="11" height="11" rx="2" /><rect x="10" y="10" width="4" height="4" rx="0.5" /><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />',
  },
  {
    name: 'zap',
    category: 'devtools',
    tags: ['zap', 'lightning', 'fast', 'power', 'energy', 'nhanh'],
    inner: '<path d="M13 2.5 4.5 13H12l-1 8.5 8.5-10.5H12l1-8.5Z" />',
  },

  // ai (6)
  {
    name: 'bot',
    category: 'ai',
    tags: ['bot', 'ai', 'agent', 'assistant', 'robot', 'tro-ly'],
    inner: '<path d="M12 4v3" /><circle cx="12" cy="3.5" r="1" /><rect x="4" y="7" width="16" height="12" rx="3" /><circle cx="9.5" cy="13" r="1" /><circle cx="14.5" cy="13" r="1" /><path d="M9.5 16.5h5" />',
  },
  {
    name: 'brain',
    category: 'ai',
    tags: ['brain', 'ai', 'intelligence', 'ml', 'model', 'tri-tue'],
    inner: '<path d="M9.5 4.5a3 3 0 0 0-3 3c-1.7 0-3 1.3-3 3 0 .9.4 1.8 1 2.3-.5.6-.8 1.3-.8 2.2 0 1.7 1.3 3 3 3 .2 1.4 1.4 2.5 2.8 2.5 1.4 0 2.5-1.1 2.5-2.5V7a2.5 2.5 0 0 0-2.5-2.5Z" /><path d="M14.5 4.5a3 3 0 0 1 3 3c1.7 0 3 1.3 3 3 0 .9-.4 1.8-1 2.3.5.6.8 1.3.8 2.2 0 1.7-1.3 3-3 3-.2 1.4-1.4 2.5-2.8 2.5-1.4 0-2.5-1.1-2.5-2.5V7a2.5 2.5 0 0 1 2.5-2.5Z" />',
  },
  {
    name: 'wand-2',
    category: 'ai',
    tags: ['wand', 'magic', 'ai', 'generate', 'prompt', 'tao-tu-dong'],
    inner: '<path d="m14.5 6.5 3 3" /><path d="M4 20 17.5 6.5a2.12 2.12 0 0 0-3-3L1 17" /><path d="M19 14v3M17.5 15.5h3" /><path d="M6 3v3M4.5 4.5h3" />',
  },
  {
    name: 'message-circle-code',
    category: 'ai',
    tags: ['ai', 'chat', 'prompt', 'copilot', 'code', 'hoi-dap'],
    inner: '<path d="M21 12a9 9 0 0 1-13.2 8L3 21l1.2-4.6A9 9 0 1 1 21 12Z" /><path d="m10 9.5-2.5 2.5 2.5 2.5" /><path d="m14 9.5 2.5 2.5-2.5 2.5" />',
  },
  {
    name: 'scan',
    category: 'ai',
    tags: ['scan', 'vision', 'ocr', 'qr', 'detect', 'quet'],
    inner: '<path d="M4 8V6a2 2 0 0 1 2-2h2" /><path d="M16 4h2a2 2 0 0 1 2 2v2" /><path d="M20 16v2a2 2 0 0 1-2 2h-2" /><path d="M8 20H6a2 2 0 0 1-2-2v-2" /><path d="M7 12h10" />',
  },
  {
    name: 'network',
    category: 'ai',
    tags: ['network', 'graph', 'nodes', 'workflow', 'api', 'mang-luoi'],
    inner: '<rect x="9.5" y="3" width="5" height="4.5" rx="1" /><rect x="3" y="16.5" width="5" height="4.5" rx="1" /><rect x="16" y="16.5" width="5" height="4.5" rx="1" /><path d="M12 7.5v4.5" /><path d="M5.5 16.5V12h13v4.5" />',
  },
];

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existing = new Set(manifest.icons.map((i) => i.name));

let added = 0;
for (const icon of ICONS) {
  const dir = path.join(ROOT, 'icons', '24', 'outlined', icon.category);
  fs.mkdirSync(dir, { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icon.inner}</svg>\n`;
  fs.writeFileSync(path.join(dir, `${icon.name}.svg`), svg, 'utf8');

  if (!existing.has(icon.name)) {
    manifest.icons.push({
      name: icon.name,
      size: 24,
      theme: 'outlined',
      category: icon.category,
      tags: icon.tags,
    });
    added++;
  }
}

manifest.version = '0.3.0';
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const pkgPath = path.join(ROOT, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = '0.3.0';
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

console.log(`Seeded ${ICONS.length} tech/media/AI icons (${added} new in manifest). Total: ${manifest.icons.length}`);
