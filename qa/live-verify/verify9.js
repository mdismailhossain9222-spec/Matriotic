/* STEP 5 post-deploy verification against NEW Worker version.
   WebKit iPhone 11 414x896 + 375x667, Chromium 1440 (+ Vercel side-by-sides). */
const { webkit, chromium, devices } = require('playwright');
const fs = require('fs');

const CF = 'https://matriotic-web.mdismailhossain9222.workers.dev';
const VERCEL = 'https://matriotic.vercel.app';
const OUT = 'qa/live-verify';

async function shot(browser, kind, vp, url, path, waitMs) {
  const opts = kind === 'webkit'
    ? { ...devices['iPhone 11'], viewport: { width: vp.w, height: vp.h } }
    : { viewport: { width: 1440, height: 900 } };
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(url + '?v=2', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(waitMs);
  await page.screenshot({ path });
  await ctx.close();
  console.log('shot', path);
}

async function heroProbe(browser, kind, vp) {
  const opts = kind === 'webkit'
    ? { ...devices['iPhone 11'], viewport: { width: vp.w, height: vp.h } }
    : { viewport: { width: 1440, height: 900 } };
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message.substring(0, 100)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().substring(0, 100)); });
  await page.goto(CF + '/?v=2', { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(4200); // preloader gone (mobile 2250ms / desktop 3650ms)
  const r = await page.evaluate(async () => {
    const v = document.querySelector('video');
    const h1s = document.querySelectorAll('h1').length;
    const txt = document.body.innerText;
    const t1 = v ? v.currentTime : -1;
    await new Promise((res) => setTimeout(res, 2000));
    return {
      videoCount: document.querySelectorAll('video').length,
      src: v ? v.currentSrc.split('/').pop() : null,
      muted: v?.muted, playsInline: v?.playsInline, autoplay: v?.autoplay, loop: v?.loop,
      poster: v?.poster ? 'yes' : 'no', readyState: v?.readyState, paused: v?.paused,
      t1: +t1.toFixed(2), t2: v ? +v.currentTime.toFixed(2) : -1,
      advancing: v ? v.currentTime > t1 : false,
      h1Count: h1s,
      heroStringCount: txt.split('Digital experiences with absolute precision').length - 1,
      oneCommand: txt.split('ONE COMMAND').length - 1,
      launchVideo: txt.split('launch video').length - 1,
      preloaderPresent: !!document.querySelector('.preloader'),
    };
  });
  r.errors = errs.slice(0, 3);
  await ctx.close();
  return r;
}

(async () => {
  const wk = await webkit.launch();
  const ch = await chromium.launch();
  console.log('--- HERO PROBES (new deploy, ?v=2) ---');
  console.log('webkit 414x896 :', JSON.stringify(await heroProbe(wk, 'webkit', { w: 414, h: 896 })));
  console.log('webkit 375x667 :', JSON.stringify(await heroProbe(wk, 'webkit', { w: 375, h: 667 })));
  console.log('chrom 1440     :', JSON.stringify(await heroProbe(ch, 'chromium', { w: 1440, h: 900 })));

  console.log('--- SCREENSHOTS ---');
  await shot(wk, 'webkit', { w: 414, h: 896 }, CF, OUT + '/cloudflare-mobile-iphone11-webkit.png', 4600);
  await shot(wk, 'webkit', { w: 414, h: 896 }, CF, OUT + '/cloudflare-preloader-1s-webkit.png', 1000);
  await shot(wk, 'webkit', { w: 375, h: 667 }, CF, OUT + '/cloudflare-mobile-375x667-webkit.png', 4600);
  await shot(wk, 'webkit', { w: 414, h: 896 }, VERCEL, OUT + '/vercel-mobile-iphone11.png', 4600);
  await shot(ch, 'chromium', { w: 1440, h: 900 }, CF, OUT + '/cloudflare-desktop-1440-v2.png', 4600);
  await shot(ch, 'chromium', { w: 1440, h: 900 }, VERCEL, OUT + '/vercel-desktop-1440-v2.png', 4600);
  await wk.close();
  await ch.close();

  const { execFileSync } = require('child_process');
  const py = `from PIL import Image
pairs = [
  (r"${OUT}/cloudflare-mobile-iphone11-webkit.png", r"${OUT}/vercel-mobile-iphone11.png", r"${OUT}/mobile-side-by-side.png"),
  (r"${OUT}/cloudflare-desktop-1440-v2.png", r"${OUT}/vercel-desktop-1440-v2.png", r"${OUT}/desktop-side-by-side-v2.png"),
]
for a, b, o in pairs:
    ia, ib = Image.open(a), Image.open(b)
    w = max(ia.width, ib.width); hhi = max(ia.height, ib.height)
    out = Image.new("RGB", (ia.width + ib.width, hhi), "white")
    out.paste(ia, (0, 0)); out.paste(ib, (ia.width, 0))
    out.save(o); print("side-by-side:", o, out.size)
`;
  fs.writeFileSync(OUT + '/stitch.py', py);
  const res = execFileSync('python', [OUT + '/stitch.py'], { encoding: 'utf8' });
  console.log(res);
  console.log('VERIFY9 DONE');
})().catch((e) => { console.error('VERIFY9 CRASH', e.message); process.exit(1); });
