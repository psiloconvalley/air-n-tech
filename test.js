const fs = require('fs');
const path = require('path');
const assert = require('assert');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
    passed++;
  } catch (err) {
    console.error(`  \x1b[31m✗\x1b[0m ${name}`);
    console.error(`    \x1b[33mError: ${err.message}\x1b[0m`);
    failed++;
  }
}

console.log('\n=========================================');
console.log(' AIR-N-TECH MULTI-PAGE TEST SUITE');
console.log('=========================================\n');

const PAGES = ['index.html', 'services.html', 'installation.html', 'affiliate.html', 'areas.html', 'contact.html'];
const REQUIRED_FILES = [...PAGES, 'css/style.css', 'js/app.js'];

// 1. File Inventory
test('All 6 pages and assets exist at project root', () => {
  REQUIRED_FILES.forEach(file => {
    const filePath = path.join(__dirname, file);
    assert(fs.existsSync(filePath), `Missing critical file: ${file}`);
  });
});

// 2. Document & Meta Checks Across All Pages
test('All HTML pages have valid doctype, title, and meta description', () => {
  PAGES.forEach(page => {
    const html = fs.readFileSync(path.join(__dirname, page), 'utf-8');
    assert(html.startsWith('<!DOCTYPE html>'), `${page} must start with <!DOCTYPE html>`);
    assert(html.includes('<html lang="en">'), `${page} must have <html lang="en">`);
    assert(/<title>.+<\/title>/.test(html), `${page} is missing a valid <title>`);
    assert(/<meta\s+name="description"\s+content="[^"]+"/.test(html), `${page} is missing <meta name="description">`);
  });
});

// 3. Top Announcement Banner Parity
test('All HTML pages include the standardized Top Announcement Banner', () => {
  const bannerPhrase = 'Bay Area heating &amp; cooling · Service · Repair · Installation · Licensed &amp; insured';
  const altBannerPhrase = 'Bay Area heating & cooling · Service · Repair · Installation · Licensed & insured';
  PAGES.forEach(page => {
    const html = fs.readFileSync(path.join(__dirname, page), 'utf-8');
    const hasBanner = html.includes(bannerPhrase) || html.includes(altBannerPhrase);
    assert(hasBanner, `${page} is missing the standardized top announcement banner`);
  });
});

// 4. Header & Navigation Parity
test('All HTML pages have standard header, brand anchor, and 5 nav links', () => {
  const navTargets = ['./services.html', './installation.html', './affiliate.html', './areas.html', './contact.html'];
  PAGES.forEach(page => {
    const html = fs.readFileSync(path.join(__dirname, page), 'utf-8');
    assert(html.includes('class="brand"'), `${page} is missing brand logo class`);
    assert(!/>Home<\/a>/i.test(html), `${page} must not have a standalone "Home" link in nav`);
    navTargets.forEach(target => {
      assert(html.includes(`href="${target}"`), `${page} missing nav target ${target}`);
    });
    assert(html.includes('Get an estimate'), `${page} missing "Get an estimate" primary CTA in header`);
  });
});

// 5. Footer & Legal Parity
test('All HTML pages have standard footer with 2026 copyright & CSLB #1127003', () => {
  PAGES.forEach(page => {
    const html = fs.readFileSync(path.join(__dirname, page), 'utf-8');
    assert(html.includes('1127003'), `${page} footer is missing CSLB License #1127003`);
    assert(html.includes('2026 AIR-N-TECH, Inc.'), `${page} footer is missing 2026 copyright`);
    assert(html.includes('(650) 456-1114'), `${page} footer is missing primary telephone`);
    assert(html.includes('airntechpro@gmail.com'), `${page} footer is missing contact email`);
  });
});

// 6. Internal Link Verification
test('All internal links point to existing files on disk', () => {
  const internalLinkRegex = /href="(\.\/[a-zA-Z0-9_-]+\.html)"/g;
  PAGES.forEach(page => {
    const html = fs.readFileSync(path.join(__dirname, page), 'utf-8');
    let match;
    while ((match = internalLinkRegex.exec(html)) !== null) {
      const linkPath = path.join(__dirname, match[1]);
      assert(fs.existsSync(linkPath), `${page} contains broken internal link: ${match[1]}`);
    }
  });
});

// 7. CSS Rules and System Typography
test('CSS uses system typography and contains grid utilities', () => {
  const css = fs.readFileSync(path.join(__dirname, 'css/style.css'), 'utf-8');
  assert(!css.toLowerCase().includes('font-family: serif'), 'CSS contains unauthorized serif font');
  assert(css.includes('.grid-12'), 'CSS missing .grid-12 grid utility');
  assert(css.includes('.top-banner'), 'CSS missing .top-banner styling');
  assert(css.includes('--bg-primary'), 'CSS missing design token CSS variables');
});

console.log('-----------------------------------------');
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log('-----------------------------------------\n');

process.exit(failed > 0 ? 1 : 0);
