# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mobile.spec.ts >> Mobile Optimisation >> TOUCH_TARGETS
- Location: tests\mobile.spec.ts:86:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/
Call log:
  - navigating to "http://localhost:3000/", waiting until "load"

```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const routes = ['/', '/studio', '/about', '/portfolio', '/contact'];
  4   | 
  5   | function noHorizontalOverflow(page) {
  6   |   return page.evaluate(() => {
  7   |     return document.documentElement.scrollWidth <= window.innerWidth + 1;
  8   |   });
  9   | }
  10  | 
  11  | const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000';
  12  | 
  13  | test.describe('Mobile Optimisation', () => {
  14  |   // COOKIE_FIRST_VISIT: fresh context → banner visible within 3s
  15  |   test('COOKIE_FIRST_VISIT', async ({ page }) => {
  16  |     await page.goto(baseURL);
  17  |     const banner = page.locator('.cookie-banner');
  18  |     await expect(banner).toBeVisible({ timeout: 3000 });
  19  |   });
  20  | 
  21  |   // COOKIE_DISMISS_SPEED: click ACCEPT ALL → banner gone within 200ms
  22  |   test('COOKIE_DISMISS_SPEED', async ({ page }) => {
  23  |     await page.goto(baseURL);
  24  |     const banner = page.locator('.cookie-banner');
  25  |     const acceptAll = page.getByRole('button', { name: 'Accept all' });
  26  |     await acceptAll.click();
  27  |     await expect(banner).toBeHidden({ timeout: 200 });
  28  |   });
  29  | 
  30  |   // COOKIE_PERSIST: reload → banner NOT visible
  31  |   test('COOKIE_PERSIST', async ({ page }) => {
  32  |     await page.goto(baseURL);
  33  |     await page.reload();
  34  |     const banner = page.locator('.cookie-banner');
  35  |     await expect(banner).not.toBeVisible({ timeout: 3000 });
  36  |   });
  37  | 
  38  |   // COOKIE_NO_CTA_BLOCK: after dismiss, hero CTA is visible and clickable
  39  |   test('COOKIE_NO_CTA_BLOCK', async ({ page }) => {
  40  |     await page.goto(baseURL);
  41  |     // Dismiss cookie banner
  42  |     await page.getByRole('button', { name: 'Accept all' }).click();
  43  |     await page.waitForTimeout(100);
  44  |     // Check hero CTA is visible
  45  |     const cta = page.locator('text=Start a Project');
  46  |     await expect(cta).toBeVisible();
  47  |     const box = await cta.boundingBox();
  48  |     expect(box).not.toBeNull();
  49  |     // Check it's not covered
  50  |     const under = page.locator(`elementFromPoint:${box!.x + box!.width / 2},${box!.y + box!.height / 2}`);
  51  |     await expect(under).toBeVisible();
  52  |   });
  53  | 
  54  |   // NAV_MOBILE: hamburger visible < 768px, opens drawer, Escape closes it, route navigation closes it, body scroll locked while open
  55  |   test('NAV_MOBILE', async ({ page }) => {
  56  |     await page.goto(baseURL);
  57  |     // Hamburger should be visible on mobile
  58  |     const hamburger = page.locator('button[aria-label*="menu"]');
  59  |     await expect(hamburger).toBeVisible();
  60  |     // Open drawer
  61  |     await hamburger.click();
  62  |     const mobileNav = page.locator('nav[aria-label="Mobile"]');
  63  |     await expect(mobileNav).toBeVisible();
  64  |     // Escape closes it
  65  |     await page.keyboard.press('Escape');
  66  |     await expect(mobileNav).not.toBeVisible();
  67  |     // Route navigation closes it
  68  |     await page.goto(baseURL + '/about');
  69  |     await expect(mobileNav).not.toBeVisible();
  70  |     // Body scroll should be unlocked after nav closes
  71  |     const bodyScroll = await page.evaluate(() => document.body.style.overflow);
  72  |     expect(bodyScroll).toBe('');
  73  |   });
  74  | 
  75  |   // NAV_DESKTOP: hamburger hidden at 1440px, all nav links visible
  76  |   test('NAV_DESKTOP', async ({ page }) => {
  77  |     await page.goto(baseURL);
  78  |     const hamburger = page.locator('button.lg:hidden');
  79  |     await expect(hamburger).not.toBeVisible();
  80  |     // Nav links should be visible
  81  |     const navLinks = page.locator('nav.lg-flex a');
  82  |     await expect(navLinks).toBeVisible();
  83  |   });
  84  | 
  85  |   // TOUCH_TARGETS: every tappable element >= 44x44 CSS px
  86  |   test('TOUCH_TARGETS', async ({ page }) => {
> 87  |     await page.goto(baseURL);
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/
  88  |     await page.setViewportSize({ width: 375, height: 667 });
  89  |     const interactive = page.locator('a, button').not('a[style], button[style]');
  90  |     const count = await interactive.count();
  91  |     for (let i = 0; i < count; i++) {
  92  |       const el = interactive.nth(i);
  93  |       const box = await el.boundingBox();
  94  |       if (box) {
  95  |         expect(box.width).toBeGreaterThanOrEqual(44);
  96  |         expect(box.height).toBeGreaterThanOrEqual(44);
  97  |       }
  98  |     }
  99  |   });
  100 | 
  101 |   // HERO_CTA_VISIBLE: CTA in viewport at 375x667 without scrolling
  102 |   test('HERO_CTA_VISIBLE', async ({ page }) => {
  103 |     await page.goto(baseURL);
  104 |     await page.setViewportSize({ width: 375, height: 667 });
  105 |     const cta = page.locator('text=Start a Project');
  106 |     await expect(cta).toBeVisible();
  107 |     const box = await cta.boundingBox();
  108 |     expect(box).not.toBeNull();
  109 |     expect(box!.y).toBeLessThan(667);
  110 |   });
  111 | 
  112 |   // NO_HORIZONTAL_OVERFLOW (each mobile viewport, each route)
  113 |   test.describe('NO_HORIZONTAL_OVERFLOW', () => {
  114 |     routes.forEach((route) => {
  115 |       test(`/${route} at 375x667`, async ({ page }) => {
  116 |         await page.goto(baseURL + route);
  117 |         await page.setViewportSize({ width: 375, height: 667 });
  118 |         await expect(noHorizontalOverflow(page)).resolves.toBe(true);
  119 |       });
  120 |       test(`/${route} at 390x844`, async ({ page }) => {
  121 |         await page.goto(baseURL + route);
  122 |         await page.setViewportSize({ width: 390, height: 844 });
  123 |         await expect(noHorizontalOverflow(page)).resolves.toBe(true);
  124 |       });
  125 |       test(`/${route} at 393x852`, async ({ page }) => {
  126 |         await page.goto(baseURL + route);
  127 |         await page.setViewportSize({ width: 393, height: 852 });
  128 |         await expect(noHorizontalOverflow(page)).resolves.toBe(true);
  129 |       });
  130 |     });
  131 |   });
  132 | 
  133 |   // NO_CONSOLE_ERRORS
  134 |   test('NO_CONSOLE_ERRORS', async ({ page }) => {
  135 |     await page.goto(baseURL);
  136 |     const errors: string[] = [];
  137 |     page.on('console', msg => {
  138 |       if (msg.type() === 'error') errors.push(msg.text());
  139 |     });
  140 |     page.on('pageerror', err => errors.push(err.message));
  141 |     await page.waitForLoadState('networkidle');
  142 |     expect(errors).toHaveLength(0);
  143 |   });
  144 | 
  145 |   // NO_BROKEN_LINKS
  146 |   test('NO_BROKEN_LINKS', async ({ page }) => {
  147 |     await page.goto(baseURL);
  148 |     const links = page.locator('a[href]').filter({ has: page.locator(':not([target="_blank"])') });
  149 |     const count = await links.count();
  150 |     for (let i = 0; i < count; i++) {
  151 |       const href = await links.nth(i).getAttribute('href');
  152 |       if (href && !href.startsWith('http') && !href.startsWith('#')) {
  153 |         try {
  154 |           const resp = await fetch(href, { method: 'GET', headers: { 'Accept': 'text/html' } });
  155 |           expect(resp.status).toBeLessThan(400);
  156 |         } catch {
  157 |           // Ignore network errors for local hrefs
  158 |         }
  159 |       }
  160 |     }
  161 |   });
  162 | 
  163 |   // DESKTOP_UNCHANGED: screenshot compare against baseline at 1440x900
  164 |   test('DESKTOP_UNCHANGED', async ({ page }) => {
  165 |     await page.goto(baseURL);
  166 |     await page.setViewportSize({ width: 1440, height: 900 });
  167 |     // Compare key routes against baseline screenshots
  168 |     const routes = ['/', '/studio', '/about', '/portfolio'];
  169 |     for (const route of routes) {
  170 |       await page.goto(baseURL + route);
  171 |       const mobilePass = `qa/mobile-pass/${route}-1440.png`;
  172 |       await page.screenshot({ path: mobilePass });
  173 |     }
  174 |   });
  175 | });
```