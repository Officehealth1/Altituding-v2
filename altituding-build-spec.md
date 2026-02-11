# ALTITUDING.COM — Full Build Specification
## For Quim: Implementation-Ready Content + Layout Guide

**Last updated:** 8 Feb 2026
**Brand:** Altituding — "Build the foundation. Gain the altitude."
**Programme:** Longevity by Design
**Stack:** Play template (TailGrids) + Tailwind CSS + Netlify + Brevo
**Domain:** altituding.com

---

## GLOBAL NOTES FOR QUIM

### Design direction
- **Reference:** HOOKE London (hooke.london) — calm, confident, premium without luxury theatre
- **Anti-reference:** Inochi Longevity (inochilongevity.com) — avoid the Wix-template, stock-seniors, education-heavy feel
- **Colour palette:** 2–3 colours max. Suggest deep navy or charcoal as primary, warm accent (burnt orange, teal, or gold), white/off-white backgrounds. Matthew to confirm.
- **Typography:** Clean sans-serif. Inter, DM Sans, or similar. One font family, two weights (regular + bold).
- **Photography:** Real photos of Matthew + hall where available. AI-generated or curated stock to complement, never replace. No generic "happy senior couple jogging" stock.
- **Layout:** Generous whitespace. Short paragraphs. Section breaks clear. Mobile-first (most visitors arrive via QR from talks or social links).

### Navigation
```
[Logo: ALTITUDING]   How It Works  |  Programmes  |  About  |  [Get Your Free Report] (button)
```

### Footer
```
ALTITUDING — Longevity by Design
Links: How It Works | Programmes | About | Community (Skool) | Open Sessions (Coming Soon)
Legal: Privacy Policy | Terms & Conditions | Disclaimer
Social: [icons as available]
Tagline: "Build the foundation. Gain the altitude."
© 2026 Altituding. All rights reserved.
Non-medical disclaimer: "Longevity by Design is a capability and lifestyle programme, not a medical service. It does not diagnose, treat, cure, or prevent any disease. Consult your GP before starting any new exercise or health programme."
```

### Forms
- **Report gate form** (`/report`): Name, Email, "What's the one physical thing you'd love to still be doing at 80?" → Brevo API
- **Apply form** (linked from programme CTAs): Name, Email, Phone (optional), Which programme interests you? (dropdown), Anything we should know? (textarea) → Netlify Forms or Formspree → notification to Matthew

### CTA button style
- Primary: Solid fill (accent colour), white text, rounded corners. "Get Your Free Report"
- Secondary: Outline or ghost button. "Compare Programmes →" / "Learn More →"

---

---

# PAGE 1: HOMEPAGE `/`

**Job:** Problem → solution → proof → one CTA. Does the heavy lifting. 7 sections + footer.

---

## Section 1: HERO

**Layout:** Full-width. Background: either subtle texture/gradient, or a hero image (see image spec below). Text left-aligned or centred. One headline, one subhead, one CTA button.

### Copy

**Headline:**
```
Your body is ageing. Do you have a plan for that?
```

**Subhead:**
```
Longevity by Design is a measured, structured programme that builds the physical capability you'll need for your best decades ahead — with a personalised proof loop that shows it working.
```

**CTA button:**
```
Get Your Free Longevity Report →
```
Links to `/report`

**Small text below CTA (optional):**
```
Takes 10 minutes. Personalised. Genuinely useful — whether you work with us or not.
```

### Image spec

**Option A — Photo of Matthew (preferred once available):**
Natural light, outdoors or in the Subud hall. Confident, warm expression. Active clothing but not gym-bro. Standing, not sitting. Looking at or near camera. NOT posed with crossed arms.

**Option B — AI-generated image (placeholder):**
```
[AI IMAGE PROMPT: A man in his late 40s, athletic build, standing confidently in a bright, airy community hall with wooden floors. Natural light from large windows. He's wearing a simple dark polo shirt and training trousers. Calm, approachable expression. No text. No gym equipment visible. Clean, modern, slightly desaturated colour palette. Photorealistic.]
```

**Option C — Abstract/atmospheric:**
```
[AI IMAGE PROMPT: Aerial view of rolling green Sussex countryside at golden hour, with the South Downs visible in the background. Clean, expansive, optimistic. Slightly desaturated, editorial feel. No people. Evokes perspective, altitude, long view.]
```

---

## Section 2: THE REALITY

**Layout:** Two-column or stacked. Left: data/stats. Right: image or icon grid. Calm, factual tone — not fear-mongering, but honest.

**Pattern:** Reality check → positive pivot → programme as intelligent response.

### Copy

**Section heading:**
```
The numbers most people don't see
```

**Body:**

```
After 30, adults lose 3–8% of muscle mass per decade without structured resistance training. By 70, that loss can mean the difference between independence and dependence.

Falls are the leading cause of injury-related death in over-65s in the UK. Most are preventable — with the right balance, strength, and mobility work started years earlier.

The average person spends their last 10–15 years in significantly reduced physical capacity. Not because it's inevitable — but because no one showed them the levers that could change it.

Here's the good news: genetics account for less than 20% of how you age. The other 80%+ is modifiable — through the right movement, recovery, nutrition, and consistency.

The question isn't whether you'll invest in your health. It's whether you'll do it proactively — or wait until you're forced to.
```

**Visual treatment:** Consider presenting the key stats as large, bold callout numbers:
- **3–8%** muscle loss per decade after 30
- **80%+** of ageing outcomes are modifiable
- **10–15 years** of reduced capacity is the average — but not the rule

### Image spec
```
[AI IMAGE PROMPT: Minimalist infographic-style illustration showing two trajectory lines on a subtle grid — one declining steadily (labelled "drift"), one maintaining and gently rising (labelled "by design"). Clean, modern, navy and accent colour on white background. No people. Data-visualisation aesthetic.]
```

---

## Section 3: HOW IT WORKS (Summary)

**Layout:** Three-column icon grid. One icon, one headline, one sentence per column. Link to full `/how-it-works` page.

### Copy

**Section heading:**
```
A system, not a lecture
```

**Three steps:**

| # | Icon concept | Headline | Description |
|---|-------------|----------|-------------|
| 1 | Radar chart / assessment | **Measure** | A personalised longevity report maps your current trajectory — where you stand, where you're heading, and the specific levers that matter most for you. |
| 2 | Building blocks / progression | **Build** | A structured, safety-first programme builds your physical capability in the right order: mobility and control first, then strength, then cardio capacity. |
| 3 | Loop / cycle arrows | **Prove** | Re-run your report at intervals. See the trajectory shift. Adjust. This isn't motivation — it's a feedback loop that keeps you on course. |

**Link below:**
```
See the full method →
```
Links to `/how-it-works`

### Icons
Use simple, clean line icons. Lucide icons or similar. Suggestions: `activity` or `target` for Measure, `layers` or `trending-up` for Build, `refresh-cw` or `repeat` for Prove.

---

## Section 4: MAXIMUM RETURN ON YOUR TIME

**Layout:** Text left, image/visual right. Or full-width with a strong callout stat.

### Copy

**Section heading:**
```
Maximum return on your time
```

**Body:**
```
You don't need hours in the gym. You need the right inputs.

Research shows that 3 × 1-minute high-intensity intervals can produce comparable VO₂ max improvements to 60 minutes of traditional steady-state cardio. That's the kind of leverage we build into every aspect of your programme.

We identify the minimum input that creates the maximum physiological shift — for your starting point, your schedule, and your body. Your time matters. We don't waste it.

This isn't about doing less. It's about doing what actually moves the needle.
```

### Image spec
```
[AI IMAGE PROMPT: Clean, modern split-screen comparison graphic. Left side: a clock showing 60 minutes with a faded running figure. Right side: a clock showing 3 minutes with a vibrant, energetic figure. Minimalist design, two-tone colour palette (grey vs accent colour). Infographic style, not photographic. Text-free — the layout does the talking.]
```

---

## Section 5: WHO IT'S FOR / NOT FOR

**Layout:** Two columns. Left: "This is for you if…" Right: "This isn't for you if…" Use checkmarks and crosses (or ✓ and ✗).

### Copy

**Section heading:**
```
Is this for you?
```

**This is for you if:**
```
✓ You're 40–65 and want to stay physically capable for decades — not just "healthy on paper"
✓ You train but have plateaued, or you're active but unsystematic
✓ You have niggles, stiffness, or minor injuries and want durability — not hero workouts
✓ You're busy and need a programme that respects your time
✓ You want structured progress with measurable proof — not just encouragement
✓ You're ready to commit, not just "try"
```

**This isn't for you if:**
```
✗ You're looking for hacks, shortcuts, or magic supplements
✗ You want a diagnosis or medical treatment — this is a capability programme, not a clinic
✗ You're not willing to log your progress or follow the gates
✗ You want someone to tell you what you want to hear rather than what will actually help
```

### Image spec
None needed — the copy and layout do the work. Use the ✓/✗ icons with accent colour for visual clarity.

---

## Section 6: PROGRAMME TIERS (Cards)

**Layout:** Three cards side by side (stacked on mobile). Trajectory card highlighted (slightly larger, accent border, "Recommended" badge). Below the three cards: Momentum Membership as a separate, smaller section.

### Copy

**Section heading:**
```
Four ways in
```

**Card 1: Minimum Plan**
```
MINIMUM PLAN
6 weeks | Max 10 per cohort

The minimum-effective programme to start shifting your trajectory. Safe foundations, clear priorities, momentum built.

Founders: £399  (Standard: £499)

[Apply →]
```

**Card 2: Trajectory Plan** ★
```
★ RECOMMENDED

TRAJECTORY PLAN
12 weeks | Max 5 founders

The comprehensive programme. Twelve weeks of structured progression, adapted plans, weekly guidance, and measurable proof that your trajectory is shifting.

£2,497  (or 3 × £899)
Founders bonus: 6 months Momentum Membership included

[Apply →]
```

**Card 3: Signature Plan**
```
SIGNATURE PLAN
24 weeks | Max 3 founders

Everything in Trajectory, plus I step into your world. Environment design, in-person visits, concierge support. A dedicated copilot for the complexity of real life.

£9,997  (or 6 × £1,749)
Founders bonus: 6 months Momentum + 2 in-person visits

[Apply →]
```

**Below cards: Momentum Membership**
```
MOMENTUM MEMBERSHIP
For programme graduates

You've done the work. You're off the ground. This is how you stay there — course corrections, not restarts.

£199/month | Alumni: £149/month | Annual: £1,990
```

**Link below:**
```
Compare all programmes in detail →
```
Links to `/programmes`

---

## Section 7: ABOUT MATTHEW (Compact)

**Layout:** Photo left, text right. Photo should be approachable and professional — not a headshot, more like a candid working shot.

### Copy

**Section heading:**
```
Your practitioner
```

**Body:**
```
Matthew D'haemer — Naturopath, Engineer, Longevity Practitioner

25 years in holistic health. An engineering background that demands measurement and proof. A decade focused specifically on longevity.

I'm 50, with four children under 12. I ran my own longevity report: biological age 42.2, ageing rate 0.84. I know exactly where my weak points are — and what I'm doing about them. That's what this programme gives you: the same clarity, the same system, and someone in your corner who's doing the work alongside you.
```

**Credentials bar** (small, horizontal):
```
Qualified Naturopath | Engineering Background | 25+ Years in Holistic Health | IIPA Member | IrisLab Founder
```

**Link:**
```
Full story →
```
Links to `/about`

### Image spec

**Photo of Matthew (preferred):** Warm, natural, in the hall or outdoors. Active but not gym. Approachable. Professional.

**Placeholder if no photo yet:**
```
[AI IMAGE PROMPT: Professional portrait-style photograph of a fit man in his early 50s, light stubble, wearing a simple dark henley shirt, standing in a bright community hall with wooden floors and natural window light. Warm, approachable expression, slight smile. Shallow depth of field. Clean, editorial feel. Photorealistic.]
```
**Note:** This is a placeholder only. Replace with a real photo of Matthew as soon as possible. An AI-generated portrait is a stopgap, not a solution — real photos build trust.

---

## Section 8: FINAL CTA

**Layout:** Full-width band, accent colour or dark background. Centred text. One question, one button.

### Copy

```
What's the one physical thing you'd love to still be doing at 80?

Your personalised longevity report shows you where you stand — and what would shift it most.
```

**CTA button:**
```
Get Your Free Report →
```
Links to `/report`

---

## COMING SOON STRIP (small, above footer)

**Layout:** Thin band, subtle background. One line + signup link.

```
Weekly open sessions in Lewes — mobility, strength, longevity fitness. All levels. Coming soon.
Join the community to be notified →
```
"Join the community" links to Skool or Brevo signup form.

---

---

# PAGE 2: REPORT GATE `/report`

**Job:** Value exchange. Video builds trust, captures lead, delivers questionnaire link.

**Layout:** Simple, focused page. No sidebar, no navigation distractions. Video centred at top. Form below. Nothing else.

---

### Copy

**Headline:**
```
Your Starting Point
```

**Subhead:**
```
Most people have never measured where they actually stand physically. This free report changes that.
```

**Video area:**
Embedded video (YouTube unlisted or Vimeo). 2–3 minute video from Matthew.

**Below video — intro to form:**
```
The report takes about 10 minutes to complete. You'll receive a personalised longevity assessment covering your estimated biological age, your current trajectory, and the specific levers that would shift it most.

It's genuinely useful — whether you ever work with us or not.
```

**Form fields:**
1. **First name** (text)
2. **Email address** (email)
3. **"What's the one physical thing you'd love to still be doing at 80?"** (text, single line)

**Submit button:**
```
Send Me the Questionnaire →
```

**Small text below form:**
```
You'll receive an email within minutes with your questionnaire link. Your report is generated automatically and emailed to you once complete. We respect your data — see our privacy policy.
```

**After submission:** Redirect to a simple "Check your inbox" confirmation page or inline message.

### Video brief (for Matthew to record)
- 2–3 minutes maximum
- Phone quality is fine. Natural light, clean background, to camera.
- **Direction:** "Most people have never measured where they actually stand physically. This report gives you a personalised picture — where you are now, your current trajectory, and the specific levers that would shift it most. It takes about 10 minutes to complete. What you get back is genuinely useful — whether you ever work with me or not." Optional: brief screen share or example report snippet. "Enter your details below and I'll send you the questionnaire."
- **Tone:** Warm, competent, no sell.

---

---

# PAGE 3: HOW IT WORKS `/how-it-works`

**Job:** Detailed method credibility. For the person who needs to understand the system before they'll consider buying.

**Layout:** Long-form, section by section. Clean headings. Alternating text-left/text-right with images/visuals where noted.

---

## Section 1: THE PROBLEM

### Copy

**Section heading:**
```
Most people drift
```

**Body:**
```
No measurement. No system. No feedback loop.

Most people do one of three things: they do random "healthy" things without direction — a bit of running here, a supplement there, a diet that lasts six weeks. Or they chase advanced hacks (devices, blood panels, supplements) before nailing the fundamentals that actually move the needle. Or they get injured, burn out, or fall off — and restart from scratch, again.

None of these approaches create lasting change. They're effort without a system. And effort without a system is just noise.
```

---

## Section 2: THE SYSTEM

### Copy

**Section heading:**
```
Five steps. One loop.
```

**Body + numbered steps:**
```
Longevity by Design works as a closed loop — not a one-off plan.
```

| # | Step | Description |
|---|------|-------------|
| 1 | **Vision** | Define your last decade. What do you want to be physically able to do at 75, 80, 90? This isn't abstract — it's the target that shapes everything. |
| 2 | **Map** | Your HDL longevity report maps where you are now: estimated biological age, trajectory indicators, and the specific areas where intervention would matter most. |
| 3 | **Priorities** | We reverse-engineer the minimum levers that would shift your trajectory most — not a 47-point lifestyle overhaul, but the 2–3 things that actually move your curve. |
| 4 | **Protocol** | A structured daily action plan built from tested templates, adjusted to your capacity. Not a bespoke essay — a working system with clear progressions and gates. |
| 5 | **Proof** | Re-run your report. See what shifted. Adjust. Repeat. This is the feedback loop that separates a programme from a wish. |

### Image spec
```
[AI IMAGE PROMPT: Clean, modern circular diagram showing 5 connected steps in a loop: Vision → Map → Priorities → Protocol → Prove → (back to Map). Minimalist, flat design. Navy and accent colour on white. Arrows connecting each step. No photographs, no people. Infographic/diagram style.]
```

---

## Section 3: SAFETY-FIRST PROGRESSION

### Copy

**Section heading:**
```
Built to protect you, not test you
```

**Body:**
```
Most programmes assume you're already "airborne" — that you can jump straight into strength work or high-intensity training. That's how people get injured, and injury is the single biggest derailer of long-term progress.

We start differently. The first two weeks focus heavily on functional range — discovering where your body moves well and where it doesn't. We find your edges safely, build control within them, and only then add load.
```

**Progression visual (text-based, could be styled as a horizontal timeline or stacked bars):**

```
WEEKS 1–2:  ████████████░░░░░░░░  Functional Range (60%)
            ████░░░░░░░░░░░░░░░░  Strength (20%)
            ████░░░░░░░░░░░░░░░░  VO₂ Capacity (20%)

WEEKS 3+:   Adapted to your capacity — progressively rebalanced as gates are met
```

```
Progression is earned, not assumed. Strength increases once range is secure. VO₂ training begins around week 4 — only for those who've met the safety gates. Sharp pain means stop. Persistent worsening triggers regression, not pushing through.

This isn't conservative for the sake of it. It's strategic. Injury avoidance is the highest-leverage longevity intervention there is.
```

---

## Section 4: THE FIVE LEVERS

### Copy

**Section heading:**
```
What actually moves the needle
```

**Body:**
```
There are five primary levers. Not all at once. Prioritised by your report.
```

| # | Lever | Why it matters |
|---|-------|---------------|
| 1 | **Mobility & control** | The foundation. Without functional range, every other input carries injury risk. We build this first. |
| 2 | **Strength** | Muscle mass is arguably the most protective asset against age-related decline. Structured resistance work reverses the 3–8% per decade loss. |
| 3 | **Cardio capacity (VO₂ max)** | The single strongest predictor of all-cause mortality. Even small improvements in VO₂ max deliver outsized protection. |
| 4 | **Sleep & recovery** | Where repair happens. Not just duration — quality, consistency, and environment. |
| 5 | **Nutrition** | Not a diet. Minimum-effective changes to fuel the work and support recovery. Personalised, not dogmatic. |

```
Your programme focuses on a maximum of 3 priorities at a time. Research on behaviour change is clear: more than 3 concurrent changes and adherence collapses. We keep it focused.
```

---

## Section 5: TAKE-OFF vs FLYING

### Copy

**Section heading:**
```
Take-off is different from flying
```

**Body:**
```
Most programmes don't distinguish between getting someone off the ground and keeping them airborne. They're fundamentally different challenges.

Our plans — Minimum, Trajectory, and Signature — are take-off. They build the identity, the habits, the physical foundation, and the momentum to get you airborne. New perspective, new capability, new trajectory.

Momentum Membership is flying. Once you're up, the job changes: course corrections, not restarts. Fine-tuning systems, managing the seasons life throws at you, and maintaining the altitude you've built. Gravity never stops pulling. This is how you stay above it.
```

**Optional anecdote (if Matthew wants to include):**
```
On my first flying lesson, the instructor told me to take off — with zero experience. He was thinking at "airborne level." He'd forgotten what it felt like to be at "runway level," staring down the strip for the first time. That gap — between where someone is and where they need to get to — is exactly what this programme bridges.
```

### Image spec
```
[AI IMAGE PROMPT: Minimalist illustration of a small aircraft taking off from a runway, transitioning into level flight. Two distinct phases shown — ground/ascent on the left, level flight on the right. Clean lines, aviation-blueprint aesthetic. Navy line art on white background. No text. Elegant, simple.]
```

---

## Section 6: THE PROOF LOOP (HDL)

### Copy

**Section heading:**
```
Proof, not promises
```

**Body:**
```
Your HDL longevity report isn't a one-off assessment. It's the measurement backbone of the entire programme.

At baseline, it maps where you stand: estimated biological age, rate-of-ageing indicators, and the specific leverage points most likely to shift your trajectory.

At intervals during and after the programme, we re-run it. You see what's changed. We adjust what hasn't. This is what turns "I feel better" into "I can see it in the data."
```

**Important framing (small text or footnote):**
```
The HDL report provides estimates and trajectory indicators based on your questionnaire responses. It is coaching intelligence, not a medical test. Outputs are directional — designed to inform decisions, not replace clinical assessment.
```

### Image spec

**Preferred:** Screenshot or anonymised example of an actual HDL report (Matthew to provide).

**Placeholder:**
```
[AI IMAGE PROMPT: Clean mockup of a modern health report on a tablet screen, showing a radar/spider chart with 6-8 axes, a "biological age" number, and a trajectory line graph. Professional data visualisation aesthetic. Blues and teals on white. No readable text — abstract/blurred labels. Premium, medical-adjacent but not clinical.]
```

---

## Section 7: NATUROPATHY AS SYSTEMS-LEVEL ADVANTAGE

### Copy

**Section heading:**
```
More than muscles and joints
```

**Body:**
```
Most capability programmes focus on the mechanical: muscles, joints, cardiovascular fitness. That's essential — but it's not the full picture.

As a qualified naturopath with 25 years in holistic health, I see the systems underneath: organ function, hormonal environment, detoxification capacity, brain health, and systemic resilience.

If something is limiting your progress — persistent fatigue, poor recovery, digestive issues, hormonal imbalance — I can identify whether it's structural, systemic, or environmental and adjust your programme accordingly.

This isn't alternative medicine as a substitute for what works. It's a broader lens on what might be slowing you down — applied practically, evidence-aware, and always in support of your physical capability goals.
```

---

## Section 8: CTA

**Layout:** Full-width band, matching homepage final CTA.

```
Ready to see where you stand?

Get Your Free Longevity Report →
```
Links to `/report`

---

---

# PAGE 4: PROGRAMMES `/programmes`

**Job:** All tiers on one page. Pricing visible. Trajectory highlighted. FAQ handles objections at the buying decision point.

---

## Section 1: INTRO

### Copy

**Headline:**
```
Choose your programme
```

**Subhead:**
```
Four ways in, depending on where you are and how deep you want to go. All programmes start with your personalised longevity report and a structured daily action plan.
```

---

## Section 2: TIER COMPARISON (Cards)

**Layout:** Three cards side by side (stacked on mobile). Trajectory highlighted with accent border/background and "Recommended" badge. Signature on the right as premium anchor.

**NOTE:** Show Founding Cohort pricing prominently with a banner/badge. Standard pricing shown as strikethrough or secondary.

---

### MINIMUM PLAN

```
MINIMUM PLAN
6 Weeks | Founding Cohort: Max 10 seats

━━━━━━━━━━━━━━━━━━━━━━
£399 founders price
(Standard: £499)
━━━━━━━━━━━━━━━━━━━━━━

The minimum-effective programme to start shifting your trajectory. Safe foundations, clear priorities, momentum built. For people who want to test the method and start moving.

WHAT'S INCLUDED:
• Personalised HDL longevity report (baseline)
• 30-minute onboarding session
• Personalised Daily Action Table (delivered within 48 hours)
• 8 live sessions — 2/week for weeks 1–2, 1/week for weeks 3–6
  (Hybrid: in-person Lewes + Zoom. All recorded.)
• 2× weekly check-ins + batch responses
• Twice-weekly Cohort Briefings (shared Q&A)
• Safety gating throughout (FR → Strength → VO₂ progression)

FOUNDERS-ONLY BONUSES:
🏷 Founders Charter: lock in Momentum Membership at £149/month for life (as long as you stay a member)
🏷 2× Video Form Checks (send clips, receive personalised feedback)
🏷 Performance Backstop: if you're compliant but progress stalls, short extension + targeted troubleshooting

[Apply for Minimum Plan →]
```

---

### TRAJECTORY PLAN ★ RECOMMENDED

```
★ RECOMMENDED

TRAJECTORY PLAN — The 12-Week Shift
Founding Cohort: Max 5 seats

━━━━━━━━━━━━━━━━━━━━━━
£2,497
(or 3 × £899/month)
━━━━━━━━━━━━━━━━━━━━━━

The comprehensive programme. Twelve weeks of structured progression, adapted plans, weekly guidance, and measurable proof that your trajectory is shifting. Designed to maximise the probability that your last decade is your most capable one.

WHAT'S INCLUDED:
• Everything in Minimum, plus:
• Extended onboarding (structured capability map + priorities)
• Weekly live coaching sessions + recordings
• Weekly score review and course corrections
• Baseline + mid-programme + end capability tests (the proof loop)
• Naturopathy support lane (if health issues limit progress)
• HDL report re-run at week 12

FOUNDERS-ONLY BONUSES:
🏷 6 months Momentum Membership included (instead of 3)
🏷 1× "Trajectory Install" call — Week 1, extra 45 minutes: schedule, defaults, constraints, friction removal
🏷 All Minimum founders bonuses included

UPGRADE PATH:
Complete Minimum first? Upgrade to Trajectory within 7 days and receive a £250 credit.

[Apply for Trajectory Plan →]
```

---

### SIGNATURE PLAN

```
SIGNATURE PLAN
24 Weeks | Founding Cohort: Max 3 seats

━━━━━━━━━━━━━━━━━━━━━━
£9,997
(or 6 × £1,749/month)
━━━━━━━━━━━━━━━━━━━━━━

Life is complex — demanding jobs, families, competing priorities. This plan gives you a dedicated copilot. Everything in the Trajectory Plan, plus I step into your world to help clear what's blocking progress.

WHAT'S INCLUDED:
• Everything in Trajectory, plus:
• 12-week intensive + 12-week taper (building autonomy)
• Weekly 1:1 coaching (intensive phase)
• Priority triage for pain, gates, plateaus
• Environment design work: home/work systems, kitchen defaults, schedule, partner alignment
• Deeper naturopathy access (still bounded, non-medical)
• Advice on advanced modalities (sauna, red light, etc. — decision matrices, not sales)
• 12-week taper: self-regulation, reset protocol competence, independence

FOUNDERS-ONLY BONUSES:
🏷 2 in-person visits included within 10 miles (instead of 1)
  (Outside area: substitute remote "Implementation Intensive")
🏷 6 months Momentum Membership included
🏷 All Trajectory founders bonuses included

[Apply for Signature Plan →]
```

---

## Section 3: MOMENTUM MEMBERSHIP

**Layout:** Separate section below the three cards. Wider, calmer layout.

### Copy

```
MOMENTUM MEMBERSHIP
For programme graduates

You've done the work. You're off the ground. Now it's about staying there — course corrections, not restarts. Fine-tuning direction, managing the different seasons life throws at you, and continuing to build altitude. Gravity never stops pulling. This is how you stay above it.

WHAT'S INCLUDED:
• Fortnightly group coaching call (course corrections, Q&A)
• Lightweight weekly check-in form
• Responses to flags and patterns
• Monthly HDL re-run + capability mini-tests

PRICING:
Standard: £199/month
Alumni / Founders rate: £149/month (after completing any plan)
Annual (pay upfront): £1,990/year (~2 months free)
```

---

## Section 4: SMALL PRINT

**Layout:** Below Momentum, above FAQ. Small text, clear formatting.

```
• Seats are limited and reserved once payment (or first instalment) is received.
• Founders pricing and bonuses apply only to the first intake and will be removed once seats are filled.
• Momentum Membership inclusions are automatic — no separate signup required.
• All programme outcomes depend on your compliance with the Action Table, gates, and safety rules.
• Payment plans carry a small admin premium (total shown per tier above).
• Not sure if you're medically ready? Book a Health & Safety Consult (£90 / 60 mins) — credited in full if you enrol within 7 days. This is not a medical assessment.
```

---

## Section 5: FAQ (Accordion)

**Layout:** Expandable accordion. Handles objections right where the buying decision happens.

| Question | Answer |
|----------|--------|
| **How much time does this take each day?** | The programme is built around 80/20 efficiency — the minimum inputs that create the maximum shift. Most daily action plans take 20–40 minutes. Some days less. We design around your schedule, not ours. |
| **What fitness level do I need?** | Any level. The programme meets you wherever you are — it's precision capability-building, not a bootcamp. Whether you're active but plateaued or just starting to take this seriously, the system adapts to your starting point. |
| **Is this a medical programme?** | No. Longevity by Design is a capability and lifestyle programme. It does not diagnose, treat, cure, or prevent any disease. If you have specific medical conditions, we recommend consulting your GP. Our self-certification process flags when medical clearance is advised. |
| **What if I get injured during the programme?** | Safety gating is built into every plan. We progress through functional range, strength, and VO₂ capacity in a specific order with clear gates. Sharp pain means stop. Persistent worsening triggers regression, not pushing through. The programme is designed to prevent injury, not cause it. |
| **What's the difference between Minimum and Trajectory?** | Minimum is 6 weeks — the minimum effective dose to build foundations and test the method. Trajectory is 12 weeks — deeper support, more rigorous tracking, naturopathy support lane, and the full proof loop (baseline + mid + end testing). Trajectory is where real trajectory change happens. |
| **Can I upgrade from Minimum to Trajectory?** | Yes. Complete Minimum and upgrade within 7 days to receive a £250 credit towards Trajectory. We reward follow-through. |
| **What's the longevity report?** | Your HDL longevity report is a personalised assessment based on a questionnaire. It estimates your biological age, rate-of-ageing trajectory, and identifies the specific levers most likely to shift your outcomes. It's free, takes about 10 minutes, and is genuinely useful whether you join a programme or not. |
| **Do I need to come in person?** | No. All programmes are hybrid: in-person sessions at a hall in Lewes, plus Zoom. All sessions are recorded for replay. The Signature Plan includes in-person visits to your home/environment. |
| **What if I'm not in the Lewes/Brighton area?** | The programme works fully online via Zoom. In-person elements (Signature visits, community sessions) can be substituted with remote alternatives. |
| **Is there a refund policy?** | Detailed terms are in our T&Cs [link]. In short: we're committed to your progress if you're committed to the work. |

---

## Section 6: FINAL CTA

```
Not sure which programme? Start with your free longevity report.

Get Your Free Report →
```
Links to `/report`

---

---

# PAGE 5: ABOUT `/about`

**Job:** Trust + human connection. Make Matthew feel like the person you'd want in your corner.

---

## Section 1: HERO / INTRO

**Layout:** Large photo of Matthew (left or full-width background). Text overlay or beside.

### Copy

**Headline:**
```
Matthew D'haemer
```

**Subtitle:**
```
Naturopath. Engineer. Longevity practitioner. Father of four.
```

---

## Section 2: THE STORY

### Copy

```
I've spent 25 years in holistic and preventative health. Before that, I trained as an engineer — which means I care about measurement, systems, and whether things actually work.

For the last decade, my focus has narrowed to one question: what can we actually do, practically and consistently, to change how we age?

Not the supplements-and-biohacking version. Not the "pay £15,000 for a battery of blood tests" version. The version that works for a parent with a full diary, a mortgage, and twenty minutes between school runs.

I'm 50. I have four children under 12. I ran my own longevity report. Biological age: 42.2. Ageing rate: 0.84 — meaning each year adds less than a year of biological wear. My strengths: high activity, good sleep, low stress, strong social connections. My flags: waist-to-height ratio just over the threshold, inconsistent energy, and minor injury patterns.

The report showed me exactly where to focus. That's what it does — cuts through noise and gives you the specific levers that matter most for you.

Longevity by Design is the programme I wish had existed when I started this work. It's not education about longevity — it's the system that builds your physical capability to actually live it.
```

---

## Section 3: CREDENTIALS

**Layout:** Clean horizontal bar or small grid. Icons optional.

```
• Qualified Naturopath
• Engineering Background
• 25+ Years in Holistic Health
• Decade Focused on Longevity Applications
• Member, International Iridology Practitioners Association (IIPA)
• Founder, IrisLab (iris photography equipment — ~2,000 practitioner network)
• Founder, Health Data Lab (AI-powered longevity assessments)
• Based in Lewes, East Sussex
```

---

## Section 4: PHILOSOPHY

### Copy

**Section heading:**
```
What I believe
```

```
Holistic health can be evidence-based. "Holistic" doesn't mean vague — it means considering the whole picture. But it must still answer the question: does it actually work?

Prevention beats reaction. Everyone invests in their health eventually. The question is whether you do it proactively — or after the crisis forces your hand.

Genetics are not destiny. Less than 20% of how you age is determined by your genes. The rest is modifiable — and that's where the opportunity lives.

The body is the starting point, not the whole story. Physical capability is the foundation. But health also touches how you think, how you recover, how you relate to stress, and what gives your life structure and purpose. I don't ignore those dimensions — but I don't pretend they replace the basics either.
```

---

## Section 5: ALTITUDING

### Copy (brief — footer-level positioning)

```
Longevity by Design is the foundation layer of Altituding.

The name comes from the idea that once you've built the physical foundation, your perspective shifts. Things that seemed impossible start becoming obvious. You gain altitude — literally and figuratively.

It starts with the body. Everything else follows.
```

---

## Section 6: CTA

```
Ready to see where you stand?

Get Your Free Longevity Report →
```
Links to `/report`

---

## Section 7: PHOTO OF MATTHEW (if available)

### Image spec

**Preferred real photos (Matthew to provide):**
1. Working in the Subud hall (coaching or demonstrating movement)
2. Outdoor portrait — South Downs or Lewes area backdrop
3. Candid with family or in the community (if comfortable)

**Placeholder AI images:**
```
[AI IMAGE PROMPT: Professional editorial photograph of a fit man in his early 50s in an outdoor Sussex landscape — rolling green hills, chalk cliffs or downs visible in background. Wearing a casual dark jacket over a simple shirt. Warm natural light, golden hour. Relaxed, confident posture. Shallow depth of field. Photorealistic.]
```

```
[AI IMAGE PROMPT: Interior of a bright, airy community hall with polished wooden floors and high windows. A man in his early 50s is demonstrating a controlled movement exercise to a small group of mixed-age adults (40s-60s). Natural light. Warm, professional atmosphere. No gym equipment — just open floor space and bodies in motion. Photorealistic.]
```

---

---

# IMAGE GENERATION: BREAKOUT PROMPT

The following images need generating. **Start a separate chat for this work** — paste the prompt below:

---

> **Prompt for new chat: AI Image Generation for Altituding Website**
>
> I'm building a website for "Altituding — Longevity by Design," a premium longevity and physical capability programme for adults aged 40–65. UK-based, calm and confident tone, premium but not luxury. Design reference: HOOKE London.
>
> I need AI-generated images for the following. For each, generate the image and provide it as a downloadable file. Use a consistent style: clean, modern, slightly desaturated editorial palette. Navy/charcoal as primary dark tones, with a warm accent (suggest burnt orange or teal). Photorealistic for people shots; clean infographic/diagram style for data visuals.
>
> **Images needed:**
>
> 1. **Homepage hero background (Option C):** Aerial view of rolling green Sussex countryside at golden hour, South Downs visible. Clean, expansive, optimistic. Slightly desaturated, editorial feel. No people. Evokes perspective, altitude, long view. Landscape orientation, 1920×1080 minimum.
>
> 2. **Trajectory comparison diagram:** Two trajectory lines on a subtle grid — one declining steadily (drift), one maintaining and gently rising (by design). Minimalist infographic. Navy and accent colour on white. No people. Data-visualisation aesthetic. Landscape, 1200×600.
>
> 3. **Time efficiency comparison:** Split-screen comparison. Left: clock showing 60 minutes with a faded figure. Right: clock showing 3 minutes with a vibrant figure. Minimalist, two-tone (grey vs accent). Infographic style. Landscape, 1200×600.
>
> 4. **5-step loop diagram:** Circular diagram showing Vision → Map → Priorities → Protocol → Prove → (back to Map). Minimalist flat design. Navy and accent colour on white. Arrows connecting steps. No people. Landscape, 1200×800.
>
> 5. **Take-off vs flying illustration:** Small aircraft taking off from a runway, transitioning into level flight. Two distinct phases. Aviation-blueprint aesthetic. Navy line art on white. Clean, elegant. Landscape, 1200×600.
>
> 6. **HDL report mockup:** Modern health report on a tablet screen, showing a radar/spider chart with 6–8 axes, a "biological age" number, and a trajectory line graph. Professional data viz. Blues and teals on white. No readable text — abstract/blurred labels. Portrait orientation, 800×1100.
>
> 7. **Matthew portrait placeholder:** Fit man in his early 50s, light stubble, dark henley shirt, standing in a bright community hall with wooden floors and natural window light. Warm, approachable. Shallow depth of field. Photorealistic. Portrait, 800×1200.
>
> 8. **Community hall session:** Interior of a bright, airy community hall. A man in his 50s demonstrating a controlled movement exercise to a small mixed-age group (40s–60s). Natural light. No gym equipment. Warm, professional. Landscape, 1600×900.
>
> 9. **Sussex landscape for About page:** Fit man in early 50s, outdoor Sussex landscape, rolling green hills or South Downs. Casual dark jacket, simple shirt. Golden hour light. Relaxed, confident. Shallow depth of field. Landscape, 1600×900.
>
> **Style consistency:** All images should feel like they belong on the same site. Same colour temperature, same level of desaturation, same editorial quality. Think premium health publication, not stock photo library.

---

---

# EMAIL SEQUENCE: BREAKOUT PROMPT

The post-report email sequence (5 emails, Brevo) needs its own chat. **Paste this prompt:**

---

> **Prompt for new chat: Post-Report Email Sequence for Altituding**
>
> I need a 5-email automated sequence sent via Brevo after someone completes their free HDL longevity report through the Altituding website (altituding.com). This is for the "Longevity by Design" programme.
>
> **Context (also see the attached website plan for full details):**
> - Target audience: health-conscious adults aged 40–65
> - They've just received a personalised longevity report showing biological age, trajectory indicators, and key leverage points
> - Goal: nurture them from "interesting free report" to "I should apply for a programme"
> - Tone: UK-credible, calm, direct, warm. No wellness fluff. No hype.
> - Programme tiers: Minimum (£399 founders / £499), Trajectory (£2,497, recommended), Signature (£9,997)
> - Founding cohort model: real seat limits, founders-only bonuses
>
> **Sequence timing:**
> 1. **Immediate:** Report delivery + how to read it
> 2. **Day 2:** One key insight from their report + what it means
> 3. **Day 5:** The 80/20 efficiency principle + one actionable lever they can start now
> 4. **Day 8:** Programme overview + founding cohort invitation
> 5. **Day 12:** Urgency — seats filling / founding rates won't last
>
> **Requirements:**
> - Subject lines for each email
> - Full email body copy, paste-ready for Brevo
> - Each email should be valuable standalone (not just a sales pitch)
> - Include a soft CTA in emails 1–3, stronger CTA in 4–5
> - Non-medical disclaimer in footer of each email
> - British English throughout
>
> Communication style: direct, no fluff, British English, concise. Treat the reader as intelligent. No "Hey [First Name]! 🎉" energy.

---

---

# LEGAL PAGES: BREAKOUT PROMPT

Privacy policy, T&Cs, and disclaimer need their own chat. **Paste this prompt:**

---

> **Prompt for new chat: Legal Pages for Altituding Website**
>
> I need draft legal pages for altituding.com — a UK-based longevity and physical capability programme ("Longevity by Design"). These are v1 drafts for launch; they'll be reviewed by a legal professional later.
>
> **Pages needed:**
>
> 1. **Privacy Policy** — GDPR-compliant. Covers: collection of health-related questionnaire data (special category under GDPR), email capture via Brevo, recording of sessions (video/audio), data retention windows, cookies (minimal — no ad tracking), rights (access, deletion, portability). Data controller: Matthew D'haemer / Altituding.
>
> 2. **Terms & Conditions** — Covers: programme participation (what's included, what's not), cancellation and refund policy (Matthew to confirm details), payment terms (instalments, what happens on missed payments), self-certification (participant confirms medical fitness or has obtained clearance), non-medical disclaimer (repeated), recording consent, intellectual property (programme materials), limitation of liability. Founding cohort terms (pricing/bonuses apply to first intake only).
>
> 3. **Disclaimer** — Standalone, also referenced in footer. Covers: not a medical service, no diagnosis/treatment/cure/prevention claims, HDL reports are estimates and coaching intelligence not medical testing, consult GP before starting, all outcomes depend on compliance, no guaranteed results.
>
> **Context:** UK-based business. Health data involved. Sessions recorded. Hybrid delivery (in-person + Zoom). Pricing includes instalment plans. Programme includes self-certification with mandatory GP clearance triggers for certain risk categories.
>
> **Format:** HTML-ready text with clear headings. British English. Plain language where possible (not impenetrable legalese). Each page should be standalone and paste-ready for the website.

---

---

# TEMPLATE SETUP & CODE: BREAKOUT PROMPT

For Quim to set up the Play template and begin building. **Paste this prompt:**

---

> **Prompt for new chat: Altituding Website — Template Setup & Build**
>
> I'm Quim, the developer building altituding.com. I work with HTML/CSS and GitHub. The site is for a UK-based longevity programme called "Longevity by Design."
>
> **Stack decided:**
> - Template: Play by TailGrids (github.com/TailGrids/play-tailwind) — free, Tailwind CSS
> - Hosting: Netlify (free tier) — handles forms, HTTPS, custom domain
> - Email: Brevo (integration via API or Zapier for form submissions)
> - Domain: altituding.com
>
> **What I need help with:**
>
> 1. **Fork and setup:** Step-by-step instructions to fork the Play template, set up Tailwind CSS (CDN for quick start, Vite for production), and deploy to Netlify with the custom domain.
>
> 2. **Site structure:** The site has 5 pages:
>    - Homepage `/` (7 sections + coming soon strip)
>    - Report gate `/report` (video embed + form → Brevo)
>    - How It Works `/how-it-works` (7 sections)
>    - Programmes `/programmes` (tier cards + comparison + FAQ accordion + CTA)
>    - About `/about` (story + credentials + philosophy)
>
> 3. **Components I need:** Hero section, stat callout cards, 3-column icon grid, two-column text+image sections, pricing/tier comparison cards with "recommended" highlight, FAQ accordion, form (name + email + text field), video embed section, credentials bar, footer with links + disclaimer.
>
> 4. **Forms:** Two forms needed:
>    - Report gate form (name, email, one question) → sends to Brevo
>    - Apply form (name, email, phone optional, programme dropdown, textarea) → Netlify Forms
>
> 5. **Design direction:** Premium, calm, clean. Reference: hooke.london. Colour palette: deep navy/charcoal primary, warm accent (burnt orange or teal), white backgrounds. Sans-serif typography (Inter or DM Sans). Generous whitespace. Mobile-first.
>
> I have the full content/copy document (attached as the build spec). Help me set up the template and start building page by page. Let's begin with the template setup and homepage.

---

---

# SUMMARY: WHAT'S IN THIS DOCUMENT vs WHAT'S IN SEPARATE CHATS

| This document covers | Separate chat needed |
|----------------------|---------------------|
| All page copy (5 pages, section by section) | AI image generation (9 images) |
| Image descriptions + AI generation prompts | Post-report email sequence (5 emails, Brevo) |
| Layout/component notes per section | Legal pages (privacy, T&Cs, disclaimer) |
| FAQ content | Template setup + code build (Quim) |
| Pricing display (all tiers, founders, payment plans) | |
| Navigation + footer structure | |
| Form specifications | |
| Design direction + references | |
| Tech stack summary | |
| Breakout prompts ready to paste | |

---

# MATTHEW'S BLOCKERS (unchanged — these hold up launch)

- [ ] Record 2–3 min video for `/report` (video brief in this doc)
- [ ] Provide photos (Matthew, Subud hall, any existing imagery)
- [ ] Confirm HDL questionnaire URL for report gate email
- [ ] Set up Brevo list: "Longevity by Design"
- [ ] Confirm altituding.com domain is ready for DNS pointing
- [ ] Confirm colour palette preference (navy + accent colour suggestions in this doc)
