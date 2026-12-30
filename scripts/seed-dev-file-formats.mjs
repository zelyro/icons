import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const OUT_DIR = path.join(ROOT, 'icons', '24', 'outlined', 'office');
fs.mkdirSync(OUT_DIR, { recursive: true });

const svgWrap = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${inner}\n</svg>\n`;

const TOP_BADGE = `<path d="M14 3v4a1 1 0 0 0 1 1h4" /><path d="M5 11V5a2 2 0 0 1 2-2h7l5 5v3" />`;
const FULL_SHEET = `<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" />`;

const DEV_FILE_ICONS = [
  {
    name: 'file-json',
    inner: `${FULL_SHEET}<path d="M10 11.5a1 1 0 0 0-1 1v1.1a1 1 0 0 1-.8 1 1 1 0 0 1 .8 1v1.1a1 1 0 0 0 1 1" /><path d="M14 11.5a1 1 0 0 1 1 1v1.1a1 1 0 0 0 .8 1 1 1 0 0 0-.8 1v1.1a1 1 0 0 1-1 1" />`,
    tags: ['json', 'data', 'api', 'config', 'code', 'file', 'du-lieu']
  },
  {
    name: 'file-xml',
    inner: `${TOP_BADGE}<path d="M3 14.5l3.5 6M6.5 14.5l-3.5 6" /><path d="M9.5 20.5v-6l2.5 3.5 2.5-3.5v6" /><path d="M17.5 14.5v6h3.25" />`,
    tags: ['xml', 'markup', 'html', 'data', 'config', 'file', 'du-lieu']
  },
  {
    name: 'file-sql',
    inner: `${TOP_BADGE}<path d="M6.5 15.3a1.4 1.4 0 0 0-1.2-.8h-.8a1.3 1.3 0 0 0 0 2.6h.9a1.45 1.45 0 0 1 0 2.9h-.9a1.4 1.4 0 0 1-1.2-.8" /><rect x="9.5" y="14.5" width="4" height="6" rx="2" /><path d="M12.25 18.75L14.25 20.75" /><path d="M17.25 14.5v6h3.25" />`,
    tags: ['sql', 'database', 'query', 'db', 'data', 'file', 'co-so-du-lieu']
  },
  {
    name: 'file-md',
    inner: `${TOP_BADGE}<path d="M5.75 20.5v-6l2.75 3.5 2.75-3.5v6" /><path d="M14.25 14.5v6h1a3 3 0 0 0 0-6h-1Z" />`,
    tags: ['md', 'markdown', 'readme', 'docs', 'text', 'file', 'tai-lieu']
  },
  {
    name: 'file-svg',
    inner: `${TOP_BADGE}<path d="M6.5 15.3a1.4 1.4 0 0 0-1.2-.8h-.8a1.3 1.3 0 0 0 0 2.6h.9a1.45 1.45 0 0 1 0 2.9h-.9a1.4 1.4 0 0 1-1.2-.8" /><path d="M9.75 14.5l2 6 2-6" /><path d="M20.5 15.6a1.9 1.9 0 0 0-1.6-1.1h-.3a1.85 1.85 0 0 0-1.85 1.85v2.3a1.85 1.85 0 0 0 1.85 1.85h.3a1.8 1.8 0 0 0 1.7-1.6V18h-1.6" />`,
    tags: ['svg', 'vector', 'icon', 'image', 'graphic', 'file', 'hinh-anh']
  },
  {
    name: 'file-png',
    inner: `${TOP_BADGE}<path d="M3 20.5v-6h1.75a1.75 1.75 0 0 1 0 3.5H3" /><path d="M9.75 20.5v-6l4 6v-6" /><path d="M20.5 15.6a1.9 1.9 0 0 0-1.6-1.1h-.3a1.85 1.85 0 0 0-1.85 1.85v2.3a1.85 1.85 0 0 0 1.85 1.85h.3a1.8 1.8 0 0 0 1.7-1.6V18h-1.6" />`,
    tags: ['png', 'image', 'photo', 'picture', 'transparent', 'file', 'hinh-anh']
  },
  {
    name: 'file-jpg',
    inner: `${TOP_BADGE}<path d="M6.5 14.5v4.2a1.75 1.75 0 0 1-3.25.9" /><path d="M9.75 20.5v-6h1.75a1.75 1.75 0 0 1 0 3.5H9.75" /><path d="M20.5 15.6a1.9 1.9 0 0 0-1.6-1.1h-.3a1.85 1.85 0 0 0-1.85 1.85v2.3a1.85 1.85 0 0 0 1.85 1.85h.3a1.8 1.8 0 0 0 1.7-1.6V18h-1.6" />`,
    tags: ['jpg', 'jpeg', 'image', 'photo', 'picture', 'file', 'hinh-anh']
  }
];

for (const icon of DEV_FILE_ICONS) {
  const filePath = path.join(OUT_DIR, `${icon.name}.svg`);
  fs.writeFileSync(filePath, svgWrap(icon.inner), 'utf8');
}

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existingMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

for (const icon of DEV_FILE_ICONS) {
  const key = `24/outlined/${icon.name}`;
  existingMap.set(key, {
    name: icon.name,
    size: 24,
    theme: 'outlined',
    category: 'office',
    tags: icon.tags
  });
}

manifest.version = '0.7.0';
manifest.icons = [...existingMap.values()];
manifest.count = manifest.icons.length;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const pkgPath = path.join(ROOT, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = '0.7.0';
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

console.log(`Seeded ${DEV_FILE_ICONS.length} technical/media file-format icons. Total icons: ${manifest.count} (v${manifest.version}).`);
