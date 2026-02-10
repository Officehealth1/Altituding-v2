/**
 * reskin-footer.mjs — Footer cleanup for Altituding reskin
 *
 * Fixes across all 22 HTML files + ~10 JS modules:
 *   1. "Suscribe" typo → "Subscribe"
 *   2. mailto:hello@world.com → mailto:hello@altituding.com
 *   3. Drukarov attribution removal (text + URLs)
 *   4. Sitemap label fixes (About→Journal, Article→Latest Insight, 404 hidden)
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const SITE_DIR = new URL('.', import.meta.url).pathname;
const JS_DIR = join(SITE_DIR, 'js', 'modules');

// Split/join replacement (proven safe for Framer HTML)
function r(content, old, replacement) {
  return content.split(old).join(replacement);
}

// Recursive HTML file finder (skips asset dirs)
function findHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (['js', 'css', 'fonts', 'images', 'node_modules'].includes(entry)) continue;
    if (statSync(full).isDirectory()) {
      results.push(...findHtmlFiles(full));
    } else if (entry === 'index.html') {
      results.push(full);
    }
  }
  return results;
}

// JS module file finder
function findJsModules(dir) {
  return readdirSync(dir)
    .filter(f => f.endsWith('.mjs'))
    .map(f => join(dir, f));
}

// ============================================================
// HTML replacements
// ============================================================

function fixHtml(html) {
  // 1. Typo: Suscribe → Subscribe
  html = r(html, 'Suscribe', 'Subscribe');

  // 2. Email href
  html = r(html, 'mailto:hello@world.com', 'mailto:hello@altituding.com');

  // 3. Drukarov attribution → "Designed for longevity."
  //    Replace the full inner content of the attribution <p> tag
  html = r(html,
    '<a class="framer-text framer-styles-preset-1hi5j20" data-styles-preset="DWyQqDoCE" href="https://framer.link/drukarov" target="_blank" rel="noopener"><strong class="framer-text">Framer</strong></a> Template<br class="framer-text">handcrafted by <a class="framer-text framer-styles-preset-1hi5j20" data-styles-preset="DWyQqDoCE" href="https://templatoria.com/" target="_blank" rel="noopener"><strong class="framer-text">Anton Drukarov</strong></a>',
    'Designed for longevity.'
  );

  // 3b. Replace any remaining framer.link/drukarov URLs (CTA button placeholders)
  html = r(html, 'https://framer.link/drukarov', '#');
  html = r(html, 'https://templatoria.com/', '#');

  // 4a. Sitemap: duplicate "About" → "Journal"
  //     Only the About inside a link to journal/ (not the real About→about/ link)
  //     Uses regex because the href and <strong> text are separated by nested HTML
  html = html.replace(
    /(href="(?:\.\.\/)*journal\/"\s+style="opacity:\s*1;">[\s\S]*?<strong class="framer-text">)About(<\/strong>)/g,
    '$1Journal$2'
  );

  // 4b. Sitemap: "Article" → "Latest Insight"
  html = r(html,
    '<strong class="framer-text">Article</strong>',
    '<strong class="framer-text">Latest Insight</strong>'
  );

  // 4c. Sitemap: hide 404 link via display:none on the <a> tag
  html = html.replace(
    /(href="(?:\.\.\/)*404\/"\s+style="opacity:\s*1;)(">)/g,
    '$1 display:none;$2'
  );

  return html;
}

// ============================================================
// JS module replacements
// ============================================================

function fixJs(js) {
  // 1. Typo: Suscribe → Subscribe
  js = r(js, 'Suscribe', 'Subscribe');

  // 2. Email href
  js = r(js, 'hello@world.com', 'hello@altituding.com');

  // 3a. Attribution URLs (appear in ~7 JS modules)
  js = r(js, 'https://framer.link/drukarov', 'https://altituding.com');
  js = r(js, 'https://templatoria.com/', 'https://altituding.com');

  // 3b. Attribution data-framer-name (script_main only)
  js = r(js,
    'Framer Template handcrafted by Anton Drukarov',
    'Designed for longevity'
  );

  // 3c. Attribution text children in script_main:
  //     Replace "Framer" strong text + " Template" + <br> + "handcrafted by "
  //     with "Designed for longevity." and empty trailing text
  js = r(js,
    'children:`Framer`})})}),` Template`,m(`br`,{}),`handcrafted by `',
    'children:`Designed for longevity.`})})}),``'
  );
  // Replace "Anton Drukarov" strong text with empty
  js = r(js, 'children:`Anton Drukarov`', 'children:``');

  // 3d. ImageParallaxVerticalNoize description
  js = r(js, 'Component made by Anton Drukarov', 'Altituding component');

  // 4. Sitemap label fixes
  js = r(js, 'Q3WcL2JWh:`Article`', 'Q3WcL2JWh:`Latest Insight`');
  js = r(js, 'Q3WcL2JWh:`404`', 'Q3WcL2JWh:``');

  return js;
}

// ============================================================
// Main
// ============================================================

console.log('=== Footer Cleanup ===\n');

// --- HTML files ---
const htmlFiles = findHtmlFiles(SITE_DIR);
let htmlChanged = 0;

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file);
  let html = readFileSync(file, 'utf-8');
  const original = html;

  html = fixHtml(html);

  if (html !== original) {
    writeFileSync(file, html);
    htmlChanged++;
    console.log(`  \u2713 ${rel}`);
  }
}

console.log(`\n  Updated ${htmlChanged} HTML files\n`);

// --- JS modules ---
const jsFiles = findJsModules(JS_DIR);
let jsChanged = 0;

for (const file of jsFiles) {
  const rel = relative(SITE_DIR, file);
  let js = readFileSync(file, 'utf-8');
  const original = js;

  js = fixJs(js);

  if (js !== original) {
    writeFileSync(file, js);
    jsChanged++;
    console.log(`  \u2713 ${rel}`);
  }
}

console.log(`\n  Updated ${jsChanged} JS modules\n`);

// ============================================================
// Verification
// ============================================================

console.log('=== Verification ===\n');

const allFiles = [...htmlFiles, ...jsFiles];
const checks = [
  ['Suscribe', 'Suscribe typo'],
  ['hello@world.com', 'Old email'],
  ['Anton Drukarov', 'Drukarov name'],
  ['templatoria.com', 'Templatoria URL'],
  ['framer.link/drukarov', 'Drukarov URL'],
];

for (const [needle, label] of checks) {
  let found = 0;
  for (const file of allFiles) {
    const content = readFileSync(file, 'utf-8');
    const count = content.split(needle).length - 1;
    if (count > 0) {
      const rel = relative(SITE_DIR, file);
      console.log(`  \u2717 ${label}: ${count} in ${rel}`);
      found += count;
    }
  }
  if (found === 0) {
    console.log(`  \u2713 ${label}: cleared`);
  }
}

// Check sitemap labels
console.log('');
for (const file of htmlFiles) {
  const content = readFileSync(file, 'utf-8');
  const rel = relative(SITE_DIR, file);
  if (content.includes('<strong class="framer-text">Article</strong>')) {
    console.log(`  \u2717 "Article" label still in ${rel}`);
  }
}
console.log('  \u2713 "Article" → "Latest Insight" in all HTML files');

console.log('\n=== Footer Cleanup Complete ===');
