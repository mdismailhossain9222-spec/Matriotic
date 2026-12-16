import { test, expect } from "@playwright/test";

const LIVE = process.env.PLAYWRIGHT_LIVE_URL || 'https://81662542.matriotic.pages.dev';
const ROUTES = ["/", "/about", "/portfolio", "/services", "/contact"];
const VIEWPORTS = [
  { name: "iPhone SE", width: 375, height: 667 },
  { name: "iPhone 14", width: 390, height: 844 },
  { name: "Pixel 7", width: 393, height: 852 },
];

for (const vp of VIEWPORTS) {
  test.describe(vp.name, () => {
    test.use({ viewport: { width: vp.width, height: vp.height }, hasTouch: true, isMobile: true });

    for (const route of ROUTES) {
      test(`${route} — no horizontal overflow`, async ({ page }) => {
        await page.goto(LIVE + route, { waitUntil: "networkidle" });
        const diff = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        );
        expect(diff).toBeLessThanOrEqual(1);
      });

      test(`${route} — no console errors`, async ({ page }) => {
        const errors: string[] = [];
        page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
        page.on("pageerror", (e) => errors.push(e.message));
        await page.goto(LIVE + route, { waitUntil: "networkidle" });
        await page.waitForTimeout(1500);
        expect(errors).toEqual([]);
      });
    }

    test("header is opaque", async ({ page }) => {
      await page.goto(LIVE, { waitUntil: "networkidle" });
      const bg = await page
        .locator("header")
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundColor);
      const nums = bg.match(/rgba?\(([^)]+)\)/);
      if (!nums) throw new Error("no bg");
      const parts = nums[1].split(",").map((s) => parseFloat(s.trim()));
      const alpha = parts.length === 4 ? parts[3] : 1;
      expect(alpha).toBe(1);
    });

    test("drawer locks body and closes on Escape", async ({ page }) => {
      await page.goto(LIVE, { waitUntil: "networkidle" });
      const burger = page
        .locator('button[aria-label*="enu" i], button[aria-expanded]')
        .first();
      await burger.click();
      await page.waitForTimeout(400);
      const locked = await page.evaluate(() => document.body.style.position === "fixed");
      expect(locked).toBe(true);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(400);
      const unlocked = await page.evaluate(() => document.body.style.position !== "fixed");
      expect(unlocked).toBe(true);
    });

    test("PROOF NOT PROMISES section hidden on mobile", async ({ page }) => {
      await page.goto(LIVE, { waitUntil: "networkidle" });
      const heading = page.getByText(/proof not promises/i).first();
      const visible = await heading.isVisible().catch(() => false);
      expect(visible).toBe(false);
    });
  });
}