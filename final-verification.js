const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });

  const page = await browser.newPage();
  await page.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await page.waitForLoadState('networkidle');

  // Click "Live Projects" tab
  await page.locator('button', { hasText: 'Live' }).first().click();
  await page.waitForTimeout(500);

  // Check that 3 project cards are visible
  const projectCards = await page.locator('.group.relative').count();
  console.log('Live Projects - Project cards count:', projectCards);

  // Check for specific project names
  const mujeeb = await page.locator('text=Mujeeb Tailoring Workshop').count();
  const germanoil = await page.locator('text=Germanoil BD').count();
  const sabr = await page.locator('text=Sabr By Simran').count();
  console.log('Mujeeb Tailoring Workshop:', mujeeb);
  console.log('Germanoil BD:', germanoil);
  console.log('Sabr By Simran:', sabr);

  // Take screenshot
  await page.screenshot({ path: 'live-projects-verified.png' });
  console.log('Screenshot saved: live-projects-verified.png');

  // Get page title
  const title = await page.title();
  console.log('Page title:', title);

  // Keep browser open for user to view
  console.log('Browser staying open for 30 seconds...');
  await page.waitForTimeout(30000);
  await browser.close();
})().catch(e => {
  console.error('Error:', e);
});