/**
 * COOKIE BANNER CLOSE LATENCY MEASUREMENT
 * Measures click → banner DOM removal time
 * Runs 3x cold + warm, logs raw ms
 */

import { chromium } from '@playwright/test';

const COOKIE_BTN_XPATH = '//button[contains(., "Essential only")]';
const COOKIE_XPATH = '//button[contains(., "Essential only")]';
const BANNER_XPATH = '//div[contains(@class, "cookie-banner")]';

async function measureLatency(page, label) {
  console.log(`\n[TEST ${label}]`);
  const startTime = performance.now();

  // Click the "Essential only" button
  await page.click(COOKIE_BTN_XPATH);

  // How long until banner is no longer in DOM
  const domCheckStart = performance.now();

  let bannerVisible = true;
  let attempts = 0;
  const maxAttempts = 10;

  while (bannerVisible && attempts < maxAttempts) {
    bannerVisible = await page.evaluate(() => {
      const banner = document.querySelector('.cookie-banner');
      return banner && !banner.contains(document.activeElement);
    });
    if (bannerVisible) {
      await new Promise(resolve => setTimeout(resolve, 50));
      attempts++;
    }
  }

  const domCheckEnd = performance.now();
  const domCheckTime = Math.round(domCheckEnd - domCheckStart);

  // Full latency (click → gone)
  const endTime = performance.now();
  const totalLatency = Math.round(endTime - startTime);

  console.log(`  Click → gone: ${totalLatency}ms (click timestamp included)`);
  console.log(`  DOM check at click: ${domCheckTime}ms`);
  console.log(`  Attempts to verify removal: ${attempts}`);
  console.log(`  Actual click → removal: ${totalLatency - domCheckTime}ms`);
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    deviceScaleFactor: 2, // Retina on desktop
  });

  const page = await context.newPage();

  // Warm load: navigate twice
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });

  // STEP 1: COLD LATENTIES (3x per condition)
  console.log('\n=== COLD LATENCIES ===');

  for (let i = 1; i <= 3; i++) {
    await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    await page.waitForSelector(COOKIE_XPATH, { state: 'visible', timeout: 2000 });
    await measureLatency(page, `COLD ${i}`);

    // Keep context warm between runs
    await page.waitForTimeout(2000);
  }

  // STEP 2: WARM LATENCIES (3x after idling)
  console.log('\n=== WARM LATENCIES ===');

  // Set cookie to skip preloader, warm context
  await page.context().addCookies([
    {
      name: 'ms_session',
      value: 'warm',
      domain: '.matriotic.vercel.app',
      path: '/',
      httpOnly: true,
    },
  ]);

  for (let i = 1; i <= 3; i++) {
    await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
    await page.waitForSelector(COOKIE_XPATH, { state: 'visible', timeout: 2000 });
    await measureLatency(page, `WARM ${i}`);
  }

  await browser.close();
}

run().catch(console.error);
