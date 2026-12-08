// Checks that every internal link, image, script and stylesheet in the built site
// points to a file that exists, and that every #fragment exists on its page.
// Usage: node scripts/check-links.mjs dist
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';

const root = process.argv[2] ?? 'dist';

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}

async function exists(p) {
  try { return (await stat(p)).isFile(); } catch { return false; }
}

async function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const base = join(root, clean);
  for (const candidate of [base, join(base, 'index.html'), base + '.html']) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}

const ids = new Map();
async function idsOf(file) {
  if (!ids.has(file)) {
    const html = await readFile(file, 'utf8');
    ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return ids.get(file);
}

const problems = [];
let checked = 0;
for await (const file of walk(root)) {
  const html = await readFile(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue; // redirect pages
  const page = '/' + relative(root, file).replace(/index\.html$/, '');
  for (const [, attr, value] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(value)) continue;
    checked++;
    const [path, fragment] = value.split('#');
    const dir = page.endsWith('/') ? page : dirname(page);
    const target = path === '' ? file : await resolve(path.startsWith('/') ? path : join(dir, path));
    if (!target) { problems.push(`${page}: ${attr}="${value}" points to a missing file`); continue; }
    if (fragment && target.endsWith('.html') && !(await idsOf(target)).has(fragment)) {
      problems.push(`${page}: ${attr}="${value}" points to a missing #${fragment}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} broken internal link(s) out of ${checked}.`);
  process.exit(1);
}
console.log(`All ${checked} internal links point to existing files and anchors.`);
