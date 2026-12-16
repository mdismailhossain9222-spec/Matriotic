const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 667 }, isMobile: true });
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
  const bg = await page.locator("header").first().evaluate(el => getComputedStyle(el).backgroundColor);
  console.log("bg:", bg);
  await browser.close();
})();
