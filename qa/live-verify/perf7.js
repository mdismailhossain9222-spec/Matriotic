/* STEP 7 baseline: raw PerformanceObserver + navigation/resource timing.
   Mobile: WebKit iPhone 11 + CDP not available in WebKit -> use Chromium mobile
   emulation WITH network throttling (Slow 4G) + 4x CPU via CDP for the
   throttled run; WebKit unthrottled for engine truth. Desktop: Chromium 1440. */
const { chromium, webkit, devices } = require('playwright');

const CF = 'https://matriotic-web.mdismailhossain9222.workers.dev';

async function measure(browser, opts, label, throttle) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  if (throttle) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 750, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8,
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  await page.goto(CF + '/', { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(4000);
  const data = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const res = performance.getEntriesByType('resource').map((r) => ({
      name: r.name.split('/').slice(-2).join('/').substring(0, 70),
      size: r.transferSize || r.encodedBodySize || 0,
      dur: Math.round(r.duration),
      type: r.initiatorType,
    }));
    res.sort((a, b) => b.size - a.size);
    const total = res.reduce((s, r) => s + r.size, 0);
    const byType = {};
    for (const r of res) byType[r.type] = (byType[r.type] || 0) + r.size;
    let lcp =performance.getEntriesByType('largest-contentful-paint').pop()?.startTime || 0;
    let cls = 0;
    try {
      const shifts = performance.getEntriesByType('layout-shift').filter((e) => !e.hadRecentInput);
      cls = shifts.reduce((s, e) => s + e.value, 0);
    } catch {}
    return {
      ttfb: Math.round(nav.responseStart || 0),
      fcp: Math.round((performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint') || {}).startTime || 0),
      lcp: Math.round(lcp),
      cls: +cls.toFixed(3),
      dcl: Math.round(nav.domContentLoadedEventEnd || 0),
      load: Math.round(nav.loadEventEnd || 0),
      totalKB: Math.round(total / 1024),
      count: res.length,
      byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])),
      top10: res.slice(0, 10),
    };
  });
  console.log('\n===== PERF ' + label + ' =====');
  console.log('TTFB=' + data.ttfb + 'ms FCP=' + data.fcp + 'ms LCP=' + data.lcp + 'ms CLS=' + data.cls + ' DCL=' + data.dcl + 'ms LOAD=' + data.load + 'ms');
  console.log('TOTAL ' + data.totalKB + 'KB across ' + data.count + ' resources. By type KB: ' + JSON.stringify(data.byTypeKB));
  for (const r of data.top10) console.log('  ' + String(Math.round(r.size / 1024)).padStart(6) + 'KB ' + r.dur + 'ms ' + r.type.padEnd(10) + ' ' + r.name);
  await ctx.close();
  return data;
}

(async () => {
  const ch = await chromium.launch();
  const mobileOpts = { ...devices['Pixel 7'], viewport: { width: 414, height: 896 } };
  const base = await measure(ch, mobileOpts, 'Mobile unthrottled (Chromium 414x896)', false);
  const slow = await measure(ch, mobileOpts, 'Mobile Slow-4G throttled + 4xCPU (Chromium 414x896)', true);
  await measure(ch, { viewport: { width: 1440, height: 900 } }, 'Desktop 1440 (Chromium, unthrottled)', false);
  await ch.close();
  const wk = await webkit.launch();
  await measure(wk, { ...devices['iPhone 11'] }, 'Mobile iPhone 11 (WebKit, unthrottled)', false);
  await wk.close();
})().catch((e) => { console.error('PERF CRASH', e.message); process.exit(1); });
