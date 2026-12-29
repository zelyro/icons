import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const ICONS_DIR = path.join(ROOT, 'icons');
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');

const KEBAB_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FORBIDDEN_TAGS = ['<style', '<script', '<image', '<foreignObject', '<filter'];
const FORBIDDEN_COLOR_RE = /(#[0-9a-fA-F]{3,8}\b|rgb\s*\(|hsl\s*\()/;

const REQUIRED_ATTRS = [
  ['xmlns', 'http://www.w3.org/2000/svg'],
  ['viewBox', '0 0 24 24'],
  ['fill', 'none'],
  ['stroke', 'currentColor'],
  ['stroke-width', '1.75'],
  ['stroke-linecap', 'round'],
  ['stroke-linejoin', 'round']
];

function walkSvgs(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkSvgs(full));
    else if (entry.name.endsWith('.svg')) results.push(full);
  }
  return results;
}

const errors = [];
const svgFiles = walkSvgs(ICONS_DIR);
const seen = new Set();

if (!fs.existsSync(MANIFEST_PATH)) {
  errors.push('Missing manifest.json at repository root.');
}
const manifest = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  : { icons: [] };
const manifestMap = new Map(manifest.icons.map((i) => [`${i.size}/${i.theme}/${i.name}`, i]));

for (const file of svgFiles) {
  const rel = path.relative(ICONS_DIR, file).replace(/\\/g, '/');
  const parts = rel.split('/');
  if (parts.length !== 4) {
    errors.push(`[${rel}] Expected path icons/<size>/<theme>/<category>/<name>.svg`);
    continue;
  }
  const [size, theme, category, filename] = parts;
  const name = filename.replace(/\.svg$/, '');

  if (!KEBAB_RE.test(name)) {
    errors.push(`[${rel}] Icon name "${name}" must be kebab-case.`);
  }
  const uniqueKey = `${size}/${theme}/${name}`;
  if (seen.has(uniqueKey)) {
    errors.push(`[${rel}] Duplicate icon "${uniqueKey}".`);
  }
  seen.add(uniqueKey);

  const raw = fs.readFileSync(file, 'utf8');
  const rootMatch = raw.match(/<svg\b[^>]*>/);
  if (!rootMatch) {
    errors.push(`[${rel}] Missing root <svg> element.`);
    continue;
  }
  const rootTag = rootMatch[0];
  for (const [attr, expected] of REQUIRED_ATTRS) {
    const re = new RegExp(`${attr}="${expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`);
    if (!re.test(rootTag)) {
      errors.push(`[${rel}] Root <svg> missing or invalid ${attr}="${expected}".`);
    }
  }
  for (const tag of FORBIDDEN_TAGS) {
    if (raw.includes(tag)) {
      errors.push(`[${rel}] Forbidden tag ${tag}> found.`);
    }
  }
  if (FORBIDDEN_COLOR_RE.test(raw)) {
    errors.push(`[${rel}] Hardcoded color detected; use currentColor or none.`);
  }

  const meta = manifestMap.get(uniqueKey);
  if (!meta) {
    errors.push(`[${rel}] Missing entry in manifest.json.`);
  } else {
    if (meta.category !== category) {
      errors.push(`[${rel}] manifest.json category "${meta.category}" !== folder "${category}".`);
    }
    if (!Array.isArray(meta.tags) || meta.tags.length < 2) {
      errors.push(`[${rel}] manifest.json entry must have at least 2 search tags.`);
    }
  }
}

for (const key of manifestMap.keys()) {
  if (!seen.has(key)) {
    errors.push(`[manifest.json] Entry "${key}" has no matching SVG file.`);
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):\n`);
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}

console.log(`✓ Validated ${svgFiles.length} icons against Spec 001 (0 errors).`);
