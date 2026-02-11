/**
 * Comprehensive file reference audit for the scraped clearpath-site.
 *
 * Checks all HTML files for:
 *  1. Internal page links (<a href>)
 *  2. Image references (<img src>, srcset, background-image: url(), og:image, etc.)
 *  3. Font references (@font-face src: url())
 *  4. CSS / JS references (<link rel="stylesheet">, <script src>)
 *  5. Other asset references (favicons, apple-touch-icon, og:image meta, etc.)
 *
 * Run:  node audit.mjs
 */

import fs from "fs";
import path from "path";

// ── Paths ──────────────────────────────────────────────────────────────────────
const SITE_ROOT = path.resolve("clearpath-site");
const HTML_ROOT = path.join(SITE_ROOT, "clearpath-template.framer.website");

// ── Helpers ────────────────────────────────────────────────────────────────────

/** Recursively find files matching a test. */
function walk(dir, test = () => true) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full, test));
    } else if (test(full)) {
      results.push(full);
    }
  }
  return results;
}

/** Decode HTML entities like &quot; &amp; &lt; &gt; etc. */
function decodeHtmlEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

/** Clean a URL extracted from HTML: strip surrounding quotes, decode HTML entities. */
function cleanUrl(raw) {
  // First decode HTML entities (e.g. &quot; -> ")
  let cleaned = decodeHtmlEntities(raw);
  // Strip leading/trailing quotes that may have been part of HTML attribute encoding
  cleaned = cleaned.replace(/^["']+|["']+$/g, '');
  return cleaned;
}

/** Try to resolve a reference to a file on disk. Returns { exists, resolvedPath }. */
function resolveRef(ref, htmlFileDir) {
  // Clean the URL (HTML entity decode, strip stray quotes)
  let cleaned = cleanUrl(ref);

  // Decode percent-encoded characters (e.g. %3D -> =, %26 -> &)
  let decoded;
  try {
    decoded = decodeURIComponent(cleaned);
  } catch {
    decoded = cleaned; // malformed percent encoding, use as-is
  }

  // Strip any fragment (#...)
  decoded = decoded.split("#")[0];
  if (!decoded) return { exists: null, resolvedPath: "", skipped: true, reason: "fragment-only" };

  // External URL?
  if (/^https?:\/\//i.test(decoded) || /^\/\//i.test(decoded)) {
    return { exists: null, resolvedPath: decoded, skipped: true, reason: "external" };
  }

  // mailto / tel / javascript / data URLs
  if (/^(mailto:|tel:|javascript:|data:)/i.test(decoded)) {
    return { exists: null, resolvedPath: decoded, skipped: true, reason: "special-scheme" };
  }

  // Resolve relative path from the HTML file's directory
  let target = path.resolve(htmlFileDir, decoded);

  // If it ends with / or points to a directory, look for index.html inside
  if (decoded.endsWith("/") || (fs.existsSync(target) && fs.statSync(target).isDirectory())) {
    target = path.join(target, "index.html");
  }

  const exists = fs.existsSync(target);
  return { exists, resolvedPath: target, skipped: false };
}

// ── Collect all HTML files ─────────────────────────────────────────────────────
const htmlFiles = walk(HTML_ROOT, (f) => f.endsWith(".html"));

// ── Category buckets ───────────────────────────────────────────────────────────
const categories = {
  internalLinks: { label: "1. Internal page links (<a href>)", refs: [] },
  images:        { label: "2. Image references (img src, srcset, background-image, og:image meta)", refs: [] },
  fonts:         { label: "3. Font references (@font-face url())", refs: [] },
  cssJs:         { label: "4. CSS / JS references (<link stylesheet>, <script src>)", refs: [] },
  otherAssets:   { label: "5. Other asset references (favicons, apple-touch-icon, etc.)", refs: [] },
};

// ── Extract references ─────────────────────────────────────────────────────────
for (const htmlFile of htmlFiles) {
  const htmlDir = path.dirname(htmlFile);
  const content = fs.readFileSync(htmlFile, "utf8");
  const relHtml = path.relative(SITE_ROOT, htmlFile);

  // ─── 1. <a href="..."> ────────────────────────────────────────────────────
  const anchorRe = /<a\s[^>]*?href="([^"]*?)"/gi;
  for (const m of content.matchAll(anchorRe)) {
    const raw = m[1];
    const res = resolveRef(raw, htmlDir);
    categories.internalLinks.refs.push({ source: relHtml, raw, ...res });
  }

  // ─── 2a. <img src="..."> ──────────────────────────────────────────────────
  const imgSrcRe = /<img\s[^>]*?src="([^"]*?)"/gi;
  for (const m of content.matchAll(imgSrcRe)) {
    const raw = m[1];
    const res = resolveRef(raw, htmlDir);
    categories.images.refs.push({ source: relHtml, raw, ...res });
  }

  // ─── 2b. srcset="..." ─────────────────────────────────────────────────────
  const srcsetRe = /srcset="([^"]*?)"/gi;
  for (const m of content.matchAll(srcsetRe)) {
    const srcsetValue = m[1];
    // srcset entries are comma-separated, each entry is "url [descriptor]"
    const entries = srcsetValue.split(",").map((s) => s.trim()).filter(Boolean);
    for (const entry of entries) {
      const url = entry.split(/\s+/)[0];
      if (!url) continue;
      const res = resolveRef(url, htmlDir);
      categories.images.refs.push({ source: relHtml, raw: url, ...res });
    }
  }

  // ─── 2c. background-image: url(...) in inline styles ──────────────────────
  const bgImgRe = /background(?:-image)?\s*:\s*[^;]*?url\(\s*["']?([^"')]+?)["']?\s*\)/gi;
  for (const m of content.matchAll(bgImgRe)) {
    const raw = m[1];
    const res = resolveRef(raw, htmlDir);
    categories.images.refs.push({ source: relHtml, raw, ...res });
  }

  // ─── 2d. og:image and twitter:image <meta> tags ───────────────────────────
  const ogImgRe = /<meta\s[^>]*?(?:property="og:image"|name="twitter:image")[^>]*?content="([^"]*?)"/gi;
  const ogImgRe2 = /<meta\s[^>]*?content="([^"]*?)"[^>]*?(?:property="og:image"|name="twitter:image")/gi;
  for (const re of [ogImgRe, ogImgRe2]) {
    for (const m of content.matchAll(re)) {
      const raw = m[1];
      const res = resolveRef(raw, htmlDir);
      categories.images.refs.push({ source: relHtml, raw, ...res });
    }
  }

  // ─── 3. @font-face src: url(...) ──────────────────────────────────────────
  const fontFaceRe = /@font-face\s*\{[^}]*?\}/gi;
  for (const block of content.matchAll(fontFaceRe)) {
    const urlsInBlock = [...block[0].matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)];
    for (const u of urlsInBlock) {
      const raw = u[1];
      const res = resolveRef(raw, htmlDir);
      categories.fonts.refs.push({ source: relHtml, raw, ...res });
    }
  }

  // ─── 4a. <link rel="stylesheet" href="..."> ──────────────────────────────
  // Match <link> tags that have rel="stylesheet"
  const linkStyleRe = /<link\s[^>]*?rel="stylesheet"[^>]*?href="([^"]*?)"|<link\s[^>]*?href="([^"]*?)"[^>]*?rel="stylesheet"/gi;
  for (const m of content.matchAll(linkStyleRe)) {
    const raw = m[1] || m[2];
    if (!raw) continue;
    const res = resolveRef(raw, htmlDir);
    categories.cssJs.refs.push({ source: relHtml, raw, type: "stylesheet", ...res });
  }

  // ─── 4b. <script src="..."> ───────────────────────────────────────────────
  const scriptSrcRe = /<script\s[^>]*?src="([^"]*?)"/gi;
  for (const m of content.matchAll(scriptSrcRe)) {
    const raw = m[1];
    const res = resolveRef(raw, htmlDir);
    categories.cssJs.refs.push({ source: relHtml, raw, type: "script", ...res });
  }

  // ─── 4c. <link rel="modulepreload" href="..."> ───────────────────────────
  const modulePre = /<link\s[^>]*?rel="modulepreload"[^>]*?href="([^"]*?)"|<link\s[^>]*?href="([^"]*?)"[^>]*?rel="modulepreload"/gi;
  for (const m of content.matchAll(modulePre)) {
    const raw = m[1] || m[2];
    if (!raw) continue;
    const res = resolveRef(raw, htmlDir);
    categories.cssJs.refs.push({ source: relHtml, raw, type: "modulepreload", ...res });
  }

  // ─── 5a. Favicon / icon <link> (not stylesheet) ──────────────────────────
  const iconRe = /<link\s[^>]*?rel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*?href="([^"]*?)"|<link\s[^>]*?href="([^"]*?)"[^>]*?rel="(?:icon|shortcut icon|apple-touch-icon)"/gi;
  for (const m of content.matchAll(iconRe)) {
    const raw = m[1] || m[2];
    if (!raw) continue;
    const res = resolveRef(raw, htmlDir);
    categories.otherAssets.refs.push({ source: relHtml, raw, type: "icon/apple-touch-icon", ...res });
  }

  // ─── 5b. <link rel="canonical"> / <link rel="alternate"> ─────────────────
  const canonRe = /<link\s[^>]*?rel="canonical"[^>]*?href="([^"]*?)"|<link\s[^>]*?href="([^"]*?)"[^>]*?rel="canonical"/gi;
  for (const m of content.matchAll(canonRe)) {
    const raw = m[1] || m[2];
    if (!raw) continue;
    const res = resolveRef(raw, htmlDir);
    categories.otherAssets.refs.push({ source: relHtml, raw, type: "canonical", ...res });
  }

  // ─── 5c. framer-search-index meta ─────────────────────────────────────────
  const searchIdx = /<meta\s[^>]*?name="framer-search-index(?:-fallback)?"[^>]*?content="([^"]*?)"/gi;
  for (const m of content.matchAll(searchIdx)) {
    const raw = m[1];
    const res = resolveRef(raw, htmlDir);
    categories.otherAssets.refs.push({ source: relHtml, raw, type: "search-index", ...res });
  }
}

// ── De-duplicate images (og:image regex may double-match) ──────────────────────
{
  const seen = new Set();
  categories.images.refs = categories.images.refs.filter((r) => {
    const key = `${r.source}|${r.raw}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ── Report ─────────────────────────────────────────────────────────────────────
console.log("=".repeat(90));
console.log("  FILE REFERENCE AUDIT — clearpath-site");
console.log("  Scanned HTML files:", htmlFiles.length);
console.log("=".repeat(90));

for (const [key, cat] of Object.entries(categories)) {
  const refs = cat.refs;

  const external = refs.filter((r) => r.reason === "external");
  const special  = refs.filter((r) => r.reason === "special-scheme");
  const fragment = refs.filter((r) => r.reason === "fragment-only");
  const local    = refs.filter((r) => !r.skipped);
  const found    = local.filter((r) => r.exists === true);
  const broken   = local.filter((r) => r.exists === false);

  console.log("\n" + "-".repeat(90));
  console.log(`  ${cat.label}`);
  console.log("-".repeat(90));
  console.log(`  Total references found : ${refs.length}`);
  console.log(`  Resolve to existing    : ${found.length}`);
  console.log(`  BROKEN (missing target): ${broken.length}`);
  console.log(`  External URLs          : ${external.length}`);
  if (special.length)  console.log(`  Special schemes (mailto/tel/data) : ${special.length}`);
  if (fragment.length) console.log(`  Fragment-only (#...)   : ${fragment.length}`);

  if (broken.length > 0) {
    console.log("\n  *** BROKEN REFERENCES ***");
    for (const b of broken) {
      const shortTarget = path.relative(SITE_ROOT, b.resolvedPath);
      console.log(`    Source : ${b.source}`);
      console.log(`    Ref    : ${b.raw}`);
      console.log(`    Target : ${shortTarget}`);
      console.log();
    }
  }

  // Optionally list externals for awareness
  if (external.length > 0) {
    const unique = [...new Set(external.map((e) => e.raw))];
    if (unique.length <= 30) {
      console.log(`\n  External URLs (${unique.length} unique):`);
      for (const u of unique) {
        console.log(`    ${u}`);
      }
    } else {
      console.log(`\n  External URLs (${unique.length} unique — showing first 30):`);
      for (const u of unique.slice(0, 30)) {
        console.log(`    ${u}`);
      }
      console.log(`    ... and ${unique.length - 30} more`);
    }
  }
}

// ── Summary ────────────────────────────────────────────────────────────────────
console.log("\n" + "=".repeat(90));
console.log("  SUMMARY");
console.log("=".repeat(90));

let totalRefs = 0, totalFound = 0, totalBroken = 0, totalExternal = 0;
for (const [key, cat] of Object.entries(categories)) {
  const refs = cat.refs;
  const external = refs.filter((r) => r.reason === "external").length;
  const local    = refs.filter((r) => !r.skipped);
  const found    = local.filter((r) => r.exists === true).length;
  const broken   = local.filter((r) => r.exists === false).length;

  totalRefs += refs.length;
  totalFound += found;
  totalBroken += broken;
  totalExternal += external;

  const status = broken > 0 ? `  ** ${broken} BROKEN **` : "  OK";
  console.log(`  ${cat.label}`);
  console.log(`    ${refs.length} refs | ${found} exist | ${broken} broken | ${external} external${status}`);
}

console.log(`\n  TOTALS: ${totalRefs} refs | ${totalFound} exist | ${totalBroken} broken | ${totalExternal} external`);
console.log("=".repeat(90));
