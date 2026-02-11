#!/usr/bin/env node
/**
 * extract.mjs — Extracts Framer website into clean, editable HTML/CSS/JS
 *
 * Phases:
 *   1. Copy site to extracted-site/
 *   2. Prettify HTML (break massive single-line content into readable multiline)
 *   3. Clean Framer artifacts (keep React/Framer Motion runtime)
 *   4. Extract & consolidate CSS into external files
 *   5. Copy & reorganize JS modules, images, fonts
 *   6. Update all asset references
 *   7. Content editability enhancements
 */

import { readFileSync, writeFileSync, mkdirSync, cpSync, readdirSync, statSync, existsSync, copyFileSync, rmSync } from 'fs';
import { join, relative, dirname, basename, extname } from 'path';
import * as cheerio from 'cheerio';
import jsBeautify from 'js-beautify';
const beautifyHtml = jsBeautify.html;

// ============================================================
// CONFIG
// ============================================================

const ROOT = import.meta.dirname;
const SRC_DIR = join(ROOT, 'clearpath-site');
const SITE_DIR = join(SRC_DIR, 'clearpath-template.framer.website');
const CDN_DIR = join(SRC_DIR, 'framerusercontent.com');
const MODULES_DIR = join(CDN_DIR, 'sites', '6K7B6IyoNaiKRAgbPLwRU');
const IMAGES_DIR = join(CDN_DIR, 'images');
const ASSETS_DIR = join(CDN_DIR, 'assets');
const GFONTS_DIR = join(SRC_DIR, 'fonts.gstatic.com');

const OUT_DIR = join(ROOT, 'extracted-site');

// ============================================================
// HELPERS
// ============================================================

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

function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  cpSync(src, dest, { recursive: true });
}

/** Calculate the ../ prefix needed for a page at a given depth */
function depthPrefix(depth) {
  return '../'.repeat(depth);
}

// ============================================================
// PHASE 1: Copy site structure to extracted-site/
// ============================================================

function phase1_copy() {
  console.log('\n=== Phase 1: Copy site to extracted-site/ ===');

  if (existsSync(OUT_DIR)) {
    rmSync(OUT_DIR, { recursive: true });
    console.log('  Removed existing extracted-site/');
  }

  // Copy HTML pages
  copyDir(SITE_DIR, OUT_DIR);
  console.log('  Copied HTML pages');

  // Create asset directories
  ensureDir(join(OUT_DIR, 'css'));
  ensureDir(join(OUT_DIR, 'js', 'modules'));
  ensureDir(join(OUT_DIR, 'images'));
  ensureDir(join(OUT_DIR, 'fonts'));

  // Copy JS modules
  for (const file of readdirSync(MODULES_DIR)) {
    if (file.endsWith('.mjs')) {
      copyFileSync(join(MODULES_DIR, file), join(OUT_DIR, 'js', 'modules', file));
    }
  }
  console.log('  Copied JS modules to js/modules/');

  // Copy images (flatten from framerusercontent.com/images/)
  if (existsSync(IMAGES_DIR)) {
    for (const file of readdirSync(IMAGES_DIR)) {
      copyFileSync(join(IMAGES_DIR, file), join(OUT_DIR, 'images', file));
    }
    console.log('  Copied images');
  }

  // Copy fonts from framerusercontent.com/assets/ (woff2 files)
  if (existsSync(ASSETS_DIR)) {
    for (const file of readdirSync(ASSETS_DIR)) {
      if (file.endsWith('.woff2')) {
        copyFileSync(join(ASSETS_DIR, file), join(OUT_DIR, 'fonts', file));
      }
    }
  }

  // Copy fonts from fonts.gstatic.com (flatten to fonts/)
  if (existsSync(GFONTS_DIR)) {
    const copyGfonts = (dir) => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) {
          copyGfonts(full);
        } else if (entry.endsWith('.woff2')) {
          copyFileSync(full, join(OUT_DIR, 'fonts', entry));
        }
      }
    };
    copyGfonts(GFONTS_DIR);
    console.log('  Copied Google Fonts');
  }

  // Copy lenis.css
  const lenisPath = join(SITE_DIR, 'lenis.css');
  if (existsSync(lenisPath)) {
    copyFileSync(lenisPath, join(OUT_DIR, 'css', 'lenis.css'));
    console.log('  Copied lenis.css');
  }

  // Remove CLAUDE.md files from output
  const cleanFiles = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (entry === 'CLAUDE.md') {
        rmSync(full);
      } else if (statSync(full).isDirectory() && !['js', 'css', 'images', 'fonts'].includes(entry)) {
        cleanFiles(full);
      }
    }
  };
  cleanFiles(OUT_DIR);

  // Remove lenis.css from root (we moved it to css/)
  const rootLenis = join(OUT_DIR, 'lenis.css');
  if (existsSync(rootLenis)) rmSync(rootLenis);

  console.log('  Phase 1 complete');
}

// ============================================================
// PHASE 2: Prettify HTML
// ============================================================

function phase2_prettify() {
  console.log('\n=== Phase 2: Prettify HTML ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');

    // js-beautify options for readable HTML
    html = beautifyHtml(html, {
      indent_size: 2,
      indent_char: ' ',
      max_preserve_newlines: 2,
      preserve_newlines: true,
      indent_inner_html: true,
      wrap_line_length: 0,
      indent_scripts: 'keep',
      css: { indent_size: 2 },
      unformatted: ['script', 'style'],
      content_unformatted: ['script', 'style', 'pre', 'code'],
      extra_liners: [],
    });

    writeFileSync(filePath, html);
    console.log(`  Prettified: ${relative(OUT_DIR, filePath)}`);
  }

  console.log('  Phase 2 complete');
}

// ============================================================
// PHASE 3: Clean Framer artifacts
// ============================================================

function phase3_clean() {
  console.log('\n=== Phase 3: Clean Framer artifacts ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');

    // Remove React SSR boundary comments
    html = html.replace(/<!--\$-->/g, '');
    html = html.replace(/<!--\/\$-->/g, '');

    // Remove data-selection attributes (editor artifacts)
    html = html.replace(/ data-selection="[^"]*"/g, '');

    // Remove empty <style> tags
    html = html.replace(/<style>\s*<\/style>/g, '');
    html = html.replace(/<style type="text\/css"[^>]*>\s*<\/style>/g, '');

    writeFileSync(filePath, html);
    console.log(`  Cleaned: ${relative(OUT_DIR, filePath)}`);
  }

  console.log('  Phase 3 complete');
}

// ============================================================
// PHASE 4: Extract & consolidate CSS
// ============================================================

function phase4_extractCSS() {
  console.log('\n=== Phase 4: Extract & consolidate CSS ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  // First pass: collect all inline styles from all pages
  const pageStyles = new Map();

  for (const filePath of htmlFiles) {
    const html = readFileSync(filePath, 'utf-8');
    const $ = cheerio.load(html, { decodeEntities: false });
    const relPath = relative(OUT_DIR, filePath);
    const styles = [];

    $('style').each((i, el) => {
      const content = $(el).html().trim();
      if (content) {
        styles.push(content);
      }
    });

    pageStyles.set(relPath, styles);
  }

  // Extract font-face declarations from homepage first style block
  const homepageStyles = pageStyles.get('index.html') || [];
  const fontFaceStyles = [];
  const sharedStyleBlocks = [];

  if (homepageStyles.length > 0) {
    const firstBlock = homepageStyles[0];
    // Extract @font-face rules (with optional preceding comment)
    const fontFaceRegex = /(\/\*[^*]*\*\/\s*)?@font-face\s*\{[^}]+\}/g;
    let match;
    while ((match = fontFaceRegex.exec(firstBlock)) !== null) {
      fontFaceStyles.push(match[0]);
    }

    // Non-font-face content from first block (e.g. Framer base styles)
    const nonFontContent = firstBlock.replace(/(\/\*[^*]*\*\/\s*)?@font-face\s*\{[^}]+\}/g, '').trim();
    if (nonFontContent) {
      sharedStyleBlocks.push(nonFontContent);
    }
  }

  // Collect shared style blocks (appear identically in all pages)
  const allStyleSets = [...pageStyles.values()];
  for (let i = 1; i < homepageStyles.length; i++) {
    const style = homepageStyles[i];
    const isShared = allStyleSets.every(styles => styles.some(s => s === style));
    if (isShared) {
      sharedStyleBlocks.push(style);
    }
  }

  // Write fonts.css
  writeFileSync(join(OUT_DIR, 'css', 'fonts.css'), fontFaceStyles.join('\n\n'));
  console.log(`  Created css/fonts.css (${fontFaceStyles.length} @font-face rules)`);

  // Write global.css
  writeFileSync(join(OUT_DIR, 'css', 'global.css'), sharedStyleBlocks.join('\n\n'));
  console.log(`  Created css/global.css`);

  // Process each HTML file: extract page-specific CSS, replace inline with <link>s
  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');
    const $ = cheerio.load(html, { decodeEntities: false });
    const relPath = relative(OUT_DIR, filePath);
    const depth = relPath.split('/').length - 1;
    const prefix = depthPrefix(depth);
    const pageName = relPath === 'index.html' ? 'home' : dirname(relPath).replace(/\//g, '-');

    const pageSpecificStyles = [];
    const stylesToRemove = [];

    $('style').each((i, el) => {
      const content = $(el).html().trim();
      if (!content) {
        stylesToRemove.push(el);
        return;
      }

      const isFontBlock = content.includes('@font-face');
      const isShared = sharedStyleBlocks.includes(content);

      if (isFontBlock || isShared) {
        stylesToRemove.push(el);
      } else {
        pageSpecificStyles.push(content);
        stylesToRemove.push(el);
      }
    });

    for (const el of stylesToRemove) {
      $(el).remove();
    }

    // Write page-specific CSS
    let pageCssFile = null;
    if (pageSpecificStyles.length > 0) {
      pageCssFile = `${pageName}.css`;
      writeFileSync(join(OUT_DIR, 'css', pageCssFile), pageSpecificStyles.join('\n\n'));
    }

    // Remove existing lenis.css link
    $('link[href*="lenis.css"]').remove();

    // Add CSS <link> tags in <head>
    const cssLinks = [
      `<link rel="stylesheet" href="${prefix}css/fonts.css">`,
      `<link rel="stylesheet" href="${prefix}css/global.css">`,
      `<link rel="stylesheet" href="${prefix}css/lenis.css">`,
    ];
    if (pageCssFile) {
      cssLinks.push(`<link rel="stylesheet" href="${prefix}css/${pageCssFile}">`);
    }
    $('head').append('\n' + cssLinks.join('\n') + '\n');

    html = $.html();
    writeFileSync(filePath, html);
    console.log(`  CSS extracted: ${relPath} → css/${pageCssFile || '(shared only)'}`);
  }

  console.log('  Phase 4 complete');
}

// ============================================================
// PHASE 5: Update asset references
// ============================================================

function phase5_updateRefs() {
  console.log('\n=== Phase 5: Update asset references ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');
    const relPath = relative(OUT_DIR, filePath);
    const depth = relPath.split('/').length - 1;
    const prefix = depthPrefix(depth);

    // Update image references
    html = html.replace(
      /(\.\.\/)*framerusercontent\.com\/images\/([^"'\s)]+)/g,
      (match, dots, filename) => `${prefix}images/${filename}`
    );

    // Update Google Font references
    html = html.replace(
      /(\.\.\/)*fonts\.gstatic\.com\/s\/[^/]+\/[^/]+\/([^"'\s)]+\.woff2)/g,
      (match, dots, filename) => `${prefix}fonts/${filename}`
    );

    // Update Framer CDN font references
    html = html.replace(
      /(\.\.\/)*framerusercontent\.com\/assets\/([^"'\s)]+\.woff2)/g,
      (match, dots, filename) => `${prefix}fonts/${filename}`
    );

    // Update JS module references
    html = html.replace(
      /(\.\.\/)*framerusercontent\.com\/sites\/6K7B6IyoNaiKRAgbPLwRU\/([^"'\s]+\.mjs)/g,
      (match, dots, filename) => `${prefix}js/modules/${filename}`
    );

    writeFileSync(filePath, html);
    console.log(`  Updated refs: ${relPath}`);
  }

  // Update references in extracted CSS files
  const cssDir = join(OUT_DIR, 'css');
  for (const cssFile of readdirSync(cssDir)) {
    if (!cssFile.endsWith('.css')) continue;
    const cssPath = join(cssDir, cssFile);
    let css = readFileSync(cssPath, 'utf-8');

    css = css.replace(
      /(\.\.\/)*fonts\.gstatic\.com\/s\/[^/]+\/[^/]+\/([^"'\s)]+\.woff2)/g,
      (match, dots, filename) => `../fonts/${filename}`
    );

    css = css.replace(
      /(\.\.\/)*framerusercontent\.com\/assets\/([^"'\s)]+\.woff2)/g,
      (match, dots, filename) => `../fonts/${filename}`
    );

    css = css.replace(
      /(\.\.\/)*framerusercontent\.com\/images\/([^"'\s)]+)/g,
      (match, dots, filename) => `../images/${filename}`
    );

    writeFileSync(cssPath, css);
  }

  console.log('  Updated CSS file references');
  console.log('  Phase 5 complete');
}

// ============================================================
// PHASE 6: Content editability enhancements
// ============================================================

function phase6_editability() {
  console.log('\n=== Phase 6: Content editability enhancements ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');

    // Replace <number-flow-react> elements with plain <span>
    html = html.replace(
      /<number-flow-react\s[^>]*aria-label="([^"]*)"[^>]*>[\s\S]*?<\/number-flow-react>/g,
      (match, ariaLabel) => `<span class="number-value">${ariaLabel}</span>`
    );
    html = html.replace(
      /<number-flow-react\s[^>]*aria-label="([^"]*)"[^>]*\/>/g,
      (match, ariaLabel) => `<span class="number-value">${ariaLabel}</span>`
    );

    writeFileSync(filePath, html);
    console.log(`  Enhanced: ${relative(OUT_DIR, filePath)}`);
  }

  console.log('  Phase 6 complete');
}

// ============================================================
// PHASE 7: Add section comments
// ============================================================

function phase7_sectionComments() {
  console.log('\n=== Phase 7: Add section comments ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');

    // Add comment before <div id="main">
    if (!html.includes('<!-- MAIN CONTENT -->')) {
      html = html.replace(
        /(<div id="main")/,
        '<!-- MAIN CONTENT -->\n$1'
      );
    }

    // Add comment before <div id="svg-templates">
    if (!html.includes('<!-- SVG TEMPLATES -->')) {
      html = html.replace(
        /(<div id="svg-templates")/,
        '\n<!-- SVG TEMPLATES -->\n$1'
      );
    }

    writeFileSync(filePath, html);
  }

  console.log('  Added section comments');
  console.log('  Phase 7 complete');
}

// ============================================================
// PHASE 8: Final cleanup
// ============================================================

function phase8_finalCleanup() {
  console.log('\n=== Phase 8: Final cleanup ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf-8');

    // Remove duplicate CSS <link> tags
    const seenCssLinks = new Set();
    html = html.replace(/<link rel="stylesheet" href="([^"]*)">/g, (match, href) => {
      if (seenCssLinks.has(href)) return '';
      seenCssLinks.add(href);
      return match;
    });

    // Clean excessive blank lines
    html = html.replace(/\n{3,}/g, '\n\n');

    // Trim trailing whitespace on lines
    html = html.replace(/ +\n/g, '\n');

    writeFileSync(filePath, html);
    console.log(`  Final cleanup: ${relative(OUT_DIR, filePath)}`);
  }

  console.log('  Phase 8 complete');
}

// ============================================================
// PHASE 9: Validation summary
// ============================================================

function phase9_validate() {
  console.log('\n=== Phase 9: Validation ===');

  const htmlFiles = findHtmlFiles(OUT_DIR);
  console.log(`  HTML files: ${htmlFiles.length}`);

  const jsModules = readdirSync(join(OUT_DIR, 'js', 'modules')).filter(f => f.endsWith('.mjs'));
  console.log(`  JS modules: ${jsModules.length}`);

  const images = existsSync(join(OUT_DIR, 'images'))
    ? readdirSync(join(OUT_DIR, 'images')).length : 0;
  console.log(`  Images: ${images}`);

  const fonts = existsSync(join(OUT_DIR, 'fonts'))
    ? readdirSync(join(OUT_DIR, 'fonts')).length : 0;
  console.log(`  Fonts: ${fonts}`);

  const cssFiles = readdirSync(join(OUT_DIR, 'css')).filter(f => f.endsWith('.css'));
  console.log(`  CSS files: ${cssFiles.length} (${cssFiles.join(', ')})`);

  // Check for broken references
  let brokenRefs = 0;
  for (const filePath of htmlFiles) {
    const html = readFileSync(filePath, 'utf-8');

    const framerRefs = html.match(/framerusercontent\.com/g);
    if (framerRefs) {
      console.log(`  WARNING: ${relative(OUT_DIR, filePath)} still has ${framerRefs.length} framerusercontent.com ref(s)`);
      brokenRefs += framerRefs.length;
    }

    const gfontRefs = html.match(/fonts\.gstatic\.com/g);
    if (gfontRefs) {
      console.log(`  WARNING: ${relative(OUT_DIR, filePath)} still has ${gfontRefs.length} fonts.gstatic.com ref(s)`);
      brokenRefs += gfontRefs.length;
    }
  }

  for (const cssFile of cssFiles) {
    const css = readFileSync(join(OUT_DIR, 'css', cssFile), 'utf-8');
    const framerRefs = css.match(/framerusercontent\.com/g);
    if (framerRefs) {
      console.log(`  WARNING: css/${cssFile} still has ${framerRefs.length} framerusercontent.com ref(s)`);
      brokenRefs += framerRefs.length;
    }
    const gfontRefs = css.match(/fonts\.gstatic\.com/g);
    if (gfontRefs) {
      console.log(`  WARNING: css/${cssFile} still has ${gfontRefs.length} fonts.gstatic.com ref(s)`);
      brokenRefs += gfontRefs.length;
    }
  }

  if (brokenRefs === 0) {
    console.log('  All asset references updated successfully!');
  } else {
    console.log(`  ${brokenRefs} broken reference(s) found — may need manual fixes`);
  }

  // Check homepage line count
  const homePath = join(OUT_DIR, 'index.html');
  if (existsSync(homePath)) {
    const homeHtml = readFileSync(homePath, 'utf-8');
    const lineCount = homeHtml.split('\n').length;
    console.log(`  Homepage line count: ${lineCount} (was ~271 before prettify)`);
  }
}

// ============================================================
// MAIN
// ============================================================

console.log('Framer Site Extraction Pipeline');
console.log('================================');

phase1_copy();
phase2_prettify();
phase3_clean();
phase4_extractCSS();
phase5_updateRefs();
phase6_editability();
phase7_sectionComments();
phase8_finalCleanup();
phase9_validate();

console.log('\n================================');
console.log('Extraction complete! Output in extracted-site/');
console.log('Run `npx serve extracted-site` to preview.');
