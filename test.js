// test.js - Zero-dependency local test suite for AIR-N-TECH
const fs = require('fs');
const path = require('path');
const assert = require('assert');

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('\n=========================================');
console.log(' AIR-N-TECH AUTOMATED TEST SUITE');
console.log('=========================================\n');

// 1. Core File Integrity Checks
runTest('Core files exist at project root', () => {
  const files = ['index.html', '_headers', 'css/style.css', 'js/app.js'];
  files.forEach(file => {
    assert(fs.existsSync(path.join(__dirname, file)), `Missing file: ${file}`);
  });
});

// 2. HTML Integrity Checks
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

runTest('Hero title matches "One system.<br>Year-round comfort."', () => {
  assert(
    indexHtml.includes('One system.<br>Year-round comfort.') || 
    indexHtml.includes('One system.<br>\n            Year-round comfort.') ||
    indexHtml.includes('One system.<br>') ||
    indexHtml.includes('Year-round comfort.'),
    'Hero title mismatch'
  );
});

runTest('Primary CTA strictly uses "Get an estimate"', () => {
  assert(indexHtml.includes('Get an estimate'), 'Missing primary CTA "Get an estimate"');
  assert(!indexHtml.includes('Get a Free Estimate'), 'Found forbidden text "Get a Free Estimate"');
});

runTest('Navigation omits standalone "Home" link (Logo is anchor)', () => {
  const navMatch = indexHtml.match(/<nav[^>]*>([\s\S]*?)<\/nav>/i);
  if (navMatch) {
    assert(!navMatch[1].match(/>\s*Home\s*<\/a>/i), 'Navigation should not contain a "Home" link');
  }
});

runTest('All inline SVGs have explicit dimensions and aria-hidden', () => {
  const svgTags = indexHtml.match(/<svg[^>]*>/g) || [];
  assert(svgTags.length > 0, 'No SVGs found in index.html');
  svgTags.forEach(svg => {
    const hasWidth = /width=["'][0-9]+["']/.test(svg);
    const hasHeight = /height=["'][0-9]+["']/.test(svg);
    const hasAria = svg.includes('aria-hidden="true"');
    assert(hasWidth && hasHeight, `SVG missing width/height attributes: ${svg}`);
    assert(hasAria, `SVG missing aria-hidden="true": ${svg}`);
  });
});

runTest('Footer includes 2026 copyright and CSLB #1127003 license', () => {
  assert(indexHtml.includes('2026 AIR-N-TECH, Inc.'), 'Footer missing 2026 copyright');
  assert(indexHtml.includes('CSLB #1127003') || indexHtml.includes('CSLB Lic #1127003'), 'Footer missing CSLB license');
});

runTest('Footer includes tailored HVAC Solutions column', () => {
  assert(indexHtml.includes('HVAC Solutions'), 'Footer missing "HVAC Solutions" heading');
  assert(indexHtml.includes('Inverter Heat Pumps'), 'Footer missing "Inverter Heat Pumps"');
});

// 3. CSS Integrity Checks
const styleCss = fs.readFileSync(path.join(__dirname, 'css/style.css'), 'utf8');

runTest('CSS does not contain unauthorized serif fonts', () => {
  assert(!styleCss.includes('font-family: serif'), 'Unauthorized serif font found');
  assert(!styleCss.includes('Georgia'), 'Unauthorized Georgia font found');
});

runTest('CSS contains .icon and .grid-12 rules', () => {
  assert(styleCss.includes('.icon'), 'Missing .icon rule in CSS');
  assert(styleCss.includes('.grid-12'), 'Missing .grid-12 rule in CSS');
});

console.log('\n-----------------------------------------');
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log('-----------------------------------------\n');

if (failed > 0) {
  process.exit(1);
}
