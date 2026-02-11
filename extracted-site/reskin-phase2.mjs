#!/usr/bin/env node
/**
 * reskin-phase2.mjs
 * Phase 2: Replace services/pricing, about, and meta tag content
 * across all HTML files and JS modules for Altituding rebrand.
 *
 * Usage: node reskin-phase2.mjs
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const SITE_DIR = import.meta.dirname;
const MODULES_DIR = join(SITE_DIR, 'js', 'modules');

// ============================================================
// Helpers
// ============================================================

function findHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (entry === 'js' || entry === 'css' || entry === 'fonts' || entry === 'images' || entry === 'node_modules') continue;
    if (statSync(full).isDirectory()) {
      results.push(...findHtmlFiles(full));
    } else if (entry === 'index.html') {
      results.push(full);
    }
  }
  return results;
}

/** Safe global replace using split/join (no regex escaping needed) */
function r(content, old, replacement) {
  return content.split(old).join(replacement);
}

/** Count replacements */
function countAndReplace(content, old, replacement) {
  const parts = content.split(old);
  const count = parts.length - 1;
  return [parts.join(replacement), count];
}

// ============================================================
// Part 1: JS Module Replacements (pricing, services, about)
// ============================================================

const moduleReplacements = [
  // --- PRICING CARD PLAN NAMES ---
  // (Phase 1 already changed "Dedicated therapist" → "Dedicated practitioner" → we fix to correct text)
  ['`Starter`', '`Minimum Plan`'],
  ['`Growth`', '`Trajectory Plan`'],
  ['`Complete`', '`Signature Plan`'],

  // --- PRICING CARD DESCRIPTIONS (with pricing details per build spec) ---
  // Catch original text
  ['`Explore programme at your own pace.`', '`6 weeks | Founding Cohort: Max 10 seats | Standard: \u00A3499`'],
  ['`Ongoing support for continued growth.`', '`12 weeks | Max 5 founders | or 3 \u00D7 \u00A3899`'],
  ['`Consistent support with full access.`', '`24 weeks | Max 3 founders | or 6 \u00D7 \u00A31,749`'],
  // Catch previous Phase 2 text (re-run: update incomplete descriptions)
  ['`6 weeks | Founding Cohort: Max 10 seats`', '`6 weeks | Founding Cohort: Max 10 seats | Standard: \u00A3499`'],
  ['`12 weeks | Max 5 founders`', '`12 weeks | Max 5 founders | or 3 \u00D7 \u00A3899`'],
  ['`24 weeks | Max 3 founders`', '`24 weeks | Max 3 founders | or 6 \u00D7 \u00A31,749`'],

  // --- CURRENCY PREFIX ($ → £) ---
  ['prefix:`$`', 'prefix:`\u00A3`'],

  // --- MONTHLY PRICE NUMERIC VALUES (React hydration) ---
  ['IXvH4BOA7:49,', 'IXvH4BOA7:399,'],
  ['IXvH4BOA7:89,', 'IXvH4BOA7:2497,'],
  ['IXvH4BOA7:229,', 'IXvH4BOA7:9997,'],

  // --- YEARLY/STANDARD PRICE NUMERIC VALUES ---
  ['AjsIE6wqz:39,', 'AjsIE6wqz:499,'],
  ['AjsIE6wqz:71,', 'AjsIE6wqz:2497,'],
  ['AjsIE6wqz:183,', 'AjsIE6wqz:9997,'],

  // --- DEFAULT PRICE VALUES IN COMPONENT CONFIG ---
  ['defaultValue:99,title:`Price Montly`', 'defaultValue:399,title:`Price Montly`'],
  ['defaultValue:79,title:`Price Yearly`', 'defaultValue:499,title:`Price Yearly`'],

  // --- "/ month" LABEL IN JS ---
  ['children:`/ month`', 'children:`founders price`'],

  // --- MONTHLY TOGGLE → FOUNDERS ---
  ['children:`Monthly`', 'children:`Founders`'],

  // --- ONE-OFF TOGGLE: Update label to "Standard" ---
  ['children:`One-off `', 'children:`Standard `'],
  ['`(founders price)`', '`(standard pricing)`'],

  // --- FEATURE LISTS ---
  // Starter/Minimum features
  ['`Dedicated practitioner`', '`Personalised HDL longevity report`'],
  ['`Online or in-person`', '`8 live sessions (hybrid)`'],
  ['`Personalized goal-setting`', '`Safety-gated progression`'],
  ['`Client portal access`', '`2x weekly check-ins`'],

  // Growth/Trajectory features
  ['`Everything in Starter`', '`Everything in Minimum, plus:`'],
  ['`More flexible scheduling`', '`Weekly coaching + recordings`'],
  ['`Progress tracking`', '`Naturopathy support lane`'],
  ['`Extra resources`', '`HDL report re-run at week 12`'],

  // Complete/Signature features
  ['`All Growth features`', '`Everything in Trajectory, plus:`'],
  ['`Priority booking`', '`Weekly 1:1 coaching`'],
  ['`Extended sessions`', '`Environment design work`'],
  // Phase 1 already changed "Direct therapist messaging" → "Direct practitioner messaging" → "2 in-person visits included" in HTML
  // In modules, check for both variants
  ['`Direct practitioner messaging`', '`2 in-person visits included`'],
  ['`Practitioner referral`', '`Deeper naturopathy access`'],
  ['`Crisis support`', '`Deeper naturopathy access`'],

  // --- CTA & TOGGLE ---
  ['`Get started`', '`Apply Now`'],
  ['children:`Get started`', 'children:`Apply Now`'],

  // Yearly toggle → One-off
  // Be careful: "Yearly" appears in variant names and enum config, only change display text
  ['children:`Yearly `', 'children:`One-off `'],
  ['`(20% OFF)`', '`(founders price)`'],

  // --- SERVICES PAGE HEADING ---
  ['`Every Step`', '`Choose Your`'],
  ['of Your Journey.`', 'Programme`'],

  // Services page subheading (Phase 1 changed "Therapy" → "Programme" in this string)
  ['`Programme and coaching designed entirely around you \u2014 your goals, your pace, and your needs. We help you move forward with clarity, confidence, and real, lasting change.`',
   '`A measured, structured programme designed entirely around you. Four ways in, depending on where you are and how deep you want to go.`'],

  // --- ABOUT SECTION TEXT (in modules) ---
  [' About Matthew', ' Your Practitioner'],
  ['`Personalised programme`', '`Personalised HDL longevity report`'],

  // Fix about page bio text in JS modules (Phase 1 changed names but not bio content)
  ["helping people navigate life\u2019s turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps \u2014 and that no one should walk their path alone.",
   "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],
  ["helping people navigate life's turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps \u2014 and that no one should walk their path alone.",
   "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],
  // Straight dash variant
  ["helping people navigate life\u2019s turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps — and that no one should walk their path alone.",
   "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],
  ["helping people navigate life's turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps — and that no one should walk their path alone.",
   "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],

  // "Anna started Altituding..." in modules
  ["Anna started Altituding to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and\u00A0care.",
   "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder"],
  ["Anna started Altituding to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and care.",
   "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder"],

  // "a practitioner with over 15 years of experience" in modules
  ["a\u00A0practitioner with over 15 years of experience",
   "\u2014 Naturopath, Engineer, Longevity Practitioner"],
  ["a practitioner with over 15 years of experience",
   "\u2014 Naturopath, Engineer, Longevity Practitioner"],
];

// ============================================================
// Part 2: HTML File Replacements
// ============================================================

/** Common pricing fixes applied to ALL pages with pricing cards (homepage + services) */
function fixPricingCommon(html) {
  // Monthly toggle → Founders
  html = r(html, '>Monthly</p>', '>Founders</p>');

  // $ prices to £ (in case any remain)
  html = r(html, '<span class="number-value">$49</span>', '<span class="number-value">\u00A3399</span>');
  html = r(html, '<span class="number-value">$89</span>', '<span class="number-value">\u00A32,497</span>');
  html = r(html, '<span class="number-value">$229</span>', '<span class="number-value">\u00A39,997</span>');

  // Yearly/One-off toggle → Standard
  html = r(html, '>One-off </span>(founders price)</p>', '>Standard </span>(standard pricing)</p>');
  html = r(html, '>Yearly </span>(20% OFF)</p>', '>Standard </span>(standard pricing)</p>');

  return html;
}

/** Homepage-specific pricing description updates */
function fixHomepagePricing(html) {
  // Update card descriptions to include pricing details
  html = r(html,
    '6 weeks. The minimum-effective programme to start shifting your trajectory.',
    '6 weeks | Max 10 per cohort | Standard: \u00A3499'
  );
  html = r(html,
    '12 weeks. The comprehensive programme with measurable proof.',
    '12 weeks | Max 5 founders | or 3 \u00D7 \u00A3899'
  );
  html = r(html,
    '24 weeks. A dedicated copilot for the complexity of real life.',
    '24 weeks | Max 3 founders | or 6 \u00D7 \u00A31,749'
  );

  return html;
}

/** Meta description replacement for all non-homepage HTML files */
function replaceMetaDescriptions(html) {
  // The text uses Unicode right single quotation mark (\u2019) for "It's"
  const oldDesc = "ClearPath is a modern website website template crafted for therapists, life coaches, and personal growth professionals. It\u2019s ideal for creating calming, trustworthy websites with services, client stories, educational journals, and booking features.";
  const newDesc = 'Altituding \u2014 Longevity by Design. A measured, structured programme that builds physical capability for your best decades ahead.';
  html = r(html, oldDesc, newDesc);
  return html;
}

/** Services page specific replacements */
function reskinServicesPage(html) {
  // --- PLAN NAMES (in HTML) ---
  html = r(html, '>Starter</h3>', '>Minimum Plan</h3>');
  html = r(html, '>Growth</h3>', '>Trajectory Plan</h3>');
  html = r(html, '>Complete</h3>', '>Signature Plan</h3>');

  // --- PLAN DESCRIPTIONS (with pricing details per build spec) ---
  // Catch original text (first run)
  html = r(html, '>Explore therapy at your own pace.</p>', '>6 weeks | Founding Cohort: Max 10 seats | Standard: \u00A3499</p>');
  html = r(html, '>Ongoing support for continued growth.</p>', '>12 weeks | Max 5 founders | or 3 \u00D7 \u00A3899</p>');
  html = r(html, '>Consistent support with full access.</p>', '>24 weeks | Max 3 founders | or 6 \u00D7 \u00A31,749</p>');
  // Catch previous Phase 2 text (re-run: update incomplete descriptions)
  html = r(html, '>6 weeks | Founding Cohort: Max 10 seats</p>', '>6 weeks | Founding Cohort: Max 10 seats | Standard: \u00A3499</p>');
  html = r(html, '>12 weeks | Max 5 founders</p>', '>12 weeks | Max 5 founders | or 3 \u00D7 \u00A3899</p>');
  html = r(html, '>24 weeks | Max 3 founders</p>', '>24 weeks | Max 3 founders | or 6 \u00D7 \u00A31,749</p>');

  // --- FEATURE LISTS ---
  // Starter features
  html = r(html, '>Personalised programme</p>', '>Personalised HDL longevity report</p>');
  html = r(html, '>Online or in-person</p>', '>8 live sessions (hybrid)</p>');
  html = r(html, '>Personalized goal-setting</p>', '>Safety-gated progression</p>');
  html = r(html, '>Client portal access</p>', '>2x weekly check-ins</p>');

  // Growth/Trajectory features
  html = r(html, '>Everything in Starter</p>', '>Everything in Minimum, plus:</p>');
  html = r(html, '>More flexible scheduling</p>', '>Weekly coaching + recordings</p>');
  html = r(html, '>Progress tracking</p>', '>Naturopathy support lane</p>');
  html = r(html, '>Extra resources</p>', '>HDL report re-run at week 12</p>');

  // Complete/Signature features
  html = r(html, '>All Growth features</p>', '>Everything in Trajectory, plus:</p>');
  html = r(html, '>Priority booking</p>', '>Weekly 1:1 coaching</p>');
  html = r(html, '>Extended sessions</p>', '>Environment design work</p>');
  html = r(html, '>Direct practitioner messaging</p>', '>2 in-person visits included</p>');
  html = r(html, '>Practitioner referral</p>', '>Deeper naturopathy access</p>');
  html = r(html, '>Crisis support</p>', '>Deeper naturopathy access</p>');

  // --- CTA BUTTONS ---
  html = r(html, '>Get started</p>', '>Apply Now</p>');

  // --- PER MONTH → FOUNDERS PRICE ---
  html = r(html, '>/ month</p>', '>founders price</p>');

  // --- YEARLY TOGGLE ---
  html = r(html, '>Yearly </span>(20% OFF)</p>', '>One-off </span>(founders price)</p>');

  // --- SERVICES PAGE HEADINGS ---
  // "Every Step of Your Journey." heading
  html = html.replace(
    />Every Step<\/span><br class="framer-text">of Your Journey\.<\/h/g,
    '>Choose Your</span><br class="framer-text">Programme.</h'
  );

  // Services page subtitle
  html = r(html,
    'Explore our therapy and coaching options tailored to your goals, pace, and needs.',
    'Four ways in, depending on where you are and how deep you want to go.'
  );

  // Services hero description
  html = r(html,
    'Therapy and coaching designed entirely around you \u2014 your goals, your pace, and your needs. We help you move forward with clarity, confidence, and real, lasting change.',
    'A measured, structured programme designed entirely around you. Four ways in, depending on where you are and how deep you want to go.'
  );
  // Handle straight dash variant
  html = r(html,
    'Therapy and coaching designed entirely around you — your goals, your pace, and your needs. We help you move forward with clarity, confidence, and real, lasting change.',
    'A measured, structured programme designed entirely around you. Four ways in, depending on where you are and how deep you want to go.'
  );

  // --- SERVICE DETAIL CARD HEADINGS ---
  html = r(html, '>Life Coaching<', '>Build<');
  html = r(html, '>Mindfulness &amp; Stress Support<', '>Prove<');
  html = r(html, '>Clarity Session / One-Time Consult<', '>The Method<');
  // "Individual Therapy" may have been changed to "Individual Programme" by Phase 1
  html = r(html, '>Individual Programme<', '>Measure<');
  html = r(html, '>Individual Therapy<', '>Measure<');

  // --- SERVICE DETAIL CARD DESCRIPTIONS (long paragraphs) ---
  // Individual Therapy → Measure
  html = r(html,
    "Sometimes you need a safe, private space to talk openly and work through what\u2019s on your mind. Our one-on-one therapy sessions focus on emotional clarity, deeper self-understanding, and healing. Whether you\u2019re facing life transitions, relationship difficulties, or personal challenges, we\u2019ll work together to explore patterns, process experiences, and strengthen your emotional well-being.",
    "Your personalised longevity report maps where you stand: estimated biological age, trajectory, and the specific levers that matter most."
  );
  html = r(html,
    "Sometimes you need a safe, private space to talk openly and work through what's on your mind. Our one-on-one therapy sessions focus on emotional clarity, deeper self-understanding, and healing. Whether you're facing life transitions, relationship difficulties, or personal challenges, we'll work together to explore patterns, process experiences, and strengthen your emotional well-being.",
    "Your personalised longevity report maps where you stand: estimated biological age, trajectory, and the specific levers that matter most."
  );

  // Life Coaching → Build
  html = r(html,
    "Life coaching is for those ready to create change and take action. Whether you want to build confidence, strengthen motivation, or find a stronger sense of direction, we work with you to set clear goals and break them into achievable steps. Coaching is future-focused \u2014 it\u2019s about moving forward, staying accountable, and unlocking your potential.",
    "A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout."
  );
  html = r(html,
    "Life coaching is for those ready to create change and take action. Whether you want to build confidence, strengthen motivation, or find a stronger sense of direction, we work with you to set clear goals and break them into achievable steps. Coaching is future-focused — it's about moving forward, staying accountable, and unlocking your potential.",
    "A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout."
  );

  // Mindfulness → Prove
  html = r(html,
    "Stress, anxiety, and overwhelm can leave you feeling disconnected from yourself and your life. Our mindfulness-based sessions are designed to help you slow down, breathe, and reconnect. You\u2019ll learn practical techniques to build resilience, manage emotional triggers, and develop a calmer, more centered mind.",
    "Re-run your report at intervals. See what shifted. Adjust. This is the feedback loop that separates a programme from a wish."
  );
  html = r(html,
    "Stress, anxiety, and overwhelm can leave you feeling disconnected from yourself and your life. Our mindfulness-based sessions are designed to help you slow down, breathe, and reconnect. You'll learn practical techniques to build resilience, manage emotional triggers, and develop a calmer, more centered mind.",
    "Re-run your report at intervals. See what shifted. Adjust. This is the feedback loop that separates a programme from a wish."
  );

  // Clarity Consult → The Method
  html = r(html,
    "When you need direction fast, a Clarity Consult offers a focused space to step back and reassess. In these short-term, goal-driven sessions, we help you pinpoint what\u2019s holding you back, clarify your priorities, and map a practical next step.",
    "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."
  );
  html = r(html,
    "When you need direction fast, a Clarity Consult offers a focused space to step back and reassess. In these short-term, goal-driven sessions, we help you pinpoint what's holding you back, clarify your priorities, and map a practical next step.",
    "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."
  );

  // --- SECONDARY SERVICE DESCRIPTIONS ---
  html = r(html,
    "Sessions are tailored to your pace and needs, blending evidence-based approaches with compassionate, practical support.",
    "Your personalised longevity report shows you where you stand \u2014 and what would shift it most."
  );
  html = r(html,
    "Through guided reflection, strategic planning, and ongoing support, we\u2019ll help you create the momentum needed to reach the life you want.",
    "A structured daily action plan built from tested templates."
  );
  html = r(html,
    "Through guided reflection, strategic planning, and ongoing support, we'll help you create the momentum needed to reach the life you want.",
    "A structured daily action plan built from tested templates."
  );
  html = r(html,
    "We draw on proven practices like guided meditation, grounding exercises, and mindful reflection to help you find balance \u2014 both in the moment and in your daily life. Ideal for anyone seeking more peace, presence, and emotional stability.",
    "Re-run your report at intervals. See what shifted."
  );
  html = r(html,
    "We draw on proven practices like guided meditation, grounding exercises, and mindful reflection to help you find balance — both in the moment and in your daily life. Ideal for anyone seeking more peace, presence, and emotional stability.",
    "Re-run your report at intervals. See what shifted."
  );
  html = r(html,
    "Perfect for making a big decision, resetting your goals, or addressing a specific challenge without committing to long-term therapy. You\u2019ll leave with new insight, a clearer mind, and an actionable plan to move forward.",
    "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."
  );
  html = r(html,
    "Perfect for making a big decision, resetting your goals, or addressing a specific challenge without committing to long-term therapy. You'll leave with new insight, a clearer mind, and an actionable plan to move forward.",
    "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."
  );

  // --- FORM/CHECKBOX LABELS ---
  html = r(html, 'name="Life Coaching"', 'name="Programme Enquiry"');
  html = r(html, '>Stress &amp; Mindfulness Support<', '>Programme Enquiry<');
  html = r(html, 'name="Stress &amp; Mindfulness Support"', 'name="Programme Enquiry"');
  html = r(html, 'name="Clarity Session / One-Time Consult"', 'name="Programme Enquiry"');

  return html;
}

/** About page specific replacements */
function reskinAboutPage(html) {
  // Fix founder bio
  html = r(html,
    'Matthew D\u2019haemer, a\u00A0practitioner with over 15 years of experience',
    'Matthew D\u2019haemer \u2014 Naturopath, Engineer, Longevity Practitioner'
  );
  // Also handle the ' variant (HTML uses right single quote from Phase 1)
  html = r(html,
    "Matthew D'haemer, a&nbsp;practitioner with over 15 years of experience",
    "Matthew D'haemer \u2014 Naturopath, Engineer, Longevity Practitioner"
  );

  // Fix bio body text
  html = r(html,
    "helping people navigate life\u2019s turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps \u2014 and that no one should walk their path alone.",
    "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."
  );
  html = r(html,
    "helping people navigate life's turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps \u2014 and that no one should walk their path alone.",
    "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."
  );
  // Handle straight dash variant
  html = r(html,
    "helping people navigate life\u2019s turning points. Her work is grounded in the belief that clarity and change come from small, intentional steps — and that no one should walk their path alone.",
    "25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."
  );

  // Fix "Anna started Altituding..." paragraph
  html = r(html,
    'Anna started Altituding to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and\u00A0care.',
    'Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder'
  );
  html = r(html,
    'Anna started Altituding to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and&nbsp;care.',
    'Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder'
  );

  // "Meet Our Founder" heading (if exists)
  html = r(html, '>Meet Our Founder</h', '>Your Practitioner</h');
  // Phase 1 may have changed to "About Matthew"
  html = r(html, '>About Matthew</h', '>Your Practitioner</h');

  return html;
}

// ============================================================
// Main
// ============================================================

console.log('=== Phase 2 Reskin: Services, About, Meta Tags ===\n');

// --- Step 1: JS Modules ---
console.log('--- Step 1: JS Module Replacements ---');
const mjsFiles = readdirSync(MODULES_DIR).filter(f => f.endsWith('.mjs'));
let totalModuleChanges = 0;
let changedModules = 0;

for (const file of mjsFiles) {
  const filePath = join(MODULES_DIR, file);
  let content = readFileSync(filePath, 'utf-8');
  const original = content;
  let fileChanges = 0;

  for (const [oldText, newText] of moduleReplacements) {
    if (content.includes(oldText)) {
      const before = content;
      content = r(content, oldText, newText);
      if (content !== before) fileChanges++;
    }
  }

  if (content !== original) {
    writeFileSync(filePath, content, 'utf-8');
    changedModules++;
    totalModuleChanges += fileChanges;
    console.log(`  \u2713 ${file} \u2014 ${fileChanges} replacements`);
  }
}
console.log(`  Modules: ${totalModuleChanges} replacements across ${changedModules} files\n`);

// --- Step 2: HTML Files ---
console.log('--- Step 2: HTML File Replacements ---');
const htmlFiles = findHtmlFiles(SITE_DIR);
let totalHtmlChanges = 0;
let changedHtmlFiles = 0;

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file);
  let html = readFileSync(file, 'utf-8');
  const original = html;

  // Meta descriptions (all pages)
  html = replaceMetaDescriptions(html);

  // Common pricing fixes (homepage + services both have pricing cards)
  html = fixPricingCommon(html);

  // Homepage pricing descriptions
  if (rel === 'index.html') {
    html = fixHomepagePricing(html);
  }

  // Services page
  if (rel === join('services', 'index.html')) {
    html = reskinServicesPage(html);
  }

  // About page
  if (rel === join('about', 'index.html')) {
    html = reskinAboutPage(html);
  }

  if (html !== original) {
    writeFileSync(file, html);
    changedHtmlFiles++;
    totalHtmlChanges++;
    console.log(`  \u2713 ${rel}`);
  } else {
    // Only log if we expected changes
    if (rel.includes('index.html') && !rel.startsWith('index.html')) {
      console.log(`  - ${rel} (no changes needed)`);
    }
  }
}
console.log(`  HTML: ${changedHtmlFiles} files updated\n`);

// ============================================================
// Step 3: Verification
// ============================================================
console.log('=== Verification ===\n');

// Re-read all files for verification
const allFiles = [
  ...htmlFiles,
  ...mjsFiles.map(f => join(MODULES_DIR, f))
];

const checks = [
  { label: 'ClearPath (display text)', pattern: />([^<]*ClearPath[^<]*)</g },
  { label: 'Anna Keller', pattern: /Anna Keller/g },
  { label: '$49/$89/$229', pattern: /\$49|\$89|\$229/g },
  { label: 'Old meta description', pattern: /ClearPath is a modern website/g },
  { label: '"Explore therapy"', pattern: /Explore therapy/g },
  { label: '"Starter" plan name (backtick)', pattern: /`Starter`/g },
  { label: '"Her work"', pattern: /Her work is grounded/g },
  { label: '"15 years of experience"', pattern: /15 years of experience/g },
];

for (const check of checks) {
  let totalMatches = 0;
  const fileMatches = [];

  for (const file of allFiles) {
    try {
      const content = readFileSync(file, 'utf-8');
      const matches = content.match(check.pattern);
      if (matches) {
        const rel = relative(SITE_DIR, file);
        totalMatches += matches.length;
        fileMatches.push(`${rel} (${matches.length})`);
      }
    } catch { /* skip missing files */ }
  }

  const status = totalMatches === 0 ? '\u2713' : '\u2717';
  console.log(`${status} ${check.label}: ${totalMatches} remaining`);
  if (totalMatches > 0) {
    for (const fm of fileMatches) {
      console.log(`    \u2192 ${fm}`);
    }
  }
}

console.log('\n=== Phase 2 Complete ===');
