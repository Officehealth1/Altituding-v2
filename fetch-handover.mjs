import { writeFileSync } from 'fs';

const BASE_URL = 'https://clearpath-template.framer.website';

const pages = [
  ['/', 'index.html'],
  ['/about', 'about/index.html'],
  ['/services', 'services/index.html'],
  ['/work', 'work/index.html'],
  ['/blog', 'blog/index.html'],
  ['/journal', 'journal/index.html'],
  ['/contact', 'contact/index.html'],
  ['/book-a-session', 'book-a-session/index.html'],
  ['/privacy-policy', 'privacy-policy/index.html'],
  ['/terms-of-use', 'terms-of-use/index.html'],
  ['/stories', 'stories/index.html'],
  ['/404', '404/index.html'],
  ['/journal/listening-to-yourself-again', 'journal/listening-to-yourself-again/index.html'],
  ['/journal/learning-to-pause-without-guilt', 'journal/learning-to-pause-without-guilt/index.html'],
  ['/journal/the-art-of-slowing-down', 'journal/the-art-of-slowing-down/index.html'],
  ['/journal/the-strength-in-letting-go', 'journal/the-strength-in-letting-go/index.html'],
  ['/journal/what-makes-therapy-work', 'journal/what-makes-therapy-work/index.html'],
  ['/stories/finding-balance-after-burnout', 'stories/finding-balance-after-burnout/index.html'],
  ['/stories/finding-each-other-again', 'stories/finding-each-other-again/index.html'],
  ['/stories/rewriting-success-on-his-own-terms', 'stories/rewriting-success-on-his-own-terms/index.html'],
  ['/stories/starting-over-and-finding-herself-in-the-process', 'stories/starting-over-and-finding-herself-in-the-process/index.html'],
  ['/stories/turning-down-the-noise', 'stories/turning-down-the-noise/index.html'],
];

const handoverData = {};

for (const [path, localPath] of pages) {
  const url = BASE_URL + path;
  try {
    const resp = await fetch(url);
    const html = await resp.text();
    const match = html.match(/<script type="framer\/handover" id="__framer__handoverData">([\s\S]*?)<\/script>/);
    if (match) {
      handoverData[localPath] = match[1];
      console.log(`${localPath}: handover data found (${match[1].length} chars)`);
    } else {
      handoverData[localPath] = null;
      console.log(`${localPath}: no handover data`);
    }
  } catch(e) {
    console.error(`${localPath}: FAILED`);
  }
}

writeFileSync('page-handover.json', JSON.stringify(handoverData, null, 2));
console.log('\nSaved to page-handover.json');
