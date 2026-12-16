const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const cf = 'https://matriotic-web.mdismailhossain9222.workers.dev';
  const ctx = await browser.newContext({
    viewport: { width: 375, height: 667 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  const page = await ctx.newPage();
  await page.goto(cf + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);

  const state = () =>
    page.evaluate(() => ({
      navPresent: !!document.querySelector('nav[aria-label="Mobile"]'),
      bodyPos: document.body.style.position,
      bodyOverflow: document.body.style.overflow,
      scrollY: Math.round(window.scrollY),
    }));

  await page.locator('button[aria-label="Open menu"]').click();
  await page.waitForTimeout(600);
  const open = await state();

  // Drawer-internal close button is the LAST "Close menu" in DOM order
  // (header toggle shares the label while open).
  await page.locator('button[aria-label="Close menu"]').last().click();
  await page.waitForTimeout(700);
  const afterTapClose = await state();

  await page.locator('button[aria-label="Open menu"]').click();
  await page.waitForTimeout(600);
  const reopened = await state();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(700);
  const afterEscape = await state();

  console.log(JSON.stringify({ open, afterTapClose, reopened, afterEscape }, null, 2));
  await browser.close();
})().catch((e) => {
  console.error('CHECK FAILED:', e.message);
  process.exit(1);
});
