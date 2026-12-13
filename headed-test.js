const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });  // HEADED mode!
  const page = await browser.newPage();

  await page.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await page.waitForLoadState('networkidle');

  // Click "Live Projects" tab
  await page.locator('button', { hasText: 'Live' }).first().click();
  await page.waitForTimeout(500);

  // Check 3 project cards are visible
  const projectCards = await page.locator('.group.relative').count();
  console.log('Live Projects - Project cards count:', projectCards);

  // Check for specific project names
  const mujeeb = await page.locator('text=Mujeeb Tailoring Workshop').count();
  const germanoil = await page.locator('text=Germanoil BD').count();
  const sabr = await page.locator('text=Sabr By Simran').count();
  console.log('Mujeeb Tailoring Workshop:', mujeeb);
  console.log('Germanoil BD:', germanoil);
  console.log('Sabr By Simran:', sabr);

  // Check for Live Site button
  const liveBtn = await page.locator('text=Visit Live Site').count();
  console.log('Live Site button count:', liveBtn);

  // Take screenshot
  await page.screenshot({ path: 'final_proof.png' });
  console.log('Screenshot saved: final_proof.png');

  // Keep browser open for user to see
  console.log('Browser staying open for 30 seconds...');
  await page.waitForTimeout(30000);
  // DON'T close browser - let user see it

})().catch(e => {
  console.error('Error:', e);
});