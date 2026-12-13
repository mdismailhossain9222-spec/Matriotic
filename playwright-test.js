const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/portfolio');
  await page.waitForLoadState('networkidle');

  // Check for Noctave image
  const noctaveImg = await page.locator('img[src="/images/Noctave.png"]').first();
  const noctaveExists = await noctaveImg.count() > 0;
  console.log('Noctave image exists:', noctaveExists);

  // Check for Real Projects section
  const realProjects = await page.locator('.py-20').first();
  const realProjectsExists = await realProjects.count() > 0;
  console.log('Real Projects section exists:', realProjectsExists);

  // Check for Demo Projects section
  const demoProjects = await page.locator('section.py-20.border-t').first();
  const demoProjectsExists = await demoProjects.count() > 0;
  console.log('Demo Projects section exists:', demoProjectsExists);

  // Take screenshot
  await page.screenshot({ path: 'portfolio-screenshot.png' });
  console.log('Screenshot saved');

  await browser.close();
})().catch(e => console.error('Error:', e));