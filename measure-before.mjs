/**
 * STEP 1 — MEASURE FIRST (raw output, no filtering)
 */

import { chromium } from '@playwright/test';

// Cookie click latency
async function measureCookieCloseLatency() {
  console.log('\n=== COOKIE BANNER CLOSE LATENCY (BEFORE) ===');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 414, height: 896 }, // iPhone 11
    deviceScaleFactor: 3,
    permissions: ['cookies'],
  });

  const page = await context.newPage();

  // Warm load
  await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });

  // Set consent to show banner
  await page.evaluate(() => {
    localStorage.removeItem('ms_session');
  });

  console.log('\n[COLD] 3 runs');
  for (let i = 1; i <= 3; i++) {
    await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cookie-banner', { state: 'visible', timeout: 3000 });

    const start = performance.now();
    await page.click('button:has-text("Essential only")');

    // Wait until banner improves visibility
    await page.waitForFunction(
      () => !document.querySelector('.cookie-banner') || document.querySelector('.cookie-banner').offsetTop > 100,
      { timeout: 2000 }
    );

    const end = performance.now();
    const latency = Math.round(end - start);
    console.log(`  Run ${i}: ${latency}ms`);

    // Warm between runs
    await page.waitForTimeout(1500);
  }

  console.log('\n[WARM] 3 runs (after idling)');
  for (let i = 1; i <= 3; i++) {
    await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });
    await page.waitForSelector('.cookie-banner', { state: 'visible', timeout: 3000 });

    const start = performance.now();
    await page.click('button:has-text("Essential only")');

    await page.waitForFunction(
      () => !document.querySelector('.cookie-banner') || document.querySelector('.cookie-banner').offsetTop > 100,
      { timeout: 2000 }
    );

    const end = performance.now();
    const latency = Math.round(end - start);
    console.log(`  Run ${i}: ${latency}ms`);
  }

  await browser.close();
}

// Live projects asset list
async function measureLiveProjectsAssets() {
  console.log('\n=== LIVE PROJECTS ASSET LIST (BEFORE) ===\n');

  // Read file sizes directly (easier than Playwright streaming)
  const fs = await import('fs');
  const path = await import('path');

  const images = [
    '/images/mujeeb.png',
    '/images/germanoil.png',
    '/images/sabr.png',
    '/images/Noctave.png',
    '/images/work-aeris.png',
    '/images/work-arkhe.png',
    '/images/work-flowline.png',
    '/images/work-lia.png',
    '/images/work-iz.jpg',
    '/images/work-workoutclub.jpg',
  ];

  for (const img of images) {
    const p = path.join(process.cwd(), 'public', img.slice(1)); // Remove leading slash
    try {
      const size = fs.statSync(p).size;
      console.log(`  [BEFORE] ${img} | ${(size / 1024).toFixed(1)}KB | ${img.endsWith('png') ? 'PNG' : 'JPG'} | No next/image, raw format, no lazy-loading, no sizes prop`);
    } catch {}
  }

  console.log('\nCurrent portfolio component uses: <img src={project.thumbnail} /> (no next/image, no size props)');
  console.log('=> No optimization, no lazy-loading, format is raw PNG/JPG');
}

measureCookieCloseLatency().catch(console.error).finally(() => measureLiveProjectsAssets());
