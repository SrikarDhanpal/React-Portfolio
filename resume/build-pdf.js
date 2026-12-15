#!/usr/bin/env node
/*
 * Renders resume/resume.html to:
 *   resume/Srikar_Dhanpal_Resume.pdf          (the resume deliverable)
 *   public/assets/Srikar_Dhanpal_Resume.pdf   (served by the portfolio's "Download resume" button)
 *
 * Usage:  node resume/build-pdf.js
 * Needs Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`).
 * Alternative without Node: open resume/resume.html in Chrome -> Print -> Save as PDF
 * (A4, margins "Default", background graphics off), then copy it to both paths above.
 */
const path = require('path');
const fs = require('fs');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (e) {
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

(async () => {
  const src = path.join(__dirname, 'resume.html');
  const out = path.join(__dirname, 'Srikar_Dhanpal_Resume.pdf');
  const pub = path.join(__dirname, '..', 'public', 'assets', 'Srikar_Dhanpal_Resume.pdf');

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await browser.close();

  fs.copyFileSync(out, pub);
  console.log('Wrote', path.relative(process.cwd(), out), 'and', path.relative(process.cwd(), pub));
})();
