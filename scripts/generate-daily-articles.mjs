/**
 * Answer-First SEO & GEO Markdown Article Auditor (Core-Update Safe)
 * Replaces the legacy city-swap doorway generator for Mesindo Teknisia.
 *
 * Usage:
 *   bun scripts/generate-daily-articles.mjs --audit
 */
import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve(process.cwd(), 'src/content/artikel');
const CITY_RE = /-(cikarang-karawang|cilacap|cilegon|surabaya-gresik|batam)\.md$/;
const BUYING_KW_RE = /\b(jual|jasa|harga|service|overhaul|rewinding|fabrikasi|bubut|balancing|machining|coating)\b/i;

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).sort();
let warnings = 0;

console.log(`Auditing ${files.length} pillar articles in src/content/artikel/...\n`);

for (const file of files) {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const issues = [];

  if (CITY_RE.test(file)) {
    issues.push('city-swap doorway filename');
  }
  if (!fmMatch) {
    issues.push('missing YAML frontmatter');
  } else {
    const [, fm, body] = fmMatch;
    const title = fm.match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1] || '';
    const desc = fm.match(/^description:\s*['"]?(.+?)['"]?\s*$/m)?.[1] || '';

    if (!BUYING_KW_RE.test(title)) {
      issues.push('missing buying keyword in title');
    }
    if (desc.length < 100 || desc.length > 165) {
      issues.push(`description length ${desc.length} (target 120-155)`);
    }
    if (/^#\s+/m.test(body)) {
      issues.push('duplicate H1 (# ) inside markdown body');
    }
    if (!/^##\s+Jawaban Singkat/m.test(body)) {
      issues.push('missing Answer-First section (## Jawaban Singkat)');
    }
  }

  if (issues.length > 0) {
    warnings += issues.length;
    console.log(`WARN ${file}:`);
    for (const issue of issues) console.log(`  - ${issue}`);
  }
}

console.log(`\nAudit complete: ${files.length} articles checked, ${warnings} warning(s).`);
if (warnings > 0) process.exitCode = 1;
