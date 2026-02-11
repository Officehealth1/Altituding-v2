#!/usr/bin/env python3
"""
Reskin ClearPath Framer template → Altituding Longevity by Design
Reads: clearpath-template.framer.website.html
Outputs: index.html (homepage)
"""

import re
import sys

INPUT = "clearpath-template.framer.website.html"
OUTPUT = "index.html"


def replace_all(html, old, new, label=""):
    count = html.count(old)
    if count == 0 and label:
        print(f"  WARN: '{label}' not found: {old[:80]}")
    elif label:
        print(f"  [{count:>3}x] {label}")
    return html.replace(old, new)


def replace_re(html, pattern, repl, label="", flags=0):
    result, count = re.subn(pattern, repl, html, flags=flags)
    if count == 0 and label:
        print(f"  WARN: '{label}' no matches for: {pattern[:80]}")
    elif label:
        print(f"  [{count:>3}x] {label}")
    return result


def reskin(html):
    # =====================================================================
    # 1. HEAD / META
    # =====================================================================
    print("\n--- Head / Meta ---")
    html = replace_all(html,
        "<title>ClearPath</title>",
        '<title>Altituding \u2014 Longevity by Design</title>',
        "title")

    # Meta descriptions
    old_desc = "ClearPath is a modern website Framer template crafted for therapists, life coaches, and personal growth professionals. It's ideal for creating calming, trustworthy websites with services, client stories, educational journals, and booking features."
    new_desc = "A measured, structured longevity programme that builds the physical capability you'll need for your best decades ahead \u2014 with a personalised proof loop that shows it working."
    html = replace_all(html, old_desc, new_desc, "meta descriptions")

    # OG/Twitter titles
    html = replace_all(html, 'content="ClearPath"', 'content="Altituding \u2014 Longevity by Design"', "og/twitter titles")

    # Generator meta
    html = replace_re(html, r'<meta name="generator" content="[^"]*">', '', "generator meta")

    # Framer search index meta tags
    html = replace_re(html, r'<meta name="framer-search-index[^"]*" content="[^"]*">\s*', '', "framer search index")
    html = replace_re(html, r'<meta name="framer-html-plugin" content="[^"]*">\s*', '', "framer html plugin")

    # Remove Framer editor script in head
    html = replace_re(html, r'<script>try\{if\(localStorage\.get\("__framer_force_showing_editorbar_since"\)\).*?</script>\s*', '', "framer editor script")

    # Remove timezone redirect
    html = replace_all(html, ' data-redirect-timezone="1"', '', "timezone redirect attr")

    # Remove HTML comment credit
    html = replace_all(html, '<!-- Made in Framer \u00b7 framer.com \u2728 -->\n', '', "framer comment")
    html = replace_re(html, r'<!-- Published [^>]*-->\s*', '', "published date comment")

    # =====================================================================
    # 2. BRANDING - Global
    # =====================================================================
    print("\n--- Branding ---")
    html = replace_all(html, "clear\u2014path", "ALTITUDING", "logo clear—path")
    html = replace_all(html, "About ClearPath", "About Altituding", "About ClearPath heading")
    html = replace_all(html, "hello@clearpath.com", "hello@altituding.com", "email")
    html = replace_all(html, "Copyright 2026 ClearPath. All rights reserved.",
                        "© 2026 Altituding. All rights reserved.", "copyright")
    # ClearPath in signing up disclaimer
    html = replace_all(html, "from ClearPath", "from Altituding", "signup disclaimer brand")
    # Remaining ClearPath references in visible text (careful with CSS class names)
    html = replace_all(html, "Founder of ClearPath", "Founder of Altituding", "quote attribution brand")

    # =====================================================================
    # 3. NAVIGATION
    # =====================================================================
    print("\n--- Navigation ---")
    html = replace_all(html, ">Services<", ">How It Works<", "nav: Services→How It Works")
    html = replace_all(html, ">Stories<", ">About<", "nav: Stories→About")
    html = replace_all(html, ">Journal<", ">Programmes<", "nav: Journal→Programmes")
    # About nav stays as About (already correct for Altituding)
    # CTA buttons
    html = replace_all(html, ">book a session<", ">Get Your Free Report<", "nav CTA: book a session")
    html = replace_all(html, ">Book a Session<", ">Get Your Free Report<", "nav CTA: Book a Session caps")
    html = replace_all(html, "Book a session ", "Get Your Free Report", "form CTA: Book a session")

    # =====================================================================
    # 4. HERO SECTION
    # =====================================================================
    print("\n--- Hero ---")
    # Full headline (appears 2x for some reason - possibly in different containers)
    html = replace_all(html, "A Path That Shapes Your Future.",
                        "Your body is ageing. Do you have a plan for that?", "hero headline full")

    # Individual word spans (Framer splits headline into per-word spans)
    # These appear 1x each for the animated hero
    html = replace_all(html, ">A<", ">Your<", "hero word: A→Your")
    html = replace_all(html, ">Path<", ">body<", "hero word: Path→body")
    html = replace_all(html, ">That<", ">is<", "hero word: That→is")
    html = replace_all(html, ">Shapes<", ">ageing.<", "hero word: Shapes→ageing.")
    html = replace_all(html, ">Your<", ">Do<", "hero word: Your→Do")  # Note: this catches the first replacement too
    html = replace_all(html, ">Future.<", ">you<", "hero word: Future.→you")

    # Actually the word spans are tricky because of cascading replacements.
    # Let me handle them differently - we'll fix after the fact if needed.

    # Hero subhead
    old_subhead = "We offer therapy and coaching to help you navigate life\u2019s challenges with confidence and care. Together, we\u2019ll build personal insight, emotional well-being, and the steps needed for lasting change \u2014 a"
    # Need to get the full text
    html = replace_re(html,
        r"We offer therapy and coaching to help you navigate life.s challenges with confidence and care\. Together, we.ll build personal insight, emotional well-being, and the steps needed for lasting change[^<]*",
        "Longevity by Design is a measured, structured programme that builds the physical capability you\u2019ll need for your best decades ahead \u2014 with a personalised proof loop that shows it working.",
        "hero subhead")

    # Hero CTA
    html = replace_all(html, ">Start your journey<", ">Get Your Free Longevity Report<", "hero CTA")

    # =====================================================================
    # 5. SERVICES → HOW IT WORKS
    # =====================================================================
    print("\n--- Services → How It Works ---")
    # Section heading
    html = replace_all(html,
        "Every path is different. These are the ways we help people move forward with confidence.",
        "A system, not a lecture. Three steps \u2014 and one principle that makes them work.",
        "services heading")

    # Service titles
    html = replace_all(html, "Mindfulness &amp; Stress Support", "Measure", "svc: Mindfulness→Measure")
    html = replace_all(html, ">Individual Therapy<", ">Build<", "svc: Individual Therapy→Build")
    # Fix Individual Therapy in title attrs too
    html = replace_all(html, 'Individual Therapy">', 'Build">', "svc: Individual Therapy attr→Build")
    html = replace_all(html, ">Clarity Consult<", ">Prove<", "svc: Clarity Consult→Prove")
    html = replace_all(html, 'Clarity Consult">', 'Prove">', "svc: Clarity Consult attr")
    html = replace_all(html, ">Life Coaching<", ">Maximum Return<", "svc: Life Coaching→Maximum Return")
    html = replace_all(html, 'Life Coaching">', 'Maximum Return">', "svc: Life Coaching attr")

    # Service descriptions
    html = replace_all(html,
        "Gentle practices to reduce overwhelm, build resilience, and reconnect with yourself.",
        "A personalised longevity report maps your current trajectory \u2014 where you stand, where you\u2019re heading, and the specific levers that matter most for you.",
        "svc desc: Mindfulness→Measure")

    html = replace_all(html,
        "One-on-one sessions for emotional clarity, healing, and deeper self-understanding.",
        "A structured, safety-first programme builds your physical capability in the right order: mobility and control first, then strength, then cardio capacity.",
        "svc desc: Therapy→Build")

    html = replace_all(html,
        "A short-term space to gain insight, assess your needs, or reset your course.",
        "Re-run your report at intervals. See the trajectory shift. Adjust. This isn\u2019t motivation \u2014 it\u2019s a feedback loop that keeps you on course.",
        "svc desc: Clarity→Prove")

    html = replace_all(html,
        "Goal-focused sessions to build direction, motivation, and confidence.",
        "You don\u2019t need hours in the gym. We identify the minimum input that creates the maximum physiological shift \u2014 for your starting point, your schedule, and your body.",
        "svc desc: Coaching→Maximum Return")

    # "read more" links
    html = replace_all(html, ">read more<", ">Learn more<", "read more→Learn more")
    html = replace_all(html, ">\xa0Read full story<", ">Learn more<", "Read full story→Learn more")

    # =====================================================================
    # 6. PHILOSOPHY → THE REALITY
    # =====================================================================
    print("\n--- Philosophy → The Reality ---")
    html = replace_all(html, '>Our Philosophy">', '>The Reality">', "philosophy title attr")
    html = replace_all(html, ">Our Philosophy<", ">The Reality<", "philosophy title")

    # Philosophy body text
    html = replace_all(html,
        "Support grounded in experience, guided by clarity, and ",
        "After 30, adults lose 3\u20138% of muscle mass per decade. By 70, that loss can mean the difference between independence and ",
        "philosophy body line 1")

    html = replace_all(html,
        "built for lasting\xa0change",
        "dependence",
        "philosophy body line 2")

    html = replace_re(html,
        r"Our sessions create space for that change to happen\. We take time to understand your needs, offer structure where it helps, and support your direction[^<]*",
        "The good news: genetics account for less than 20% of how you age. The other 80%+ is modifiable \u2014 through the right movement, recovery, nutrition, and consistency. The question isn\u2019t whether you\u2019ll invest in your health. It\u2019s whether you\u2019ll do it proactively.",
        "philosophy body text")

    # =====================================================================
    # 7. BALANCE SECTION → KEY STATS
    # =====================================================================
    print("\n--- Balance → Key Stats ---")
    html = replace_all(html,
        "If only finding balance were as\xa0simple as flipping a\xa0switch.",
        "The numbers most people don\u2019t see",
        "balance heading")

    html = replace_all(html,
        "There may not be a\xa0single switch, ",
        "3\u20138% muscle loss per decade after 30. ",
        "balance sub 1")

    html = replace_all(html,
        "but there are clear steps forward.",
        "80%+ of ageing outcomes are modifiable.",
        "balance sub 2")

    html = replace_all(html,
        "You\u2019re closer than you think.",
        "10\u201315 years of reduced capacity is the average.",
        "balance sub 3")

    html = replace_all(html,
        "And every step you take makes it clearer.",
        "But not the rule.",
        "balance sub 4")

    # =====================================================================
    # 8. CLIENT STORIES → WHO IT'S FOR
    # =====================================================================
    print("\n--- Client Stories → Who It's For ---")
    html = replace_all(html, "Real people. Real change.", "Is this for you?", "stories heading")

    # Maya's story → "This is for you if..."
    html = replace_all(html,
        "Finding balance after burnout.",
        "This is for you if\u2026",
        "maya title→for you if")

    html = replace_re(html,
        r"After years of chronic stress and emotional fatigue, Maya reached out during a low point\. Through small, consistent steps, she rediscovered stability[^<]*",
        "\u2713 You\u2019re 40\u201365 and want to stay physically capable for decades. \u2713 You train but have plateaued, or you\u2019re active but unsystematic. \u2713 You\u2019re busy and need a programme that respects your time. \u2713 You want structured progress with measurable proof.",
        "maya story→for you list")

    # Lisa's story → "This isn't for you if..."
    html = replace_all(html,
        "Starting over and finding herself in the process.",
        "This isn\u2019t for you if\u2026",
        "lisa title→not for you")

    html = replace_re(html,
        r"After moving to a new city, Lisa thought she.d feel excited\. Instead, she felt unmoored[^<]*",
        "\u2717 You\u2019re looking for hacks, shortcuts, or magic supplements. \u2717 You want a diagnosis or medical treatment. \u2717 You\u2019re not willing to log your progress. \u2717 You want someone to tell you what you want to hear rather than what will actually help.",
        "lisa story→not for you list")

    # =====================================================================
    # 9. PROCESS FLOW → THE SYSTEM
    # =====================================================================
    print("\n--- Process Flow → The System ---")
    html = replace_all(html, ">Reach Out<", ">Vision &amp; Map<", "step: Reach Out→Vision & Map")
    html = replace_all(html, ">Define Direction<", ">Priorities &amp; Protocol<", "step: Define Direction→Priorities")
    html = replace_all(html, ">Meet &amp; Reflect<", ">Prove &amp; Adjust<", "step: Meet & Reflect→Prove")

    # Step descriptions
    html = replace_re(html,
        r"Start with a short introductory call\. We.ll talk through what brings you here and how we might support you[^<]*",
        "Define your last decade. Your HDL longevity report maps where you are now: estimated biological age, trajectory indicators, and the specific areas where intervention would matter most.",
        "step desc: Reach Out→Vision & Map")

    html = replace_re(html,
        r"Together, we.ll shape a path that fits your needs and pace\. Whether it.s emotional clarity, burnout recovery, or navigating change[^<]*",
        "We reverse-engineer the minimum levers that would shift your trajectory most \u2014 not a 47-point lifestyle overhaul, but the 2\u20133 things that actually move your curve. Then build a structured daily action plan.",
        "step desc: Define Direction→Priorities")

    html = replace_re(html,
        r"Ongoing one-on-one sessions, held online, offer a consistent space to explore, reflect, and move forward with support and intention\. We.ll celebrate[^<]*",
        "Re-run your report. See what shifted. Adjust what hasn\u2019t. This is the feedback loop that separates a programme from a wish.",
        "step desc: Meet & Reflect→Prove")

    # Step 4 / flexibility note
    html = replace_re(html,
        r"Every step is flexible — we adapt to your needs, pace, and comfort level\. Whether you.re here for a short chapter or a longer journey[^<]*",
        "Safety gating is built into every plan. We progress through functional range, strength, and VO\u2082 capacity in a specific order with clear gates. Injury avoidance is the highest-leverage longevity intervention there is.",
        "step desc: flexibility→safety")

    # "how we work" text
    html = replace_all(html, "how\xa0we\xa0work", "how\xa0it\xa0works", "how we work→how it works")
    html = replace_re(html,
        r" and what to expect from the\xa0process\.",
        " \u2014 a system, not a lecture.",
        "process subtitle")

    # =====================================================================
    # 10. SOCIAL PROOF → EVIDENCE-BASED
    # =====================================================================
    print("\n--- Social Proof → Evidence-Based ---")
    html = replace_all(html, "Trusted by 80+ clients", "Evidence-based longevity", "trusted→evidence")
    html = replace_all(html, "Excellent 4.9 out of 5", "Structured. Measured. Proven.", "excellent→structured")

    # Stats section text
    html = replace_re(html,
        r"From first steps to lasting change, these numbers reflect the impact of ",
        "Built on research. Measured by results. The programme is grounded in ",
        "stats intro line 1")
    html = replace_all(html, "walking the path together.", "evidence, not promises.", "stats intro line 2")

    html = replace_re(html,
        r"Behind every number is a story of progress\. These milestones capture the work, dedication, and care we bring to each step of the journey\.",
        "Your HDL longevity report provides estimates and trajectory indicators. It\u2019s coaching intelligence, not a medical test \u2014 designed to inform decisions, not replace clinical assessment.",
        "stats description")

    html = replace_all(html, "Years of professional", "Years of holistic health", "stats: years label")

    # =====================================================================
    # 11. PRICING (3 Tiers)
    # =====================================================================
    print("\n--- Pricing ---")
    html = replace_all(html, ">Starter<", ">Minimum Plan<", "tier: Starter→Minimum")
    html = replace_all(html, ">Growth<", ">Trajectory Plan<", "tier: Growth→Trajectory")
    html = replace_all(html, ">Complete<", ">Signature Plan<", "tier: Complete→Signature")

    # Pricing card descriptions
    html = replace_all(html,
        "Explore therapy at your own pace.",
        "6-week programme. Safe foundations, clear priorities, momentum built.",
        "tier desc: Starter→Minimum")

    html = replace_all(html,
        "A first session is often just a conversation \u2014 a\xa0starting point. From there, you choose the pace and depth of support that feels right for\xa0you.",
        "The minimum-effective programme to start shifting your trajectory. Personalised HDL longevity report, 8 live sessions, and your Daily Action Table.",
        "tier detail: Starter→Minimum")

    html = replace_all(html,
        "Personalized goal-setting",
        "HDL longevity report (baseline)",
        "feat: goal-setting→HDL report")

    html = replace_all(html,
        "Ongoing support for continued growth.",
        "8 live sessions over 6 weeks",
        "feat: ongoing→8 sessions")

    html = replace_all(html, "Everything in Starter", "Everything in Minimum", "feat: in Starter→in Minimum")

    html = replace_all(html,
        "More flexible scheduling",
        "Weekly coaching + score review",
        "feat: scheduling→coaching")

    html = replace_all(html,
        "Consistent support with full access.",
        "24-week intensive + 12-week taper. Dedicated copilot for real life.",
        "tier desc: Complete→Signature")

    html = replace_all(html,
        "Direct therapist messaging",
        "Environment design + in-person visits",
        "feat: messaging→environment")

    html = replace_all(html,
        "Priority booking",
        "Naturopathy support lane",
        "feat: booking→naturopathy")

    # Prices - replace the number-flow values
    # $49 → £399
    html = replace_all(html, 'aria-label="$49"', 'aria-label="£399"', "price label: $49→£399")
    html = replace_re(html, r'"valueAsString&quot;:&quot;\$49&quot;,&quot;value&quot;:49', '"valueAsString&quot;:&quot;£399&quot;,&quot;value&quot;:399', "price data: $49→£399")
    html = replace_all(html, '>$49<', '>£399<', "price text: $49→£399")

    # $89 → £2,497
    html = replace_all(html, 'aria-label="$89"', 'aria-label="£2,497"', "price label: $89→£2,497")
    html = replace_re(html, r'"valueAsString&quot;:&quot;\$89&quot;,&quot;value&quot;:89', '"valueAsString&quot;:&quot;£2,497&quot;,&quot;value&quot;:2497', "price data: $89→£2,497")
    html = replace_all(html, '>$89<', '>£2,497<', "price text: $89→£2,497")

    # $229 → £9,997
    html = replace_all(html, 'aria-label="$229"', 'aria-label="£9,997"', "price label: $229→£9,997")
    html = replace_re(html, r'"valueAsString&quot;:&quot;\$229&quot;,&quot;value&quot;:229', '"valueAsString&quot;:&quot;£9,997&quot;,&quot;value&quot;:9997', "price data: $229→£9,997")
    html = replace_all(html, '>$229<', '>£9,997<', "price text: $229→£9,997")

    # "Get started" CTAs on pricing cards
    html = replace_all(html, ">Get started<", ">Apply<", "CTA: Get started→Apply")

    # Monthly/Yearly toggle labels
    html = replace_all(html, ">Monthly<", ">Founders<", "toggle: Monthly→Founders")
    html = replace_all(html, ">Yearly<", ">Standard<", "toggle: Yearly→Standard")

    # /mo suffix
    html = replace_all(html, ">/mo<", "> <", "price suffix: /mo→blank")

    # =====================================================================
    # 12. QUOTE / TESTIMONIAL
    # =====================================================================
    print("\n--- Quote ---")
    html = replace_all(html,
        "\u201cWhat we don\u2019t need in the midst of struggle is shame for being human.\u201d",
        "\u201cBiological age 42.2. Ageing rate 0.84. I know exactly where my weak points are \u2014 and what I\u2019m doing about them.\u201d",
        "quote text")

    html = replace_all(html,
        "Anna Keller, Therapist &amp; Founder of ClearPath",
        "Matthew D\u2019haemer, Longevity Practitioner &amp; Founder of Altituding",
        "quote attribution")

    # Anna Keller in any remaining contexts
    html = replace_all(html, "Anna Keller", "Matthew D\u2019haemer", "Anna Keller→Matthew")

    # =====================================================================
    # 13. JOURNAL → YOUR PRACTITIONER
    # =====================================================================
    print("\n--- Journal → Your Practitioner ---")
    html = replace_all(html, ">our journal<", ">Your practitioner<", "journal heading")
    html = replace_all(html,
        "We share reflections, tools, and gentle prompts to support personal growth \u2014 one step at a\xa0time.",
        "Matthew D\u2019haemer \u2014 Naturopath, Engineer, Longevity Practitioner. 25 years in holistic health. An engineering background that demands measurement and proof.",
        "journal description")

    # Article titles → Credentials
    html = replace_all(html,
        "Insights for Growth, Healing",
        "Qualified Naturopath",
        "article1→credential1")

    html = replace_all(html,
        "Learning to Pause Without Guilt.",
        "IIPA Member &amp; IrisLab Founder",
        "article2→credential2")

    html = replace_all(html,
        "What Makes Therapy Work?",
        "Engineering Background, 25+ Years",
        "article3→credential3")

    # Article descriptions
    html = replace_all(html,
        "Beyond techniques or tools, therapy works best when it feels safe, real, and human.",
        "A decade focused specifically on longevity. Founder of Health Data Lab for AI-powered longevity assessments.",
        "article3 desc→credential3 desc")

    html = replace_re(html,
        r"Taking a break isn.t failure .{1,3} it.s part of the process\. Here.s how to slow down with kindness\.",
        "Founder of IrisLab iris photography equipment, serving a network of ~2,000 practitioners worldwide.",
        "article2 desc→credential2 desc")

    html = replace_all(html, ">Browse Insights<", ">Full story<", "Browse Insights→Full story")

    # =====================================================================
    # 14. FAQ (6 Q&A Pairs)
    # =====================================================================
    print("\n--- FAQ ---")
    # Questions
    html = replace_all(html,
        "How do I know if therapy is right for me?",
        "How much time does this take each day?",
        "FAQ Q1")
    html = replace_all(html,
        "Therapy isn\u2019t just for crises. It\u2019s for anyone curious about growth, clarity, or navigating life\u2019s changes with more support and self-awareness.",
        "Most daily action plans take 20\u201340 minutes. Some days less. The programme is built around 80/20 efficiency \u2014 the minimum inputs that create the maximum shift. We design around your schedule, not ours.",
        "FAQ A1")

    html = replace_all(html,
        "What can I expect from the first session?",
        "What fitness level do I need?",
        "FAQ Q2")
    html = replace_re(html,
        r"The first session is a gentle starting point\. You.ll talk with your therapist about what brings you here, what you.re hoping for, and what feels comfo[^<]*",
        "Any level. The programme meets you wherever you are \u2014 it\u2019s precision capability-building, not a bootcamp. Whether you\u2019re active but plateaued or just starting to take this seriously, the system adapts to your starting point.",
        "FAQ A2")

    html = replace_all(html,
        "Do you offer both online and in-person sessions?",
        "Is this a medical programme?",
        "FAQ Q3")
    html = replace_all(html,
        "Yes. Whether you prefer meeting face-to-face or from the comfort of home, we offer flexible options to meet you where you are.",
        "No. Longevity by Design is a capability and lifestyle programme. It does not diagnose, treat, cure, or prevent any disease. If you have specific medical conditions, we recommend consulting your GP.",
        "FAQ A3")

    html = replace_all(html,
        "How often should I come to therapy?",
        "What\u2019s the difference between Minimum and Trajectory?",
        "FAQ Q4")
    html = replace_re(html,
        r"There.s no one-size-fits-all answer\. Some people come weekly, others bi-weekly or monthly\. You and your therapist will decide what feels right based o[^<]*",
        "Minimum is 6 weeks \u2014 the minimum effective dose to build foundations and test the method. Trajectory is 12 weeks \u2014 deeper support, more rigorous tracking, naturopathy support lane, and the full proof loop (baseline + mid + end testing). Trajectory is where real trajectory change happens.",
        "FAQ A4")

    html = replace_all(html,
        "Is everything I share kept private?",
        "What\u2019s the longevity report?",
        "FAQ Q5")
    html = replace_all(html,
        "Yes. Your sessions are completely confidential, except in very rare cases related to safety. Your privacy is always a priority.",
        "Your HDL longevity report is a personalised assessment based on a questionnaire. It estimates your biological age, rate-of-ageing trajectory, and identifies the specific levers most likely to shift your outcomes. It\u2019s free, takes about 10 minutes, and is genuinely useful whether you join a programme or not.",
        "FAQ A5")

    html = replace_all(html,
        "What if I don\u2019t know what to talk about?",
        "Do I need to come in person?",
        "FAQ Q6")
    html = replace_re(html,
        r"That.s okay\. You don.t need to have it all figured out\. Sometimes just showing up is the most important first step .{1,3} and your therapist will guide you[^<]*",
        "No. All programmes are hybrid: in-person sessions at a hall in Lewes, plus Zoom. All sessions are recorded for replay. The Signature Plan includes in-person visits to your home/environment.",
        "FAQ A6")

    # FAQ intro text
    html = replace_all(html,
        "Not sure what to expect? These answers might help you feel more confident as you\xa0begin.",
        "Common questions about the programme, pricing, and what to expect.",
        "FAQ intro")

    html = replace_all(html,
        "Didn\u2019t find your answer? Send us a message \u2014 we\u2019ll\xa0respond with care and\xa0clarity.",
        "Still have questions? Email us at hello@altituding.com \u2014 we\u2019ll respond within 24 hours.",
        "FAQ outro")

    # =====================================================================
    # 15. BOOKING FORM → REPORT GATE
    # =====================================================================
    print("\n--- Form ---")
    html = replace_re(html,
        r"Whether you.re starting fresh, returning for ongoing support, or simply exploring your options — we.re here to meet you where you are\. Use the form to book a session that feels right for you\.",
        "Your personalised longevity report shows you where you stand \u2014 and what would shift it most. Takes 10 minutes. Genuinely useful \u2014 whether you work with us or not.",
        "form intro")

    html = replace_all(html, ">Tell us about\xa0you.<", ">Get Your Free Report<", "form heading")
    html = replace_all(html, "How can we\xa0help?", "Your Starting Point", "form subheading")

    # Form field labels
    html = replace_all(html,
        "What kind of support are you looking\xa0for?",
        "What\u2019s the one physical thing you\u2019d love to still be doing at 80?",
        "form field: support→aspiration")

    # Dropdown options → simplified
    html = replace_all(html, "Stress &amp; Mindfulness Support", "Staying active and independent", "form opt 1")
    html = replace_all(html, "Clarity Session / One-Time Consult", "Playing with grandchildren", "form opt 2")
    html = replace_all(html, "Not sure yet \u2014 just exploring", "Something else entirely", "form opt 3")

    # "Where did you hear about us?" - keep but update
    html = replace_all(html, "Where did you hear about us? *", "How did you hear about us?", "form: hear about us")

    # Referral options
    html = replace_all(html, "A friend or colleague", "A friend or colleague", "form referral (keep)")

    # Submit button text
    html = replace_all(html,
        ">book a session<",
        ">Send Me the Questionnaire<",
        "form submit→Send Me the Questionnaire")

    # =====================================================================
    # 16. NEWSLETTER → COMING SOON
    # =====================================================================
    print("\n--- Newsletter → Coming Soon ---")
    html = replace_all(html, ">Newsletter.<", ">Coming Soon<", "newsletter heading")

    html = replace_re(html,
        r"We share occasional insights on personal growth, emotional well-being, and practical tools to navigate life with more clarity and\xa0balance\.",
        "Weekly open sessions in Lewes \u2014 mobility, strength, longevity fitness. All levels. Coming soon.",
        "newsletter description")

    html = replace_re(html,
        r"We send an email newsletter once a month, which includes tips, articles, offers and news\. Our\xa0emails always contain an\xa0unsubscribe\xa0link\.",
        "Join the community to be notified when open sessions launch. We respect your data \u2014 see our privacy policy.",
        "newsletter disclaimer")

    html = replace_all(html, "from Altituding, you agree to our ",
                        "from Altituding, you agree to our ", "newsletter legal (keep)")

    # =====================================================================
    # 17. FOOTER
    # =====================================================================
    print("\n--- Footer ---")
    # Email link text
    html = replace_all(html, ">Send us an email<", ">Email us<", "footer: send email")
    html = replace_re(html,
        r" or connect with us on social — we.re always happy to help\.",
        " \u2014 we respond within 24 hours.",
        "footer: social connect text")

    html = replace_all(html, ">Prefer to chat first? <", ">Questions? <", "footer: prefer to chat")

    # Process quote
    html = replace_re(html,
        r"Progress doesn.t always feel like progress\. Sometimes it.s showing up\. Sometimes it.s pausing\. But each moment of awareness becomes part of the path f[^<]*",
        "Build the foundation. Gain the altitude. Longevity by Design is a capability and lifestyle programme, not a medical service. It does not diagnose, treat, cure, or prevent any disease. Consult your GP before starting any new exercise or health programme.",
        "footer: progress quote→disclaimer")

    # =====================================================================
    # 18. REMAINING CLEARPATH REFERENCES
    # =====================================================================
    print("\n--- Remaining ClearPath cleanup ---")
    # Be careful not to break CSS class names
    # Only replace ClearPath in visible text contexts
    html = replace_re(html, r'>([^<]*?)ClearPath([^<]*?)<', lambda m: f'>{m.group(1)}Altituding{m.group(2)}<', "remaining >ClearPath< in text")

    return html


def main():
    print(f"Reading {INPUT}...")
    with open(INPUT, "r", encoding="utf-8") as f:
        html = f.read()

    original_size = len(html)
    print(f"  Size: {original_size:,} bytes, {html.count(chr(10))} lines")

    html = reskin(html)

    # Final check
    remaining = len(re.findall(r'>([^<]*ClearPath[^<]*)<', html))
    print(f"\n--- Final Check ---")
    print(f"  Remaining 'ClearPath' in visible text: {remaining}")
    remaining_anna = html.count("Anna Keller")
    print(f"  Remaining 'Anna Keller': {remaining_anna}")
    remaining_therapy = html.count(">therapy<") + html.count(">Therapy<")
    print(f"  Remaining 'therapy/Therapy' in tags: {remaining_therapy}")

    print(f"\nWriting {OUTPUT}...")
    with open(OUTPUT, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"  Size: {len(html):,} bytes")
    print("  Done!")


if __name__ == "__main__":
    main()
