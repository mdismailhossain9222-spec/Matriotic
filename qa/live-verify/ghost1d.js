/* STEP 1d: WebKit real iPhone 11 UA (dsf 3), screenshots at load times + scroll
   positions, innerText token search case-insensitive. */
const { webkit, devices } = require('playwright');
const fs = require('fs');

const CF = 'https://matriotic-web.mdismailhossain9222.workers.dev';
const OUT = 'qa/live-verify';

(async () => {
  const browser = await webkit.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 11'] }); // dsf 3, real UA
  const page = await ctx.newPage();
  const sw = await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) return 'no SW API';
    const regs = await navigator.serviceWorker.getRegistrations();
    return regs.map((r) => r.scope + ' | ' + r.active?.scriptURL);
  });
  console.log('SW registrations:', JSON.stringify(sw));

  await page.goto(CF + '/?v=3', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: OUT + '/ghost-t1s.png' });
  const t1000 = await page.evaluate(() => document.body.innerText);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: OUT + '/ghost-t2.5s.png' });
  const t2500 = await page.evaluate(() => document.body.innerText);

  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const positions = [];
  for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(h * frac));
    await page.waitForTimeout(700);
    const txt = await page.evaluate(() => document.body.innerText);
    const low = txt.toLowerCase();
    positions.push({
      frac,
      hasCommand: low.includes('command'),
      hasLaunchVideo: low.includes('launch video'),
      hasOneCommand: low.includes('one command'),
      h1Count: await page.evaluate(() => document.querySelectorAll('h1').length),
      videoCount: await page.evaluate(() => document.querySelectorAll('video').length),
    });
    await page.screenshot({ path: OUT + '/ghost-scroll-' + String(frac * 100).padStart(3, '0') + '.png' });
  }
  const scan = (label, txt) => {
    const low = txt.toLowerCase();
    console.log(label, '| command=' + low.includes('command'), '| launch=' + low.includes('launch'), '| one command=' + low.includes('one command'), '| len=' + txt.length);
  };
  scan('innerText@1.0s', t1000);
  scan('innerText@2.5s', t2500);
  console.log('scroll positions:', JSON.stringify(positions, null, 1));
  const proofMount = await page.evaluate(() => {
    const wrap = document.querySelector('.hidden.md\\\\:block');
    return {
      proofWrapperInDOM: !!wrap,
      proofWrapperDisplay: wrap ? getComputedStyle(wrap).display : 'absent',
      proofTextVisible: (() => { const el = Array.from(document.querySelectorAll('*')).find((e) => e.children.length === 0 && (e.textContent || '').includes('PROOF NOT PROMISES')); return el ? getComputedStyle(el).display !== 'none' : 'not-found'; })(),
    };
  });
  console.log('proof wrapper:', JSON.stringify(proofMount));
  await ctx.close();
  await browser.close();
  console.log('GHOST1D DONE');
})().catch((e) => { console.error('GHOST1D CRASH', e.message); process.exit(1); });
