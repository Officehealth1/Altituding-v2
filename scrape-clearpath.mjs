import scrape from 'website-scraper';
import PuppeteerPlugin from 'website-scraper-puppeteer';

const options = {
  urls: [
    'https://clearpath-template.framer.website/',
    'https://clearpath-template.framer.website/about',
    'https://clearpath-template.framer.website/services',
    'https://clearpath-template.framer.website/work',
    'https://clearpath-template.framer.website/blog',
    'https://clearpath-template.framer.website/contact',
  ],
  urlFilter: (url) => {
    // Only download resources from the framer site and its CDN
    return (
      url.includes('clearpath-template.framer.website') ||
      url.includes('framerusercontent.com') ||
      url.includes('fonts.googleapis.com') ||
      url.includes('fonts.gstatic.com')
    );
  },
  directory: './clearpath-site',
  recursive: true,
  maxRecursiveDepth: 5,
  maxDepth: 5,
  prettifyUrls: true,
  filenameGenerator: 'bySiteStructure',
  requestConcurrency: 3,
  plugins: [
    new PuppeteerPlugin({
      launchOptions: {
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      },
      scrollToBottom: {
        timeout: 15000,
        viewportN: 10,
      },
      blockNavigation: false,
    }),
  ],
};

console.log('Starting scrape of clearpath-template.framer.website...');
console.log('This may take a few minutes as Puppeteer renders each page.\n');

try {
  const result = await scrape(options);
  console.log(`\nDone! Scraped ${result.length} resources.`);
  console.log('Output saved to: ./clearpath-site/');
} catch (err) {
  console.error('Scrape failed:', err.message);
  process.exit(1);
}
