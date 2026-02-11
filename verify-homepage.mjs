import { readFileSync } from 'fs';

const html = readFileSync('extracted-site/index.html', 'utf8');
let pass = 0, fail = 0;

function check(label, text) {
  if (html.includes(text)) {
    pass++;
  } else {
    fail++;
    console.log("FAIL:", label);
  }
}

function absent(label, text) {
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(">[^<]*" + escaped + "[^<]*<", "gi");
  let m;
  let found = false;
  while ((m = re.exec(html)) !== null) {
    const ctx = m[0];
    // Skip matches inside script/JSON blobs
    if (ctx.startsWith(">[{")) continue;
    const prior = html.substring(Math.max(0, m.index - 500), m.index);
    if (prior.includes("<script") && !prior.includes("</script>")) continue;
    found = true;
    fail++;
    console.log("FAIL (should be absent):", label, "->", ctx.substring(0, 120));
    break;
  }
  if (!found) pass++;
}

console.log("=== Content Presence Checks ===");

// Section 2
check("Sec2: The Reality label", ">The Reality</p>");
check("Sec2: Numbers heading", "The numbers most people don\u2019t see");
check("Sec2: muscle mass subheading", "3\u20138% of muscle mass per decade");
check("Sec2: good news heading", "Here\u2019s the good news");
check("Sec2: 80% modifiable", "The other 80%+ is modifiable");

// Section 3
check("Sec3: system not lecture", ">A system, not a lecture</");
check("Sec3: method card desc", "how we measure, build, and prove");

// Section 4
check("Sec4: Efficiency label", ">Efficiency</p>");
check("Sec4: right inputs (span)", "right\u00a0inputs.");
check("Sec4: See full method link", "See the full method");

// Section 5
check("Sec5: Is this for you label", ">Is this for you?<");
check("Sec5: This is for you heading", "This is for you if");
check("Sec5: 40-65 text", "40\u201365 and want to stay physically capable");
check("Sec5: Compare programmes link", "Compare programmes");

// Section 6
check("Sec6: closed loop intro", "closed loop");
check("Sec6: Measure heading", ">Measure</h3>");
check("Sec6: Build heading", ">Build</h3>");
check("Sec6: Prove heading", ">Prove</h3>");
check("Sec6: biological age text", "estimated biological age");
check("Sec6: safety-gated", "Safety-gated throughout");
check("Sec6: feedback loop", "feedback loop");

// Section 7
check("Sec7: CTA heading", "the one physical thing");
check("Sec7: CTA heading 80", "doing at&nbsp;80?");
check("Sec7: longevity report body", "personalised longevity report shows you");

// Section 8
check("Sec8: Matthew title", "Naturopath, Engineer, Longevity Practitioner");
check("Sec8: 25 years", "25 years in holistic health");
check("Sec8: bio age 42.2", "biological age 42.2");
check("Sec8: ageing rate", "ageing rate 0.84");

// Section 9
check("Sec9: Coming Soon label", ">Coming Soon<");
check("Sec9: Lewes heading", "Weekly open sessions in Lewes");
check("Sec9: Join community link", "Join the community");

// Section 10
check("Sec10: Longevity heading", "Insights for Longevity, Capability");
check("Sec10: practical tools body", "practical tools for building physical capability");

// Section 11
check("Sec11: programme numbers heading", "programme in");
check("Sec11: 25+ years stat", "25+");
check("Sec11: 80%+ stat", "80%+");
check("Sec11: Matthew bio age stat", "Matthew");

// Section 12 FAQ
check("Sec12: FAQ Q1 (injured)", "What if I get injured");
check("Sec12: FAQ Q1 answer", "safety-gated");
check("Sec12: FAQ Q2 (fitness)", "What fitness level");
check("Sec12: FAQ Q2 answer", "adapts to your starting point");
check("Sec12: FAQ Q3 (medical)", "Is this a medical programme");
check("Sec12: FAQ Q4 (time)", "How much time does this take");
check("Sec12: FAQ Q5 (tiers)", "Minimum and Trajectory");
check("Sec12: FAQ Q6 (report)", "longevity report?");

// Section 14 Form
check("Sec14: Get started label", ">Get started</p>");
check("Sec14: where you stand heading", "Ready to see where");
check("Sec14: form intro", "Start with your free longevity report");

// Section 15 Footer
check("Sec15: footer heading", "Build the foundation");
check("Sec15: footer desc", "Longevity by Design");

// Meta
check("Meta: description updated", "Altituding \u2014 Longevity by Design");

console.log("\n=== Absence Checks (therapy language) ===");
absent("No therapy in visible text", "therapy");
absent("No healing in visible text", "healing");
absent("No emotional well-being", "emotional well-being");
absent("No counselling", "counselling");
absent("No coaching session", "coaching session");
absent("No burnout", "burnout");
absent("No ClearPath in visible text", "ClearPath");

console.log(`\n=== Results: ${pass} pass, ${fail} fail ===`);
