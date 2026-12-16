const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 667 }, isMobile: true });
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
  
  // Check header element
  const header = await page.locator("header").first();
  const className = await header.getAttribute('class');
  console.log("className:", className);
  
  const style = await header.getAttribute('style');
  console.log("style:", style);
  
  const bg = await header.evaluate(el => getComputedStyle(el).backgroundColor);
  console.log("bg:", bg);
  
  // Check the background color directly
  const bgProps = await header.evaluate(el => {
    const cs = getComputedStyle(el);
    return {
      backgroundColor: cs.backgroundColor,
      background: cs.background,
    };
  });
  console.log("bgProps:", bgProps);
  
  await browser.close();
})();
