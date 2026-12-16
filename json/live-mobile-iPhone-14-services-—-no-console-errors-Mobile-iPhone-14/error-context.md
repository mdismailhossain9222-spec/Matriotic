# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: live-mobile.spec.ts >> iPhone 14 >> /services — no console errors
- Location: tests\live-mobile.spec.ts:24:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://matriotic.vercel.app/services", waiting until "networkidle"

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const LIVE = "https://matriotic.vercel.app";
  4  | const ROUTES = ["/", "/about", "/portfolio", "/services", "/contact"];
  5  | const VIEWPORTS = [
  6  |   { name: "iPhone SE", width: 375, height: 667 },
  7  |   { name: "iPhone 14", width: 390, height: 844 },
  8  |   { name: "Pixel 7", width: 393, height: 852 },
  9  | ];
  10 | 
  11 | for (const vp of VIEWPORTS) {
  12 |   test.describe(vp.name, () => {
  13 |     test.use({ viewport: { width: vp.width, height: vp.height }, hasTouch: true, isMobile: true });
  14 | 
  15 |     for (const route of ROUTES) {
  16 |       test(`${route} — no horizontal overflow`, async ({ page }) => {
  17 |         await page.goto(LIVE + route, { waitUntil: "networkidle" });
  18 |         const diff = await page.evaluate(
  19 |           () => document.documentElement.scrollWidth - window.innerWidth
  20 |         );
  21 |         expect(diff).toBeLessThanOrEqual(1);
  22 |       });
  23 | 
  24 |       test(`${route} — no console errors`, async ({ page }) => {
  25 |         const errors: string[] = [];
  26 |         page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  27 |         page.on("pageerror", (e) => errors.push(e.message));
> 28 |         await page.goto(LIVE + route, { waitUntil: "networkidle" });
     |                    ^ Error: page.goto: Target page, context or browser has been closed
  29 |         await page.waitForTimeout(1500);
  30 |         expect(errors).toEqual([]);
  31 |       });
  32 |     }
  33 | 
  34 |     test("header is opaque", async ({ page }) => {
  35 |       await page.goto(LIVE, { waitUntil: "networkidle" });
  36 |       const bg = await page
  37 |         .locator("header")
  38 |         .first()
  39 |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  40 |       const nums = bg.match(/rgba?\(([^)]+)\)/);
  41 |       if (!nums) throw new Error("no bg");
  42 |       const parts = nums[1].split(",").map((s) => parseFloat(s.trim()));
  43 |       const alpha = parts.length === 4 ? parts[3] : 1;
  44 |       expect(alpha).toBe(1);
  45 |     });
  46 | 
  47 |     test("drawer locks body and closes on Escape", async ({ page }) => {
  48 |       await page.goto(LIVE, { waitUntil: "networkidle" });
  49 |       const burger = page
  50 |         .locator('button[aria-label*="enu" i], button[aria-expanded]')
  51 |         .first();
  52 |       await burger.click();
  53 |       await page.waitForTimeout(400);
  54 |       const locked = await page.evaluate(() => document.body.style.position === "fixed");
  55 |       expect(locked).toBe(true);
  56 |       await page.keyboard.press("Escape");
  57 |       await page.waitForTimeout(400);
  58 |       const unlocked = await page.evaluate(() => document.body.style.position !== "fixed");
  59 |       expect(unlocked).toBe(true);
  60 |     });
  61 | 
  62 |     test("PROOF NOT PROMISES section hidden on mobile", async ({ page }) => {
  63 |       await page.goto(LIVE, { waitUntil: "networkidle" });
  64 |       const heading = page.getByText(/proof not promises/i).first();
  65 |       const visible = await heading.isVisible().catch(() => false);
  66 |       expect(visible).toBe(false);
  67 |     });
  68 |   });
  69 | }
```