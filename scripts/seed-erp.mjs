import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

const ERP_ICONS = [
  // Analytics & Sales Pipeline (3)
  {
    name: 'target',
    category: 'analytics',
    tags: ['target', 'kpi', 'goal', 'lead', 'crm', 'objective', 'muc-tieu', 'ban-hang'],
    body: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" />'
  },
  {
    name: 'kanban',
    category: 'analytics',
    tags: ['kanban', 'pipeline', 'board', 'crm', 'deal', 'stage', 'quy-trinh', 'ban-hang'],
    body: '<rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 7v7" /><path d="M12 7v4" /><path d="M16 7v9" />'
  },
  {
    name: 'line-chart',
    category: 'analytics',
    tags: ['chart', 'line', 'revenue', 'forecast', 'analytics', 'trend', 'bieu-do', 'doanh-thu'],
    body: '<path d="M4 4v16h16" /><path d="m7 15 4-4 3 3 5-6" />'
  },

  // Organization, HRM & Admin (7)
  {
    name: 'user-minus',
    category: 'organization',
    tags: ['user', 'remove', 'offboarding', 'resign', 'hrm', 'delete', 'nghi-viec', 'nhan-su'],
    body: '<circle cx="9.5" cy="8" r="3.5" /><path d="M3 20a6.5 6.5 0 0 1 13 0" /><path d="M16 11h6" />'
  },
  {
    name: 'user-cog',
    category: 'organization',
    tags: ['admin', 'user', 'settings', 'role', 'rbac', 'account', 'quan-tri', 'phan-quyen'],
    body: '<circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="18.5" cy="16.5" r="2.2" /><path d="M18.5 12.8v1.5M18.5 18.7v1.5M14.8 16.5h1.5M20.7 16.5h1.5" />'
  },
  {
    name: 'id-card',
    category: 'organization',
    tags: ['id', 'card', 'badge', 'employee', 'profile', 'hrm', 'the-nhan-vien', 'nhan-su'],
    body: '<rect x="2.5" y="5" width="19" height="14" rx="2" /><circle cx="8" cy="10.5" r="2" /><path d="M5.5 15.5a2.8 2.8 0 0 1 5 0" /><path d="M13.5 10h4.5M13.5 14h3" />'
  },
  {
    name: 'award',
    category: 'organization',
    tags: ['award', 'reward', 'kpi', 'performance', 'medal', 'hrm', 'khen-thuong', 'nhan-su'],
    body: '<circle cx="12" cy="9" r="5.5" /><path d="M9 13.7 7.5 21 12 18.5 16.5 21 15 13.7" />'
  },
  {
    name: 'graduation-cap',
    category: 'organization',
    tags: ['training', 'learning', 'lms', 'education', 'onboarding', 'hrm', 'dao-tao', 'nhan-su'],
    body: '<path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" /><path d="M22 10v5" />'
  },
  {
    name: 'badge-check',
    category: 'organization',
    tags: ['verified', 'approved', 'badge', 'admin', 'trust', 'compliance', 'xac-minh', 'phe-duyet'],
    body: '<path d="M12 3l2.4 1.6 2.9-.2 1.2 2.7 2.6 1.4-.6 2.9.6 2.9-2.6 1.4-1.2 2.7-2.9-.2L12 21l-2.4-1.6-2.9.2-1.2-2.7-2.6-1.4.6-2.9-.6-2.9 2.6-1.4 1.2-2.7 2.9.2L12 3Z" /><path d="m9 12 2 2 4-4" />'
  },

  // Commerce, Purchasing, Sales & Accounting (7)
  {
    name: 'shopping-bag',
    category: 'commerce',
    tags: ['bag', 'order', 'sales', 'purchase', 'retail', 'pos', 'mua-hang', 'ban-hang'],
    body: '<path d="M6 3 3 7v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7l-3-4H6Z" /><path d="M3 7h18" /><path d="M16 11a4 4 0 0 1-8 0" />'
  },
  {
    name: 'store',
    category: 'commerce',
    tags: ['store', 'vendor', 'supplier', 'shop', 'branch', 'pos', 'nha-cung-cap', 'mua-hang', 'cua-hang'],
    body: '<path d="M4 10.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.5" /><path d="M2 7.5 4 3h16l2 4.5a3 3 0 0 1-5 2.2 3 3 0 0 1-5 0 3 3 0 0 1-5 0A3 3 0 0 1 2 7.5Z" /><path d="M9.5 21v-5h5v5" />'
  },
  {
    name: 'handshake',
    category: 'commerce',
    tags: ['deal', 'contract', 'partner', 'agreement', 'crm', 'sales', 'hop-dong', 'doi-tac', 'ban-hang'],
    body: '<path d="m11 17 2 2a1.4 1.4 0 0 0 2 0l.5-.5" /><path d="m14 14 2 2a1.4 1.4 0 0 0 2 0l2.5-2.5a3 3 0 0 0 0-4.2l-3-3a3 3 0 0 0-4.2 0L12 7.6" /><path d="M12 7.6 10.7 6.3a3 3 0 0 0-4.2 0l-3 3a3 3 0 0 0 0 4.2l4.5 4.5" /><path d="m11 8.5-2.5 2.5a1.5 1.5 0 0 0 2.1 2.1l2.4-2.4" />'
  },
  {
    name: 'banknote',
    category: 'commerce',
    tags: ['cash', 'money', 'payroll', 'salary', 'payment', 'finance', 'tien-mat', 'luong', 'ke-toan'],
    body: '<rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6.5 12h.01M17.5 12h.01" />'
  },
  {
    name: 'calculator',
    category: 'commerce',
    tags: ['calculator', 'accounting', 'tax', 'payroll', 'estimate', 'finance', 'ke-toan', 'tinh-luong'],
    body: '<rect x="4.5" y="2.5" width="15" height="19" rx="2" /><path d="M8.5 6.5h7v3h-7Z" /><path d="M8.5 13h1M12 13h1M15.5 13h1M8.5 16.5h1M12 16.5h1M15.5 16.5h1" />'
  },
  {
    name: 'landmark',
    category: 'commerce',
    tags: ['bank', 'treasury', 'tax', 'finance', 'accounting', 'fund', 'ngan-hang', 'ke-toan', 'thue'],
    body: '<path d="m3 9 9-6 9 6" /><path d="M3 21h18" /><path d="M5 18h14" /><path d="M6 18v-6M10 18v-6M14 18v-6M18 18v-6" />'
  },
  {
    name: 'coins',
    category: 'commerce',
    tags: ['coins', 'commission', 'bonus', 'expense', 'money', 'finance', 'hoa-hong', 'chi-phi'],
    body: '<circle cx="8.5" cy="8.5" r="5.5" /><path d="M18.1 10.4a5.5 5.5 0 1 1-7.7 7.7" /><path d="M7.5 6.5h1.5v4" />'
  },

  // Operations & Warehouse (6)
  {
    name: 'package-plus',
    category: 'operations',
    tags: ['import', 'inbound', 'receive', 'stock-in', 'warehouse', 'purchase', 'nhap-kho', 'mua-hang'],
    body: '<path d="M12 3 20.5 7.5v5" /><path d="m12 21-8.5-4.5v-9L12 3" /><path d="m3.5 7.5 8.5 4.5 8.5-4.5" /><path d="M12 12v9" /><path d="M18.5 15v6M15.5 18h6" />'
  },
  {
    name: 'package-check',
    category: 'operations',
    tags: ['export', 'outbound', 'fulfilled', 'stock-out', 'shipped', 'warehouse', 'xuat-kho', 'ban-hang'],
    body: '<path d="M12 3 20.5 7.5v5" /><path d="m12 21-8.5-4.5v-9L12 3" /><path d="m3.5 7.5 8.5 4.5 8.5-4.5" /><path d="M12 12v9" /><path d="m15.5 18 2 2 4-4" />'
  },
  {
    name: 'arrow-left-right',
    category: 'operations',
    tags: ['transfer', 'exchange', 'swap', 'sync', 'warehouse', 'dieu-chuyen', 'giao-dich'],
    body: '<path d="M4 8h16" /><path d="m16 4 4 4-4 4" /><path d="M20 16H4" /><path d="m8 12-4 4 4 4" />'
  },
  {
    name: 'barcode',
    category: 'operations',
    tags: ['barcode', 'sku', 'scan', 'asset', 'inventory', 'pos', 'ma-vach', 'kiem-ke'],
    body: '<path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14" />'
  },
  {
    name: 'qr-code',
    category: 'operations',
    tags: ['qr', 'code', 'scan', 'asset', 'payment', 'inventory', 'ma-qr', 'quet-ma'],
    body: '<rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="3" y="15" width="6" height="6" rx="1" /><path d="M15 15h2.5v2.5M21 15v.01M15 21h.01M18 18h3v3h-3Z" />'
  },
  {
    name: 'repeat',
    category: 'operations',
    tags: ['repeat', 'recurring', 'subscription', 'cycle', 'renewal', 'dinh-ky', 'gia-han'],
    body: '<path d="m17 3 4 4-4 4" /><path d="M3 11v-1a3 3 0 0 1 3-3h15" /><path d="m7 21-4-4 4-4" /><path d="M21 13v1a3 3 0 0 1-3 3H3" />'
  },

  // Documents & Audit (2)
  {
    name: 'file-check',
    category: 'documents',
    tags: ['file', 'approve', 'po', 'document', 'signed', 'contract', 'duyet-don', 'mua-hang', 'phe-duyet'],
    body: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="m9 15 2 2 4-4" />'
  },
  {
    name: 'history',
    category: 'documents',
    tags: ['history', 'audit', 'log', 'admin', 'activity', 'timeline', 'nhat-ky', 'lich-su'],
    body: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3.5 2" />'
  }
];

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existingMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

let added = 0;
for (const icon of ERP_ICONS) {
  const dir = path.join(ROOT, 'icons', '24', 'outlined', icon.category);
  fs.mkdirSync(dir, { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${icon.body}\n</svg>\n`;
  fs.writeFileSync(path.join(dir, `${icon.name}.svg`), svg, 'utf8');

  const key = `24/outlined/${icon.name}`;
  const entry = {
    name: icon.name,
    size: 24,
    theme: 'outlined',
    category: icon.category,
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

manifest.version = '0.4.0';
manifest.count = manifest.icons.length;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`Seeded ${ERP_ICONS.length} ERP icons (${added} new). Total in manifest: ${manifest.count}.`);
