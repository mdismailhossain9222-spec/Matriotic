const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Navigate to portfolio page, wait for network idle
  await page.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await page.waitForLoadState('networkidle');

  // Check for Real Projects section
  const realProjects = await page.locator('text=Real Projects').first();
  const realProjectsExists = await realProjects.count() > 0;
  console.log('Real Projects section exists:', realProjectsExists);

  // Check for Demo Projects section
  const demoProjects = await page.locator('text=Demo Projects').first();
  const demoProjectsExists = await demoProjects.count() > 0;
  console.log('Demo Projects section exists:', demoProjectsExists);

  // Check for Noctave text
  const noctaveText = await page.locator('text=Noctave').first();
  const noctaveExists = await noctaveText.count() > 0;
  console.log('Noctave text exists:', noctaveExists);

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