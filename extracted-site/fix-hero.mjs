/**
 * fix-hero.mjs
 * Fix homepage hero section in JS module so both toggle states show correct content.
 *
 * Replaces:
 * 1. Headline: "There may not be a single switch, Here's the good news" → "Your body is ageing..."
 * 2. Subhead: "closed loop" paragraph → build spec paragraph
 * 3. Balance label → Longevity (children: instances only, not displayName)
 */

import { readFileSync, writeFileSync } from 'fs';

const FILE = 'js/modules/EQBLxHpzcIdYzVNgHeiDYm-6iQe245bz6zZmkJ3PYIU.C174JQi-.mjs';
let content = readFileSync(FILE, 'utf8');
const origLen = content.length;
let changes = 0;

// Helper to count occurrences
const count = (hay, needle) => hay.split(needle).length - 1;

// === 1. HEADLINE ===
// Extract exact old headline by position anchors
const switchIdx = content.indexOf('single switch');
if (switchIdx === -1) {
  console.log('ERROR: "single switch" not found in file');
  process.exit(1);
}

// Find children:[ before the switch text
let headStart = switchIdx;
while (content.substring(headStart, headStart + 10) !== 'children:[') headStart--;

// Find })] after "good news"
const goodNewsIdx = content.indexOf('good news', switchIdx);
const headEnd = content.indexOf('})]', goodNewsIdx) + 3;

const oldHeadline = content.substring(headStart, headEnd);
const BS = String.fromCharCode(92); // literal backslash
const BT = String.fromCharCode(96); // backtick
const newHeadline = 'children:' + BT + 'Your body is ageing. Do you have a plan for' + BS + 'xA0that?' + BT;

console.log('=== Headline ===');
console.log('Old length:', oldHeadline.length, 'chars');
console.log('Occurrences:', count(content, oldHeadline));

content = content.split(oldHeadline).join(newHeadline);
console.log('Replaced. "single switch" gone:', !content.includes('single switch'));
changes++;

// === 2. SUBHEAD ===
const oldSubhead = 'Longevity by Design works as a closed loop ' + BS + 'u2014 not a one-off plan. Five steps. One system. Proof at every stage.';
const newSubhead = 'Longevity by Design is a measured, structured programme that builds the physical capability you' + BS + 'u2019ll need for your best decades ahead ' + BS + 'u2014 with a personalised proof loop that shows it working.';

console.log('\n=== Subhead ===');
console.log('Occurrences:', count(content, oldSubhead));

content = content.split(oldSubhead).join(newSubhead);
console.log('Replaced. "closed loop" gone:', !content.includes('closed loop'));
changes++;

// === 3. BALANCE → LONGEVITY (children: only) ===
const oldBal = 'children:' + BT + 'Balance' + BT;
const newBal = 'children:' + BT + 'Longevity' + BT;

console.log('\n=== Balance label ===');
const balCount = count(content, oldBal);
console.log('children:`Balance` occurrences:', balCount);

content = content.split(oldBal).join(newBal);
console.log('displayName:`Balance` intact:', content.includes('displayName=' + BT + 'Balance' + BT));
console.log('displayName:`Balance Toggle` intact:', content.includes('displayName=' + BT + 'Balance Toggle' + BT));
changes++;

// === WRITE ===
writeFileSync(FILE, content, 'utf8');

console.log('\n=== Summary ===');
console.log('Changes applied:', changes);
console.log('Size:', origLen, '→', content.length, '(diff:', content.length - origLen, ')');
console.log('Done.');
