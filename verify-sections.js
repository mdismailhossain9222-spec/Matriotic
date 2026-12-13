const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Navigate to portfolio page
  await page.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await page.waitForLoadState('networkidle');

  // Check for Production Projects section
  const productionSection = await page.locator('text=Production Projects').first();
  const productionExists = await productionSection.count() > 0;
  console.log('Production Projects section exists:', productionExists);

  // Check for Demo Projects section
  const demoSection = await page.locator('text=Design Lab').first();
  const demoExists = await demoSection.count() > 0;
  console.log('Design Lab section exists:', demoExists);

  // Check for Production Projects heading (from the Reveal component)
  const prodHeading = await page.locator('h2:text-is("Production Builds")').first();
  const prodHeadingExists = await prodHeading.count() > 0;
  console.log('Production Builds heading exists:', prodHeadingExists);

  // Check for Design Lab heading
  const demoHeading = await page.locator('h2:text-is("Design Lab")').first();
  const demoHeadingExists = await demoHeading.count() > 0;
  console.log('Design Lab heading exists:', demoHeadingExists);

  // Take screenshot
  await page.screenshot({ path: 'final_test.png' });
  console.log('Screenshot saved to: final_test.png');

  // Get page title
  const title = await page.title();
  console.log('Page title:', title);

  await browser.close();
})().catch(e => {
  console.error('Error:', e);
  process.exit(1);
});