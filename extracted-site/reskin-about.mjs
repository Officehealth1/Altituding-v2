#!/usr/bin/env node
/**
 * reskin-about.mjs
 * About Page: Full content update per build spec (lines 862–966).
 *
 * Files modified:
 *   1. about/index.html              — All HTML-level text
 *   2. js/modules/bdvXAz87…mjs       — About-only React hydration content
 *   3. js/modules/W5vJAOUL4…mjs      — Shared FAQ component (11 pages)
 *   4. js/modules/EQBLxHpzcIdY…mjs   — Shared module ("Our sessions" text only)
 *
 * Usage: node reskin-about.mjs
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
const XA0 = '\\xA0';  // literal \xA0 escape sequence (4 chars, for JS source files)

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
// FILE 1: about/index.html
// ============================================================
function updateAboutHtml(html) {

  // ── 1. HERO H1 ──
  html = r(html, '>Your Path,<', '>Matthew<', 'HTML §1 hero accent');
  html = r(html, '>Our Purpose.<', `>D${SQ}haemer.<`, 'HTML §1 hero regular');

  // ── 2. DESCRIPTOR ──
  html = r(html,
    'Find out who we are, what we stand for, and how we can support your journey.',
    'Naturopath. Engineer. Longevity practitioner. Father of four.',
    'HTML §2 descriptor');

  // ── 3. MISSION STATEMENT ──
  // Smart-quote variant (U+2014 em dash, U+2019 apostrophe)
  html = r(html,
    `At Altituding, we believe every journey is unique ${EM} and so is the support it deserves. Our role is to walk beside you, offering clarity, compassion, and practical guidance as you navigate life${SQ}s challenges.`,
    `I${SQ}ve spent 25 years in holistic and preventative health. Before that, I trained as an engineer ${EM} which means I care about measurement, systems, and whether things actually work. For the last decade, my focus has narrowed to one question: what can we actually do, practically and consistently, to change how we age?`,
    'HTML §3 mission (smart)');

  // ── 4. THE WAY WE HELP ──
  // Label (appears twice: collapsed + expanded?)
  html = r(html, '>The Way We Help<', '>What I Believe<', 'HTML §4 label');

  // Animated H4 — line 86, each word is in its own <span> with <!-- --> separators.
  // The h4 has inline style (not a framer preset class). Match by the opening h4 tag on the animated line.
  html = rx(html,
    /(<h4 style="max-width:100%;width:100%;text-align:center">)([\s\S]*?)(<\/h4>)/g,
    (match, open, _content, close) => {
      const newText = `Holistic health can be evidence-based. Prevention beats reaction. Genetics are not destiny ${EM} less than 20% of how you age is determined by your genes. The rest is modifiable, and that${SQ}s where the opportunity lives.`;
      const SPAN_STYLE = 'color: var(--token-15d296e7-c5d1-416d-add7-be3f4225afa3, rgb(255, 255, 255)); font-weight: 500; font-family: Inter, &quot;Inter Placeholder&quot;, sans-serif; font-size: 30px; font-style: normal; letter-spacing: -0.03em; line-height: 140%; text-align: center; opacity: 1;';
      const words = newText.split(/\s+/);
      const spans = words.map(w =>
        `<span style="${SPAN_STYLE}">${w}<!-- --> </span>`
      );
      // Last span should not have trailing <!-- -->
      spans[spans.length - 1] = `<span style="${SPAN_STYLE}">${words[words.length - 1]}</span>`;
      return open + spans.join('') + close;
    },
    'HTML §4 animated h4');

  // ── 5. FOUNDER BIO + CREDENTIALS ──
  // Bio paragraph (HTML has "Matthew D'haemer — Naturopath, Engineer, Longevity Practitioner" as bold)
  html = r(html,
    `Altituding was founded by <span style="--framer-text-color:var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49))" class="framer-text"><strong class="framer-text">Matthew D'haemer ${EM} Naturopath, Engineer, Longevity Practitioner</strong> </span>25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity.`,
    `I${SQ}m 50. I have four children under 12. I ran my own longevity report. <span style="--framer-text-color:var(--token-b72f3c38-19aa-4001-b465-e11babd5f784, rgb(46, 50, 49))" class="framer-text"><strong class="framer-text">Biological age: 42.2. Ageing rate: 0.84</strong> </span>${EM} meaning each year adds less than a year of biological wear. My strengths: high activity, good sleep, low stress, strong social connections. My flags: waist-to-height ratio just over the threshold, inconsistent energy, and minor injury patterns.`,
    'HTML §5 bio paragraph');

  // Credentials bar
  html = r(html,
    'Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder',
    'Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | Decade Focused on Longevity | IIPA Member | IrisLab Founder | Health Data Lab Founder | Based in Lewes, East Sussex',
    'HTML §5 credentials');

  // ── 6. FOUNDER QUOTE ──
  // The quote has a garbled "your their own way forward" — fix it
  // The h4 contains: Longevity isn't about defying age — it's about building the physical capability to live your <span accent>their own way forward."</span>
  html = r(html,
    `Longevity isn${SQ}t about defying age ${EM} it${SQ}s about building the physical capability to live your `,
    `Longevity by Design is the programme I wish had existed when I started this work. It${SQ}s not education about longevity ${EM} it${SQ}s the system that builds your physical capability to actually live `,
    'HTML §6 quote first part');
  html = r(html,
    `>their own way forward.${RDQ}<`,
    `>it.${RDQ}<`,
    'HTML §6 quote accent span');

  // ── 7. TEAM SECTION ──
  html = r(html,
    'The People Who Walk Beside You.',
    'The People Behind the Programme.',
    'HTML §7 team heading');
  html = r(html,
    `Altituding is more than a service ${EM} each member of our team is here to listen, guide, and support you at your own pace.`,
    'Every programme is delivered by practitioners who combine clinical training with real-world longevity practice.',
    'HTML §7 team description');
  // Sofia Bennett role (HTML was reskinned in phase 3 to "Longevity practitioner supporting couples...")
  html = r(html,
    'Longevity practitioner supporting couples and individuals through communication, trust-building, and conflict resolution.',
    'Naturopathy and nutrition specialist. Designs the dietary and supplementation layers of each programme.',
    'HTML §7 Sofia role');
  // Marcus Lee — keep as-is (already correct per plan)
  // Leila Moreno role (HTML was reskinned in phase 3)
  html = r(html,
    'Naturopathy and holistic health practitioner supporting longevity through evidence-based, whole-system care.',
    'Health data analyst. Runs the longevity reports and tracks trajectory shifts across every programme cycle.',
    'HTML §7 Leila role');

  // ── 8. PHILOSOPHY / HOW WE HELP ──
  // H2 heading — replace the accent span text
  html = r(html,
    `Support grounded in experience, guided by clarity, and <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">built for lasting change</span>`,
    `The body is the starting point, not the whole story. Physical capability is the foundation ${EM} but health also touches how you think, how you recover, and <span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">what gives your life structure and purpose.</span>`,
    'HTML §8 philosophy heading');
  // Body paragraph — contains &nbsp; entities and a bold link
  html = r(html,
    `Our sessions create space for that change to happen. We take time to understand your needs, offer structure where it helps, and support your direction ${EM} not ours. Learn more about <a class="framer-text framer-styles-preset-1vjqxut" data-styles-preset="ODYHohWFP" href="#" target="_blank" rel="noopener"><strong class="framer-text">how&nbsp;we&nbsp;work</strong></a> and what to expect from the&nbsp;process.`,
    `The report showed me exactly where to focus. That${SQ}s what it does ${EM} cuts through noise and gives you the specific levers that matter most for you. No supplements-and-biohacking version. No &pound;15,000 battery of blood tests. The version that works for a parent with a full diary and twenty minutes between school runs.`,
    'HTML §8 philosophy body');

  // ── 9. CTA ──
  html = r(html,
    `Ready to find<br class="framer-text"><span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">your&nbsp;path?</span>`,
    `Ready to see where<br class="framer-text"><span style="--framer-text-color:var(--token-534ca2ef-c37b-4157-bbaa-6f2919ef42ae, rgb(127, 166, 155))" class="framer-text">you&nbsp;stand?</span>`,
    'HTML §9 CTA heading');
  // CTA paragraph (smart quotes)
  html = r(html,
    `If this resonates with you, maybe it${SQ}s time to take the first step. Real change isn${SQ}t about quick fixes ${EM} it${SQ}s about structured progress, one measurable step at a time.`,
    `The free longevity report takes five minutes. No sales call. No obligation. Just a clear, honest picture of where you are ${EM} and what you could change.`,
    'HTML §9 CTA paragraph (smart)');
  // CTA paragraph — trailing space variant
  html = r(html,
    `If this resonates with you, maybe it${SQ}s time to take the first step. Real change isn${SQ}t about quick fixes ${EM} it${SQ}s about structured progress, one measurable step at a time. `,
    `The free longevity report takes five minutes. No sales call. No obligation. Just a clear, honest picture of where you are ${EM} and what you could change. `,
    'HTML §9 CTA paragraph (trailing sp)');
  // CTA button
  html = r(html, '>Start your journey<', '>Get Your Free Report<', 'HTML §9 CTA button');

  // ── 10. SOCIAL PROOF — keep as-is ──

  // ── 11. BIG QUOTE ──
  html = r(html,
    `${LDQ}Every path is unique ${EM} the important thing is taking the next step, no matter how small.${RDQ}`,
    `${LDQ}It starts with the body. Everything else follows.${RDQ}`,
    'HTML §11 big quote');

  // ── 12. CLIENT STORIES ──
  html = r(html, 'Real people. Real change.', 'Real data. Real results.', 'HTML §12 stories label');
  // Story snippet (about/index.html ONLY — don't touch other pages)
  html = r(html,
    `When Daniel and Marisa first came in, they weren${SQ}t on the verge of breaking up ${EM} but they felt more like roommates than partners. They missed the warmth they used to share, but neither knew how to bridge the distance.`,
    `When James first ran his report at 55, his biological age came back at 63. Eight years ahead of the clock. Twelve weeks into the programme, his trajectory had already shifted ${EM} biological age down to 58, ageing rate from 1.14 to 0.91.`,
    'HTML §12 story snippet');
  // Story title
  html = r(html, '>Finding each other again.<', '>Turning back the clock.<', 'HTML §12 story title');

  // ── 13. FAQ ──
  // Q1 — keep question, update answer (appears 2× in HTML: collapsed+expanded)
  html = r(html,
    `This programme is for adults aged 40${EN}65 who want to stay physically capable for decades. You don${SQ}t need to be fit ${EM} you need to be ready to commit.`,
    `It${SQ}s designed for adults aged 40${EN}65 who want to stay physically capable for decades ${EM} not just disease-free. You don${SQ}t need to be fit. You need to be willing to follow a structured plan and measure progress.`,
    'HTML §13 FAQ A1');

  // Q2 question + answer
  html = r(html,
    'What can I expect from the first session?',
    'What happens after I get my free report?',
    'HTML §13 FAQ Q2');
  html = r(html,
    `The first session is a gentle starting point. You${SQ}ll talk with your practitioner about what brings you here, what you${SQ}re hoping for, and what feels comfortable for you right now.`,
    `Your report maps your biological age, ageing rate, and the specific areas where you have the most room to improve. From there, you can decide whether to start a programme ${EM} no pressure, no sales call.`,
    'HTML §13 FAQ A2');

  // Q3 question + answer
  html = r(html,
    'Do you offer both online and in-person sessions?',
    'Is this an online or in-person programme?',
    'HTML §13 FAQ Q3');
  html = r(html,
    'Yes. Whether you prefer meeting face-to-face or from the comfort of home, we offer flexible options to meet you where you are.',
    `Both. Core programme delivery is online ${EM} your report, plan, and check-ins happen remotely. In-person sessions are available in Lewes, East Sussex, and community group sessions are launching soon.`,
    'HTML §13 FAQ A3');

  // Q4 question + answer (HTML has different Q than the JS module)
  html = r(html,
    'How much time does this take each day?',
    'How much time does the programme take?',
    'HTML §13 FAQ Q4');
  html = r(html,
    `There${SQ}s no one-size-fits-all answer. Some people come weekly, others bi-weekly or monthly. You and your practitioner will decide what feels right based on your needs and pace.`,
    `The daily commitment is modest ${EM} typically 20${EN}40 minutes of targeted activity. The programme runs in 6, 12, or 24-week cycles depending on your plan. Progress is measured at set intervals, not guessed at.`,
    'HTML §13 FAQ A4');

  // Q5 question + answer
  html = r(html,
    'Is everything I share kept private?',
    'What data do you collect?',
    'HTML §13 FAQ Q5');
  html = r(html,
    'Yes. Your sessions are completely confidential, except in very rare cases related to safety. Your privacy is always a priority.',
    `Your longevity report uses self-reported health, activity, and lifestyle data ${EM} no blood tests, no wearables required. All data is processed securely and never shared. You own your results.`,
    'HTML §13 FAQ A5');

  // Q6 question + answer
  html = r(html,
    `What if I don${SQ}t know what to talk about?`,
    `What if I${SQ}m already fit and active?`,
    'HTML §13 FAQ Q6 question (smart)');
  // Straight-quote variant of Q6
  html = r(html,
    "What if I don't know what to talk about?",
    `What if I${SQ}m already fit and active?`,
    'HTML §13 FAQ Q6 question (straight)');
  // Q6 answer paragraph 1
  html = r(html,
    `That${SQ}s okay. You don${SQ}t need to have it all figured out. Sometimes just showing up is the most important first step ${EM} and your practitioner will guide you from there.`,
    `The report doesn${SQ}t care about your fitness identity ${EM} it measures biological markers. Many active people discover blind spots: poor recovery, high ageing rate despite exercise, or strength imbalances. The programme targets what the data reveals, not what you assume.`,
    'HTML §13 FAQ A6 para1');
  // Straight-quote variant of A6 para1
  html = r(html,
    "That's okay. You don't need to have it all figured out. Sometimes just showing up is the most important first step — and your practitioner will guide you from there.",
    `The report doesn${SQ}t care about your fitness identity ${EM} it measures biological markers. Many active people discover blind spots: poor recovery, high ageing rate despite exercise, or strength imbalances. The programme targets what the data reveals, not what you assume.`,
    'HTML §13 FAQ A6 para1 (straight)');
  // Q6 answer paragraph 2 — "Progress doesn't always feel like progress..."
  html = r(html,
    `Progress doesn${SQ}t always feel like progress. Sometimes it${SQ}s showing up. Sometimes it${SQ}s pausing. But each moment of awareness becomes part of the path forward ${EM} and you don${SQ}t have to walk it alone.`,
    '',  // Remove entirely
    'HTML §13 FAQ A6 para2 (smart)');
  html = r(html,
    "Progress doesn't always feel like progress. Sometimes it's showing up. Sometimes it's pausing. But each moment of awareness becomes part of the path forward — and you don't have to walk it alone.",
    '',  // Remove entirely
    'HTML §13 FAQ A6 para2 (straight)');
  // Clean up empty <p> tags left after removing paragraph 2
  html = rx(html,
    /<p class="framer-text framer-styles-preset-99grtk"><\/p>/g,
    '',
    'HTML §13 cleanup empty p');

  // FAQ sub-description (before accordion)
  html = r(html,
    'Not sure what to expect? These answers might help you feel more confident as you&nbsp;begin.',
    'Not sure what to expect? These answers might help you feel more confident as you&nbsp;begin.',
    'HTML §13 FAQ sub-desc (keep)');

  // Fallback text
  html = r(html,
    `Didn${SQ}t find your answer? Send us a message ${EM} we${SQ}ll&nbsp;respond with care and&nbsp;clarity.`,
    `Still have questions? Send us a message ${EM} we${SQ}ll&nbsp;respond with specifics, not&nbsp;platitudes.`,
    'HTML §13 FAQ fallback (smart)');
  // Straight-quote variant
  html = r(html,
    `Didn't find your answer? Send us a message ${EM} we'll&nbsp;respond with care and&nbsp;clarity.`,
    `Still have questions? Send us a message ${EM} we${SQ}ll&nbsp;respond with specifics, not&nbsp;platitudes.`,
    'HTML §13 FAQ fallback (straight)');

  // FAQ CTA button "About Altituding" → keep or update
  // (plan doesn't change this, so keep)

  return html;
}

// ============================================================
// FILE 2: bdvXAz87…mjs (About-only JS module)
// ============================================================
function updateAboutJs(js) {

  // ── 1. HERO ──
  js = r(js, '`Your Path,`', '`Matthew`', 'JS-about §1 hero accent');
  js = r(js, '`Our Purpose.`', `\`D${SQ}haemer.\``, 'JS-about §1 hero regular');

  // ── 2. DESCRIPTOR ──
  js = r(js,
    '`Find out who we are, what we stand for, and how we can support your journey.`',
    '`Naturopath. Engineer. Longevity practitioner. Father of four.`',
    'JS-about §2 descriptor');

  // ── 3. MISSION STATEMENT ──
  // JS uses smart quotes \u2019 and \u2014
  js = r(js,
    `\`At Altituding, we believe every journey is unique ${EM} and so is the support it deserves. Our role is to walk beside you, offering clarity, compassion, and practical guidance as you navigate life${SQ}s challenges.\``,
    `\`I${SQ}ve spent 25 years in holistic and preventative health. Before that, I trained as an engineer ${EM} which means I care about measurement, systems, and whether things actually work. For the last decade, my focus has narrowed to one question: what can we actually do, practically and consistently, to change how we age?\``,
    'JS-about §3 mission');

  // ── 4. ANIMATED TEXT ──
  // The text: property for the animated TextReveal component
  // Search for variants of the old text
  js = r(js,
    `\`We start by listening ${EM} really listening ${EM} to understand your needs and pace. From there, we shape a path that${SQ}s realistic, sustainable, and tailored to you. Every session is a safe space to explore, reflect, and grow without judgment.\``,
    `\`Holistic health can be evidence-based. Prevention beats reaction. Genetics are not destiny ${EM} less than 20% of how you age is determined by your genes. The rest is modifiable, and that${SQ}s where the opportunity lives.\``,
    'JS-about §4 animated text (smart)');
  // Straight-quote variant
  js = r(js,
    "`We start by listening \u2014 really listening \u2014 to understand your needs and pace. From there, we shape a path that's realistic, sustainable, and tailored to you. Every session is a safe space to explore, reflect, and grow without judgment.`",
    `\`Holistic health can be evidence-based. Prevention beats reaction. Genetics are not destiny ${EM} less than 20% of how you age is determined by your genes. The rest is modifiable, and that${SQ}s where the opportunity lives.\``,
    'JS-about §4 animated text (straight)');

  // ── 5. FOUNDER BIO ──
  // In JS, the bio structure uses "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member" as the bold text
  // Replace the bold credential text with the bio text
  js = rx(js,
    /`Altituding was founded by `[\s\S]*?`25 years in holistic health\. An engineering background that demands measurement and proof\. A decade focused specifically on longevity\.`/g,
    (match) => {
      // Replace the whole bio section keeping the JSX structure
      return match
        .replace(
          '`Altituding was founded by `',
          `\`I${SQ}m 50. I have four children under 12. I ran my own longevity report. \``
        )
        .replace(
          /`Qualified Naturopath \| Engineering Background \| 25\+ Years in Holistic Health \| IIPA Member`/,
          '`Biological age: 42.2. Ageing rate: 0.84`'
        )
        .replace(
          '`25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity.`',
          `\`${EM} meaning each year adds less than a year of biological wear. My strengths: high activity, good sleep, low stress, strong social connections. My flags: waist-to-height ratio just over the threshold, inconsistent energy, and minor injury patterns.\``
        );
    },
    'JS-about §5 bio paragraph');

  // Credentials bar (appears as a separate <p> element)
  js = r(js,
    '`Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member`',
    '`Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | Decade Focused on Longevity | IIPA Member | IrisLab Founder | Health Data Lab Founder | Based in Lewes, East Sussex`',
    'JS-about §5 credentials');

  // ── 5b. Meet heading variant ──
  // JS has "Meet Your Practitioner" instead of "Meet Our Founder"
  // Keep as-is per plan ("Meet Our Founder" → keep)
  // But the JS variant "Meet Your Practitioner" should also stay or align — plan says keep heading.

  // ── 6. FOUNDER QUOTE ──
  // JS has: Programme isn't about fixing people — it's about walking beside them as they discover their own way forward."
  js = r(js,
    `\`Programme isn${SQ}t about fixing people ${EM} it${SQ}s about walking beside them as they discover \``,
    `\`Longevity by Design is the programme I wish had existed when I started this work. It${SQ}s not education about longevity ${EM} it${SQ}s the system that builds your physical capability to actually live \``,
    'JS-about §6 quote body');
  js = r(js,
    `\`their own way forward.${RDQ}\``,
    `\`it.${RDQ}\``,
    'JS-about §6 quote accent');

  // ── 7. TEAM SECTION ──
  js = r(js,
    '`The People Who Walk Beside You.`',
    '`The People Behind the Programme.`',
    'JS-about §7 heading');
  js = r(js,
    `\`Altituding is more than a service ${EM} each member of our team is here to listen, guide, and support you at your own pace.\``,
    '`Every programme is delivered by practitioners who combine clinical training with real-world longevity practice.`',
    'JS-about §7 description (smart)');
  // Straight em dash variant
  js = r(js,
    '`Altituding is more than a service — each member of our team is here to listen, guide, and support you at your own pace.`',
    '`Every programme is delivered by practitioners who combine clinical training with real-world longevity practice.`',
    'JS-about §7 description (straight)');

  // Sofia Bennett — JS has ORIGINAL template text
  js = r(js,
    '`Relationship practitioner supporting couples and individuals through communication, trust-building, and conflict resolution.`',
    '`Naturopathy and nutrition specialist. Designs the dietary and supplementation layers of each programme.`',
    'JS-about §7 Sofia role');
  // Marcus Lee — JS has original text, plan says keep current HTML text (which was already updated)
  // But JS still has old text: "Wellness coach focused on creating sustainable lifestyle changes..."
  js = r(js,
    '`Wellness coach focused on creating sustainable lifestyle changes for better physical and mental health.`',
    '`Movement and mobility specialist focused on building durability and physical capability for the decades ahead.`',
    'JS-about §7 Marcus role');
  // Leila Moreno — JS has original text
  js = r(js,
    '`Mindfulness specialist guiding people to slow down, manage stress, and find clarity in daily life.`',
    '`Health data analyst. Runs the longevity reports and tracks trajectory shifts across every programme cycle.`',
    'JS-about §7 Leila role');

  // ── 8. PHILOSOPHY HEADING ──
  // JS has different accent text: "Longevity by Design — a measured, structured programme for your best decades ahead."
  js = r(js,
    `\`Support grounded in experience, guided by clarity, and \``,
    `\`The body is the starting point, not the whole story. Physical capability is the foundation ${EM} but health also touches how you think, how you recover, and \``,
    'JS-about §8 heading plain');
  js = r(js,
    `\`Longevity by Design ${EM} a measured, structured programme for your best decades ahead.\``,
    `\`what gives your life structure and purpose.\``,
    'JS-about §8 heading accent');

  // Philosophy body — "Our sessions create space..."
  // In JS, this is split into children array: text + link component + text
  js = r(js,
    `\`Our sessions create space for that change to happen. We take time to understand your needs, offer structure where it helps, and support your direction ${EM} not ours. Learn more about \``,
    `\`The report showed me exactly where to focus. That${SQ}s what it does ${EM} cuts through noise and gives you the specific levers that matter most for you. No supplements-and-biohacking version. No \u00a315,000 battery of blood tests. The version that works for a parent with a full diary and twenty minutes between school runs.\``,
    'JS-about §8 body first part');
  // Remove the "How It Works" link and trailing text by replacing them with empty string
  // The link component and " and what to expect from the\xA0process." follow
  // Note: \xA0 is literal 4-char escape in JS source files
  js = r(js,
    `\` and what to expect from the${XA0}process.\``,
    '``',
    'JS-about §8 body trailing');

  // ── 9. CTA ──
  js = r(js, '`Ready to find`', '`Ready to see where`', 'JS-about §9 CTA h2 line1');
  // The accent span part: "your\xA0path?" → "you\xA0stand?" (literal \xA0 in JS source)
  js = r(js, `\`your${XA0}path?\``, `\`you${XA0}stand?\``, 'JS-about §9 CTA accent');
  // Also update the data-framer-name attribute
  js = r(js, `Ready to find your${XA0}path?`, `Ready to see where you${XA0}stand?`, 'JS-about §9 CTA data-name');
  // Button text
  js = r(js, '`Start your journey`', '`Get Your Free Report`', 'JS-about §9 CTA button');

  // ── 11. BIG QUOTE ──
  // JS has original Brené Brown quote with smart quotes
  js = r(js,
    `\`${LDQ}What we don${SQ}t need in the midst of struggle is shame for being human.${RDQ}\``,
    `\`${LDQ}It starts with the body. Everything else follows.${RDQ}\``,
    'JS-about §11 big quote (Brené)');
  // Also try the current about page big quote if it was already updated in a previous phase
  js = r(js,
    `\`${LDQ}Every path is unique ${EM} the important thing is taking the next step, no matter how small.${RDQ}\``,
    `\`${LDQ}It starts with the body. Everything else follows.${RDQ}\``,
    'JS-about §11 big quote (path)');

  return js;
}

// ============================================================
// FILE 3: W5vJAOUL4…mjs (Shared FAQ component)
// ============================================================
function updateFaqJs(js) {

  // Q1 answer — default answer in prop definition (HTML string form)
  js = r(js,
    `<p>This programme is for adults aged 40${EN}65 who want to stay physically capable for decades. You don${SQ}t need to be fit ${EM} you need to be ready to commit.</p><p>Progress doesn${SQ}t always feel like progress. Sometimes it${SQ}s showing up. Sometimes it${SQ}s pausing. But each moment of awareness becomes part of the path forward ${EM} and you don${SQ}t have to walk it alone.</p>`,
    `<p>It${SQ}s designed for adults aged 40${EN}65 who want to stay physically capable for decades ${EM} not just disease-free. You don${SQ}t need to be fit. You need to be willing to follow a structured plan and measure progress.</p>`,
    'JS-FAQ Q1 default answer (HTML string)');

  // Q1 answer — in the FAQ accordion (single paragraph JSX)
  js = r(js,
    `\`This programme is for adults aged 40${EN}65 who want to stay physically capable for decades. You don${SQ}t need to be fit ${EM} you need to be ready to commit.\``,
    `\`It${SQ}s designed for adults aged 40${EN}65 who want to stay physically capable for decades ${EM} not just disease-free. You don${SQ}t need to be fit. You need to be willing to follow a structured plan and measure progress.\``,
    'JS-FAQ Q1 answer (accordion)');

  // Q1 answer — in the et() default function (two-paragraph JSX)
  // First paragraph of the default
  js = r(js,
    `children:\`This programme is for adults aged 40${EN}65 who want to stay physically capable for decades. You don${SQ}t need to be fit ${EM} you need to be ready to commit.\``,
    `children:\`It${SQ}s designed for adults aged 40${EN}65 who want to stay physically capable for decades ${EM} not just disease-free. You don${SQ}t need to be fit. You need to be willing to follow a structured plan and measure progress.\``,
    'JS-FAQ Q1 default et() first p');

  // Q2 question
  js = r(js,
    '`What can I expect from the first session?`',
    '`What happens after I get my free report?`',
    'JS-FAQ Q2 question');
  // Q2 answer
  js = r(js,
    `\`The first session is a gentle starting point. You${SQ}ll talk with your practitioner about what brings you here, what you${SQ}re hoping for, and what feels comfortable for you right now.\``,
    `\`Your report maps your biological age, ageing rate, and the specific areas where you have the most room to improve. From there, you can decide whether to start a programme ${EM} no pressure, no sales call.\``,
    'JS-FAQ Q2 answer');

  // Q3 question
  js = r(js,
    '`Do you offer both online and in-person sessions?`',
    '`Is this an online or in-person programme?`',
    'JS-FAQ Q3 question');
  // Q3 answer
  js = r(js,
    '`Yes. Whether you prefer meeting face-to-face or from the comfort of home, we offer flexible options to meet you where you are.`',
    `\`Both. Core programme delivery is online ${EM} your report, plan, and check-ins happen remotely. In-person sessions are available in Lewes, East Sussex, and community group sessions are launching soon.\``,
    'JS-FAQ Q3 answer');

  // Q4 question — JS has different text than HTML
  js = r(js,
    '`How often should I come to programme?`',
    '`How much time does the programme take?`',
    'JS-FAQ Q4 question');
  // Q4 answer
  js = r(js,
    `\`Minimum is 6 weeks ${EM} enough to establish baselines, build initial habits, and see early trajectory shifts. Trajectory is 12 weeks with weekly coaching, naturopathy support, and a second HDL report.\``,
    `\`The daily commitment is modest ${EM} typically 20${EN}40 minutes of targeted activity. The programme runs in 6, 12, or 24-week cycles depending on your plan. Progress is measured at set intervals, not guessed at.\``,
    'JS-FAQ Q4 answer');

  // Q5 question
  js = r(js,
    '`Is everything I share kept private?`',
    '`What data do you collect?`',
    'JS-FAQ Q5 question');
  // Q5 answer
  js = r(js,
    '`Yes. Your sessions are completely confidential, except in very rare cases related to safety. Your privacy is always a priority.`',
    `\`Your longevity report uses self-reported health, activity, and lifestyle data ${EM} no blood tests, no wearables required. All data is processed securely and never shared. You own your results.\``,
    'JS-FAQ Q5 answer');

  // Q6 question
  js = r(js,
    `\`What if I don${SQ}t know what to talk about?\``,
    `\`What if I${SQ}m already fit and active?\``,
    'JS-FAQ Q6 question');
  // Q6 answer paragraph 1
  js = r(js,
    `\`Most daily actions take 20${EN}40 minutes. The programme is designed around the 80/20 principle ${EM} minimum input for maximum physiological shift.\``,
    `\`The report doesn${SQ}t care about your fitness identity ${EM} it measures biological markers. Many active people discover blind spots: poor recovery, high ageing rate despite exercise, or strength imbalances. The programme targets what the data reveals, not what you assume.\``,
    'JS-FAQ Q6 answer para1');
  // Q6 answer paragraph 2 — "Progress doesn't always feel like progress..."
  js = r(js,
    `\`Progress doesn${SQ}t always feel like progress. Sometimes it${SQ}s showing up. Sometimes it${SQ}s pausing. But each moment of awareness becomes part of the path forward ${EM} and you don${SQ}t have to walk it alone.\``,
    `\`\``,  // Empty string — effectively removes the content
    'JS-FAQ Q6 answer para2');

  // Fallback text — uses SMART apostrophes (U+2019) and literal \xA0 in JS source
  js = r(js,
    `Didn${SQ}t find your answer? Send us a message ${EM} we${SQ}ll${XA0}respond with care and${XA0}clarity.`,
    `Still have questions? Send us a message ${EM} we${SQ}ll${XA0}respond with specifics, not${XA0}platitudes.`,
    'JS-FAQ fallback');

  return js;
}

// ============================================================
// FILE 4: EQBLxHpzcIdY…mjs (Shared module — minimal changes)
// ============================================================
function updateSharedJs(js) {

  // Only touch the "Our sessions create space" body text
  // It's in a children array: text + link + text
  js = r(js,
    `\`Our sessions create space for that change to happen. We take time to understand your needs, offer structure where it helps, and support your direction ${EM} not ours. Learn more about \``,
    `\`The report showed me exactly where to focus. That${SQ}s what it does ${EM} cuts through noise and gives you the specific levers that matter most for you. No supplements-and-biohacking version. No \u00a315,000 battery of blood tests. The version that works for a parent with a full diary and twenty minutes between school runs.\``,
    'JS-shared §8 body first part');

  // Trailing text after the link — literal \xA0 in JS source
  js = r(js,
    `\` and what to expect from the${XA0}process.\``,
    '``',
    'JS-shared §8 body trailing');

  return js;
}

// ============================================================
// MAIN
// ============================================================

const FILES = {
  aboutHtml: join(SITE_DIR, 'about', 'index.html'),
  aboutJs:   join(SITE_DIR, 'js', 'modules', 'bdvXAz87oqMegpMSrKBNMp2g-fJhJVPTDXKkF5AZ34s.BV5E64t8.mjs'),
  faqJs:     join(SITE_DIR, 'js', 'modules', 'W5vJAOUL4.CDSNGMc8.mjs'),
  sharedJs:  join(SITE_DIR, 'js', 'modules', 'EQBLxHpzcIdYzVNgHeiDYm-6iQe245bz6zZmkJ3PYIU.C174JQi-.mjs'),
};

console.log('=== About Page Reskin ===\n');

// 1. about/index.html
console.log('--- about/index.html ---');
let aboutHtml = readFileSync(FILES.aboutHtml, 'utf8');
const aboutHtmlOrig = aboutHtml;
aboutHtml = updateAboutHtml(aboutHtml);
if (aboutHtml !== aboutHtmlOrig) {
  writeFileSync(FILES.aboutHtml, aboutHtml);
  console.log('  → Written.\n');
} else {
  console.log('  → No changes.\n');
}

// 2. bdvXAz87…mjs
console.log('--- bdvXAz87…mjs (about-only) ---');
let aboutJs = readFileSync(FILES.aboutJs, 'utf8');
const aboutJsOrig = aboutJs;
aboutJs = updateAboutJs(aboutJs);
if (aboutJs !== aboutJsOrig) {
  writeFileSync(FILES.aboutJs, aboutJs);
  console.log('  → Written.\n');
} else {
  console.log('  → No changes.\n');
}

// 3. W5vJAOUL4…mjs (FAQ)
console.log('--- W5vJAOUL4…mjs (FAQ shared) ---');
let faqJs = readFileSync(FILES.faqJs, 'utf8');
const faqJsOrig = faqJs;
faqJs = updateFaqJs(faqJs);
if (faqJs !== faqJsOrig) {
  writeFileSync(FILES.faqJs, faqJs);
  console.log('  → Written.\n');
} else {
  console.log('  → No changes.\n');
}

// 4. EQBLxHpzcIdY…mjs (shared)
console.log('--- EQBLxHpzcIdY…mjs (shared) ---');
let sharedJs = readFileSync(FILES.sharedJs, 'utf8');
const sharedJsOrig = sharedJs;
sharedJs = updateSharedJs(sharedJs);
if (sharedJs !== sharedJsOrig) {
  writeFileSync(FILES.sharedJs, sharedJs);
  console.log('  → Written.\n');
} else {
  console.log('  → No changes.\n');
}

// ============================================================
// REPORT
// ============================================================
console.log('\n=== Replacement Report ===\n');
let okCount = 0, missCount = 0;
for (const { label, count, ok } of results) {
  const status = ok ? `✓ (${count})` : '✗ MISS';
  console.log(`  ${status}  ${label}`);
  if (ok) okCount += count; else missCount++;
}
console.log(`\n  Total: ${okCount} replacements, ${missCount} misses\n`);

if (missCount > 0) {
  console.log('⚠  Some replacements did not match. Check the text strings above.\n');
}
