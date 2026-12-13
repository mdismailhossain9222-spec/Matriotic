const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const results = [];

  // ===== MOBILE (iPhone 13: 390x844) =====
  const mobile = await browser.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto('http://localhost:3000/portfolio', { waitUntil: 'networkidle', timeout: 60000 });
  await mobile.waitForLoadState('networkidle');
  await mobile.screenshot({ path: 'mobile-portfolio.png' });
  console.log('Saved: mobile-portfolio.png');
  await mobile.goto('http://localhost:3000/about', { waitUntil: 'networkidle', timeout: 60000 });
  await mobile.waitForLoadState('networkidle');
  await mobile.screenshot({ path: 'mobile-about.png' });
  console.log('Saved: mobile-about.png');
  await mobile.close();

  // ===== DESKTOP (1920x1080) =====
  const desktop = await browser.newPage();
  await desktop.setViewportSize({ width: 1920, height: 1080 });
  await desktop.goto('http://localhost:3000/portfolio', { waitUntil: 'networkidle', timeout: 60000 });
  await desktop.waitForLoadState('networkidle');
  await desktop.screenshot({ path: 'desktop-portfolio.png' });
  console.log('Saved: desktop-portfolio.png');
  await desktop.goto('http://localhost:3000/about', { waitUntil: 'networkidle', timeout: 60000 });
  await desktop.waitForLoadState('networkidle');
  await desktop.screenshot({ path: 'desktop-about.png' });
  console.log('Saved: desktop-about.png');
  await desktop.close();

  await browser.close();
  console.log('\nAll 4 screenshots captured.');
})().catch(e => {
  console.error('Error:', e);
  process.exit(1);
});
