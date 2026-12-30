import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const OUT_DIR = path.join(ROOT, 'icons', '24', 'outlined', 'office');
fs.mkdirSync(OUT_DIR, { recursive: true });

const svgWrap = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${inner}\n</svg>\n`;

// Shared dog-eared sheet tops/silhouettes (Spec 001 + Tabler/Phosphor benchmarks)
const TOP_BADGE = `<path d="M14 3v4a1 1 0 0 0 1 1h4" /><path d="M5 11V5a2 2 0 0 1 2-2h7l5 5v3" />`;
const FULL_SHEET = `<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" />`;

const FILE_FORMAT_ICONS = [
  // --- Extension Badge Style (DOC / XLS / PPT / PDF / CSV / TXT / ZIP) ---
  {
    name: 'file-doc',
    inner: `${TOP_BADGE}<path d="M3.25 14.5v6h1a3 3 0 0 0 0-6h-1Z" /><rect x="10" y="14.5" width="4" height="6" rx="2" /><path d="M20.75 15.8a2 2 0 0 0-1.7-1.3h-.35a1.75 1.75 0 0 0-1.7 1.75v2.5a1.75 1.75 0 0 0 1.7 1.75h.35a2 2 0 0 0 1.7-1.3" />`,
    tags: ['doc', 'docx', 'word', 'file', 'document', 'office', 'van-ban', 'tai-lieu']
  },
  {
    name: 'file-xls',
    inner: `${TOP_BADGE}<path d="M3.5 14.5l4 6M7.5 14.5l-4 6" /><path d="M10.5 14.5v6H14" /><path d="M20.5 15.3a1.5 1.5 0 0 0-1.3-.8h-.9a1.4 1.4 0 0 0 0 2.8h1a1.5 1.5 0 0 1 0 3h-1a1.5 1.5 0 0 1-1.3-.8" />`,
    tags: ['xls', 'xlsx', 'excel', 'spreadsheet', 'sheet', 'file', 'office', 'bang-tinh']
  },
  {
    name: 'file-ppt',
    inner: `${TOP_BADGE}<path d="M3.25 20.5v-6h1.8a1.75 1.75 0 0 1 0 3.5h-1.8" /><path d="M10 20.5v-6h1.8a1.75 1.75 0 0 1 0 3.5H10" /><path d="M16.75 14.5h4M18.75 14.5v6" />`,
    tags: ['ppt', 'pptx', 'powerpoint', 'slide', 'presentation', 'file', 'office', 'trinh-chieu']
  },
  {
    name: 'file-pdf',
    inner: `${TOP_BADGE}<path d="M3.25 20.5v-6h1.8a1.75 1.75 0 0 1 0 3.5h-1.8" /><path d="M10 14.5v6h1a3 3 0 0 0 0-6h-1Z" /><path d="M20.75 14.5h-3.5v6M17.25 17.5h2.75" />`,
    tags: ['pdf', 'acrobat', 'document', 'export', 'file', 'office', 'tai-lieu']
  },
  {
    name: 'file-csv',
    inner: `${TOP_BADGE}<path d="M7 15.8a2 2 0 0 0-1.7-1.3h-.3a1.75 1.75 0 0 0-1.75 1.75v2.5a1.75 1.75 0 0 0 1.75 1.75h.3a2 2 0 0 0 1.7-1.3" /><path d="M13.8 15.3a1.5 1.5 0 0 0-1.3-.8h-.9a1.4 1.4 0 0 0 0 2.8h1a1.5 1.5 0 0 1 0 3h-1a1.5 1.5 0 0 1-1.3-.8" /><path d="M16.75 14.5l2 6 2-6" />`,
    tags: ['csv', 'excel', 'data', 'export', 'import', 'table', 'file', 'du-lieu', 'bang-tinh']
  },
  {
    name: 'file-txt',
    inner: `${TOP_BADGE}<path d="M3.25 14.5h4M5.25 14.5v6" /><path d="M10 14.5l4 6M14 14.5l-4 6" /><path d="M16.75 14.5h4M18.75 14.5v6" />`,
    tags: ['txt', 'text', 'plain', 'note', 'log', 'file', 'office', 'van-ban']
  },
  {
    name: 'file-zip',
    inner: `${TOP_BADGE}<path d="M3.5 14.5h4l-4 6h4" /><path d="M12 14.5v6" /><path d="M16.5 20.5v-6h2a1.75 1.75 0 0 1 0 3.5h-2" />`,
    tags: ['zip', 'rar', 'archive', 'compress', 'bundle', 'file', 'office', 'file-nen']
  },

  // --- Office Emblem Style (W / X / P inside closed page) ---
  {
    name: 'file-word',
    inner: `${FULL_SHEET}<path d="M8.5 12l1.6 5.5L12 13l1.9 4.5L15.5 12" />`,
    tags: ['word', 'doc', 'docx', 'microsoft', 'office', 'document', 'file', 'soan-thao']
  },
  {
    name: 'file-excel',
    inner: `${FULL_SHEET}<path d="M9 11.75l6 5.5M15 11.75l-6 5.5" />`,
    tags: ['excel', 'xls', 'xlsx', 'microsoft', 'office', 'spreadsheet', 'file', 'bang-tinh']
  },
  {
    name: 'file-powerpoint',
    inner: `${FULL_SHEET}<path d="M9.75 17.75v-6h2.6a1.9 1.9 0 0 1 0 3.8h-2.6" />`,
    tags: ['powerpoint', 'ppt', 'pptx', 'microsoft', 'office', 'slide', 'file', 'trinh-chieu']
  }
];

for (const icon of FILE_FORMAT_ICONS) {
  const filePath = path.join(OUT_DIR, `${icon.name}.svg`);
  fs.writeFileSync(filePath, svgWrap(icon.inner), 'utf8');
}

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existingMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

for (const icon of FILE_FORMAT_ICONS) {
  const key = `24/outlined/${icon.name}`;
  existingMap.set(key, {
    name: icon.name,
    size: 24,
    theme: 'outlined',
    category: 'office',
    tags: icon.tags
  });
}

manifest.version = '0.6.0';
manifest.icons = [...existingMap.values()];
manifest.count = manifest.icons.length;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const pkgPath = path.join(ROOT, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = '0.6.0';
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

console.log(`Seeded ${FILE_FORMAT_ICONS.length} file-format icons. Total icons: ${manifest.count} (v${manifest.version}).`);
