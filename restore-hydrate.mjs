import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';
import { execFileSync } from 'child_process';

const SITE_DIR = join(import.meta.dirname, 'clearpath-site', 'clearpath-template.framer.website');
const BASE_URL = 'https://clearpath-template.framer.website';

function findHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...findHtmlFiles(full));
    } else if (entry === 'index.html') {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = findHtmlFiles(SITE_DIR);
console.log(`Restoring data-framer-hydrate-v2 for ${htmlFiles.length} files...`);

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file).replace('/index.html', '').replace('index.html', '');
  const urlPath = rel ? `/${rel}` : '/';
  const url = `${BASE_URL}${urlPath}`;

  try {
    const liveHtml = execFileSync('curl', ['-sS', url], { encoding: 'utf-8', timeout: 15000 });
    const match = liveHtml.match(/data-framer-hydrate-v2="([^"]*)"/);

    if (match) {
      let html = readFileSync(file, 'utf-8');
      html = html.replace('<div id="main">', `<div id="main" data-framer-hydrate-v2="${match[1]}">`);
      writeFileSync(file, html);
      console.log(`  Restored: ${rel || '/'}`);
    } else {
      console.log(`  WARNING: No hydrate-v2 found for ${url}`);
    }
  } catch (err) {
    console.log(`  ERROR fetching ${url}: ${err.message}`);
  }
}

console.log('\nDone!');
