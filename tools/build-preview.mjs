import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outputDir = path.join(root, 'dist');
const sourceHtmlPath = path.join(root, 'index.html');
const appManifest = JSON.parse(fs.readFileSync(path.join(root, 'apps/web/app-manifest.json'), 'utf8'));

const mimeByExtension = {
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.md': 'text/markdown;charset=utf-8'
};

const stripQueryAndHash = reference => reference.split('#', 1)[0].split('?', 1)[0];
const isRemote = reference => /^(?:[a-z]+:)?\/\//i.test(reference) || /^(?:data|blob|mailto|tel):/i.test(reference);
const isLocalModule = reference => !isRemote(reference) && /^(?:i18n\.js|(?:js|data)\/[^?#]+\.js|apps\/web\/src\/main\.js)(?:[?#].*)?$/i.test(reference);
const isLocalStylesheet = reference => !isRemote(reference) && /^styles\/[^?#]+\.css(?:[?#].*)?$/i.test(reference);
const escapeScriptEnd = source => source.replaceAll('</script>', '<\\/script>');

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function dataUri(relativePath) {
  const absolute = path.join(root, relativePath);
  const extension = path.extname(absolute).toLowerCase();
  const mime = mimeByExtension[extension] || 'application/octet-stream';
  const file = fs.readFileSync(absolute);
  return `data:${mime};base64,${file.toString('base64')}`;
}

function attributes(tag) {
  const result = {};
  for (const match of tag.matchAll(/([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    const key = match[1].toLowerCase();
    if (key === 'link' || key === 'script') continue;
    result[key] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return result;
}

function discoverModuleGraph(html) {
  const stylesheets = [];
  const scripts = [];

  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = attributes(match[0]);
    if ((attrs.rel || '').toLowerCase() !== 'stylesheet' || !isLocalStylesheet(attrs.href || '')) continue;
    const file = stripQueryAndHash(attrs.href);
    if (!stylesheets.includes(file)) stylesheets.push(file);
  }

  for (const match of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>\s*<\/script>/gi)) {
    const reference = match[1] ?? match[2] ?? match[3] ?? '';
    if (!isLocalModule(reference)) continue;
    const file = stripQueryAndHash(reference);
    if (!scripts.includes(file)) scripts.push(file);
  }

  return { stylesheets, scripts };
}

function assertFilesExist(files, kind) {
  const missing = files.filter(file => !fs.existsSync(path.join(root, file)));
  if (missing.length) throw new Error(`Standalone ${kind} files are missing: ${missing.join(', ')}`);
}

function inlineCssAssets(cssFile, source) {
  return source.replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, (match, quote, reference) => {
    if (!reference || reference.startsWith('#') || isRemote(reference)) return match;
    const normalized = path.normalize(path.join(path.dirname(cssFile), stripQueryAndHash(reference))).replaceAll('\\', '/');
    const absolute = path.join(root, normalized);
    if (!fs.existsSync(absolute) || fs.statSync(absolute).isDirectory()) return match;
    return `url("${dataUri(normalized)}")`;
  });
}

function inlineJsAssets(source) {
  return source.replace(/(['"])(assets\/[^'"?#]+\.(?:avif|webp|png|jpe?g|svg|woff2?))(?:\?[^'"]*)?\1/gi, (match, quote, reference) => {
    const absolute = path.join(root, reference);
    return fs.existsSync(absolute) ? `${quote}${dataUri(reference)}${quote}` : match;
  });
}

function removeLocalStylesheets(html) {
  return html.replace(/\s*<link\b[^>]*>/gi, tag => {
    const attrs = attributes(tag);
    return (attrs.rel || '').toLowerCase() === 'stylesheet' && isLocalStylesheet(attrs.href || '') ? '' : tag;
  });
}

function removeLocalScripts(html) {
  return html.replace(/\s*<script\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>\s*<\/script>/gi,
    (tag, doubleQuoted, singleQuoted, bare) => isLocalModule(doubleQuoted ?? singleQuoted ?? bare ?? '') ? '' : tag);
}

function inlineResponsiveAssets(html) {
  // Keep one browser-ready raster family in the single-file preview. The modular
  // source remains AVIF-first; the standalone chooses the largest available
  // non-AVIF candidate to avoid embedding duplicate responsive families.
  html = html.replace(/\s*<link\b[^>]*\bas="image"[^>]*>/gi, '');
  html = html.replace(/\s*<source\b[^>]*\btype="image\/avif"[^>]*>/gi, '');

  html = html.replace(/\bsrcset="([^"]+)"/gi, (match, value) => {
    const candidates = value.split(',').map(candidate => {
      const parts = candidate.trim().split(/\s+/);
      const reference = parts.shift();
      const widthToken = parts.find(part => /\d+w$/i.test(part)) || '0';
      return { reference, width: Number.parseInt(widthToken, 10) || 0 };
    }).filter(candidate => {
      const reference = stripQueryAndHash(candidate.reference || '');
      return reference.startsWith('assets/') && fs.existsSync(path.join(root, reference));
    });
    if (!candidates.length) return match;
    const selected = candidates.sort((a, b) => b.width - a.width)[0];
    return `srcset="${dataUri(stripQueryAndHash(selected.reference))}"`;
  });

  return html.replace(/\b(src|href)="(assets\/[^"#?]+)(?:\?[^"#]*)?"/gi, (match, attribute, reference) => {
    const absolute = path.join(root, reference);
    return fs.existsSync(absolute) ? `${attribute}="${dataUri(reference)}"` : match;
  });
}

function remainingLocalReferences(html) {
  const references = new Set();
  const patterns = [
    /\b(?:src|href|srcset)="((?:assets|styles|js|data)\/[^"\s,]+|i18n\.js(?:[?#][^"\s,]+)?)/gi,
    /url\(\s*['"]?((?:assets|styles|js|data)\/[^)'"\s]+)['"]?\s*\)/gi
  ];
  for (const pattern of patterns) {
    for (const match of html.matchAll(pattern)) references.add(match[1]);
  }
  return [...references].sort();
}

execFileSync(process.execPath, [path.join(root, 'tools/build-app.mjs')], { cwd: root, stdio: 'inherit' });
let html = fs.readFileSync(sourceHtmlPath, 'utf8');
const discovered = discoverModuleGraph(html);
const graph = {
  stylesheets: discovered.stylesheets,
  scripts: [...appManifest.runtimeModules]
};
assertFilesExist(graph.stylesheets, 'stylesheet');
assertFilesExist(graph.scripts, 'script');

const css = graph.stylesheets
  .map(file => `/* ${file} */\n${inlineCssAssets(file, read(file))}`)
  .join('\n\n');

const js = graph.scripts
  .map(file => `/* ${file} */\n${escapeScriptEnd(inlineJsAssets(read(file)))}`)
  .join('\n\n');

html = removeLocalStylesheets(html);
html = removeLocalScripts(html);
html = inlineResponsiveAssets(html);
html = html.replace(/url\(\s*(['"]?)(assets\/[^)'"\s]+)\1\s*\)/gi, (match, quote, reference) => {
  const normalized = stripQueryAndHash(reference);
  return fs.existsSync(path.join(root, normalized)) ? `url("${dataUri(normalized)}")` : match;
});
html = html.replace('</head>', () => `  <style data-build="standalone-preview">\n${css}\n  </style>\n</head>`);
html = html.replace('</body>', () => `  <script data-build="standalone-preview">\n${js}\n  </script>\n</body>`);
html = html.replace(/Browser Game v([0-9.]+)/, 'Browser Game v$1 Standalone');

const remainingReferences = remainingLocalReferences(html);
if (remainingReferences.length) {
  throw new Error(`Standalone preview still contains local references: ${remainingReferences.join(', ')}`);
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'index.html'), html);

const report = {
  schemaVersion: 2,
  output: path.relative(root, path.join(outputDir, 'index.html')),
  bytes: Buffer.byteLength(html),
  moduleGraph: graph,
  cssFiles: graph.stylesheets.length,
  jsFiles: graph.scripts.length,
  localReferencesRemaining: remainingReferences,
  mapDependenciesRemainRemote: true
};
fs.writeFileSync(path.join(outputDir, 'build-report.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(`Built ${report.output} (${report.bytes} bytes, ${report.cssFiles} CSS, ${report.jsFiles} JS).`);
