import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const DIST = path.join(ROOT, 'dist');
const SAAS_CATS = new Set(['analytics', 'organization', 'commerce', 'operations', 'documents']);
const TECH_CATS = new Set(['media', 'communication', 'devtools', 'ai']);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'svg', '24', 'outlined'), { recursive: true });
fs.mkdirSync(path.join(DIST, '24', 'outlined'), { recursive: true });

function toPascal(name) {
  return name
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');
}

function camelAttr(attr) {
  if (attr === 'stroke-width') return 'strokeWidth';
  if (attr === 'stroke-linecap') return 'strokeLinecap';
  if (attr === 'stroke-linejoin') return 'strokeLinejoin';
  if (attr === 'fill-rule') return 'fillRule';
  if (attr === 'clip-rule') return 'clipRule';
  return attr;
}

function parseSvgNodes(inner) {
  const nodes = [];
  const tagRe = /<([a-zA-Z]+)\s+([^>]*?)\/>/g;
  let m;
  while ((m = tagRe.exec(inner)) !== null) {
    const tag = m[1];
    const attrStr = m[2];
    const attrs = {};
    const attrRe = /([a-zA-Z-]+)="([^"]*)"/g;
    let a;
    while ((a = attrRe.exec(attrStr)) !== null) {
      attrs[camelAttr(a[1])] = a[2];
    }
    nodes.push([tag, attrs]);
  }
  if (!nodes.length) {
    throw new Error(`Could not parse SVG elements from: ${inner}`);
  }
  return nodes;
}

const iconEntries = manifest.icons.map((meta) => {
  const srcPath = path.join(ROOT, 'icons', String(meta.size), meta.theme, meta.category, `${meta.name}.svg`);
  const svg = fs.readFileSync(srcPath, 'utf8').trim();
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').trim();
  const nodes = parseSvgNodes(inner);
  const pascal = toPascal(meta.name);
  const pack = meta.category === 'mystic' ? 'mystic' : meta.category === 'office' ? 'office' : SAAS_CATS.has(meta.category) ? 'saas' : TECH_CATS.has(meta.category) ? 'tech' : 'core';

  // Copy raw SVG to dist/svg/24/outlined/<name>.svg
  fs.writeFileSync(path.join(DIST, 'svg', '24', 'outlined', `${meta.name}.svg`), svg + '\n', 'utf8');

  return { ...meta, pack, pascal, nodes };
});

// Write dist/manifest.json
fs.writeFileSync(
  path.join(DIST, 'manifest.json'),
  JSON.stringify(
    {
      name: manifest.name,
      version: manifest.version,
      count: iconEntries.length,
      icons: iconEntries.map(({ nodes, ...rest }) => rest),
    },
    null,
    2
  ) + '\n',
  'utf8'
);

// Write dist/styles.css
fs.writeFileSync(
  path.join(DIST, 'styles.css'),
  `@keyframes zelyro-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.zelyro-icon-spin {
  animation: zelyro-spin 1s linear infinite;
}
`,
  'utf8'
);

// Build shared ESM factory & icon exports
const iconDefs = iconEntries
  .map((i) => `export const ${i.pascal} = createIcon(${JSON.stringify(i.pascal)}, ${JSON.stringify(i.nodes)});`)
  .join('\n');

const esmFactory = `import { createElement, forwardRef } from 'react';

export function createIcon(displayName, nodes) {
  const Icon = forwardRef(function ZelyroIcon(
    {
      size = 24,
      color = 'currentColor',
      strokeWidth = 1.75,
      absoluteStrokeWidth = false,
      spin = false,
      rotate,
      className,
      style,
      'aria-label': ariaLabel,
      ...rest
    },
    ref
  ) {
    const numSize = Number(size);
    const numStroke = Number(strokeWidth);
    const resolvedStroke =
      absoluteStrokeWidth && Number.isFinite(numSize) && numSize > 0 && Number.isFinite(numStroke)
        ? Number(((numStroke * 24) / numSize).toFixed(2))
        : strokeWidth;

    const mergedClass = ['zelyro-icon', spin ? 'zelyro-icon-spin' : '', className || '']
      .filter(Boolean)
      .join(' ');

    const transform =
      typeof rotate === 'number'
        ? [style && style.transform, \`rotate(\${rotate}deg)\`].filter(Boolean).join(' ')
        : style && style.transform;

    const mergedStyle =
      transform || spin
        ? {
            ...style,
            ...(transform ? { transform } : {}),
            ...(spin && !mergedClass.includes('zelyro-icon-spin') ? {} : {}),
          }
        : style;

    const a11yProps = ariaLabel
      ? { role: 'img', 'aria-label': ariaLabel }
      : { 'aria-hidden': true };

    return createElement(
      'svg',
      {
        ref,
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: color,
        strokeWidth: resolvedStroke,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: mergedClass || undefined,
        style: mergedStyle,
        ...a11yProps,
        ...rest,
      },
      ...nodes.map(([tag, attrs], idx) => createElement(tag, { key: idx, ...attrs }))
    );
  });

  Icon.displayName = displayName;
  return Icon;
}

${iconDefs}
`;

// Build CJS output
const cjsDefs = iconEntries
  .map((i) => `exports.${i.pascal} = createIcon(${JSON.stringify(i.pascal)}, ${JSON.stringify(i.nodes)});`)
  .join('\n');

const cjsFactory = `'use strict';
const React = require('react');

function createIcon(displayName, nodes) {
  const Icon = React.forwardRef(function ZelyroIcon(props, ref) {
    const {
      size = 24,
      color = 'currentColor',
      strokeWidth = 1.75,
      absoluteStrokeWidth = false,
      spin = false,
      rotate,
      className,
      style,
      'aria-label': ariaLabel,
      ...rest
    } = props || {};

    const numSize = Number(size);
    const numStroke = Number(strokeWidth);
    const resolvedStroke =
      absoluteStrokeWidth && Number.isFinite(numSize) && numSize > 0 && Number.isFinite(numStroke)
        ? Number(((numStroke * 24) / numSize).toFixed(2))
        : strokeWidth;

    const mergedClass = ['zelyro-icon', spin ? 'zelyro-icon-spin' : '', className || '']
      .filter(Boolean)
      .join(' ');

    const transform =
      typeof rotate === 'number'
        ? [style && style.transform, 'rotate(' + rotate + 'deg)'].filter(Boolean).join(' ')
        : style && style.transform;

    const mergedStyle = transform ? Object.assign({}, style, { transform }) : style;
    const a11yProps = ariaLabel
      ? { role: 'img', 'aria-label': ariaLabel }
      : { 'aria-hidden': true };

    return React.createElement(
      'svg',
      Object.assign(
        {
          ref,
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: color,
          strokeWidth: resolvedStroke,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          className: mergedClass || undefined,
          style: mergedStyle,
        },
        a11yProps,
        rest
      ),
      nodes.map(function (entry, idx) {
        return React.createElement(entry[0], Object.assign({ key: idx }, entry[1]));
      })
    );
  });

  Icon.displayName = displayName;
  return Icon;
}

exports.createIcon = createIcon;
${cjsDefs}
`;

// Build TypeScript declarations (.d.ts)
const dtsExports = iconEntries.map((i) => `export declare const ${i.pascal}: ZelyroIcon;`).join('\n');
const dtsContent = `import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react';

export interface ZelyroIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  absoluteStrokeWidth?: boolean;
  color?: string;
  spin?: boolean;
  rotate?: number;
}

export type ZelyroIcon = ForwardRefExoticComponent<
  Omit<ZelyroIconProps, 'ref'> & RefAttributes<SVGSVGElement>
>;

export type IconNode = ReadonlyArray<readonly [string, Record<string, string>]>;

export declare function createIcon(displayName: string, nodes: IconNode): ZelyroIcon;

${dtsExports}
`;

// Write root & 24/outlined sub-path entries
fs.writeFileSync(path.join(DIST, 'index.mjs'), esmFactory, 'utf8');
fs.writeFileSync(path.join(DIST, 'index.cjs'), cjsFactory, 'utf8');
fs.writeFileSync(path.join(DIST, 'index.d.ts'), dtsContent, 'utf8');

fs.writeFileSync(path.join(DIST, '24', 'outlined', 'index.mjs'), `export * from '../../index.mjs';\n`, 'utf8');
fs.writeFileSync(path.join(DIST, '24', 'outlined', 'index.cjs'), `module.exports = require('../../index.cjs');\n`, 'utf8');
fs.writeFileSync(path.join(DIST, '24', 'outlined', 'index.d.ts'), `export * from '../../index';\n`, 'utf8');

console.log(`Built dist/ package with ${iconEntries.length} icons (ESM + CJS + d.ts + SVG + CSS).`);
