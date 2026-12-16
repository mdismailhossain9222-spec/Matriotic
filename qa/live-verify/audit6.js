/* STEP 6 audit: WebKit iPhone 11 + 375x667, Chromium 1440. Cloudflare vs Vercel.
   Detectors: text-overlap, horiz overflow, duplicate hero strings, video probe,
   console/failed/404. Raw values printed. */
const { webkit, chromium, devices } = require('playwright');

const CF = 'https://matriotic-web.mdismailhossain9222.workers.dev';
const VERCEL = 'https://matriotic.vercel.app';
const ROUTES = ['/', '/about', '/portfolio', '/services', '/contact', '/pricing'];

const OVERLAP_FN = () => {
  const allow = (el) => {
    if (el.closest('header')) return true; // sticky header may legitimately overlay
    if (el.classList && (el.classList.contains('marquee-track') || el.closest('.marquee-track'))) return true;
    const nav = el.closest('[aria-label="Mobile"]');
    if (nav) return true;
    return false;
  };
  const els = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = walker.nextNode())) {
    const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) continue;
    const text = (n.textContent || '').trim();
    if (!text || n.children.length > 0) continue; // leaf text elements only
    const r = n.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    if (r.bottom < 0 || r.top > innerHeight * 3) continue; // hero region focus guard
    els.push({
      sel: n.tagName.toLowerCase() + (n.className && typeof n.className === 'string' ? '.' + n.className.split(' ').slice(0, 2).join('.') : ''),
      text: text.substring(0, 40),
      r: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      allow: allow(n),
    });
  }
  const hits = [];
  for (let i = 0; i < els.length; i++) {
    for (let j = i + 1; j < els.length; j++) {
      const a = els[i].r, b = els[j].r;
      const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
      const oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
      const area = ox * oy;
      if (area > 120 && ox > 8 && oy > 4 && !els[i].allow && !els[j].allow) {
        hits.push({ a: els[i].sel + ' "' + els[i].text + '" ' + JSON.stringify(a), b: els[j].sel + ' "' + els[j].text + '" ' + JSON.stringify(b), area: Math.round(area) });
      }
    }
  }
  return hits;
};

async function auditPage(browser, kind, base, route, vp) {
  const ctxOpts = kind === 'webkit'
    ? { ...devices['iPhone 11'], viewport: { width: vp.w, height: vp.h } }
    : { viewport: { width: 1440, height: 900 } };
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errors = [];
  const failed = [];
  page.on('pageerror', (e) => errors.push(e.message.substring(0, 120)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().substring(0, 120)); });
  page.on('requestfailed', (r) => failed.push('REQFAIL ' + r.url().substring(0, 100)));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url().substring(0, 100)); });
  await page.goto(base + route, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const overlaps = route === '/' ? await page.evaluate(OVERLAP_FN) : [];
  const dup = await page.evaluate(() => {
    const counts = {};
    for (const s of ['Digital experiences with absolute precision', 'ONE COMMAND', 'launch video']) {
      counts[s] = document.body.innerText.split(s).length - 1;
    }
    const h1s = Array.from(document.querySelectorAll('h1')).map((h) => h.textContent.trim().substring(0, 60));
    return { counts, h1s };
  });
  let video = null;
  if (route === '/') {
    video = await page.evaluate(async () => {
      const v = document.querySelector('video');
      if (!v) return { count: 0 };
      const t1 = v.currentTime;
      await new Promise((r) => setTimeout(r, 2000));
      return {
        count: document.querySelectorAll('video').length,
        muted: v.muted, playsInline: v.playsInline, autoplay: v.autoplay, loop: v.loop,
        poster: v.poster ? 'yes' : 'no', readyState: v.readyState, paused: v.paused,
        currentTime1: +t1.toFixed(2), currentTime2: +v.currentTime.toFixed(2),
        advancing: v.currentTime > t1,
      };
    });
  }
  await ctx.close();
  return { overflow, overlapCount: overlaps.length, overlaps: overlaps.slice(0, 6), dup, video, errors: errors.slice(0, 4), failed: failed.slice(0, 6) };
}

(async () => {
  const wkb = await webkit.launch();
  const chb = await chromium.launch();
  const runs = [
    ['webkit', wkb, CF, 'iPhone11-414x896', { w: 414, h: 896 }],
    ['webkit', wkb, CF, 'SE-375x667', { w: 375, h: 667 }],
    ['chromium', chb, CF, 'Desktop-1440', { w: 1440, h: 900 }],
    ['webkit', wkb, VERCEL, 'iPhone11-414x896', { w: 414, h: 896 }],
  ];
  for (const [kind, browser, base, label, vp] of runs) {
    console.log('\n===== ' + kind.toUpperCase() + ' ' + label + ' @ ' + base + ' =====');
    for (const route of ROUTES) {
      const r = await auditPage(browser, kind, base, route, vp);
      console.log(route,
        '| overflow=' + r.overflow,
        '| overlaps=' + r.overlapCount,
        '| h1=' + JSON.stringify(r.dup.h1s),
        '| dupCounts=' + JSON.stringify(r.dup.counts));
      if (r.overlaps.length) for (const o of r.overlaps) console.log('  OVERLAP area=' + o.area, 'A:', o.a, '|| B:', o.b);
      if (r.video) console.log('  VIDEO', JSON.stringify(r.video));
      if (r.errors.length) console.log('  ERRORS', JSON.stringify(r.errors));
      if (r.failed.length) console.log('  FAILED', JSON.stringify(r.failed));
    }
  }
  await wkb.close();
  await chb.close();
})().catch((e) => { console.error('AUDIT CRASH', e.message); process.exit(1); });
