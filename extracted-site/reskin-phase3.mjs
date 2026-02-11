#!/usr/bin/env node
/**
 * reskin-phase3.mjs
 * Phase 3: Replace ALL remaining old therapy/coaching text across the site.
 * Covers: story pages, journal articles, about page quotes, form labels,
 * legal pages, footer text, and all remaining "therapy" references.
 *
 * Usage: node reskin-phase3.mjs
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const SITE_DIR = import.meta.dirname;

// ============================================================
// Helpers
// ============================================================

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

/** Safe global replace using split/join */
function r(content, old, replacement) {
  return content.split(old).join(replacement);
}

// ============================================================
// GLOBAL replacements applied to ALL HTML files
// ============================================================

function globalReplacements(html) {
  // --- SHARED STORY CLOSING TEXT (appears on 8+ pages) ---
  // Block 1: "Therapy is more than problem-solving..."
  html = r(html,
    'Therapy is more than problem-solving \u2014 it\u2019s a safe space to slow down, notice what\u2019s really going on, and explore it without judgment. In a world that constantly pushes us to keep moving, taking this time for yourself can feel like a radical act of self-care.',
    'Longevity isn\u2019t about adding years to your life \u2014 it\u2019s about adding life to your years. In a world that constantly pushes quick fixes and shortcuts, committing to a structured, evidence-based programme is the most powerful investment you can make in your future self.'
  );
  // Straight quote variant
  html = r(html,
    "Therapy is more than problem-solving — it's a safe space to slow down, notice what's really going on, and explore it without judgment. In a world that constantly pushes us to keep moving, taking this time for yourself can feel like a radical act of self-care.",
    "Longevity isn\u2019t about adding years to your life \u2014 it\u2019s about adding life to your years. In a world that constantly pushes quick fixes and shortcuts, committing to a structured, evidence-based programme is the most powerful investment you can make in your future self."
  );

  // Block 2: "If this story resonates... Therapy isn't about quick fixes..."
  html = r(html,
    'If this story resonates with you, maybe it\u2019s time to start your own. Therapy isn\u2019t about quick fixes \u2014 it\u2019s about meaningful change, one clear step at a time.',
    'If this resonates with you, maybe it\u2019s time to take the first step. Real change isn\u2019t about quick fixes \u2014 it\u2019s about structured progress, one measurable step at a time.'
  );
  html = r(html,
    "If this story resonates with you, maybe it's time to start your own. Therapy isn't about quick fixes — it's about meaningful change, one clear step at a time.",
    "If this resonates with you, maybe it\u2019s time to take the first step. Real change isn\u2019t about quick fixes \u2014 it\u2019s about structured progress, one measurable step at a time."
  );
  // With trailing space variant
  html = r(html,
    'If this story resonates with you, maybe it\u2019s time to start your own. Therapy isn\u2019t about quick fixes \u2014 it\u2019s about meaningful change, one clear step at a time. ',
    'If this resonates with you, maybe it\u2019s time to take the first step. Real change isn\u2019t about quick fixes \u2014 it\u2019s about structured progress, one measurable step at a time. '
  );
  html = r(html,
    "If this story resonates with you, maybe it's time to start your own. Therapy isn't about quick fixes — it's about meaningful change, one clear step at a time. ",
    "If this resonates with you, maybe it\u2019s time to take the first step. Real change isn\u2019t about quick fixes \u2014 it\u2019s about structured progress, one measurable step at a time. "
  );

  // --- FORM OPTION VALUES: "Therapist referral" → "Practitioner referral" ---
  html = r(html, 'value="Therapist referral"', 'value="Practitioner referral"');

  // --- EMAIL AND URL REFERENCES ---
  html = r(html, 'support@clearpath.com', 'hello@altituding.com');
  html = r(html, 'clearpath-template.framer.website', 'altituding.com');

  // --- STORY CLOSING PARAGRAPH (appears on 5 story pages) ---
  html = r(html,
    'The process isn\u2019t about quick fixes. It\u2019s about building awareness, finding clarity, and developing tools that actually work for your life. Every session becomes a step toward understanding yourself better and creating changes that last.',
    'The process isn\u2019t about quick fixes. It\u2019s about measurement, structured progression, and proven methods that work for your body and your life. Every check-in brings clearer data, better focus, and changes that compound over time.'
  );

  // --- NEWSLETTER/FOOTER TEXT ---
  html = r(html,
    'We share occasional insights on personal growth, emotional well-being, and practical tools to navigate life with more clarity and\u00A0balance.',
    'We share occasional insights on longevity, physical capability, and practical tools to help you stay strong and capable for decades ahead.'
  );
  html = r(html,
    'We share occasional insights on personal growth, emotional well-being, and practical tools to navigate life with more clarity and&nbsp;balance.',
    'We share occasional insights on longevity, physical capability, and practical tools to help you stay strong and capable for decades ahead.'
  );

  return html;
}

// ============================================================
// ABOUT PAGE replacements
// ============================================================

function reskinAboutPage(html) {
  // --- FOUNDER QUOTE ---
  html = r(html,
    'Therapy isn\u2019t about fixing people \u2014 it\u2019s about walking beside them as they discover <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">their own way forward."</span>',
    'Longevity isn\u2019t about defying age \u2014 it\u2019s about building the physical capability to live your <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">best decades by design."</span>'
  );
  // Fallback without specific HTML wrapping
  html = r(html,
    "Therapy isn\u2019t about fixing people \u2014 it\u2019s about walking beside them as they discover",
    "Longevity isn\u2019t about defying age \u2014 it\u2019s about building the physical capability to live your"
  );
  html = r(html,
    "Therapy isn't about fixing people — it's about walking beside them as they discover",
    "Longevity isn\u2019t about defying age \u2014 it\u2019s about building the physical capability to live your"
  );
  html = r(html,
    'their own way forward."',
    'best decades by design."'
  );

  // --- TEAM MEMBER DESCRIPTIONS ---
  html = r(html,
    'Wellness coach focused on creating sustainable lifestyle changes for better physical and mental health.',
    'Movement and mobility specialist focused on building durability and physical capability for the decades ahead.'
  );
  html = r(html,
    'Mindfulness specialist guiding people to slow down, manage stress, and find clarity in daily life.',
    'Naturopathy and holistic health practitioner supporting longevity through evidence-based, whole-system care.'
  );

  // --- "Licensed therapist" team description ---
  html = r(html,
    'Licensed therapist specializing in',
    'Longevity practitioner specializing in'
  );

  return html;
}

// ============================================================
// SERVICES PAGE remaining
// ============================================================

function reskinServicesPage(html) {
  // "Individual\nTherapy" heading (split across lines with <br>)
  html = r(html,
    '>Individual</span><br class="framer-text"><span style="--framer-text-color:var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49))" class="framer-text">Therapy</span></h2>',
    '>Longevity</span><br class="framer-text"><span style="--framer-text-color:var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49))" class="framer-text">Programmes</span></h2>'
  );

  return html;
}

// ============================================================
// STORY PAGES: Individual story narratives
// ============================================================

function reskinStoryLisa(html) {
  // Intro paragraph
  html = r(html,
    'After moving to a new city, Lisa thought she\u2019d feel excited. Instead, she felt unmoored \u2014 away from her friends, her old routines, and her sense of who she was. She came to therapy not because something was \u201Cwrong,\u201D but because she wanted to feel at home in her own life again.',
    'After turning 50, Sarah expected to feel settled. Instead, she felt stuck \u2014 energy fading, niggles accumulating, and no clear plan for the decades ahead. She came to Altituding not because something was \u201Cwrong,\u201D but because she wanted to take control of her health before it took control of her.'
  );
  html = r(html,
    "After moving to a new city, Lisa thought she'd feel excited. Instead, she felt unmoored \u2014 away from her friends, her old routines, and her sense of who she was. She came to therapy not because something was \u201Cwrong,\u201D but because she wanted to feel at home in her own life again.",
    "After turning 50, Sarah expected to feel settled. Instead, she felt stuck \u2014 energy fading, niggles accumulating, and no clear plan for the decades ahead. She came to Altituding not because something was \u201Cwrong,\u201D but because she wanted to take control of her health before it took control of her."
  );

  // Story heading/teaser
  html = r(html, '>Starting over and finding herself in the process<', '>Taking control and building a stronger foundation<');

  return html;
}

function reskinStoryBurnout(html) {
  // Quote block
  html = r(html,
    'I used to think therapy was about fixing what\u2019s wrong. But this was different. It felt more like coming home to myself \u2014 quietly, slowly, and with a lot more kindness than I expected.',
    'I used to think getting healthier meant pushing harder. But this was different. It felt more like understanding my body for the first time \u2014 measured, structured, and with a lot more clarity than I expected.'
  );
  html = r(html,
    "I used to think therapy was about fixing what's wrong. But this was different. It felt more like coming home to myself — quietly, slowly, and with a lot more kindness than I expected.",
    "I used to think getting healthier meant pushing harder. But this was different. It felt more like understanding my body for the first time \u2014 measured, structured, and with a lot more clarity than I expected."
  );

  return html;
}

// ============================================================
// JOURNAL PAGES
// ============================================================

function reskinJournalTherapyArticle(html) {
  // Relationship paragraph (uses "coaching" but still has "therapist")
  html = r(html,
    "Research consistently shows that the most important factor in coaching isn't the specific method \u2014 it's the quality of the relationship between client and therapist. When there's trust, you can share the parts of your story you've kept hidden, explore the feelings you've avoided, and take the risks needed for growth. Without that connection, even the best tools can fall flat.",
    "Research consistently shows that the most important factor in any structured programme isn\u2019t the specific method \u2014 it\u2019s the quality of the relationship between client and practitioner. When there\u2019s trust and accountability, you can be honest about where you\u2019re starting from, address the areas you\u2019ve been avoiding, and commit to the work needed for real progress. Without that connection, even the best protocols can fall flat."
  );
  html = r(html,
    "Research consistently shows that the most important factor in coaching isn't the specific method — it's the quality of the relationship between client and therapist. When there's trust, you can share the parts of your story you've kept hidden, explore the feelings you've avoided, and take the risks needed for growth. Without that connection, even the best tools can fall flat.",
    "Research consistently shows that the most important factor in any structured programme isn\u2019t the specific method \u2014 it\u2019s the quality of the relationship between client and practitioner. When there\u2019s trust and accountability, you can be honest about where you\u2019re starting from, address the areas you\u2019ve been avoiding, and commit to the work needed for real progress. Without that connection, even the best protocols can fall flat."
  );

  // Main body paragraphs
  html = r(html,
    'Therapy offers a rare kind of space \u2014 one that belongs entirely to you. In that room (or on that call), you don\u2019t have to perform, please, or protect anyone else\u2019s feelings. That freedom allows you to explore your thoughts and experiences honestly, which in turn leads to insights and shifts that stick.',
    'A structured longevity programme offers something rare \u2014 a system built entirely around you. Your starting point, your constraints, your goals. That precision allows you to focus on what actually matters, which leads to measurable shifts that compound over time.'
  );
  html = r(html,
    "Therapy offers a rare kind of space — one that belongs entirely to you. In that room (or on that call), you don't have to perform, please, or protect anyone else's feelings. That freedom allows you to explore your thoughts and experiences honestly, which in turn leads to insights and shifts that stick.",
    "A structured longevity programme offers something rare \u2014 a system built entirely around you. Your starting point, your constraints, your goals. That precision allows you to focus on what actually matters, which leads to measurable shifts that compound over time."
  );

  html = r(html,
    'Trust takes time to build, and so does change. Regular sessions create a rhythm where you can track progress, revisit old patterns, and keep moving forward even when things feel slow. Consistency builds momentum, and momentum helps you carry what you learn in therapy into the rest of your life.',
    'Real change takes time, and so does building physical capability. Regular check-ins create a rhythm where you can track progress, revisit what\u2019s working, and keep moving forward even when gains feel slow. Consistency builds momentum, and momentum helps you carry what you build in the programme into the rest of your life.'
  );
  html = r(html,
    "Trust takes time to build, and so does change. Regular sessions create a rhythm where you can track progress, revisit old patterns, and keep moving forward even when things feel slow. Consistency builds momentum, and momentum helps you carry what you learn in therapy into the rest of your life.",
    "Real change takes time, and so does building physical capability. Regular check-ins create a rhythm where you can track progress, revisit what\u2019s working, and keep moving forward even when gains feel slow. Consistency builds momentum, and momentum helps you carry what you build in the programme into the rest of your life."
  );

  html = r(html,
    'So, what makes therapy work? It\u2019s the combination of a safe, respectful relationship, a space where you can be fully yourself, and the steady rhythm of showing up for the work. Techniques matter, but they come alive when there\u2019s trust, openness, and genuine human connection.',
    'So, what makes this programme work? It\u2019s the combination of precise measurement, structured progression, and the steady rhythm of showing up for the work. Methods matter, but they come alive when there\u2019s accountability, evidence, and a practitioner who\u2019s doing the work alongside you.'
  );
  html = r(html,
    "So, what makes therapy work? It's the combination of a safe, respectful relationship, a space where you can be fully yourself, and the steady rhythm of showing up for the work. Techniques matter, but they come alive when there's trust, openness, and genuine human connection.",
    "So, what makes this programme work? It\u2019s the combination of precise measurement, structured progression, and the steady rhythm of showing up for the work. Methods matter, but they come alive when there\u2019s accountability, evidence, and a practitioner who\u2019s doing the work alongside you."
  );

  return html;
}

// ============================================================
// BOOK-A-SESSION form labels
// ============================================================

function reskinBookASession(html) {
  // Checkbox labels (display text)
  html = r(html, '>Life Coaching</p>', '>Longevity Programme Enquiry</p>');
  html = r(html, '>Stress &amp; Mindfulness Support</p>', '>HDL Report Request</p>');
  html = r(html, '>Clarity Session / One-Time Consult</p>', '>Free Discovery Call</p>');

  // Checkbox name attributes
  html = r(html, 'name="Life Coaching"', 'name="Programme Enquiry"');
  html = r(html, 'name="Stress &amp; Mindfulness Support"', 'name="HDL Report Request"');
  html = r(html, 'name="Clarity Session / One-Time Consult"', 'name="Discovery Call"');

  return html;
}

// ============================================================
// LEGAL PAGES
// ============================================================

function reskinPrivacyPolicy(html) {
  html = r(html,
    'We do <strong class="framer-text">not</strong> collect sensitive personal data such as health records or therapy notes through this website. If any private data is gathered during service inquiries, it is handled with care and never shared.',
    'We do <strong class="framer-text">not</strong> collect sensitive personal data such as health records or medical notes through this website. If any private data is gathered during programme inquiries, it is handled with care and never shared.'
  );
  return html;
}

function reskinTermsOfUse(html) {
  html = r(html,
    'Altituding provides general information about therapy, coaching, and personal growth. The content on this site is for informational purposes only and is not a substitute for professional mental health advice, diagnosis, or treatment.',
    'Altituding provides general information about longevity, physical capability, and holistic health. The content on this site is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.'
  );
  return html;
}

// ============================================================
// STORIES INDEX PAGE
// ============================================================

function reskinStoriesIndex(html) {
  html = r(html,
    'Starting over and finding herself in the process',
    'Taking control and building a stronger foundation'
  );
  // Lisa story teaser (straight quote variant on stories index)
  html = r(html,
    "After moving to a new city, Lisa thought she'd feel excited. Instead, she felt unmoored \u2014 away from her friends, her old routines, and her sense of who she was. She came to therapy not because something was \"wrong,\" but because she wanted to feel at home in her own life again.",
    "After turning 50, Sarah expected to feel settled. Instead, she felt stuck \u2014 energy fading, niggles accumulating, and no clear plan for the decades ahead. She came to Altituding not because something was \u201Cwrong,\u201D but because she wanted to take control of her health before it took control of her."
  );
  return html;
}

// ============================================================
// Main
// ============================================================

console.log('=== Phase 3 Reskin: Remaining Old Text Cleanup ===\n');

const htmlFiles = findHtmlFiles(SITE_DIR);
let changedFiles = 0;

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file);
  let html = readFileSync(file, 'utf-8');
  const original = html;

  // Global replacements (all pages)
  html = globalReplacements(html);

  // Page-specific replacements
  if (rel === join('about', 'index.html')) {
    html = reskinAboutPage(html);
  }

  if (rel === join('services', 'index.html')) {
    html = reskinServicesPage(html);
  }

  if (rel === join('stories', 'index.html')) {
    html = reskinStoriesIndex(html);
  }

  if (rel === join('stories', 'starting-over-and-finding-herself-in-the-process', 'index.html')) {
    html = reskinStoryLisa(html);
  }

  if (rel === join('stories', 'finding-balance-after-burnout', 'index.html')) {
    html = reskinStoryBurnout(html);
  }

  if (rel === join('journal', 'what-makes-therapy-work', 'index.html')) {
    html = reskinJournalTherapyArticle(html);
  }

  if (rel === join('book-a-session', 'index.html')) {
    html = reskinBookASession(html);
  }

  if (rel === join('privacy-policy', 'index.html')) {
    html = reskinPrivacyPolicy(html);
  }

  if (rel === join('terms-of-use', 'index.html')) {
    html = reskinTermsOfUse(html);
  }

  if (html !== original) {
    writeFileSync(file, html);
    changedFiles++;
    console.log(`  \u2713 ${rel}`);
  }
}

console.log(`\n  Updated ${changedFiles} files\n`);

// ============================================================
// Verification
// ============================================================

console.log('=== Verification: Remaining "therapy" references ===\n');

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file);
  const content = readFileSync(file, 'utf-8');

  // Check for therapy/therapist in display text (between > and <)
  const therapyMatches = [];
  const regex = />([^<]*(?:therapy|therapist)[^<]*)</gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[1].trim();
    if (text.length > 0 && text.length < 500) {
      therapyMatches.push(text.substring(0, 100));
    }
  }

  // Check for href/URL paths containing "therapy" (these are OK)
  const hrefMatches = content.match(/href="[^"]*therapy[^"]*"/gi) || [];

  if (therapyMatches.length > 0) {
    console.log(`  \u2717 ${rel}: ${therapyMatches.length} display text occurrence(s)`);
    for (const t of therapyMatches) {
      console.log(`      "${t}"`);
    }
  }

  if (hrefMatches.length > 0) {
    console.log(`  \u2139 ${rel}: ${hrefMatches.length} URL/href reference(s) (OK - cannot change slugs)`);
  }
}

// Quick fixes check
console.log('\n=== Verification: "quick fixes" pattern ===');
const quickFixPattern = /Therapy isn.t about quick fixes/gi;
let quickFixTotal = 0;
for (const file of htmlFiles) {
  const content = readFileSync(file, 'utf-8');
  const matches = content.match(quickFixPattern);
  if (matches) {
    quickFixTotal += matches.length;
    console.log(`  \u2717 ${relative(SITE_DIR, file)}: ${matches.length}`);
  }
}
if (quickFixTotal === 0) console.log('  \u2713 None remaining');

// Form labels check
console.log('\n=== Verification: Old form labels ===');
const formPatterns = ['Life Coaching</p>', 'Stress &amp; Mindfulness Support</p>', 'Clarity Session / One-Time Consult</p>'];
for (const pat of formPatterns) {
  let found = false;
  for (const file of htmlFiles) {
    const content = readFileSync(file, 'utf-8');
    if (content.includes(pat)) {
      console.log(`  \u2717 ${relative(SITE_DIR, file)}: "${pat}"`);
      found = true;
    }
  }
  if (!found) console.log(`  \u2713 "${pat}" \u2014 cleared`);
}

console.log('\n=== Phase 3 Complete ===');
