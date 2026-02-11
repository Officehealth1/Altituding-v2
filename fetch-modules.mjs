import { mkdirSync, existsSync, writeFileSync } from 'fs';
import { join, basename } from 'path';

const BASE_URL = 'https://clearpath-template.framer.website';
const CDN_BASE = 'https://framerusercontent.com/sites/6K7B6IyoNaiKRAgbPLwRU/';
const LOCAL_DIR = join(import.meta.dirname, 'clearpath-site', 'framerusercontent.com', 'sites', '6K7B6IyoNaiKRAgbPLwRU');

const pages = [
  '/', '/about', '/services', '/work', '/blog', '/journal', '/contact',
  '/book-a-session', '/privacy-policy', '/terms-of-use', '/stories', '/404',
  '/journal/listening-to-yourself-again', '/journal/learning-to-pause-without-guilt',
  '/journal/the-art-of-slowing-down', '/journal/the-strength-in-letting-go',
  '/journal/what-makes-therapy-work',
  '/stories/finding-balance-after-burnout', '/stories/finding-each-other-again',
  '/stories/rewriting-success-on-his-own-terms',
  '/stories/starting-over-and-finding-herself-in-the-process',
  '/stories/turning-down-the-noise'
];

const allModules = new Set();

// Fetch each page and extract modulepreload URLs
for (const page of pages) {
  const url = BASE_URL + page;
  try {
    const resp = await fetch(url);
    const html = await resp.text();
    // Extract modulepreload hrefs
    const matches = html.matchAll(/rel="modulepreload"[^>]*href="([^"]+)"/g);
    for (const m of matches) {
      allModules.add(m[1]);
    }
    // Also check href before rel pattern
    const matches2 = html.matchAll(/href="([^"]+)"[^>]*rel="modulepreload"/g);
    for (const m of matches2) {
      allModules.add(m[1]);
    }
    // Also extract script type=module src
    const matches3 = html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g);
    for (const m of matches3) {
      allModules.add(m[1]);
    }
    console.log(`  ${page}: OK`);
  } catch (e) {
    console.error(`  ${page}: FAILED - ${e.message}`);
  }
}

console.log(`\nFound ${allModules.size} unique module URLs:\n`);

// Categorize modules
const cdnModules = [];
const otherModules = [];
for (const url of allModules) {
  if (url.includes('framerusercontent.com/sites/6K7B6IyoNaiKRAgbPLwRU/')) {
    cdnModules.push(url);
  } else {
    otherModules.push(url);
  }
}

console.log(`CDN modules (${cdnModules.length}):`);
for (const url of cdnModules.sort()) {
  const filename = basename(url);
  const localPath = join(LOCAL_DIR, filename);
  const exists = existsSync(localPath);
  console.log(`  ${exists ? '✓' : '✗'} ${filename}`);
}

if (otherModules.length) {
  console.log(`\nOther modules (${otherModules.length}):`);
  for (const url of otherModules.sort()) {
    console.log(`  ${url}`);
  }
}

// Download missing modules
const missing = cdnModules.filter(url => !existsSync(join(LOCAL_DIR, basename(url))));
console.log(`\n${missing.length} modules to download...`);

for (const url of missing) {
  const filename = basename(url);
  const localPath = join(LOCAL_DIR, filename);
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.arrayBuffer();
    writeFileSync(localPath, Buffer.from(data));
    console.log(`  Downloaded: ${filename} (${data.byteLength} bytes)`);
  } catch (e) {
    console.error(`  FAILED: ${filename} - ${e.message}`);
  }
}

// Also check for lenis CSS on homepage
try {
  const resp = await fetch(BASE_URL);
  const html = await resp.text();
  if (html.includes('lenis.css') || html.includes('lenis')) {
    console.log('\nLenis CSS found on homepage');
    const lenisMatch = html.match(/href="([^"]*lenis[^"]*)"/g);
    if (lenisMatch) {
      for (const m of lenisMatch) console.log(`  ${m}`);
    }
  } else {
    console.log('\nNo lenis reference on live homepage');
  }
} catch(e) {}

console.log('\nDone!');
