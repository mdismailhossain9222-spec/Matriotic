const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });

  // ===== Desktop View (1920x1080) =====
  const desktopPage = await browser.newPage();
  desktopPage.setViewportSize({ width: 1920, height: 1080 });
  await desktopPage.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await desktopPage.waitForLoadState('networkidle');

  // Click "Demo Projects" tab using partial match
  await desktopPage.locator('button', { hasText: 'Demo' }).first().click();
  await desktopPage.waitForTimeout(300);

  await desktopPage.screenshot({ path: 'desktop-screenshot.png' });
  console.log('Desktop screenshot saved: desktop-screenshot.png');
  console.log('Desktop tab active: Demo Projects');
  await desktopPage.close();

  // ===== Mobile View (iPhone 13: 390x844) =====
  const mobilePage = await browser.newPage();
  mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await mobilePage.waitForLoadState('networkidle');

  // Click "Demo Projects" tab
  await mobilePage.locator('button', { hasText: 'Demo' }).first().click();
  await mobilePage.waitForTimeout(300);

  await mobilePage.screenshot({ path: 'mobile-screenshot.png' });
  console.log('Mobile screenshot saved: mobile-screenshot.png');
  console.log('Mobile tab active: Demo Projects');
  await mobilePage.close();

  console.log('\nBoth screenshots captured successfully!');
  console.log('Desktop: 1920x1080 - Demo Projects tab active');
  console.log('Mobile: 390x844 - 1-column layout');

  await browser.close();
})().catch(e => {
  console.error('Error:', e);
  process.exit(1);
});