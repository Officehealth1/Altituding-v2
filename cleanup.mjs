import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const SITE_DIR = join(import.meta.dirname, 'clearpath-site', 'clearpath-template.framer.website');

// Per-page module lists from live site
const PAGE_MODULES = JSON.parse(readFileSync(join(import.meta.dirname, 'page-modules.json'), 'utf-8'));

// Handover data (identical for all pages)
const HANDOVER_DATA = '[{"0":1,"1":2},["Map"],["Map",3,4,5,6],"getSlugByRecordId|Yg35KMxfO|default|hmcWm5vEy","finding-balance-after-burnout","getSlugByRecordId|hL15ax4aL|default|ZkThqIdHp","learning-to-pause-without-guilt"]';

// Recursively find all index.html files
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

function cleanHtml(filePath) {
  let html = readFileSync(filePath, 'utf-8');
  const rel = relative(SITE_DIR, filePath);
  const depth = rel.split('/').length - 1; // 0 for root index.html, 1 for about/, 2 for journal/foo/
  const prefix = '../'.repeat(depth);
  const cdnRelPath = prefix + '../framerusercontent.com/sites/6K7B6IyoNaiKRAgbPLwRU/';

  // ========== REMOVALS ==========

  // 1. Remove "Made in Framer" and "Published" HTML comments
  html = html.replace(/<!-- Made in Framer[^>]*-->\s*/g, '');
  html = html.replace(/<!-- Published[^>]*-->\s*/g, '');

  // 2. Remove <meta name="generator" content="Framer ...">
  html = html.replace(/<meta name="generator" content="Framer[^"]*">\s*/g, '');

  // 3. Remove framer-search-index meta tags
  html = html.replace(/<meta name="framer-search-index"[^>]*>\s*/g, '');
  html = html.replace(/<meta name="framer-search-index-fallback"[^>]*>\s*/g, '');

  // 4. Remove framer-html-plugin meta tag
  html = html.replace(/<meta name="framer-html-plugin"[^>]*>\s*/g, '');

  // 5. Remove headStart/headEnd comments (with any whitespace/newlines between them)
  html = html.replace(/\s*<!-- Start of headStart -->\s*\n?\s*\n?\s*<!-- End of headStart -->\s*/g, '\n\t');
  html = html.replace(/\s*<!-- Start of headEnd -->[\s\S]*?<!-- End of headEnd -->\s*/g, '\n');

  // 6. Remove analytics script
  html = html.replace(/\t?<script[^>]*src="https:\/\/events\.framer\.com\/script[^"]*"[^>]*><\/script>\s*\n?/g, '');

  // 7. Remove #__framer-editorbar CSS rules (inside a <style> tag, rule-by-rule)
  // Match individual CSS rules that target #__framer-editorbar
  html = html.replace(/#__framer-editorbar\b[^{]*\{[^}]*\}\s*/g, '');
  // Also remove @supports blocks containing #__framer-editorbar
  html = html.replace(/@supports\s*\([^)]*\)\s*\{\s*#__framer-editorbar\b[^{]*\{[^}]*\}\s*\}\s*/g, '');

  // 8. Remove bodyStart block with overscrollBehavior script (fixed regex — direct match)
  html = html.replace(/<!-- Start of bodyStart -->\s*\n?\s*<!-- Snippet: legacy-bodyStart-plugin-[^>]*-->\s*\n?<!-- Plugin: [^>]*-->\s*<script>document\.body\.style\.overscrollBehavior\s*=\s*"none";<\/script>\s*\n?<!-- SnippetEnd: legacy-bodyStart-plugin-[^>]*-->\s*\n?\s*<!-- End of bodyStart -->\s*\n?/g, '');

  // Also try a simpler fallback if the above didn't match
  html = html.replace(/<!-- Plugin: [^>]*-->\s*<script>document\.body\.style\.overscrollBehavior\s*=\s*"none";<\/script>\s*\n?/g, '');

  // Remove remaining snippet/plugin comments
  html = html.replace(/\s*<!-- Snippet: [^>]*-->\s*/g, '');
  html = html.replace(/\s*<!-- SnippetEnd: [^>]*-->\s*/g, '');
  html = html.replace(/\s*<!-- Plugin: [^>]*-->\s*/g, '');

  // Remove bodyEnd comments
  html = html.replace(/\s*<!-- Start of bodyEnd -->\s*\n?\s*<!-- End of bodyEnd -->\s*/g, '');

  // Remove remaining bodyStart comments
  html = html.replace(/\s*<!-- Start of bodyStart -->\s*\n?\s*<!-- End of bodyStart -->\s*/g, '');

  // 9. Remove overscroll-behavior from body style attribute
  html = html.replace(/<body style="overscroll-behavior: none;">/g, '<body>');

  // 10. Remove canonical and og:url links pointing to framer website
  html = html.replace(/<link rel="canonical" href="https:\/\/clearpath-template\.framer\.website[^"]*">\s*/g, '');
  html = html.replace(/<meta property="og:url" content="https:\/\/clearpath-template\.framer\.website[^"]*">\s*/g, '');

  // 11. Replace "Framer template" in descriptions with "website template"
  html = html.replace(/Framer template/g, 'website template');

  // 12. Remove metadata-only data attributes
  html = html.replace(/ data-framer-page-optimized-at="[^"]*"/g, '');
  html = html.replace(/ data-framer-ssr-released-at="[^"]*"/g, '');
  html = html.replace(/ data-framer-generated-page="[^"]*"/g, '');
  html = html.replace(/ data-framer-name="[^"]*"/g, '');
  html = html.replace(/ data-framer-bundle="[^"]*"/g, '');
  html = html.replace(/ data-framer-font-css="[^"]*"/g, '');
  html = html.replace(/ data-framer-css-ssr-minified="[^"]*"/g, '');
  html = html.replace(/ data-framer-components="[^"]*"/g, '');

  // 13. Fix twitter:image to use relative path instead of absolute
  html = html.replace(
    /<meta name="twitter:image" content="https:\/\/framerusercontent\.com\/images\/([^"]+)">/g,
    (match, imagePath) => {
      const p = '../'.repeat(depth) + '../';
      return `<meta name="twitter:image" content="${p}framerusercontent.com/images/${imagePath}">`;
    }
  );

  // 14. Fix lenis CSS: external unpkg URL → local relative path (for pages that already have it)
  html = html.replace(
    /https:\/\/unpkg\.com\/lenis@[^\/]+\/dist\/lenis\.css/g,
    `${prefix}lenis.css`
  );

  // 15. Remove lenis classes from <html> tag (they're JS-managed)
  html = html.replace(/<html lang="en" class="lenis[^"]*">/g, '<html lang="en">');

  // 16. Remove fonts.gstatic.com preconnect
  html = html.replace(/\t?<link href="https:\/\/fonts\.gstatic\.com" rel="preconnect" crossorigin="">\s*\n?/g, '');

  // 17. Remove Framer badge container div
  html = html.replace(/<div id="__framer-badge-container">[\s\S]*?<\/a>(?:<!--[^>]*-->)*<\/div>/g, '');
  html = html.replace(/#__framer-badge-container\{[^}]*\}/g, '');

  // 18. Fix inline opacity:0 on animation elements
  html = html.replace(/will-change: transform; opacity: 0; transform: none;/g,
    'will-change: transform; opacity: 1; transform: none;');
  html = html.replace(/opacity: 0; transform: none; will-change: transform;/g,
    'opacity: 1; transform: none; will-change: transform;');
  html = html.replace(/opacity:0;transform:none/g, 'opacity:1;transform:none');

  // 19. Remove "Get this template" floating CTA button (Polar.sh purchase link)
  html = html.replace(/<a[^>]*href="https:\/\/buy\.polar\.sh[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');
  html = html.replace(/<div id="template-overlay"><\/div>/g, '');

  // 20. Remove existing script_main tags (we'll re-add them properly below)
  html = html.replace(/\t?<script type="module"[^>]*script_main[^>]*><\/script>\s*/g, '');

  // 21. Remove empty <style data-framer-css="true"></style> tags
  html = html.replace(/<style type="text\/css" data-framer-css="true"><\/style>/g, '');

  // 22. Clean up empty <style> tags left after editorbar CSS removal
  html = html.replace(/<style>\s*<\/style>/g, '');

  // 23. Remove Framer template popup (Möbius CTA) SSR container
  html = html.replace(/<div class="ssr-variant[^"]*">\s*<div class="framer-1wx0bkg-container[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/g, '');

  // ========== ADDITIONS ==========

  // 24. Add lenis.css link to ALL pages (in <head>, before </head>)
  if (!html.includes('lenis.css')) {
    html = html.replace('</head>', `<link href="${prefix}lenis.css" rel="stylesheet">\n</head>`);
  }

  // 25. Add fallback CSS for hidden content + hide template CTA (before </head>)
  const popupHideCSS = '.framer-w5tn4, .framer-qvd7yx-container, .framer-1wx0bkg-container, .framer-e6kwu9-container, .framer-171oejd-container, .framer-djo1oa, .framer-1cbg7sx, .framer-1iqk6p9 { display: none !important; }';
  const fallbackCSS = `<style>
/* Fallback: ensure all content is visible without JS animation */
[data-framer-appear-id] { opacity: 1 !important; }
[style*="opacity: 0"][style*="will-change"] { opacity: 1 !important; }
/* Hide Framer template promotion CTA */
#template-overlay, ${popupHideCSS}
</style>`;
  if (!html.includes('[data-framer-appear-id]')) {
    // Fresh injection — no fallback CSS exists yet
    html = html.replace('</head>', fallbackCSS + '\n</head>');
  } else if (!html.includes('display: none !important')) {
    // Partial injection from prior run — appear-id rule exists but popup-hiding is missing.
    // Append popup-hiding rules to the existing style tag.
    html = html.replace(
      '[data-framer-appear-id] { opacity: 1 !important; }</style>',
      `[data-framer-appear-id] { opacity: 1 !important; }\n${popupHideCSS}\n</style>`
    );
  }

  // 26. Add modulepreload hints + script_main + handover data (before </body>)
  const modules = PAGE_MODULES[rel] || PAGE_MODULES['index.html']; // fallback to homepage modules
  if (!html.includes('modulepreload')) {
    const moduleLinks = modules
      .filter(m => m !== 'script_main.DPLdzs1n.mjs') // script_main gets a <script> tag, not modulepreload
      .map(m => `<link rel="modulepreload" fetchpriority="low" href="${cdnRelPath}${m}">`)
      .join('');

    const scriptMainTag = `<script type="module" async fetchpriority="low" src="${cdnRelPath}script_main.DPLdzs1n.mjs"></script>`;
    const handoverTag = `<script type="framer/handover" id="__framer__handoverData">${HANDOVER_DATA}</script>`;

    const jsBlock = `\n\t${moduleLinks}${scriptMainTag}${handoverTag}\n`;
    html = html.replace('</body>', jsBlock + '</body>');
  }

  // 27. Ensure script_main is present even if modulepreload was already there
  if (!html.includes('script_main')) {
    const scriptMainTag = `<script type="module" async fetchpriority="low" src="${cdnRelPath}script_main.DPLdzs1n.mjs"></script>`;
    html = html.replace('</body>', `\t${scriptMainTag}\n</body>`);
  }

  // ========== FINAL CLEANUP ==========

  // Remove consecutive blank lines
  html = html.replace(/\n{3,}/g, '\n\n');

  writeFileSync(filePath, html);
  return rel;
}

// Main
const htmlFiles = findHtmlFiles(SITE_DIR);
console.log(`Found ${htmlFiles.length} HTML files to clean`);

for (const file of htmlFiles) {
  const rel = cleanHtml(file);
  console.log(`  Cleaned: ${rel}`);
}

console.log(`\nDone! Cleaned ${htmlFiles.length} files.`);
