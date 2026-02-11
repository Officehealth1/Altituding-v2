#!/usr/bin/env node
/**
 * reskin-modules.mjs
 * Replaces old ClearPath template text in Framer JS modules
 * with new Altituding content so React hydrates with correct text.
 *
 * Usage: node reskin-modules.mjs
 */

import { readdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';

const MODULES_DIR = join(import.meta.dirname, 'js/modules');

// Old text → New text mapping
// Order matters: longer/more specific strings first to avoid partial matches
const replacements = [
  // === HERO ===
  ["A Path That Shapes Your Future.", "Your body is ageing. Do you have a plan for that?"],

  // === MAIN INTRO / SUBTITLE ===
  ["We offer therapy and coaching to help you navigate life\\u2019s challenges with confidence and care. Together, we\\u2019ll build personal insight, emotional well-being, and the steps needed for lasting change \\u2014 at your own\\xA0pace.", "Longevity by Design is a measured, structured programme that builds the physical capability you\\u2019ll need for your best decades ahead \\u2014 with a personalised proof loop that shows it working."],
  ["We offer therapy and coaching to help you navigate life\u2019s challenges with confidence and care. Together, we\u2019ll build personal insight, emotional well-being, and the steps needed for lasting change \u2014 at your own\u00A0pace.", "Longevity by Design is a measured, structured programme that builds the physical capability you\u2019ll need for your best decades ahead \u2014 with a personalised proof loop that shows it working."],

  // === NAV LABELS ===
  ["The Journey", "The Reality"],
  ["The Way We Help", "The Method"],

  // === STATS SECTION ===
  ["If only finding balance were as\\xA0simple as flipping a\\xA0switch.", "The numbers most people don\\u2019t see."],
  ["If only finding balance were as\u00A0simple as flipping a\u00A0switch.", "The numbers most people don\u2019t see."],
  ["but there are clear steps forward.", "Here\u2019s the good news"],

  // === METHOD CARDS ===
  ["Meet & Reflect", "Measure"],
  ["Define Direction", "Build"],

  // Card descriptions (long strings first)
  ["Start with a short introductory call. We\\u2019ll talk through what brings you here and how we might support you \\u2014 no pressure, just space to begin. You can share as much or as little as you\\u2019re comfortable with, and we\\u2019ll listen without judgment.", "A personalised longevity report maps your current trajectory \\u2014 where you stand, where you\\u2019re heading, and the specific levers that matter most for you."],
  ["Start with a short introductory call. We\u2019ll talk through what brings you here and how we might support you \u2014 no pressure, just space to begin. You can share as much or as little as you\u2019re comfortable with, and we\u2019ll listen without judgment.", "A personalised longevity report maps your current trajectory \u2014 where you stand, where you\u2019re heading, and the specific levers that matter most for you."],

  ["Together, we\\u2019ll shape a path that fits your needs and pace. Whether it\\u2019s emotional clarity, burnout recovery, or navigating change \\u2014 we\\u2019ll find a focus that feels right. It\\u2019s not about rushing toward a fixed goal, but about identifying what truly matters to you.", "A structured, safety-first programme builds your physical capability in the right order: mobility first, then strength, then cardio capacity."],
  ["Together, we\u2019ll shape a path that fits your needs and pace. Whether it\u2019s emotional clarity, burnout recovery, or navigating change \u2014 we\u2019ll find a focus that feels right. It\u2019s not about rushing toward a fixed goal, but about identifying what truly matters to you.", "A structured, safety-first programme builds your physical capability in the right order: mobility first, then strength, then cardio capacity."],

  ["Ongoing one-on-one sessions, held online, offer a consistent space to explore, reflect, and move forward with support and intention. We\\u2019ll celebrate progress, address challenges, and keep your path aligned with your needs.", "Re-run your report at intervals. See the trajectory shift. Adjust. This isn\\u2019t motivation \\u2014 it\\u2019s a feedback loop that keeps you on course."],
  ["Ongoing one-on-one sessions, held online, offer a consistent space to explore, reflect, and move forward with support and intention. We\u2019ll celebrate progress, address challenges, and keep your path aligned with your needs.", "Re-run your report at intervals. See the trajectory shift. Adjust. This isn\u2019t motivation \u2014 it\u2019s a feedback loop that keeps you on course."],

  ["Every step is flexible \\u2014 we adapt to your needs, pace, and comfort level. Whether you\\u2019re here for a short chapter or a longer journey, we\\u2019ll walk it together.", "See the full method \\u2014 how we measure, build, and prove your trajectory is shifting."],
  ["Every step is flexible \u2014 we adapt to your needs, pace, and comfort level. Whether you\u2019re here for a short chapter or a longer journey, we\u2019ll walk it together.", "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."],

  // === EFFICIENCY / PHILOSOPHY ===
  ["Getting started doesn\\u2019t have to be complicated. Our process is simple, supportive, and designed to move at a\\xA0pace that feels right for you \\u2014 from the first hello to the progress you\\u2019ll see over time.", "You don\\u2019t need hours in the gym. You need the right inputs."],
  ["Getting started doesn\u2019t have to be complicated. Our process is simple, supportive, and designed to move at a\u00A0pace that feels right for you \u2014 from the first hello to the progress you\u2019ll see over time.", "You don\u2019t need hours in the gym. You need the right inputs."],

  // === HOW IT WORKS ===
  ["how\\xA0we\\xA0work", "How It Works"],
  ["how\u00A0we\u00A0work", "How It Works"],
  ["Every path is different. These are the ways we help people move forward with confidence.", "Longevity by Design works as a closed loop \\u2014 not a one-off plan. Five steps. One system. Proof at every stage."],

  // === SERVICE CARDS ===
  ["Individual Therapy", "Measure"],
  ["Life Coaching", "Build"],
  ["Mindfulness & Stress Support", "Prove"],
  ["Clarity Session / One-Time Consult", "A system, not a lecture"],

  // Service descriptions (long → short)
  ["Sometimes you need a safe, private space to talk openly and work through what\\u2019s on your mind. Our one-on-one therapy sessions focus on emotional clarity, deeper self-understanding, and healing. Whether you\\u2019re facing life transitions, relationship difficulties, or personal challenges, we\\u2019ll work together to explore patterns, process experiences, and strengthen your emotional well-being.", "Your personalised longevity report maps where you stand: estimated biological age, trajectory, and the specific levers that matter most."],
  ["Sometimes you need a safe, private space to talk openly and work through what\u2019s on your mind. Our one-on-one therapy sessions focus on emotional clarity, deeper self-understanding, and healing. Whether you\u2019re facing life transitions, relationship difficulties, or personal challenges, we\u2019ll work together to explore patterns, process experiences, and strengthen your emotional well-being.", "Your personalised longevity report maps where you stand: estimated biological age, trajectory, and the specific levers that matter most."],

  ["Life coaching is for those ready to create change and take action. Whether you want to build confidence, strengthen motivation, or find a stronger sense of direction, we work with you to set clear goals and break them into achievable steps. Coaching is future-focused \\u2014 it\\u2019s about moving forward, staying accountable, and unlocking your potential.", "A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout."],
  ["Life coaching is for those ready to create change and take action. Whether you want to build confidence, strengthen motivation, or find a stronger sense of direction, we work with you to set clear goals and break them into achievable steps. Coaching is future-focused \u2014 it\u2019s about moving forward, staying accountable, and unlocking your potential.", "A structured daily action plan built from tested templates. Mobility and control first, then strength, then cardio capacity. Safety-gated throughout."],

  ["Stress, anxiety, and overwhelm can leave you feeling disconnected from yourself and your life. Our mindfulness-based sessions are designed to help you slow down, breathe, and reconnect. You\\u2019ll learn practical techniques to build resilience, manage emotional triggers, and develop a calmer, more centered mind.", "Re-run your report at intervals. See what shifted. Adjust. This is the feedback loop that separates a programme from a wish."],
  ["Stress, anxiety, and overwhelm can leave you feeling disconnected from yourself and your life. Our mindfulness-based sessions are designed to help you slow down, breathe, and reconnect. You\u2019ll learn practical techniques to build resilience, manage emotional triggers, and develop a calmer, more centered mind.", "Re-run your report at intervals. See what shifted. Adjust. This is the feedback loop that separates a programme from a wish."],

  ["When you need direction fast, a Clarity Consult offers a focused space to step back and reassess. In these short-term, goal-driven sessions, we help you pinpoint what\\u2019s holding you back, clarify your priorities, and map a practical next step.", "See the full method \\u2014 how we measure, build, and prove your trajectory is shifting."],
  ["When you need direction fast, a Clarity Consult offers a focused space to step back and reassess. In these short-term, goal-driven sessions, we help you pinpoint what\u2019s holding you back, clarify your priorities, and map a practical next step.", "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."],

  ["Sessions are tailored to your pace and needs, blending evidence-based approaches with compassionate, practical support.", "Your personalised longevity report shows you where you stand \\u2014 and what would shift it most."],
  ["Through guided reflection, strategic planning, and ongoing support, we\\u2019ll help you create the momentum needed to reach the life you want.", "A structured daily action plan built from tested templates."],
  ["Through guided reflection, strategic planning, and ongoing support, we\u2019ll help you create the momentum needed to reach the life you want.", "A structured daily action plan built from tested templates."],
  ["We draw on proven practices like guided meditation, grounding exercises, and mindful reflection to help you find balance \\u2014 both in the moment and in your daily life. Ideal for anyone seeking more peace, presence, and emotional stability.", "Re-run your report at intervals. See what shifted."],
  ["We draw on proven practices like guided meditation, grounding exercises, and mindful reflection to help you find balance \u2014 both in the moment and in your daily life. Ideal for anyone seeking more peace, presence, and emotional stability.", "Re-run your report at intervals. See what shifted."],
  ["Perfect for making a big decision, resetting your goals, or addressing a specific challenge without committing to long-term therapy. You\\u2019ll leave with new insight, a clearer mind, and an actionable plan to move forward.", "See the full method \\u2014 how we measure, build, and prove your trajectory is shifting."],
  ["Perfect for making a big decision, resetting your goals, or addressing a specific challenge without committing to long-term therapy. You\u2019ll leave with new insight, a clearer mind, and an actionable plan to move forward.", "See the full method \u2014 how we measure, build, and prove your trajectory is shifting."],

  ["Explore our therapy and coaching options tailored to your goals, pace, and needs.", "Any level. The programme adapts to your starting point."],

  // === SERVICES PAGE LABEL ===
  ["services", "programmes"],

  // === CTA BUTTONS ===
  ["Book a session ", "Get Your Free Longevity Report \u2192"],
  ["book a session", "Get Your Free Longevity Report \u2192"],
  ["Book a Session", "Get Your Free Longevity Report \u2192"],
  ["Reach Out", "Get Your Free Longevity Report \u2192"],

  // === ABOUT / FOUNDER ===
  ["\\u2014 Anna Keller, Therapist & Founder of ClearPath", "Matthew D\\u2019haemer \\u2014 Naturopath, Engineer, Longevity Practitioner. 25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],
  ["\u2014 Anna Keller, Therapist & Founder of ClearPath", "Matthew D\u2019haemer \u2014 Naturopath, Engineer, Longevity Practitioner. 25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity."],
  ["\\u2014 Anna Keller", "Matthew D\\u2019haemer"],
  ["\u2014 Anna Keller", "Matthew D\u2019haemer"],
  ["Anna Keller, a\\xA0therapist with over 15 years of experience", "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member"],
  ["Anna Keller, a\u00A0therapist with over 15 years of experience", "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member"],
  ["Anna started ClearPath to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and\\xA0care.", "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member"],
  ["Anna started ClearPath to create a welcoming, non-judgmental space where people could slow down, reflect, and find their next direction with confidence and\u00A0care.", "Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member"],
  [" Our Founder", " About Matthew"],

  // === STORIES ===
  ["Real people. Real change.", "Coming Soon"],
  ["Real people.", "Coming Soon"],
  ["Every journey is different \\u2014 and every story matters. These are the voices of people who faced challenges, took the next step, and found their way forward.", "Weekly open sessions in Lewes"],
  ["Every journey is different \u2014 and every story matters. These are the voices of people who faced challenges, took the next step, and found their way forward.", "Weekly open sessions in Lewes"],
  ["Read real client journeys \\u2014 challenges faced, steps taken, and lives transformed.", "Mobility, strength, longevity fitness. All levels. Coming soon to Lewes, East Sussex."],
  ["Read real client journeys \u2014 challenges faced, steps taken, and lives transformed.", "Mobility, strength, longevity fitness. All levels. Coming soon to Lewes, East Sussex."],

  // === JOURNAL ===
  ["We share reflections, tools, and gentle prompts to support personal growth \\u2014 one step at a\\xA0time.", "Insights for Longevity, Capability, and Progress."],
  ["We share reflections, tools, and gentle prompts to support personal growth \u2014 one step at a\u00A0time.", "Insights for Longevity, Capability, and Progress."],
  ["Articles, tools, and insights to help you find clarity, balance, and direction.", "Research, methods, and practical tools for building physical capability that lasts."],

  // === NUMBERS ===
  ["Behind every number is a story of progress. These milestones capture the work, dedication, and care we bring to each step of the journey.", "Built on 25 years of practice, refined by engineering thinking, proven by data."],

  // === FAQ ===
  ["Not sure what to expect? These answers might help you feel more confident as you\\xA0begin.", "Everything you need to know about how the programme works, what\\u2019s included, and whether it\\u2019s right for you."],
  ["Not sure what to expect? These answers might help you feel more confident as you\u00A0begin.", "Everything you need to know about how the programme works, what\u2019s included, and whether it\u2019s right for you."],
  ["How do I know if therapy is right for me?", "How do I know if this programme is right for me?"],
  ["Therapy isn\\u2019t just for crises. It\\u2019s for anyone curious about growth, clarity, or navigating life\\u2019s changes with more support and self-awareness.", "This programme is for adults aged 40\\u201365 who want to stay physically capable for decades. You don\\u2019t need to be fit \\u2014 you need to be ready to commit."],
  ["Therapy isn\u2019t just for crises. It\u2019s for anyone curious about growth, clarity, or navigating life\u2019s changes with more support and self-awareness.", "This programme is for adults aged 40\u201365 who want to stay physically capable for decades. You don\u2019t need to be fit \u2014 you need to be ready to commit."],
  ["The first session is a gentle starting point. You\\u2019ll talk with your therapist about what brings you here, what you\\u2019re hoping for, and what feels comfortable for you right now.", "The first session is a gentle starting point. You\\u2019ll talk with your practitioner about what brings you here, what you\\u2019re hoping for, and what feels comfortable for you right now."],
  ["The first session is a gentle starting point. You\u2019ll talk with your therapist about what brings you here, what you\u2019re hoping for, and what feels comfortable for you right now.", "The first session is a gentle starting point. You\u2019ll talk with your practitioner about what brings you here, what you\u2019re hoping for, and what feels comfortable for you right now."],
  ["That\\u2019s okay. You don\\u2019t need to have it all figured out. Sometimes just showing up is the most important first step \\u2014 and your therapist will guide you from there.", "Most daily actions take 20\\u201340 minutes. The programme is designed around the 80/20 principle \\u2014 minimum input for maximum physiological shift."],
  ["That\u2019s okay. You don\u2019t need to have it all figured out. Sometimes just showing up is the most important first step \u2014 and your therapist will guide you from there.", "Most daily actions take 20\u201340 minutes. The programme is designed around the 80/20 principle \u2014 minimum input for maximum physiological shift."],
  ["There\\u2019s no one-size-fits-all answer. Some people come weekly, others bi-weekly or monthly. You and your therapist will decide what feels right based on your needs and pace.", "Minimum is 6 weeks \\u2014 enough to establish baselines, build initial habits, and see early trajectory shifts. Trajectory is 12 weeks with weekly coaching, naturopathy support, and a second HDL report."],
  ["There\u2019s no one-size-fits-all answer. Some people come weekly, others bi-weekly or monthly. You and your therapist will decide what feels right based on your needs and pace.", "Minimum is 6 weeks \u2014 enough to establish baselines, build initial habits, and see early trajectory shifts. Trajectory is 12 weeks with weekly coaching, naturopathy support, and a second HDL report."],

  // === CONTACT ===
  ["Whether you\\u2019re starting fresh, returning for ongoing support, or simply exploring your options \\u2014 we\\u2019re here to meet you where you are. Use the form to book a session that feels right for you.", "Start with your free longevity report, or apply for a programme. We\\u2019ll respond within 24 hours."],
  ["Whether you\u2019re starting fresh, returning for ongoing support, or simply exploring your options \u2014 we\u2019re here to meet you where you are. Use the form to book a session that feels right for you.", "Start with your free longevity report, or apply for a programme. We\u2019ll respond within 24 hours."],

  // === FOOTER ===
  ["walking the path together.", "Build the foundation. Gain the altitude."],
  ["built for lasting\\xA0change", "Longevity by Design \\u2014 a measured, structured programme for your best decades ahead."],
  ["built for lasting\u00A0change", "Longevity by Design \u2014 a measured, structured programme for your best decades ahead."],
  ["built for lasting change", "Longevity by Design \u2014 a measured, structured programme for your best decades ahead."],
  ["hello@clearpath.com", "hello@altituding.com"],
  ["support@clearpath.com", "hello@altituding.com"],

  // === GENERIC BRAND ===
  ["ClearPath", "Altituding"],
  ["clearpath", "altituding"],
  ["clear\\u2014path", "Altituding"],
  ["clear\u2014path", "Altituding"],
  ["Anna Keller", "Matthew D\u2019haemer"],
  ["Anna Keller", "Matthew D\\u2019haemer"],

  // === GENERIC WORD SWAPS (careful — only in content strings) ===
  // These are applied last as they're shorter patterns
  ["therapist", "practitioner"],
  ["Therapist", "Practitioner"],
  ["therapy", "programme"],
  ["Therapy", "Programme"],
];

async function main() {
  const files = await readdir(MODULES_DIR);
  const mjsFiles = files.filter(f => f.endsWith('.mjs'));

  let totalChanges = 0;
  let changedFiles = 0;

  for (const file of mjsFiles) {
    const filePath = join(MODULES_DIR, file);
    let content = await readFile(filePath, 'utf-8');
    const original = content;
    let fileChanges = 0;

    for (const [oldText, newText] of replacements) {
      if (content.includes(oldText)) {
        // Use split/join for safe global replacement (no regex escaping needed)
        content = content.split(oldText).join(newText);
        fileChanges++;
      }
    }

    if (content !== original) {
      await writeFile(filePath, content, 'utf-8');
      changedFiles++;
      totalChanges += fileChanges;
      console.log(`  ✓ ${file} — ${fileChanges} replacements`);
    }
  }

  console.log(`\nDone: ${totalChanges} replacements across ${changedFiles} files.`);
}

main().catch(console.error);
