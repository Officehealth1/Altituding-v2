import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const SITE_DIR = join(import.meta.dirname, 'clearpath-site', 'clearpath-template.framer.website');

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

// ============================================================
// Part A: Global replacements (all 22 files)
// ============================================================
function globalReplacements(html) {
  // --- Title and meta tags ---
  html = html.replace(/<title>ClearPath<\/title>/g, '<title>Altituding</title>');

  // Meta descriptions — replace the full ClearPath template description
  const oldDesc = 'ClearPath is a modern website website template crafted for therapists, life coaches, and personal growth professionals. It\'s ideal for creating calming, trustworthy websites with services, client stories, educational journals, and booking features.';
  const newDesc = 'Altituding — Longevity by Design. A measured, structured programme that builds the physical capability you\'ll need for your best decades ahead.';
  html = html.replaceAll(oldDesc, newDesc);

  // OG and Twitter title
  html = html.replace(/content="ClearPath"/g, 'content="Altituding"');

  // --- Logo text ---
  html = html.replaceAll('>clear—path</p>', '>ALTITUDING</p>');

  // --- Brand name in visible text ---
  // "ClearPath" in headings, paragraphs, spans (visible text between > and <)
  // Be careful: do NOT replace in file paths, href attributes, CSS classes, image alt, srcset
  // Strategy: replace known visible-text occurrences explicitly

  // "About ClearPath" button text
  html = html.replaceAll('>About ClearPath</p>', '>About Altituding</p>');

  // Copyright line
  html = html.replace(/Copyright 2026 ClearPath\. All rights reserved\./g,
    '© 2026 Altituding. All rights reserved.');
  // Also handle older years
  html = html.replace(/Copyright 202\d ClearPath\. All rights reserved\./g,
    '© 2026 Altituding. All rights reserved.');

  // "ClearPath" in quote attribution: "— Anna Keller, Therapist & Founder of ClearPath"
  html = html.replaceAll('Founder of ClearPath', 'Founder of Altituding');

  // Alt text on images
  html = html.replace(/alt="ClearPath"/g, 'alt="Altituding"');

  // Contact email
  html = html.replaceAll('>hello@clearpath.com</strong>', '>hello@altituding.com</strong>');
  html = html.replaceAll('hello@clearpath.com', 'hello@altituding.com');

  // --- Anna Keller → Matthew D'haemer ---
  html = html.replaceAll('Anna Keller', 'Matthew D\'haemer');

  // --- Therapist & Founder → Naturopath & Longevity Practitioner ---
  html = html.replaceAll('Therapist &amp; Founder', 'Naturopath &amp; Longevity Practitioner');
  html = html.replaceAll('Therapist & Founder', 'Naturopath & Longevity Practitioner');

  // --- Nav link text ---
  // "Services" nav link (inside <strong> tags in footer nav)
  html = html.replace(/>(<strong class="framer-text">)Services(<\/strong>)/g, '>$1How It Works$2');
  // "Stories" nav link
  html = html.replace(/>(<strong class="framer-text">)Stories(<\/strong>)/g, '>$1Programmes$2');
  // "Journal" nav link
  html = html.replace(/>(<strong class="framer-text">)Journal(<\/strong>)/g, '>$1About$2');
  // "Client Story" nav link
  html = html.replace(/>(<strong class="framer-text">)Client Story(<\/strong>)/g, '>$1Community$2');

  // "Book a Session" CTA button
  html = html.replaceAll('>Book a Session</strong>', '>Get Your Free Report</strong>');

  // --- Newsletter section → Community ---
  html = html.replaceAll('>Join Our<br class="framer-text">Newsletter.</h2>',
    '>Join the<br class="framer-text">Community.</h2>');
  html = html.replaceAll('We share occasional insights on personal growth, emotional well-being, and practical tools to navigate life with more clarity and\u00a0balance.',
    'Weekly open sessions in Lewes \u2014 mobility, strength, longevity fitness. All levels. Coming soon. Join the community to be notified.');

  // --- Footer disclaimer ---
  // Add non-medical disclaimer near copyright (insert before the copyright line)
  const disclaimer = 'Longevity by Design is a capability and lifestyle programme, not a medical service. It does not diagnose, treat, cure, or prevent any disease. Consult your GP before starting any new exercise or health programme.';
  if (!html.includes(disclaimer)) {
    html = html.replace(
      /© 2026 Altituding\. All rights reserved\./g,
      `© 2026 Altituding. All rights reserved. ${disclaimer}`
    );
  }

  // --- Footer tagline: replace "Contact us:" line ---
  html = html.replaceAll('>Contact us: ', '>Build the foundation. Gain the altitude. ');

  // --- Newsletter signup disclaimer ---
  html = html.replaceAll('By signing up to receive emails from ClearPath, you agree to our',
    'By signing up to receive emails from Altituding, you agree to our');

  // --- "therapist" → "practitioner" in visible text ---
  // Replace in FAQ, about page descriptions, service descriptions
  // Be careful: "therapists" (plural) also needs handling
  html = html.replace(/(>)([^<]*?)your therapist([^<]*?)(<)/g, '$1$2your practitioner$3$4');
  html = html.replace(/(>)([^<]*?)Dedicated therapist([^<]*?)(<)/g, '$1$2Personalised programme$3$4');
  html = html.replace(/(>)([^<]*?)Direct therapist messaging([^<]*?)(<)/g, '$1$2Direct practitioner messaging$3$4');
  html = html.replace(/(>)([^<]*?)Therapist referral([^<]*?)(<)/g, '$1$2Practitioner referral$3$4');
  html = html.replace(/(>)([^<]*?)a&nbsp;therapist([^<]*?)(<)/g, '$1$2a&nbsp;practitioner$3$4');
  html = html.replace(/(>)([^<]*?)Relationship therapist([^<]*?)(<)/g, '$1$2Longevity practitioner$3$4');

  // --- "therapy" → "longevity coaching" in visible text (FAQ content) ---
  // Be targeted: only replace in FAQ-like contexts, not in page titles/paths
  html = html.replace(/(>)([^<]*?)in therapy isn't([^<]*?)(<)/g, '$1$2in coaching isn\'t$3$4');

  // --- FAQ content replacements (shared across pages) ---
  html = html.replaceAll('What Makes Therapy Work?', 'What makes this programme work?');
  html = html.replaceAll('Beyond techniques or tools, therapy works best when it feels safe, real, and human.',
    'A structured system, measurable proof, and a practitioner who\u2019s doing the work alongside you.');
  html = html.replaceAll('>Therapy sessions<br class="framer-text">completed</p>',
    '>Programme hours<br class="framer-text">delivered</p>');
  html = html.replaceAll('How do I know if therapy is right for me?',
    'How do I know if this programme is right for me?');
  html = html.replaceAll('Therapy isn\u2019t just for crises. It\u2019s for anyone curious about growth, clarity, or navigating life\u2019s changes with more support and self-awareness.',
    'This programme is for adults aged 40\u201365 who want to stay physically capable for decades. You don\u2019t need to be fit \u2014 you need to be ready to commit.');
  html = html.replaceAll('How often should I come to therapy?',
    'How much time does this take each day?');
  html = html.replaceAll('>Individual Therapy</p>', '>Programme Enquiry</p>');
  html = html.replace(/name="Individual Therapy"/g, 'name="Programme Enquiry"');

  // --- Catch-all: remaining "ClearPath" in visible text (between > and <) ---
  // This runs AFTER all specific replacements, so it only catches leftovers
  html = html.replace(/(>)([^<]*?)ClearPath([^<]*?)(<)/g, '$1$2Altituding$3$4');

  return html;
}

// ============================================================
// Part B: Homepage-specific section text replacements
// ============================================================
function reskinHomepage(html) {

  // ---- SECTION 1: HERO ----
  // Headline
  html = html.replaceAll(
    '>A Path That Shapes Your Future.</h1>',
    '>Your body is ageing. Do you have a plan for that?</h1>'
  );

  // Subhead paragraph (uses \u2019 smart quotes and &nbsp; HTML entity)
  html = html.replaceAll(
    'We offer therapy and coaching to help you navigate life\u2019s challenges with confidence and care. Together, we\u2019ll build personal insight, emotional well-being, and the steps needed for lasting change \u2014 at your own&nbsp;pace.',
    'Longevity by Design is a measured, structured programme that builds the physical capability you\u2019ll need for your best decades ahead \u2014 with a personalised proof loop that shows it working.'
  );

  // Hero CTA button text
  html = html.replaceAll('>Start your journey</p>', '>Get Your Free Longevity Report \u2192</p>');

  // ---- SECTION 2: THE REALITY (was: "If only finding balance...") ----
  // Section heading
  html = html.replace(
    /If only finding balance were as&nbsp;simple as flipping a&nbsp;switch\./g,
    'The numbers most people don\u2019t see'
  );

  // Body text below the heading (uses \u2019 smart quote in "You\u2019re")
  html = html.replaceAll(
    'You\u2019re closer than you think.<br class="framer-text">And every step you take makes it clearer.',
    'After 30, adults lose 3\u20138% of muscle mass per decade. By 70, that loss can mean the difference between independence and dependence.<br class="framer-text">The good news: 80%+ of how you age is modifiable. The question isn\u2019t whether you\u2019ll invest in your health \u2014 it\u2019s whether you\u2019ll do it proactively.'
  );

  // ---- SECTION 3: HOW IT WORKS / SERVICES (4 cards → 3 repurposed) ----
  // Card 1: Mindfulness & Stress Support → Measure
  html = html.replaceAll(
    '>Mindfulness &amp; Stress Support</h3>',
    '>Measure</h3>'
  );
  html = html.replace(
    /Gentle practices to reduce overwhelm, build resilience, and reconnect with yourself\./g,
    'A personalised longevity report maps your current trajectory \u2014 where you stand, where you\u2019re heading, and the specific levers that matter most for you.'
  );

  // Card 2: Individual Therapy → Build
  html = html.replaceAll(
    '>Individual<br class="framer-text">Therapy</h3>',
    '>Build</h3>'
  );
  html = html.replace(
    /One-on-one sessions for emotional clarity, healing, and deeper self-understanding\./g,
    'A structured, safety-first programme builds your physical capability in the right order: mobility first, then strength, then cardio capacity.'
  );

  // Card 3: Clarity Consult → Prove
  html = html.replaceAll(
    '>Clarity<br class="framer-text">Consult</h3>',
    '>Prove</h3>'
  );
  html = html.replace(
    /A short-term space to gain insight, assess your needs, or reset your course\./g,
    'Re-run your report at intervals. See the trajectory shift. Adjust. This isn\u2019t motivation \u2014 it\u2019s a feedback loop that keeps you on course.'
  );

  // Card 4: Life Coaching → hide or repurpose as link
  html = html.replaceAll(
    '>Life<br class="framer-text">Coaching</h3>',
    '>The Method</h3>'
  );
  html = html.replace(
    /Goal-focused sessions to build direction, motivation, and confidence\./g,
    'A system, not a lecture. See the full method and how it works for you.'
  );

  // "read more" links on cards → "learn more"
  // (These appear multiple times - keep them as-is, they work)

  // ---- SECTION 4: FEATURED STORY → MAXIMUM RETURN ON YOUR TIME ----
  // "Finding balance after burnout." heading
  html = html.replaceAll(
    '>Finding balance after burnout.</h2>',
    '>Maximum return on your time.</h2>'
  );

  // The story teaser text (if present near the heading)
  // Find the about/story paragraph area
  html = html.replace(
    /After years of pushing through without pause.*?more<\/p>/s,
    'You don\u2019t need hours in the gym. You need the right inputs. Research shows that 3 \u00d7 1-minute high-intensity intervals can produce comparable VO\u2082 max improvements to 60 minutes of steady-state cardio. That\u2019s the kind of leverage we build into every aspect of your programme.</p>'
  );

  // ---- SECTION 5: PROCESS (3 steps) → WHO IT'S FOR ----
  // Step 1: Reach Out → For you if...
  html = html.replaceAll('>Reach Out</h2>', '>This is for you if</h2>');
  html = html.replace(
    /Start with a short introductory call\. We'll talk through what brings you here and how we might support you — no pressure, just space to begin\. You can share as much or as little as you're comfortable with, and we'll listen without judgment\./g,
    '\u2713 You\u2019re 40\u201365 and want to stay physically capable for decades \u2014 not just \u201chealthy on paper\u201d. \u2713 You train but have plateaued, or you\u2019re active but unsystematic. \u2713 You want structured progress with measurable proof \u2014 not just encouragement. \u2713 You\u2019re ready to commit, not just \u201ctry\u201d.'
  );

  // Step 2: Define Direction → Not for you if...
  html = html.replaceAll('>Define Direction</h2>', '>This isn\u2019t for you if</h2>');
  html = html.replace(
    /Together, we'll shape a path that fits your needs and pace\. Whether it's emotional clarity, burnout recovery, or navigating change — we'll find a focus that feels right\. It's not about rushing toward a fixed goal, but about identifying what truly matters to you\./g,
    '\u2717 You\u2019re looking for hacks, shortcuts, or magic supplements. \u2717 You want a diagnosis or medical treatment \u2014 this is a capability programme, not a clinic. \u2717 You\u2019re not willing to log your progress or follow the gates. \u2717 You want someone to tell you what you want to hear.'
  );

  // Step 3: Meet & Reflect → Programme heading
  html = html.replaceAll('>Meet &amp; Reflect</h2>', '>Is this for you?</h2>');
  html = html.replace(
    /Ongoing one-on-one sessions, held online, offer a consistent space to explore, reflect, and move forward with support and intention\. We'll celebrate progress, address challenges, and keep your path aligned with your needs\./g,
    'If you see yourself in the left column, your free longevity report is the place to start. It takes 10 minutes, it\u2019s personalised, and it\u2019s genuinely useful \u2014 whether you work with us or not.'
  );

  // ---- SECTION 6: PRICING ----
  // Plan names
  html = html.replaceAll('>Starter</h3>', '>Minimum Plan</h3>');
  html = html.replaceAll('>Growth</h3>', '>Trajectory Plan</h3>');
  html = html.replaceAll('>Complete</h3>', '>Signature Plan</h3>');

  // Plan descriptions
  html = html.replace(
    /Explore therapy at your own pace\./g,
    '6 weeks. The minimum-effective programme to start shifting your trajectory.'
  );
  html = html.replace(
    /Ongoing support for continued growth\./g,
    '12 weeks. The comprehensive programme with measurable proof.'
  );
  html = html.replace(
    /Consistent support with full access\./g,
    '24 weeks. A dedicated copilot for the complexity of real life.'
  );

  // Prices: $49 → £399, $89 → £2,497, $229 → £9,997
  // The prices are inside number-flow-react elements and also in aria-label
  html = html.replace(/aria-label="\$49"/g, 'aria-label="£399"');
  html = html.replace(/"valueAsString":"\\u0024 ?49","value":49/g, '"valueAsString":"£399","value":399');
  html = html.replace(/>\$49</g, '>£399<');

  html = html.replace(/aria-label="\$89"/g, 'aria-label="£2,497"');
  html = html.replace(/"valueAsString":"\\u0024 ?89","value":89/g, '"valueAsString":"£2,497","value":2497');
  html = html.replace(/>\$89</g, '>£2,497<');

  html = html.replace(/aria-label="\$229"/g, 'aria-label="£9,997"');
  html = html.replace(/"valueAsString":"\\u0024 ?229","value":229/g, '"valueAsString":"£9,997","value":9997');
  html = html.replace(/>\$229</g, '>£9,997<');

  // "/ month" → remove or change to one-off
  html = html.replaceAll('>/ month</p>', '>founders price</p>');

  // Feature lists
  // Starter features
  html = html.replace(/Dedicated therapist/g, 'Personalised longevity report');
  html = html.replace(/Online or in-person/g, 'Safety-gated progression');
  html = html.replace(/Personalized goal-setting/g, '8 live sessions over 6 weeks');
  html = html.replace(/Client portal access/g, 'Daily Action Table');

  // Growth features
  html = html.replace(/Everything in Starter/g, 'Everything in Minimum, plus');
  html = html.replace(/More flexible scheduling/g, 'Weekly coaching + score review');
  html = html.replace(/Progress tracking/g, 'Naturopathy support lane');
  html = html.replace(/Extra resources/g, 'HDL report re-run at week 12');

  // Complete features
  html = html.replace(/All Growth features/g, 'Everything in Trajectory, plus');
  html = html.replace(/Extended sessions/g, 'Weekly 1:1 coaching');
  html = html.replace(/Priority booking/g, 'Environment design work');
  html = html.replace(/Direct therapist messaging/g, '2 in-person visits included');

  // CTA buttons on pricing cards
  html = html.replaceAll('>Get started</p>', '>Apply \u2192</p>');

  // ---- SECTION 7: QUOTE → ABOUT MATTHEW ----
  // Quote uses Unicode curly quotes: \u201c and \u201d, with \u2019 apostrophe
  html = html.replaceAll(
    '\u201cWhat we don\u2019t need in the midst of struggle is shame for being human.\u201d',
    'Matthew D\u2019haemer \u2014 Naturopath, Engineer, Longevity Practitioner. 25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity.'
  );
  html = html.replaceAll(
    '\u2014 Matthew D\u2019haemer, Naturopath &amp; Longevity Practitioner of Altituding',
    'Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member'
  );

  // ---- SECTION 8: SUPPORT SECTION → FINAL CTA ----
  html = html.replace(
    /Support grounded in experience, guided by clarity, and/g,
    'What\u2019s the one physical thing you\u2019d love to still be doing at 80?'
  );
  html = html.replace(
    /built for lasting&nbsp;change/g,
    ''
  );
  html = html.replace(
    /Our sessions create space for that change to happen\. We take time to understand your needs, offer structure where it helps, and support your direction — not ours\. Learn more about/g,
    'Your personalised longevity report shows you where you stand \u2014 and what would shift it most.'
  );
  html = html.replace(
    /how&nbsp;we&nbsp;work/g,
    'Get Your Free Report \u2192'
  );
  html = html.replace(
    /and what to expect from the&nbsp;process\./g,
    ''
  );

  return html;
}

// ============================================================
// Main
// ============================================================
const htmlFiles = findHtmlFiles(SITE_DIR);
console.log(`Found ${htmlFiles.length} HTML files to reskin`);

let changes = { global: 0, homepage: 0 };

for (const file of htmlFiles) {
  const rel = relative(SITE_DIR, file);
  let html = readFileSync(file, 'utf-8');
  const before = html;

  // Apply global replacements to all files
  html = globalReplacements(html);

  // Apply homepage-specific replacements only to root index.html
  if (rel === 'index.html') {
    html = reskinHomepage(html);
    changes.homepage++;
  }

  if (html !== before) {
    writeFileSync(file, html);
    console.log(`  Reskinned: ${rel}`);
    changes.global++;
  } else {
    console.log(`  No changes: ${rel}`);
  }
}

console.log(`\nDone! Reskinned ${changes.global} files (${changes.homepage} homepage).`);

// Verification
console.log('\n--- Verification ---');
let clearPathCount = 0;
let annaCount = 0;
let altitudingCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf-8');
  const rel = relative(SITE_DIR, file);

  // Count ClearPath in visible text (between > and <, not in paths/classes)
  const cpMatches = html.match(/>([^<]*ClearPath[^<]*)</g);
  if (cpMatches) {
    clearPathCount += cpMatches.length;
    for (const m of cpMatches) {
      console.log(`  WARNING: "ClearPath" still in visible text in ${rel}: ${m.substring(0, 80)}`);
    }
  }

  const akMatches = html.match(/>([^<]*Anna Keller[^<]*)</g);
  if (akMatches) {
    annaCount += akMatches.length;
    for (const m of akMatches) {
      console.log(`  WARNING: "Anna Keller" still in visible text in ${rel}: ${m.substring(0, 80)}`);
    }
  }

  if (html.includes('Altituding')) altitudingCount++;
}
console.log(`\nClearPath in visible text: ${clearPathCount} (target: 0)`);
console.log(`Anna Keller in visible text: ${annaCount} (target: 0)`);
console.log(`Files with "Altituding": ${altitudingCount} (target: 22)`);
