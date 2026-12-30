import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

const OFFICE_ICONS = [
  {
    name: 'printer',
    tags: ['print', 'printer', 'office', 'paper', 'document', 'may-in', 'in-an', 'van-phong'],
    body: '<path d="M6 9V3h12v6" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="7" rx="1" />'
  },
  {
    name: 'paperclip',
    tags: ['attach', 'attachment', 'clip', 'file', 'office', 'dinh-kem', 'kep-giay', 'van-phong'],
    body: '<path d="m21.4 11.1-9.2 9.2a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5" />'
  },
  {
    name: 'pin',
    tags: ['pin', 'tack', 'sticky', 'office', 'attach', 'ghim', 'van-phong'],
    body: '<path d="M12 17v5" /><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1Z" />'
  },
  {
    name: 'bookmark',
    tags: ['bookmark', 'save', 'mark', 'favorite', 'office', 'danh-dau', 'dau-trang'],
    body: '<path d="m19 21-7-4.5L5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />'
  },
  {
    name: 'notebook',
    tags: ['notebook', 'notes', 'memo', 'diary', 'office', 'so-tay', 'ghi-chep', 'van-phong'],
    body: '<path d="M4 6h2M4 10h2M4 14h2M4 18h2" /><rect x="5" y="3" width="15" height="18" rx="2" /><path d="M10 8h6M10 12h6M10 16h4" />'
  },
  {
    name: 'book-open',
    tags: ['book', 'docs', 'manual', 'wiki', 'guide', 'office', 'tai-lieu', 'sach', 'huong-dan'],
    body: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22Z" /><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2Z" />'
  },
  {
    name: 'presentation',
    tags: ['slide', 'deck', 'powerpoint', 'present', 'meeting', 'office', 'trinh-chieu', 'thuyet-trinh'],
    body: '<path d="M2 4h20" /><rect x="4" y="4" width="16" height="12" rx="1.5" /><path d="m12 16-4 5M12 16l4 5M12 16v4" />'
  },
  {
    name: 'table',
    tags: ['table', 'sheet', 'grid', 'excel', 'rows', 'office', 'bang', 'bang-bieu'],
    body: '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9.5h18M3 15h18M9.5 9.5V20M15 9.5V20" />'
  },
  {
    name: 'file-archive',
    tags: ['zip', 'rar', 'compress', 'archive', 'file', 'office', 'file-nen', 'nen'],
    body: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="M10 10h2M10 13h2M10 16h2" /><rect x="9" y="16" width="4" height="3" rx="0.5" />'
  },
  {
    name: 'file-signature',
    tags: ['sign', 'signature', 'contract', 'esign', 'legal', 'office', 'ky-so', 'chu-ky', 'hop-dong'],
    body: '<path d="M14 3H7a2 2 0 0 0-2 2v5" /><path d="M14 3v5h5v11a2 2 0 0 1-2 2h-4" /><path d="M14 3l5 5" /><path d="M3 18c1.5-2 2.5-2 3.5 0s2 2 3.5-1l1-2" /><path d="M3 21h9" />'
  },
  {
    name: 'stamp',
    tags: ['stamp', 'seal', 'approve', 'official', 'office', 'dong-dau', 'cong-van', 'phe-duyet'],
    body: '<path d="M5 21h14" /><path d="M6 17h12v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2Z" /><path d="M10 17v-3a2 2 0 0 0-1-1.7 3.5 3.5 0 1 1 6 0 2 2 0 0 0-1 1.7v3" />'
  },
  {
    name: 'scissors',
    tags: ['cut', 'scissors', 'trim', 'edit', 'office', 'cat', 'chinh-sua'],
    body: '<circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />'
  },
  {
    name: 'link',
    tags: ['link', 'url', 'chain', 'hyperlink', 'office', 'lien-ket', 'duong-dan'],
    body: '<path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4L11.2 5.8" /><path d="M14 11a4.5 4.5 0 0 0-6.4-.4L4.8 13.4a4.5 4.5 0 0 0 6.4 6.4l1.6-1.6" />'
  },
  {
    name: 'align-left',
    tags: ['align', 'text', 'editor', 'word', 'paragraph', 'office', 'can-le', 'soan-thao'],
    body: '<path d="M4 6h16M4 10h10M4 14h14M4 18h8" />'
  },
  {
    name: 'list-todo',
    tags: ['todo', 'task', 'checklist', 'done', 'office', 'cong-viec', 'danh-sach'],
    body: '<rect x="3" y="4.5" width="5" height="5" rx="1" /><path d="M12 7h9M12 17h9" /><path d="m3 16.5 2 2 4-4" />'
  },
  {
    name: 'inbox',
    tags: ['inbox', 'tray', 'mail', 'incoming', 'office', 'hop-thu', 'van-thu'],
    body: '<path d="M21 12h-5l-2 3h-4l-2-3H3" /><path d="M5.5 5h13l2.5 7v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6l2.5-7Z" />'
  },
  {
    name: 'archive',
    tags: ['archive', 'box', 'storage', 'record', 'office', 'luu-tru', 'ho-so'],
    body: '<rect x="2.5" y="4" width="19" height="4.5" rx="1" /><path d="M4 8.5v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-10" /><path d="M10 13h4" />'
  },
  {
    name: 'folder-plus',
    tags: ['folder', 'new', 'create', 'directory', 'office', 'thu-muc', 'tao-moi'],
    body: '<path d="M3 6a2 2 0 0 1 2-2h4.5l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" /><path d="M12 10.5v5M9.5 13h5" />'
  }
];

const dir = path.join(ROOT, 'icons', '24', 'outlined', 'office');
fs.mkdirSync(dir, { recursive: true });

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existingMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

let added = 0;
for (const icon of OFFICE_ICONS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${icon.body}\n</svg>\n`;
  fs.writeFileSync(path.join(dir, `${icon.name}.svg`), svg, 'utf8');

  const key = `24/outlined/${icon.name}`;
  const entry = {
    name: icon.name,
    size: 24,
    theme: 'outlined',
    category: 'office',
    tags: icon.tags
  };
  if (!existingMap.has(key)) {
    manifest.icons.push(entry);
    existingMap.set(key, entry);
    added++;
  } else {
    Object.assign(existingMap.get(key), entry);
  }
}

manifest.version = '0.5.0';
manifest.count = manifest.icons.length;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`Seeded ${OFFICE_ICONS.length} Office icons (${added} new). Total in manifest: ${manifest.count}.`);
