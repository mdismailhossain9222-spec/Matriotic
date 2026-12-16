const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 667 }, isMobile: true });
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
  
  // Check all header elements
  const headers = await page.locator("header").all();
  console.log("Number of headers:", headers.length);
  
  for (let i = 0; i < headers.length; i++) {
    const h = headers[i];
    const className = await h.getAttribute('class');
    const style = await h.getAttribute('style');
    const bg = await h.evaluate(el => getComputedStyle(el).backgroundColor);
    console.log(`Header ${i}: className="${className}" style="${style}" bg="${bg}"`);
  }
  
  await browser.close();
})();
