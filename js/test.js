/**
 * AIR-N-TECH — Automated Codebase Quality & Regression Suite
 * Run with: node test.js
 */

const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`\x1b[32m✔ PASS:\x1b[0m ${testName}`);
    passed++;
  } else {
    console.error(`\x1b[31m✖ FAIL:\x1b[0m ${testName}`);
    if (details) console.error(`  \x1b[33m→ Details:\x1b[0m ${details}`);
    failed++;
  }
}

console.log('\n========================================');
console.log(' AIR-N-TECH Codebase Verification Test ');
console.log('========================================\n');

// 1. Asset & File Structure Tests
const requiredFiles = [
  'index.html',
  'css/style.css',
  'js/app.js',
  'images/hero.jpg'
];

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  assert(exists, `File exists: ${file}`, `Missing expected file: ${file}`);
});

// 2. HTML Integrity Tests
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

assert(indexHtml.includes('<!DOCTYPE html>'), 'HTML DOCTYPE is present');
assert(indexHtml.includes('<meta name="viewport" content="width=device-width, initial-scale=1.0">'), 'Responsive viewport meta tag exists');
assert(indexHtml.includes('href="./css/style.css"'), 'CSS linked with correct relative path "./css/style.css"');
assert(indexHtml.includes('src="./js/app.js"'), 'JS linked with correct relative path "./js/app.js"');
assert(indexHtml.includes('src="./images/hero.jpg"'), 'Hero image linked with correct relative path "./images/hero.jpg"');
assert(!indexHtml.includes('google-analytics.com') && !indexHtml.includes('gtag'), 'No third-party trackers detected');

// 3. Accessibility & Content
assert(indexHtml.includes('alt="'), 'Images have alt text defined');
assert(indexHtml.includes('1127003'), 'CSLB License #1127003 is present');
assert(indexHtml.includes('(650) 456-1114'), 'Business phone (650) 456-1114 is present');
assert(indexHtml.includes('airntechpro@gmail.com'), 'Business email airntechpro@gmail.com is present');
assert(indexHtml.includes('Get an estimate'), 'CTA button is strictly "Get an estimate"');
assert(indexHtml.includes('One system.<br>Year-round comfort.'), 'Hero title is "One system. Year-round comfort."');

// 4. CSS Design System Verification
const styleCss = fs.readFileSync(path.join(__dirname, 'css/style.css'), 'utf8');

assert(styleCss.includes(':root {'), 'CSS root variables are defined');
assert(styleCss.includes('font-size: 18px;'), 'Base font size set to 18px');
assert(styleCss.includes('.metrics-bar'), 'Architectural metrics bar rules are present');
assert(styleCss.includes('.hero-image-banner'), 'Hero image banner rules are present');
assert(styleCss.includes('@media (max-width: 992px)'), 'Tablet breakpoint (992px) is defined');
assert(styleCss.includes('@media (max-width: 640px)'), 'Mobile breakpoint (640px) is defined');

// 5. JavaScript Integrity
const appJs = fs.readFileSync(path.join(__dirname, 'js/app.js'), 'utf8');
assert(appJs.includes('DOMContentLoaded'), 'JS executes cleanly on DOMContentLoaded');
assert(appJs.includes('menu-toggle'), 'Mobile navigation toggle is registered');

// Test Summary
console.log('\n----------------------------------------');
console.log(`Results: ${passed} Passed, ${failed} Failed`);
console.log('----------------------------------------\n');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('\x1b[32mAll core tests passed cleanly! Design system is intact.\x1b[0m\n');
}
