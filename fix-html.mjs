import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE_DIR = '/Volumes/Media/scrape/clearpath-site';

// Recursively find all .html files
async function findHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await findHtmlFiles(fullPath));
    } else if (entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

// Apply all 4 fixes to a single file's content
function applyFixes(content, filePath) {
  const changes = [];

  // Fix 1: Remove <iframe id="__framer-editorbar" ...> tag entirely
  const iframeRegex = /<iframe\s+id="__framer-editorbar"[^>]*><\/iframe>/g;
  if (iframeRegex.test(content)) {
    content = content.replace(iframeRegex, '');
    changes.push('Removed __framer-editorbar iframe');
  }

  // Fix 2: Remove data-redirect-timezone="1" from <html> tag (keep lang="en")
  const timezoneRegex = /(<html\s+lang="en")\s+data-redirect-timezone="1"/g;
  if (timezoneRegex.test(content)) {
    content = content.replace(/(<html\s+lang="en")\s+data-redirect-timezone="1"/g, '$1');
    changes.push('Removed data-redirect-timezone attribute from <html>');
  }

  // Fix 3: Remove the framer editor script (line 5 pattern)
  const editorScriptRegex = /\s*<script>try\{if\(localStorage\.get\("__framer_force_showing_editorbar_since"\)\)\{[^<]*\}<\/script>\s*/g;
  if (editorScriptRegex.test(content)) {
    content = content.replace(/\s*<script>try\{if\(localStorage\.get\("__framer_force_showing_editorbar_since"\)\)\{[^<]*\}<\/script>/g, '');
    changes.push('Removed framer editor script (init.mjs loader)');
  }

  // Fix 4: Remove <link rel="modulepreload" ...> tags pointing to external CDN URLs
  const modulepreloadRegex = /<link\s+rel="modulepreload"[^>]*href="https?:\/\/[^"]*"[^>]*>/g;
  const modulepreloadMatches = content.match(modulepreloadRegex);
  if (modulepreloadMatches) {
    content = content.replace(modulepreloadRegex, '');
    changes.push(`Removed ${modulepreloadMatches.length} external modulepreload link(s)`);
  }

  return { content, changes };
}

async function main() {
  console.log(`Scanning for HTML files in: ${SITE_DIR}\n`);

  const htmlFiles = await findHtmlFiles(SITE_DIR);
  console.log(`Found ${htmlFiles.length} HTML files.\n`);

  let totalChanges = 0;

  for (const filePath of htmlFiles.sort()) {
    const original = await readFile(filePath, 'utf-8');
    const { content, changes } = applyFixes(original, filePath);

    if (changes.length > 0) {
      await writeFile(filePath, content, 'utf-8');
      const relPath = filePath.replace(SITE_DIR + '/', '');
      console.log(`[FIXED] ${relPath}`);
      for (const change of changes) {
        console.log(`   - ${change}`);
      }
      totalChanges += changes.length;
    } else {
      const relPath = filePath.replace(SITE_DIR + '/', '');
      console.log(`[SKIP]  ${relPath} (no changes needed)`);
    }
  }

  console.log(`\nDone. Applied ${totalChanges} fix(es) across ${htmlFiles.length} file(s).`);
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
