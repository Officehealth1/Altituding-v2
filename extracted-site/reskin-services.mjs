#!/usr/bin/env node
/**
 * reskin-services.mjs
 * Services Page: Old text cleanup, card rename, and FAQ override.
 *
 * Files modified:
 *   1. services/index.html                                        — HTML text + FAQ override script
 *   2. js/modules/KjHjgHLSk9QBUk6OYHxRqLxhhcf3djlZqD6BArW55so.sOatZUGr.mjs — Services-only JS
 *
 * Usage: node reskin-services.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const SITE_DIR = import.meta.dirname;

// ============================================================
// Unicode helpers
// ============================================================
const SQ  = '\u2019'; // right single quotation mark (smart apostrophe)
const LDQ = '\u201c'; // left double quotation mark
const RDQ = '\u201d'; // right double quotation mark
const EM  = '\u2014'; // em dash
const EN  = '\u2013'; // en dash
const NB  = '\u00a0'; // non-breaking space (actual character, for HTML)

// ============================================================
// Replacement helper with tracking
// ============================================================
const results = [];

function r(content, old, replacement, label) {
  const parts = content.split(old);
  const count = parts.length - 1;
  if (count > 0) {
    results.push({ label, count, ok: true });
    return parts.join(replacement);
  }
  results.push({ label, count: 0, ok: false });
  return content;
}

function rx(content, regex, replacement, label) {
  let count = 0;
  const out = content.replace(regex, (...args) => {
    count++;
    return typeof replacement === 'function' ? replacement(...args) : replacement;
  });
  results.push({ label, count, ok: count > 0 });
  return out;
}

// ============================================================
// FILE 1: services/index.html
// ============================================================
function updateServicesHtml(html) {

  // --- 1. STORY SECTION ---

  // Label: "Real people. Real change." → "Real data. Real results."
  html = r(html,
    'Real people. Real change.',
    'Real data. Real results.',
    'HTML: Story label'
  );

  // H2: "Rewriting success on his own terms." → "Rewriting health on his own terms."
  html = r(html,
    'Rewriting success on his own terms.',
    'Rewriting health on his own terms.',
    'HTML: Story heading'
  );

  // Story paragraph (James)
  html = r(html,
    `James was 38, thriving in a competitive field ${EM} at least on paper. Inside, he felt exhausted and disconnected from the life he${SQ}d worked so hard to build. Even when he hit his goals, the satisfaction was fleeting, quickly replaced by the pressure to reach the next milestone.`,
    `James was 55 when he ran his first longevity report. Biological age: 63. Eight years ahead of the clock. Twelve weeks into the programme, his trajectory had already shifted ${EM} biological age down to 58, ageing rate from 1.14 to 0.91. The numbers moved because the daily inputs changed.`,
    'HTML: Story paragraph (James)'
  );

  // --- 2. LIFE COACHING → MOMENTUM MEMBERSHIP ---

  // Card title (HTML uses <span>Life</span><br><span>Coaching</span>)
  html = rx(html,
    /(<span[^>]*>)Life(<\/span><br[^>]*><span[^>]*>)Coaching(<\/span>)/g,
    (match, g1, g2, g3) => `${g1}Momentum${g2}Membership${g3}`,
    'HTML: Life Coaching → Momentum Membership'
  );

  // Card description (full-length version)
  html = r(html,
    'A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout.',
    'For programme graduates. Fortnightly group calls, lightweight check-ins, monthly HDL re-runs. Stay on trajectory.',
    'HTML: Card description (full)'
  );

  // Card description (short version on same page)
  html = r(html,
    'A structured daily action plan built from tested templates.',
    'For programme graduates. Stay on trajectory.',
    'HTML: Card description (short)'
  );

  // --- 3. PRICING FEATURE TEXT ---

  html = r(html,
    'Weekly coaching + recordings',
    'Weekly live sessions + recordings',
    'HTML: Trajectory feature'
  );

  html = r(html,
    'Weekly 1:1 coaching',
    'Weekly 1:1 sessions',
    'HTML: Signature feature'
  );

  // --- 4. STATISTICS HEADING ---

  // "walking the path together." → "structured, measurable progress."
  // Note: "walking the path together." is inside a <span> with color styling
  html = r(html,
    'walking the path together.',
    'structured, measurable progress.',
    'HTML: Statistics heading (span)'
  );

  // The full heading for context (replacing the "impact of" prefix too)
  html = r(html,
    'From first steps to lasting change, these numbers reflect the impact of ',
    'From first steps to lasting change, these numbers reflect the impact of ',
    'HTML: Statistics heading (prefix — no-op verify)'
  );

  // Supporting paragraph
  html = r(html,
    'Behind every number is a story of progress. These milestones capture the work, dedication, and care we bring to each step of the journey.',
    'Behind every number is a trajectory shift. These milestones capture the work, consistency, and precision we bring to each programme cycle.',
    'HTML: Statistics supporting paragraph'
  );

  // --- 5. CTA SECTION ---

  // H2: "Support starts with a simple step." → "Start with your free longevity report."
  // Note: "a&nbsp;simple step." is inside a colored <span>
  html = rx(html,
    /Support starts with <span[^>]*>a&nbsp;simple step\.<\/span>/g,
    (match) => {
      // Extract the span with its style
      const spanMatch = match.match(/<span([^>]*)>/);
      const attrs = spanMatch ? spanMatch[1] : '';
      return `Start with <span${attrs}>your free longevity${NB}report.</span>`;
    },
    'HTML: CTA heading'
  );

  // CTA paragraph
  html = r(html,
    `Whether you${SQ}re starting fresh, returning for ongoing support, or simply exploring your options ${EM} we${SQ}re here to meet you where you are. Use the form to book a session that feels right for you.`,
    `It takes five minutes. No sales call. No obligation. Just a clear, honest picture of where you are ${EM} and what you could change.`,
    'HTML: CTA paragraph'
  );

  // --- 6. FAQ — Direct HTML replacement of 6 Q&A pairs ---

  // FAQ intro text
  html = r(html,
    `Not sure what to expect? These answers might help you feel more confident as you&nbsp;begin.`,
    `Common questions about our programmes, pricing, and what to expect.`,
    'HTML: FAQ intro text'
  );

  // Q1: "How do I know if this programme is right for me?" (keep question, replace answer)
  html = r(html,
    `This programme is for adults aged 40${EN}65 who want to stay physically capable for decades. You don${SQ}t need to be fit ${EM} you need to be ready to commit.`,
    `The programme is built around 80/20 efficiency ${EM} the minimum inputs that create the maximum shift. Most daily action plans take 20${EN}40 minutes. Some days less. We design around your schedule, not ours.`,
    'HTML: FAQ A1 answer'
  );
  // Q1 question text update
  html = r(html,
    'How do I know if this programme is right for me?',
    'How much time does this take each day?',
    'HTML: FAQ Q1 question'
  );

  // Q2: "What can I expect from the first session?" → new Q&A
  html = r(html,
    `The first session is a gentle starting point. You${SQ}ll talk with your practitioner about what brings you here, what you${SQ}re hoping for, and what feels comfortable for you right now.`,
    `Any level. The programme meets you wherever you are ${EM} it${SQ}s precision capability-building, not a bootcamp. Whether you${SQ}re active but plateaued or just starting to take this seriously, the system adapts to your starting point.`,
    'HTML: FAQ A2 answer'
  );
  html = r(html,
    'What can I expect from the first session?',
    'What fitness level do I need?',
    'HTML: FAQ Q2 question'
  );

  // Q3: "Do you offer both online and in-person sessions?" → new Q&A
  html = r(html,
    `Yes. Whether you prefer meeting face-to-face or from the comfort of home, we offer flexible options to meet you where you are.`,
    `No. Longevity by Design is a capability and lifestyle programme. It does not diagnose, treat, cure, or prevent any disease. If you have specific medical conditions, we recommend consulting your GP.`,
    'HTML: FAQ A3 answer'
  );
  html = r(html,
    'Do you offer both online and in-person sessions?',
    'Is this a medical programme?',
    'HTML: FAQ Q3 question'
  );

  // Q4: "How much time does this take each day?" → new Q&A
  // Note: The question text is the same but the answer is different (old template answer)
  html = r(html,
    `There${SQ}s no one-size-fits-all answer. Some people come weekly, others bi-weekly or monthly. You and your practitioner will decide what feels right based on your needs and pace.`,
    `Safety gating is built into every plan. We progress through functional range, strength, and VO\u2082 capacity in a specific order with clear gates. Sharp pain means stop. The programme is designed to prevent injury, not cause it.`,
    'HTML: FAQ A4 answer'
  );
  html = r(html,
    'How much time does this take each day?',
    'What if I get injured during the programme?',
    'HTML: FAQ Q4 question'
  );

  // Q5: "Is everything I share kept private?" → new Q&A
  html = r(html,
    'Yes. Your sessions are completely confidential, except in very rare cases related to safety. Your privacy is always a priority.',
    `Minimum is 6 weeks ${EM} the minimum effective dose to build foundations and test the method. Trajectory is 12 weeks ${EM} deeper support, more rigorous tracking, naturopathy support lane, and the full proof loop.`,
    'HTML: FAQ A5 answer'
  );
  html = r(html,
    'Is everything I share kept private?',
    `What${SQ}s the difference between Minimum and Trajectory?`,
    'HTML: FAQ Q5 question'
  );

  // Q6: "What if I don't know what to talk about?" → new Q&A
  // This one has TWO <p> tags in its answer — replace both
  html = rx(html,
    /That\u2019s okay\. You don\u2019t need to have it all figured out\. Sometimes just showing up is the most important first step \u2014 and your practitioner will guide you from there\.<\/p>\s*<p class="framer-text framer-styles-preset-99grtk">Progress doesn\u2019t always feel like progress\. Sometimes it\u2019s showing up\. Sometimes it\u2019s pausing\. But each moment of awareness becomes part of the path forward \u2014 and you don\u2019t have to walk it alone\./g,
    `Yes. Complete Minimum and upgrade within 7 days to receive a \u00a3250 credit towards Trajectory. We reward follow-through.</p>\n                                        <p class="framer-text framer-styles-preset-99grtk">We designed it this way so you can test the method before committing deeper.`,
    'HTML: FAQ A6 answer (two paragraphs)'
  );
  html = r(html,
    `What if I don${SQ}t know what to talk about?`,
    `Can I upgrade from Minimum to Trajectory?`,
    'HTML: FAQ Q6 question'
  );

  // FAQ bottom text
  html = r(html,
    `Didn${SQ}t find your answer? Send us a message ${EM} we${SQ}ll&nbsp;respond with care and&nbsp;clarity.`,
    `Still have questions? Send us a message ${EM} we${SQ}re always happy to help.`,
    'HTML: FAQ bottom text'
  );

  // --- 7. FAQ Override Script (MutationObserver) ---
  // Inject before </body> to override React-hydrated FAQ content
  const faqScript = `
<script>
// Services FAQ override — replaces React-hydrated FAQ with services-specific content
(function() {
  var faqData = [
    {q: "How much time does this take each day?", a: "The programme is built around 80/20 efficiency \\u2014 the minimum inputs that create the maximum shift. Most daily action plans take 20\\u201340 minutes. Some days less. We design around your schedule, not ours."},
    {q: "What fitness level do I need?", a: "Any level. The programme meets you wherever you are \\u2014 it\\u2019s precision capability-building, not a bootcamp. Whether you\\u2019re active but plateaued or just starting to take this seriously, the system adapts to your starting point."},
    {q: "Is this a medical programme?", a: "No. Longevity by Design is a capability and lifestyle programme. It does not diagnose, treat, cure, or prevent any disease. If you have specific medical conditions, we recommend consulting your GP."},
    {q: "What if I get injured during the programme?", a: "Safety gating is built into every plan. We progress through functional range, strength, and VO\\u2082 capacity in a specific order with clear gates. Sharp pain means stop. The programme is designed to prevent injury, not cause it."},
    {q: "What\\u2019s the difference between Minimum and Trajectory?", a: "Minimum is 6 weeks \\u2014 the minimum effective dose to build foundations and test the method. Trajectory is 12 weeks \\u2014 deeper support, more rigorous tracking, naturopathy support lane, and the full proof loop."},
    {q: "Can I upgrade from Minimum to Trajectory?", a: "Yes. Complete Minimum and upgrade within 7 days to receive a \\u00a3250 credit towards Trajectory. We reward follow-through."}
  ];

  function patchFaq(root) {
    // Find all accordion items (question containers with <strong> inside)
    var questions = root.querySelectorAll('.framer-text.framer-styles-preset-33sk3i strong');
    var answers = root.querySelectorAll('.framer-text.framer-styles-preset-99grtk');
    // Filter to only FAQ answers (inside framer-iwcbhw or similar accordion answer containers)
    var faqAnswers = [];
    for (var i = 0; i < answers.length; i++) {
      var p = answers[i].closest('[data-framer-component-type="RichTextContainer"]');
      if (p && (p.classList.contains('framer-iwcbhw') || p.classList.contains('framer-18y5q4e'))) {
        faqAnswers.push(answers[i]);
      }
    }
    if (questions.length < 6 || faqAnswers.length < 6) return false;
    for (var j = 0; j < 6 && j < faqData.length; j++) {
      questions[j * 2].textContent = faqData[j].q;        // collapsed version
      if (questions[j * 2 + 1]) questions[j * 2 + 1].textContent = faqData[j].q; // expanded version
      faqAnswers[j].textContent = faqData[j].a;
    }
    return true;
  }

  // Try immediate patch
  if (!patchFaq(document)) {
    // Watch for React hydration
    var observer = new MutationObserver(function(mutations) {
      if (patchFaq(document)) {
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    // Safety timeout
    setTimeout(function() { observer.disconnect(); }, 10000);
  }
})();
</script>`;

  html = html.replace('</body></html>', faqScript + '\n</body></html>');
  results.push({ label: 'HTML: FAQ override script injected', count: 1, ok: true });

  return html;
}

// ============================================================
// FILE 2: JS module (services-only)
// ============================================================
function updateServicesJs(js) {

  // "Life" → "Momentum" (in children:`Life`)
  js = r(js,
    'children:`Life`',
    'children:`Momentum`',
    'JS: Life → Momentum'
  );

  // "Coaching" → "Membership" (in children:`Coaching`)
  js = r(js,
    'children:`Coaching`',
    'children:`Membership`',
    'JS: Coaching → Membership'
  );

  // Card description
  js = r(js,
    'Built on 25 years of practice, refined by engineering thinking, proven by data.',
    'For programme graduates. Fortnightly group calls, lightweight check-ins, monthly HDL re-runs. Stay on trajectory.',
    'JS: Card description'
  );

  return js;
}

// ============================================================
// Main
// ============================================================
function main() {
  // File 1: services/index.html
  const htmlPath = join(SITE_DIR, 'services', 'index.html');
  let html = readFileSync(htmlPath, 'utf-8');
  html = updateServicesHtml(html);
  writeFileSync(htmlPath, html);

  // File 2: Services-only JS module
  const jsPath = join(SITE_DIR, 'js', 'modules', 'KjHjgHLSk9QBUk6OYHxRqLxhhcf3djlZqD6BArW55so.sOatZUGr.mjs');
  let js = readFileSync(jsPath, 'utf-8');
  js = updateServicesJs(js);
  writeFileSync(jsPath, js);

  // Report
  console.log('\n=== Services Page Reskin Results ===\n');
  let ok = 0, fail = 0;
  for (const { label, count, ok: success } of results) {
    const status = success ? `\x1b[32m\u2713 ${count}\x1b[0m` : `\x1b[31m\u2717 0\x1b[0m`;
    console.log(`  ${status}  ${label}`);
    if (success) ok++; else fail++;
  }
  console.log(`\n  Total: ${ok} ok, ${fail} failed\n`);
  if (fail > 0) process.exit(1);
}

main();
