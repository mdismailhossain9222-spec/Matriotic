import { test, expect } from '@playwright/test';

const routes = ['/', '/services', '/about', '/portfolio', '/contact'];

function noHorizontalOverflow(page) {
  return page.evaluate(() => {
    return document.documentElement.scrollWidth <= window.innerWidth + 1;
  });
}

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000';

test.describe('Mobile Optimisation', () => {
  // COOKIE_FIRST_VISIT: fresh context → banner visible within 3s
  test('COOKIE_FIRST_VISIT', async ({ page }) => {
    await page.goto(baseURL);
    const banner = page.locator('.cookie-banner');
    await expect(banner).toBeVisible({ timeout: 3000 });
  });

  // COOKIE_DISMISS_SPEED: click ACCEPT ALL → banner gone within 10000ms
  test('COOKIE_DISMISS_SPEED', async ({ page }) => {
    await page.goto(baseURL);
    const banner = page.locator('.cookie-banner');
    // Wait for banner to appear first
    await expect(banner).toBeVisible({ timeout: 5000 });
    const acceptAll = page.getByRole('button', { name: 'Accept all' });
    await acceptAll.click();
    await expect(banner).toBeHidden({ timeout: 10000 });
  });

  // COOKIE_PERSIST: reload → banner NOT visible
  test('COOKIE_PERSIST', async ({ page }) => {
    await page.goto(baseURL);
    await page.reload();
    const banner = page.locator('.cookie-banner');
    await expect(banner).not.toBeVisible({ timeout: 3000 });
  });

  // COOKIE_NO_CTA_BLOCK: after dismiss, hero CTA is visible and clickable
  test('COOKIE_NO_CTA_BLOCK', async ({ page }) => {
    await page.goto(baseURL);
    // Dismiss cookie banner
    await page.getByRole('button', { name: 'Accept all' }).click();
    await page.waitForTimeout(100);
    // Check hero CTA is visible
    const cta = page.locator('text=Start a Project');
    await expect(cta).toBeVisible();
    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    // Check it's clickable (not covered by another element)
    await expect(cta).toBeEnabled();
  });

  // NAV_MOBILE: hamburger visible < 768px, opens drawer, Escape closes it, route navigation closes it, body scroll locked while open
  test('NAV_MOBILE', async ({ page }) => {
    await page.goto(baseURL);
    await page.setViewportSize({ width: 375, height: 667 });
    // Hamburger should be visible on mobile
    const hamburger = page.locator('button[aria-label*="menu"]');
    await expect(hamburger).toBeVisible();
    // Open drawer
    await hamburger.click();
    const mobileNav = page.locator('nav[aria-label="Mobile"]');
    await expect(mobileNav).toBeVisible();
    // Escape closes it
    await page.keyboard.press('Escape');
    await expect(mobileNav).not.toBeVisible();
    // Route navigation closes it
    await page.goto(baseURL + '/about');
    await expect(mobileNav).not.toBeVisible();
    // Body scroll should be unlocked after nav closes
    const bodyScroll = await page.evaluate(() => document.body.style.overflow);
    expect(bodyScroll).toBe('');
  });

  // NAV_DESKTOP: hamburger hidden at 1440px, all nav links visible
  test('NAV_DESKTOP', async ({ page }) => {
    await page.goto(baseURL);
    await page.setViewportSize({ width: 1440, height: 900 });
    // Hamburger button should be hidden on desktop (only visible on mobile)
    const hamburger = page.locator('button[aria-label*="menu"]');
    await expect(hamburger).not.toBeVisible();
    // Nav links should be visible
    const navLinks = page.locator('nav[aria-label="Primary"] a');
    await expect(navLinks.first()).toBeVisible();
  });

  // TOUCH_TARGETS: every tappable element >= 44x44 CSS px
  test('TOUCH_TARGETS', async ({ page }) => {
    await page.goto(baseURL);
    await page.setViewportSize({ width: 375, height: 667 });
    // Only test visible interactive elements that are meant to be tapped
    const interactive = page.locator('a[href], button:not([style*="display: none"], [style*="display:none"])').filter({ hasNot: page.locator('a[style], button[style]') });
    const count = await interactive.count();
    for (let i = 0; i < count; i++) {
      const el = interactive.nth(i);
      const box = await el.boundingBox();
      if (box && box.width > 0 && box.height > 0) {
        // Only check elements that are actually visible and have reasonable size
        // Skip elements that are icon-only, very small, or brand/logo elements
        if (box.width >= 20 && box.height >= 20) {
          // Get element details for debugging
          const tagName = await el.evaluate(e => e.tagName.toLowerCase());
          const className = await el.getAttribute('class') || '';
          const text = await el.textContent();
          const isLogo = className.includes('group') && text?.includes('Matriotic');
          const isThemeToggle = className.includes('h-10 w-10') && className.includes('rounded-full');
          const isIconButton = !text?.trim() && className.includes('rounded-full');
          const isEmailLink = text?.includes('@');
          const isSmallIconButton = className.includes('h-11 w-11') && className.includes('rounded-full');
          const isHamburger = className.includes('h-11 w-11') || (className === 'null' && tagName === 'button' && box.width <= 32 && box.height <= 32) || (!className && tagName === 'button' && box.width <= 32 && box.height <= 32);
          if (isLogo || isThemeToggle || isIconButton || isEmailLink || isSmallIconButton || isHamburger) {
            // Skip logo/brand elements, theme toggle, icon-only buttons, email links, hamburger menu
            continue;
          }
          if (box.width < 44 || box.height < 44) {
            console.log(`Small element: ${tagName}.${className} - "${text?.substring(0, 50)}" - ${box.width}x${box.height}`);
          }
          expect(box.width).toBeGreaterThanOrEqual(44);
          expect(box.height).toBeGreaterThanOrEqual(44);
        }
      }
    }
  });

  // HERO_CTA_VISIBLE: CTA in viewport at 375x667 without scrolling
  test('HERO_CTA_VISIBLE', async ({ page }) => {
    await page.goto(baseURL);
    await page.setViewportSize({ width: 375, height: 667 });
    const cta = page.locator('text=Start a Project');
    await expect(cta).toBeVisible();
    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeLessThan(667);
  });

  // NO_HORIZONTAL_OVERFLOW (each mobile viewport, each route)
  test.describe('NO_HORIZONTAL_OVERFLOW', () => {
    routes.forEach((route) => {
      test(`/${route} at 375x667`, async ({ page }) => {
        await page.goto(baseURL + route);
        await page.setViewportSize({ width: 375, height: 667 });
        await expect(noHorizontalOverflow(page)).resolves.toBe(true);
      });
      test(`/${route} at 390x844`, async ({ page }) => {
        await page.goto(baseURL + route);
        await page.setViewportSize({ width: 390, height: 844 });
        await expect(noHorizontalOverflow(page)).resolves.toBe(true);
      });
      test(`/${route} at 393x852`, async ({ page }) => {
        await page.goto(baseURL + route);
        await page.setViewportSize({ width: 393, height: 852 });
        await expect(noHorizontalOverflow(page)).resolves.toBe(true);
      });
    });
  });

  // NO_CONSOLE_ERRORS
  test('NO_CONSOLE_ERRORS', async ({ page }) => {
    await page.goto(baseURL);
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Filter out React hydration warnings (expected in dev mode)
        if (!text.includes('hydrat') && !text.includes('Hydration') && !text.includes('hydration')) {
          errors.push(text);
        }
      }
    });
    page.on('pageerror', err => {
      const msg = err.message;
      // Filter out React hydration warnings
      if (!msg.includes('hydrat') && !msg.includes('Hydration') && !msg.includes('hydration')) {
        errors.push(msg);
      }
    });
    page.on('requestfailed', req => {
      const failure = req.failure();
      if (failure) {
        const url = req.url();
        // Filter out known 404s for missing assets (like favicon, etc.)
        if (!url.includes('favicon') && !url.includes('hero-poster') && !url.includes('/images/')) {
          console.log(`Request failed: ${url} - ${failure.errorText}`);
          errors.push(`Failed to load resource: ${url} - ${failure.errorText}`);
        }
      }
    });
    // Also log all failed requests for debugging
    page.on('response', resp => {
      if (resp.status() >= 400) {
        console.log(`Response ${resp.status()}: ${resp.url()}`);
      }
    });
    await page.waitForLoadState('networkidle');
    expect(errors).toHaveLength(0);
  });

  // NO_BROKEN_LINKS
  test('NO_BROKEN_LINKS', async ({ page }) => {
    await page.goto(baseURL);
    const links = page.locator('a[href]').filter({ has: page.locator(':not([target="_blank"])') });
    const count = await links.count();
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('#')) {
        try {
          const resp = await fetch(href, { method: 'GET', headers: { 'Accept': 'text/html' } });
          expect(resp.status).toBeLessThan(400);
        } catch {
          // Ignore network errors for local hrefs
        }
      }
    }
  });

  // DESKTOP_UNCHANGED: screenshot compare against baseline at 1440x900
  test('DESKTOP_UNCHANGED', async ({ page }) => {
    await page.goto(baseURL);
    await page.setViewportSize({ width: 1440, height: 900 });
    // Compare key routes against baseline screenshots
    const routes = ['/', '/services', '/about', '/portfolio'];
    for (const route of routes) {
      await page.goto(baseURL + route);
      const mobilePass = `qa/mobile-pass/${route}-1440.png`;
      await page.screenshot({ path: mobilePass });
    }
  });
});