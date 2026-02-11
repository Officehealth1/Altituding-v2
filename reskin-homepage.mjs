import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const FILE = join(import.meta.dirname, 'extracted-site', 'index.html');

let html = readFileSync(FILE, 'utf-8');
const before = html;
let count = 0;

function replace(old, replacement, label) {
  if (!html.includes(old)) {
    console.log(`  SKIP (not found): ${label}`);
    return;
  }
  html = html.replaceAll(old, replacement);
  count++;
  console.log(`  \u2713 ${label}`);
}

function replaceRe(pattern, replacement, label) {
  const re = pattern instanceof RegExp ? pattern : new RegExp(pattern, 'g');
  const testStr = html;
  if (!re.test(testStr)) {
    console.log(`  SKIP (no match): ${label}`);
    return;
  }
  re.lastIndex = 0;
  html = html.replace(re, replacement);
  count++;
  console.log(`  \u2713 ${label}`);
}

console.log('=== Reskin Homepage Phase 2 ===\n');

// ============================================================
// SECTION 2: "Balance" \u2192 THE REALITY
// ============================================================
console.log('Section 2: Balance \u2192 The Reality');

replace(
  '>Balance</p>',
  '>The Reality</p>',
  'Label: Balance \u2192 The Reality'
);

// The H2 heading - first run already removed the colored span text.
// Current state: "There may not be a&nbsp;single switch, <span style="display:none"" ... ">.</span></h2>"
// We need to replace the full heading text
replaceRe(
  /There may not be a&nbsp;single switch, /,
  'The numbers most people don\u2019t see',
  'H2: heading text'
);

replace(
  '>Every path is different. These are the ways we help people move forward with confidence.</p>',
  '>After 30, adults lose 3\u20138% of muscle mass per decade. By 70, that loss can mean the difference between independence and dependence.</p>',
  'Subheading text'
);

// Callout heading: uses smart quote \u2019
replace(
  '>The numbers most people don\u2019t see</h2>',
  '>Here\u2019s the good news</h2>',
  'Callout heading'
);

// Callout body: uses straight dashes and ASCII quotes in the extracted HTML
replaceRe(
  /After 30, adults lose 3\u20138% of muscle mass per decade\. By 70, that loss can mean the difference between independence and dependence\.<br class="framer-text">The good news: 80%\+ of how you age is modifiable\. The question isn\u2019t whether you\u2019ll invest in your health \u2014 it\u2019s whether you\u2019ll do it proactively\./,
  'Genetics account for less than 20% of how you age. The other 80%+ is modifiable \u2014 through the right movement, recovery, nutrition, and consistency. The question isn\u2019t whether you\u2019ll invest in your health. It\u2019s whether you\u2019ll do it proactively.',
  'Callout body text'
);

// ============================================================
// SECTION 3: Service Cards \u2014 "The Method" card update
// ============================================================
console.log('\nSection 3: Method card update');

replace(
  '>The Method</h3>',
  '>A system, not a lecture</h3>',
  'Method card heading'
);

replace(
  '>A system, not a lecture. See the full method and how it works for you.</p>',
  '>See the full method \u2014 how we measure, build, and prove your trajectory is shifting.</p>',
  'Method card description'
);

// ============================================================
// SECTION 4: Philosophy \u2192 EFFICIENCY / MAX RETURN ON TIME
// ============================================================
console.log('\nSection 4: Philosophy \u2192 Efficiency');

replace(
  '>Our Philosophy</p>',
  '>Efficiency</p>',
  'Label: Our Philosophy \u2192 Efficiency'
);

// Replace the H4 with word-per-span animation
replaceRe(
  /(<h4 style="[^"]*">)<span.*?shift\.<\/span><\/h4>/s,
  '$1<span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">You<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">don\u2019t<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">need<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">hours<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">in<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">the<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">gym.<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">You<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">need<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">the<!-- --> </span><span style="color: var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;">right\u00a0inputs.</span></h4>',
  'H4 quote text replacement'
);

// Button: "About Altituding" \u2192 "See the full method \u2192" + change href
// Note: first run changed ALL href="about/" to href="services/" which is too broad
// The button text "See the full method" may already be done. Check and handle.
replace(
  '>About Altituding</p>',
  '>See the full method \u2192</p>',
  'Philosophy button text'
);

// ============================================================
// SECTION 5: Maya Story \u2192 WHO IT'S FOR
// ============================================================
console.log('\nSection 5: Maya story \u2192 Who it\u2019s for');

replace(
  '>Maximum return on your time.</h2>',
  '>This is for you if\u2026</h2>',
  'Maya story heading'
);

replace(
  '>After years of chronic stress and emotional fatigue, Maya reached out during a low point. Through small, consistent steps, she rediscovered stability and reconnected with her creative&nbsp;energy.</p>',
  '>\u2713 You\u2019re 40\u201365 and want to stay physically capable for decades \u2014 not just \u201chealthy on paper\u201d<br class="framer-text">\u2713 You train but have plateaued, or you\u2019re active but unsystematic<br class="framer-text">\u2713 You\u2019re busy and need a programme that respects your time<br class="framer-text">\u2713 You want structured progress with measurable proof</p>',
  'Maya story body \u2192 checkmarks'
);

replace(
  'href="stories/finding-balance-after-burnout/"',
  'href="services/"',
  'Maya story link \u2192 services/'
);

replace(
  '>&nbsp;Read full story</p>',
  '>&nbsp;Compare programmes \u2192</p>',
  'Read full story button text (first)'
);

// ============================================================
// SECTION 6: How It Works 3-step
// ============================================================
console.log('\nSection 6: How It Works steps');

replace(
  '>Getting started doesn\u2019t have to be complicated. Our process is simple, supportive, and designed to move at a&nbsp;pace that feels right for you \u2014 from the first hello to the progress you\u2019ll see over time.</h5>',
  '>Longevity by Design works as a closed loop \u2014 not a one-off plan. Five steps. One system. Proof at every stage.</h5>',
  'How It Works intro text'
);

replace(
  '>Measure</h2>',
  '>Measure</h2>',
  'Step 1 heading (already correct)'
);

replace(
  '>Start with a short introductory call. We\u2019ll talk through what brings you here and how we might support you \u2014 no pressure, just space to begin. You can share as much or as little as you\u2019re comfortable with, and we\u2019ll listen without judgment.</p>',
  '>Your personalised longevity report maps where you stand: estimated biological age, trajectory, and the specific levers that matter most.</p>',
  'Step 1 body'
);

replace(
  '>Together, we\u2019ll shape a path that fits your needs and pace. Whether it\u2019s emotional clarity, burnout recovery, or navigating change \u2014 we\u2019ll find a focus that feels right. It\u2019s not about rushing toward a fixed goal, but about identifying what truly matters to you.</p>',
  '>A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout.</p>',
  'Step 2 body'
);

replace(
  '>Ongoing one-on-one sessions, held online, offer a consistent space to explore, reflect, and move forward with support and intention. We\u2019ll celebrate progress, address challenges, and keep your path aligned with your needs.</p>',
  '>Re-run your report at intervals. See what shifted. Adjust. This is the feedback loop that separates a programme from a wish.</p>',
  'Step 3 body'
);

// ============================================================
// SECTION 7: CTA \u2192 FINAL CTA
// ============================================================
console.log('\nSection 7: Final CTA');

replace(
  '>Ready to find<br class="framer-text"><span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">your&nbsp;path?</span></h2>',
  '>What\u2019s the one physical thing<br class="framer-text"><span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">you\u2019d love to still be doing at&nbsp;80?</span></h2>',
  'CTA heading'
);

replace(
  '>Every step is flexible \u2014 we adapt to your needs, pace, and comfort level. Whether you\u2019re here for a short chapter or a longer journey, we\u2019ll walk it together.</p>',
  '>Your personalised longevity report shows you where you stand \u2014 and what would shift it most.</p>',
  'CTA body text'
);

// ============================================================
// SECTION 8: Practitioner Bio
// ============================================================
console.log('\nSection 8: Practitioner bio (verify)');

if (html.includes(">Matthew D\u2019haemer \u2014 Naturopath")) {
  console.log('  \u2713 Bio heading already correct');
} else if (html.includes(">Matthew D'haemer \u2014 Naturopath")) {
  console.log('  \u2713 Bio heading correct (ASCII apostrophe)');
} else {
  console.log('  \u26a0 Bio heading may need manual check');
}

// ============================================================
// SECTION 9: Lisa Story \u2192 COMING SOON strip
// ============================================================
console.log('\nSection 9: Lisa story \u2192 Coming Soon');

replace(
  '>Starting over and finding herself in the process.</h2>',
  '>Weekly open sessions in Lewes</h2>',
  'Lisa story heading'
);

replace(
  '>After moving to a new city, Lisa thought she\u2019d feel excited. Instead, she felt unmoored \u2014 away from her friends, her old routines, and her sense of who she was. She came to therapy not because something was "wrong," but because she wanted to feel at home in her own life again.</p>',
  '>Mobility, strength, longevity fitness. All levels. Coming soon to Lewes, East Sussex.</p>',
  'Lisa story body'
);

replace(
  'href="stories/starting-over-and-finding-herself-in-the-process/"',
  'href="#footer-menu"',
  'Lisa story link \u2192 footer'
);

replace(
  '>Real people. Real change.</p>',
  '>Coming Soon</p>',
  'Story labels \u2192 Coming Soon'
);

// The remaining "Read full story" button
replace(
  '>&nbsp;Read full story</p>',
  '>&nbsp;Join the community \u2192</p>',
  'Lisa story button text'
);

// ============================================================
// SECTION 10: Journal \u2192 update headings
// ============================================================
console.log('\nSection 10: Journal headings');

replace(
  '>Insights for Growth, Healing<br class="framer-text">and Clarity.</h2>',
  '>Insights for Longevity, Capability,<br class="framer-text">and Progress.</h2>',
  'Journal heading'
);

replace(
  '>We share reflections, tools, and gentle prompts to support personal growth \u2014 one step at a&nbsp;time.</p>',
  '>Research, methods, and practical tools for building physical capability that lasts.</p>',
  'Journal subheading'
);

// ============================================================
// SECTION 11: Statistics
// ============================================================
console.log('\nSection 11: Statistics');

replace(
  '>From first steps to lasting change, these numbers reflect the impact of <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">walking the path together.</span></h2>',
  '>The programme in <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">numbers.</span></h2>',
  'Stats heading'
);

replace(
  '>Behind every number is a story of progress. These milestones capture the work, dedication, and care we bring to each step of the journey.</p>',
  '>Built on 25 years of practice, refined by engineering thinking, proven by data.</p>',
  'Stats body'
);

// Stat 1: 420+ \u2192 25+
replaceRe(
  /420<!-- -->\+/g,
  '25<!-- -->+',
  'Stat 1 number: 420+ \u2192 25+'
);

replace(
  '>Programme hours<br class="framer-text">delivered</p>',
  '>Years in<br class="framer-text">holistic health</p>',
  'Stat 1 label'
);

// Stat 2: 50+ \u2192 80%+
replaceRe(
  /50<!-- -->\+/g,
  '80%<!-- -->+',
  'Stat 2 number: 50+ \u2192 80%+'
);

replace(
  '>Clients<br class="framer-text">supported</p>',
  '>Of ageing is<br class="framer-text">modifiable</p>',
  'Stat 2 label'
);

// Stat 3: 0+ \u2192 3\u20138%
// Need to target the FIRST pair of "0+" (stat 3) — use context
replaceRe(
  />0<!-- -->\+<\/p>(\s*<p style="position:absolute[^"]*">)0<!-- -->\+<\/p>(\s*<\/div>\s*<div class="framer-f7uxz4)/s,
  '>3\u20138%<!-- --></p>$13\u20138%<!-- --></p>$2',
  'Stat 3 number: 0+ \u2192 3\u20138%'
);

replace(
  '>Years of professional<br class="framer-text">experience</p>',
  '>Muscle loss per decade<br class="framer-text">after 30</p>',
  'Stat 3 label'
);

// Stat 4: 0+ \u2192 42.2
replaceRe(
  />0<!-- -->\+<\/p>(\s*<p style="position:absolute[^"]*">)0<!-- -->\+<\/p>/s,
  '>42.2<!-- --></p>$142.2<!-- --></p>',
  'Stat 4 number: 0+ \u2192 42.2'
);

replace(
  '>Programs and<br class="framer-text">tools offered</p>',
  '>Matthew\u2019s biological age<br class="framer-text">(actual: 50)</p>',
  'Stat 4 label'
);

// ============================================================
// SECTION 12: FAQ \u2192 replace all Q&A
// ============================================================
console.log('\nSection 12: FAQ');

replace(
  '>Not sure what to expect? These answers might help you feel more confident as you&nbsp;begin.</p>',
  '>Everything you need to know about how the programme works, what\u2019s included, and whether it\u2019s right for you.</p>',
  'FAQ intro text'
);

// FAQ 2: "What can I expect from the first session?" \u2192 "What fitness level do I need?"
replace(
  '>What can I expect from the first session?</strong></p>',
  '>What fitness level do I need to start?</strong></p>',
  'FAQ 2 question'
);

// FAQ 2 answer - check what's actually there now
replaceRe(
  />(?:The first session is a gentle starting point|A first session is often just a conversation)[^<]*<\/p>/,
  '>Any level. The programme adapts to your starting point. Whether you\u2019re returning to exercise after years away or you train regularly but want structure, we build from where you are.</p>',
  'FAQ 2 answer'
);

// FAQ 3: "Do you offer both online and in-person sessions?" \u2192 "Is this a medical programme?"
replace(
  '>Do you offer both online and in-person sessions?</strong></p>',
  '>Is this a medical programme?</strong></p>',
  'FAQ 3 question'
);

replace(
  '>Yes. Whether you prefer meeting face-to-face or from the comfort of home, we offer flexible options to meet you where you are.</p>',
  '>No. This is a capability and lifestyle programme. We don\u2019t diagnose, treat, or prescribe. If something flags in your report that needs medical attention, we\u2019ll refer you appropriately.</p>',
  'FAQ 3 answer'
);

// FAQ 4: "How much time does this take each day?" \u2014 update answer
replace(
  '>There\u2019s no one-size-fits-all answer. Some people come weekly, others bi-weekly or monthly. You and your practitioner will decide what feels right based on your needs and pace.</p>',
  '>Most daily actions take 20\u201340 minutes. The programme is designed around the 80/20 principle \u2014 minimum input for maximum physiological shift. Your daily action table tells you exactly what to do.</p>',
  'FAQ 4 answer (time per day)'
);

// FAQ 5: "Is everything I share kept private?" \u2192 "What\u2019s the difference between Minimum and Trajectory?"
replace(
  '>Is everything I share kept private?</strong></p>',
  '>What\u2019s the difference between Minimum and Trajectory?</strong></p>',
  'FAQ 5 question'
);

replace(
  '>Yes. Your sessions are completely confidential, except in very rare cases related to safety. Your privacy is always a priority.</p>',
  '>Minimum is 6 weeks \u2014 enough to establish baselines, build initial habits, and see early trajectory shifts. Trajectory is 12 weeks with weekly coaching, naturopathy support, and a second HDL report to prove the shift.</p>',
  'FAQ 5 answer'
);

// FAQ 6: "What if I don\u2019t know what to talk about?" \u2192 "What\u2019s the longevity report?"
replace(
  '>What if I don\u2019t know what to talk about?</strong></p>',
  '>What\u2019s the longevity report?</strong></p>',
  'FAQ 6 question'
);

replace(
  '>That\u2019s okay. You don\u2019t need to have it all figured out. Sometimes just showing up is the most important first step \u2014 and your practitioner will guide you from there.</p>',
  '>It\u2019s a personalised Health, Disease and Longevity (HDL) report that maps your estimated biological age, ageing trajectory, and the specific modifiable factors that matter most for you. Free for all programme applicants.</p>',
  'FAQ 6 answer (first paragraph)'
);

replace(
  '>Progress doesn\u2019t always feel like progress. Sometimes it\u2019s showing up. Sometimes it\u2019s pausing. But each moment of awareness becomes part of the path forward \u2014 and you don\u2019t have to walk it alone.</p>',
  '',
  'FAQ 6 remove second paragraph'
);

// ============================================================
// SECTION 13: Pricing descriptions (verify)
// ============================================================
console.log('\nSection 13: Pricing (verify)');

if (html.includes('>Minimum Plan</h3>')) {
  console.log('  \u2713 Pricing tier names already correct');
} else {
  console.log('  \u26a0 Pricing tier names may need check');
}

// ============================================================
// SECTION 14: Booking Form \u2192 Programme Enquiry
// ============================================================
console.log('\nSection 14: Booking form');

replace(
  '>Book a session </p>',
  '>Get started</p>',
  'Form label: Book a session \u2192 Get started'
);

replace(
  '>Support starts with <span style="--framer-text-color:var(--extracted-1qn201a, var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155)))" class="framer-text">a&nbsp;simple step.</span></h2>',
  '>Ready to see where <span style="--framer-text-color:var(--extracted-1qn201a, var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155)))" class="framer-text">you&nbsp;stand?</span></h2>',
  'Form heading'
);

replace(
  '>Whether you\u2019re starting fresh, returning for ongoing support, or simply exploring your options \u2014 we\u2019re here to meet you where you are. Use the form to book a session that feels right for you.</p>',
  '>Start with your free longevity report, or apply for a programme. We\u2019ll respond within 24 hours.</p>',
  'Form intro text'
);

// Checkbox options
replace(
  '>Life Coaching</p>',
  '>Free Longevity Report</p>',
  'Form checkbox: Life Coaching \u2192 Free Longevity Report'
);

replace(
  'name="Life Coaching"',
  'name="Free Longevity Report"',
  'Form checkbox name: Life Coaching'
);

replace(
  '>Stress &amp; Mindfulness Support</p>',
  '>Health &amp; Safety Consult</p>',
  'Form checkbox: Stress & Mindfulness \u2192 Health & Safety Consult'
);

replace(
  'name="Stress &amp; Mindfulness Support"',
  'name="Health &amp; Safety Consult"',
  'Form checkbox name: Stress & Mindfulness'
);

replace(
  '>Clarity Session / One-Time Consult</p>',
  '>Not sure yet</p>',
  'Form checkbox: Clarity Session \u2192 Not sure yet'
);

replace(
  'name="Clarity Session / One-Time Consult"',
  'name="Not sure yet"',
  'Form checkbox name: Clarity Session'
);

replace(
  '>Not sure yet \u2014 just exploring</p>',
  '>Other</p>',
  'Form checkbox: Not sure yet exploring \u2192 Other'
);

replace(
  'name="Not sure yet \u2014 just exploring"',
  'name="Other"',
  'Form checkbox name: Not sure yet exploring'
);

// Submit button
replace(
  '>book a session</strong></p>',
  '>get started</strong></p>',
  'Form submit button text'
);

// ============================================================
// SECTION 15: Footer updates
// ============================================================
console.log('\nSection 15: Footer');

replace(
  '>Join the<br class="framer-text">Community.</h2>',
  '>Build the foundation.<br class="framer-text">Gain the altitude.</h2>',
  'Footer heading'
);

replace(
  '>We share occasional insights on personal growth, emotional well-being, and practical tools to navigate life with more clarity and&nbsp;balance.</p>',
  '>Longevity by Design \u2014 a measured, structured programme for your best decades ahead.</p>',
  'Footer description'
);

// ============================================================
// Write output
// ============================================================
if (html !== before) {
  writeFileSync(FILE, html);
  console.log(`\n=== Done! ${count} replacements applied ===`);
} else {
  console.log('\n=== No changes made ===');
}

// ============================================================
// Verification: check for leftover therapy language
// ============================================================
console.log('\n--- Verification ---');
const therapyWords = ['therapy', 'healing', 'emotional well-being', 'counselling', 'coaching session', 'burnout recovery', 'emotional clarity', 'emotional fatigue'];
for (const word of therapyWords) {
  const re = new RegExp(`>([^<]*?${word}[^<]*?)<`, 'gi');
  const matches = html.match(re);
  if (matches) {
    for (const m of matches) {
      if (m.includes('href=') || m.includes('src=')) continue;
      console.log(`  \u26a0 "${word}" found: ${m.substring(0, 120)}`);
    }
  }
}

// Also check for remaining "ClearPath"
const cpMatches = html.match(/>([^<]*ClearPath[^<]*)</g);
if (cpMatches) {
  for (const m of cpMatches) {
    console.log(`  \u26a0 "ClearPath" found: ${m.substring(0, 100)}`);
  }
}

console.log('Verification complete.');
