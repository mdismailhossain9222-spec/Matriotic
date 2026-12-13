const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });

  // ===== Test 1: Demo Projects Tab =====
  const demoPage = await browser.newPage();
  demoPage.setViewportSize({ width: 1920, height: 1080 });
  await demoPage.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await demoPage.waitForLoadState('networkidle');

  // Click "Demo Projects" tab
  await demoPage.locator('button', { hasText: 'Demo' }).first().click();
  await demoPage.waitForTimeout(300);

  // Check that projects show up
  const demoProjectCards = await demoPage.locator('.group.relative').count();
  console.log('Demo Projects - Project cards count:', demoProjectCards);

  // Check for specific project names
  const sonder = await demoPage.locator('text=SØNDER').count();
  const aureq = await demoPage.locator('text=Aureq').count();
  const noctave = await demoPage.locator('text=Noctave').count();
  const aeris = await demoPage.locator('text=AERIS One').count();
  console.log('Demo - SØNDER:', sonder, 'Aureq:', aureq, 'Noctave:', noctave, 'AERIS One:', aeris);

  await demoPage.screenshot({ path: 'demo-tab.png' });
  console.log('Demo tab screenshot: demo-tab.png');
  console.log('Demo tab: All 9 projects should show');
  await demoPage.close();

  // ===== Test 2: Live Projects Tab =====
  const livePage = await browser.newPage();
  livePage.setViewportSize({ width: 1920, height: 1080 });
  await livePage.goto('http://localhost:3000/portfolio', {
    waitUntil: 'networkidle',
    timeout: 60000
  });
  await livePage.waitForLoadState('networkidle');

  // Click "Live Projects" tab
  await livePage.locator('button', { hasText: 'Live' }).first().click();
  await livePage.waitForTimeout(300);

  // Check that NO project cards are shown (placeholder should appear)
  const liveProjectCards = await livePage.locator('.group.relative').count();
  console.log('Live Projects - Project cards count:', liveProjectCards);

  // Check for placeholder text
  const placeholder = await livePage.locator('text=New production builds launching soon').count();
  console.log('Live - Placeholder text count:', placeholder);

  const noProjects = await livePage.locator('text=No concept projects available').count();
  console.log('Live - No concept text count:', noProjects);

  await livePage.screenshot({ path: 'live-tab.png' });
  console.log('Live tab screenshot: live-tab.png');
  console.log('Live tab: Placeholder should show, no projects');
  await livePage.close();

  console.log('\n=== VERIFICATION SUMMARY ===');
  console.log('Demo tab: Should show all 9 projects (AERIS One, LIA, ARKHE, Flowline, IZ Café, Workout Club, SØNDER, Aureq, Noctave)');
  console.log('Live tab: Should show placeholder text only, no project cards');

  await browser.close();
})().catch(e => {
  console.error('Error:', e);
  process.exit(1);
});