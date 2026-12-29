import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

const SAAS_ICONS = [
  // Analytics & Dashboard (6)
  {
    name: 'layout-dashboard',
    category: 'analytics',
    tags: ['dashboard', 'layout', 'overview', 'panel', 'admin', 'saas', 'tong-quan'],
    body: '<rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" />'
  },
  {
    name: 'bar-chart',
    category: 'analytics',
    tags: ['chart', 'bar', 'analytics', 'report', 'metrics', 'statistics', 'bao-cao'],
    body: '<path d="M4 20h16" /><rect x="6" y="12" width="3" height="8" rx="0.5" /><rect x="10.5" y="7" width="3" height="13" rx="0.5" /><rect x="15" y="4" width="3" height="16" rx="0.5" />'
  },
  {
    name: 'pie-chart',
    category: 'analytics',
    tags: ['chart', 'pie', 'donut', 'analytics', 'share', 'ratio', 'bieu-do'],
    body: '<path d="M21 12A9 9 0 1 1 12 3v9Z" /><path d="M21 12A9 9 0 0 0 12 3v9h9Z" />'
  },
  {
    name: 'trending-up',
    category: 'analytics',
    tags: ['trend', 'growth', 'increase', 'kpi', 'revenue', 'up', 'tang-truong'],
    body: '<path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" />'
  },
  {
    name: 'activity',
    category: 'analytics',
    tags: ['activity', 'pulse', 'monitor', 'health', 'performance', 'hoat-dong'],
    body: '<path d="M3 12h4l2.5-7 5 14 2.5-7H21" />'
  },
  {
    name: 'gauge',
    category: 'analytics',
    tags: ['gauge', 'speed', 'kpi', 'meter', 'performance', 'hieu-suat'],
    body: '<path d="M12 14l4-4" /><path d="M3.5 17a9 9 0 1 1 17 0" />'
  },

  // Organization & HRM (7)
  {
    name: 'users',
    category: 'organization',
    tags: ['users', 'team', 'people', 'hrm', 'employee', 'group', 'nhan-su'],
    body: '<circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17.5" cy="9" r="2.5" /><path d="M16.5 14.5a5 5 0 0 1 5 5.5" />'
  },
  {
    name: 'user-plus',
    category: 'organization',
    tags: ['user', 'add', 'invite', 'recruit', 'hrm', 'member', 'tuyen-dung'],
    body: '<circle cx="9.5" cy="8" r="3.5" /><path d="M3 20a6.5 6.5 0 0 1 13 0" /><path d="M19 8v6" /><path d="M16 11h6" />'
  },
  {
    name: 'user-check',
    category: 'organization',
    tags: ['user', 'approve', 'verify', 'attendance', 'hrm', 'active', 'cham-cong'],
    body: '<circle cx="9.5" cy="8" r="3.5" /><path d="M3 20a6.5 6.5 0 0 1 13 0" /><path d="m16 11 2 2 4-4" />'
  },
  {
    name: 'shield',
    category: 'organization',
    tags: ['shield', 'security', 'permission', 'role', 'rbac', 'protect', 'phan-quyen'],
    body: '<path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" />'
  },
  {
    name: 'shield-check',
    category: 'organization',
    tags: ['shield', 'verified', 'security', 'approved', 'compliance', 'bao-mat'],
    body: '<path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" />'
  },
  {
    name: 'key',
    category: 'organization',
    tags: ['key', 'access', 'api', 'token', 'password', 'auth', 'khoa'],
    body: '<circle cx="8" cy="15" r="4" /><path d="m11 12 9-9" /><path d="m17 6 3 3" /><path d="m14.5 8.5 2 2" />'
  },
  {
    name: 'building',
    category: 'organization',
    tags: ['building', 'company', 'office', 'department', 'org', 'enterprise', 'cong-ty'],
    body: '<rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M9 15h1.5M13.5 15H15" /><path d="M10 21v-3h4v3" />'
  },

  // Commerce & Finance (7)
  {
    name: 'briefcase',
    category: 'commerce',
    tags: ['briefcase', 'business', 'job', 'project', 'crm', 'work', 'du-an'],
    body: '<rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 13h18" />'
  },
  {
    name: 'wallet',
    category: 'commerce',
    tags: ['wallet', 'salary', 'payroll', 'finance', 'balance', 'money', 'luong'],
    body: '<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2" /><rect x="3" y="8" width="18" height="12" rx="2" /><circle cx="16.5" cy="14" r="1" />'
  },
  {
    name: 'credit-card',
    category: 'commerce',
    tags: ['card', 'payment', 'billing', 'subscription', 'checkout', 'thanh-toan'],
    body: '<rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19" /><path d="M6.5 15h4" />'
  },
  {
    name: 'receipt',
    category: 'commerce',
    tags: ['receipt', 'invoice', 'bill', 'tax', 'order', 'quote', 'hoa-don'],
    body: '<path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21V3Z" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" />'
  },
  {
    name: 'shopping-cart',
    category: 'commerce',
    tags: ['cart', 'order', 'purchase', 'ecommerce', 'buy', 'pos', 'don-hang'],
    body: '<circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2.5 3.5h2.5l2 11a2 2 0 0 0 2 1.5h9a2 2 0 0 0 1.9-1.4L21.5 7H6" />'
  },
  {
    name: 'tag',
    category: 'commerce',
    tags: ['tag', 'price', 'label', 'sku', 'promotion', 'discount', 'gia'],
    body: '<path d="M12.6 3.6a2 2 0 0 0-1.4-.6H5a2 2 0 0 0-2 2v6.2a2 2 0 0 0 .6 1.4l8.4 8.4a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8Z" /><circle cx="7.5" cy="7.5" r="1" />'
  },
  {
    name: 'percent',
    category: 'commerce',
    tags: ['percent', 'discount', 'tax', 'vat', 'commission', 'rate', 'chiet-khau'],
    body: '<path d="M19 5 5 19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" />'
  },

  // Operations & Inventory (6)
  {
    name: 'package',
    category: 'operations',
    tags: ['package', 'product', 'box', 'inventory', 'sku', 'shipment', 'san-pham'],
    body: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z" /><path d="m3.5 7.5 8.5 4.5 8.5-4.5" /><path d="M12 12v9" />'
  },
  {
    name: 'warehouse',
    category: 'operations',
    tags: ['warehouse', 'stock', 'inventory', 'storage', 'erp', 'depot', 'kho'],
    body: '<path d="M3 21V9l9-5 9 5v12" /><path d="M3 21h18" /><path d="M7 21v-8h10v8" /><path d="M7 17h10" />'
  },
  {
    name: 'truck',
    category: 'operations',
    tags: ['truck', 'delivery', 'shipping', 'logistics', 'transport', 'giao-hang'],
    body: '<path d="M2 6h12v11H2z" /><path d="M14 9h4l4 4v4h-8V9Z" /><circle cx="6.5" cy="18.5" r="2" /><circle cx="17.5" cy="18.5" r="2" />'
  },
  {
    name: 'calendar',
    category: 'operations',
    tags: ['calendar', 'date', 'schedule', 'shift', 'leave', 'event', 'lich'],
    body: '<rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" />'
  },
  {
    name: 'clock',
    category: 'operations',
    tags: ['clock', 'time', 'timesheet', 'deadline', 'duration', 'history', 'gio'],
    body: '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />'
  },
  {
    name: 'clipboard-list',
    category: 'operations',
    tags: ['clipboard', 'task', 'checklist', 'plan', 'audit', 'form', 'ke-hoach'],
    body: '<rect x="8.5" y="2.5" width="7" height="3.5" rx="1" /><path d="M8.5 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2.5" /><path d="M9 11h6M9 15h6" />'
  },

  // Data & Documents (6)
  {
    name: 'file-text',
    category: 'documents',
    tags: ['file', 'document', 'contract', 'note', 'report', 'pdf', 'tai-lieu'],
    body: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" />'
  },
  {
    name: 'file-spreadsheet',
    category: 'documents',
    tags: ['excel', 'spreadsheet', 'sheet', 'csv', 'xlsx', 'table', 'export', 'bang-tinh'],
    body: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h6M12 11v8" />'
  },
  {
    name: 'folder',
    category: 'documents',
    tags: ['folder', 'directory', 'archive', 'group', 'files', 'thu-muc'],
    body: '<path d="M3 6a2 2 0 0 1 2-2h4.5l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />'
  },
  {
    name: 'database',
    category: 'documents',
    tags: ['database', 'storage', 'server', 'data', 'sql', 'backup', 'du-lieu'],
    body: '<ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />'
  },
  {
    name: 'filter',
    category: 'documents',
    tags: ['filter', 'funnel', 'refine', 'sort', 'query', 'table', 'loc'],
    body: '<path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" />'
  },
  {
    name: 'sliders',
    category: 'documents',
    tags: ['sliders', 'controls', 'preferences', 'config', 'tune', 'tuy-chinh'],
    body: '<path d="M4 20v-6M4 10V4M12 20v-9M12 7V4M20 20v-4M20 12V4" /><path d="M2 14h4M10 7h4M18 16h4" />'
  }
];

const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const existingMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

let added = 0;
for (const icon of SAAS_ICONS) {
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

manifest.version = '0.2.0';
manifest.count = manifest.icons.length;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`Seeded ${SAAS_ICONS.length} SaaS icons (${added} new). Total in manifest: ${manifest.count}.`);
