# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: live-mobile.spec.ts >> iPhone 14 >> drawer locks body and closes on Escape
- Location: tests\live-mobile.spec.ts:47:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Matriotic Studios — home" [ref=e5] [cursor=pointer]:
        - /url: ""
        - generic [ref=e6]:
          - text: Matriotic
          - superscript [ref=e7]: ®
      - generic [ref=e8]:
        - button "Switch to dark theme" [ref=e9]
        - button "Close menu" [expanded] [active] [ref=e12]
  - navigation "Mobile" [ref=e17]:
    - link "Home 01" [ref=e19] [cursor=pointer]:
      - /url: ""
      - generic [ref=e20]: Home
      - generic [ref=e21]: "01"
    - link "Studio 02" [ref=e23] [cursor=pointer]:
      - /url: services
      - generic [ref=e24]: Studio
      - generic [ref=e25]: "02"
    - link "About 03" [ref=e27] [cursor=pointer]:
      - /url: about
      - generic [ref=e28]: About
      - generic [ref=e29]: "03"
    - link "Journal 04" [ref=e31] [cursor=pointer]:
      - /url: portfolio
      - generic [ref=e32]: Journal
      - generic [ref=e33]: "04"
    - link "Reach Us 05" [ref=e35] [cursor=pointer]:
      - /url: contact
      - generic [ref=e36]: Reach Us
      - generic [ref=e37]: "05"
    - link "Client Portal 06" [ref=e39] [cursor=pointer]:
      - /url: portal
      - generic [ref=e40]: Client Portal
      - generic [ref=e41]: "06"
    - link "Begin Journey" [ref=e43] [cursor=pointer]:
      - /url: contact
  - main [ref=e44]:
    - generic [ref=e48]:
      - heading "Digital experiences with absolute precision." [level=1] [ref=e49]
      - paragraph [ref=e50]: We're designing tools for deep thinkers, bold creators, and quiet rebels.
      - link "Start a Project" [ref=e51] [cursor=pointer]:
        - /url: contact
    - generic [ref=e53]:
      - generic [ref=e54]:
        - generic [ref=e55]: Custom Web Development
        - generic [ref=e58]: UI/UX Design
        - generic [ref=e61]: Search Optimisation
        - generic [ref=e64]: Website Maintenance
        - generic [ref=e67]: Design Systems
        - generic [ref=e70]: Brand Experience
      - generic [ref=e73]:
        - generic [ref=e74]: Custom Web Development
        - generic [ref=e77]: UI/UX Design
        - generic [ref=e80]: Search Optimisation
        - generic [ref=e83]: Website Maintenance
        - generic [ref=e86]: Design Systems
        - generic [ref=e89]: Brand Experience
    - generic [ref=e94]:
      - generic [ref=e95]:
        - paragraph [ref=e97]: The Studio
        - heading "We build the version of your brand you keep describing in meetings." [level=2] [ref=e98]:
          - generic [aria-hidden] [ref=e100]:
            - generic [ref=e101]: We
            - generic [ref=e103]: build
            - generic [ref=e105]: the
            - generic [ref=e107]: version
            - generic [ref=e109]: of
            - generic [ref=e111]: your
            - generic [ref=e113]: brand
            - generic [ref=e115]: you
            - generic [ref=e117]: keep
            - generic [ref=e119]: describing
            - generic [ref=e121]: in
            - generic [ref=e123]: meetings.
      - generic [ref=e125]:
        - generic [ref=e126]:
          - paragraph [ref=e128]: Matriotic Studios is deliberately small. No account layers, no hand-offs to a junior team, no templates dressed up as strategy. The people who design your product are the people who build it.
          - paragraph [ref=e130]: We work with a handful of clients each quarter so that every detail receives the time it deserves - the kerning of a headline, the easing curve of a hover, the 40 kilobytes we refused to ship. It is a slower way to work. It is also the only way we know how to produce something genuinely rare.
          - link "Read our story" [ref=e132] [cursor=pointer]:
            - /url: about
        - generic [ref=e136]:
          - generic [ref=e137]:
            - paragraph [ref=e138]: "6"
            - paragraph [ref=e139]: Years of studio craft
          - generic [ref=e140]:
            - paragraph [ref=e141]: "84"
            - paragraph [ref=e142]: Flagship launches
          - generic [ref=e143]:
            - paragraph [ref=e144]: "98"
            - paragraph [ref=e145]: Avg. Lighthouse score
          - generic [ref=e146]:
            - paragraph [ref=e147]: 100%
            - paragraph [ref=e148]: Client retention, 2025
    - generic [ref=e150]:
      - paragraph [ref=e151]: What we stand for
      - generic [ref=e152]:
        - generic [ref=e153]: P
        - generic [ref=e154]: R
        - generic [ref=e155]: O
        - generic [ref=e156]: O
        - generic [ref=e157]: F
        - generic [ref=e158]: "N"
        - generic [ref=e159]: O
        - generic [ref=e160]: T
        - generic [ref=e161]: P
        - generic [ref=e162]: R
        - generic [ref=e163]: O
        - generic [ref=e164]: M
        - generic [ref=e165]: I
        - generic [ref=e166]: S
        - generic [ref=e167]: E
        - generic [ref=e168]: S
    - generic [ref=e170]:
      - generic [ref=e171]:
        - generic [ref=e172]:
          - paragraph [ref=e174]: What we do
          - heading "Four disciplines. One standard." [level=2] [ref=e175]:
            - generic [aria-hidden] [ref=e177]:
              - generic [ref=e178]: Four
              - generic [ref=e180]: disciplines.
              - generic [ref=e182]: One
              - generic [ref=e184]: standard.
        - link "All services" [ref=e187] [cursor=pointer]:
          - /url: services
      - generic [ref=e194]:
        - link "01 Custom Web Development Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts. Explore" [ref=e196] [cursor=pointer]:
          - /url: services#development
          - generic [ref=e197]: "01"
          - heading "Custom Web Development" [level=3] [ref=e198]
          - paragraph [ref=e199]: Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts.
          - generic [ref=e200]: Explore
        - link "02 UI/UX Design Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere. Explore" [ref=e206] [cursor=pointer]:
          - /url: services#design
          - generic [ref=e207]: "02"
          - heading "UI/UX Design" [level=3] [ref=e208]
          - paragraph [ref=e209]: Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere.
          - generic [ref=e210]: Explore
        - link "03 Search Optimisation Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month. Explore" [ref=e216] [cursor=pointer]:
          - /url: services#seo
          - generic [ref=e217]: "03"
          - heading "Search Optimisation" [level=3] [ref=e218]
          - paragraph [ref=e219]: Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month.
          - generic [ref=e220]: Explore
        - link "04 Website Maintenance Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day. Explore" [ref=e226] [cursor=pointer]:
          - /url: services#care
          - generic [ref=e227]: "04"
          - heading "Website Maintenance" [level=3] [ref=e228]
          - paragraph [ref=e229]: Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day.
          - generic [ref=e230]: Explore
    - generic [ref=e236]:
      - generic [ref=e237]:
        - generic [ref=e238]:
          - paragraph [ref=e240]: Selected work
          - heading "Proof, not promises." [level=2] [ref=e241]:
            - generic [aria-hidden] [ref=e243]:
              - generic [ref=e244]: Proof,
              - generic [ref=e246]: not
              - generic [ref=e248]: promises.
        - link "Full portfolio" [ref=e251] [cursor=pointer]:
          - /url: portfolio
      - generic [ref=e258]:
        - link "Mujeeb Tailoring Workshop uniform manufacturer website screenshot live Mujeeb Tailoring Workshop 2026 Premium Uniform Manufacturer" [ref=e260] [cursor=pointer]:
          - /url: https://mujeebtw.com/
          - generic [ref=e261]:
            - img "Mujeeb Tailoring Workshop uniform manufacturer website screenshot" [ref=e262]
            - paragraph [ref=e269]: live
          - generic [ref=e270]:
            - heading "Mujeeb Tailoring Workshop" [level=3] [ref=e271]
            - generic [ref=e272]: "2026"
          - paragraph [ref=e273]: Premium Uniform Manufacturer
        - link "Germanoil BD automotive lubricants website screenshot live Germanoil BD 2026 Premium Automotive & Industrial Lubricants" [ref=e275] [cursor=pointer]:
          - /url: https://germanoil.bd/
          - generic [ref=e276]:
            - img "Germanoil BD automotive lubricants website screenshot" [ref=e277]
            - paragraph [ref=e284]: live
          - generic [ref=e285]:
            - heading "Germanoil BD" [level=3] [ref=e286]
            - generic [ref=e287]: "2026"
          - paragraph [ref=e288]: Premium Automotive & Industrial Lubricants
        - link "Sabr By Simran luxury clothing website screenshot live Sabr By Simran 2026 Premium Luxury Clothing" [ref=e290] [cursor=pointer]:
          - /url: https://sabrbysimran.com/
          - generic [ref=e291]:
            - img "Sabr By Simran luxury clothing website screenshot" [ref=e292]
            - paragraph [ref=e299]: live
          - generic [ref=e300]:
            - heading "Sabr By Simran" [level=3] [ref=e301]
            - generic [ref=e302]: "2026"
          - paragraph [ref=e303]: Premium Luxury Clothing
    - generic [ref=e305]:
      - paragraph [ref=e307]: In their words
      - heading "Partners, not vendors." [level=2] [ref=e308]:
        - generic [aria-hidden] [ref=e310]:
          - generic [ref=e311]: Partners,
          - generic [ref=e313]: not
          - generic [ref=e315]: vendors.
      - generic [ref=e317]:
        - figure "Camille Rousseau Creative Director, Aurelia Maison" [ref=e319]:
          - blockquote [ref=e323]: “Matriotic did not hand us a website. They handed us an argument for why our brand deserves attention — and then made it load in under a second.”
          - generic [ref=e324]:
            - paragraph [ref=e326]: Camille Rousseau
            - paragraph [ref=e327]: Creative Director, Aurelia Maison
        - figure "Daniel Okafor Managing Partner, Northbridge Capital" [ref=e329]:
          - blockquote [ref=e333]: “The most rigorous engineering partner we have worked with. Every decision was defended with data, and every deadline was met without drama.”
          - generic [ref=e334]:
            - paragraph [ref=e336]: Daniel Okafor
            - paragraph [ref=e337]: Managing Partner, Northbridge Capital
        - figure "Inês Marques Founder, Casa Solène" [ref=e339]:
          - blockquote [ref=e343]: “They obsess over the details nobody asks for — and those details are exactly what our guests notice. Direct bookings nearly doubled.”
          - generic [ref=e344]:
            - paragraph [ref=e346]: Inês Marques
            - paragraph [ref=e347]: Founder, Casa Solène
    - generic [ref=e352]:
      - paragraph [ref=e354]: Let's begin
      - heading "Your next site should be the last one you need for years." [level=2] [ref=e355]:
        - generic [aria-hidden] [ref=e357]:
          - generic [ref=e358]: Your
          - generic [ref=e360]: next
          - generic [ref=e362]: site
          - generic [ref=e364]: should
          - generic [ref=e366]: be
          - generic [ref=e368]: the
          - generic [ref=e370]: last
          - generic [ref=e372]: one
          - generic [ref=e374]: you
          - generic [ref=e376]: need
          - generic [ref=e378]: for
          - generic [ref=e380]: years.
      - paragraph [ref=e383]: Tell us what you are building. We reply within one business day with honest thoughts, a rough shape and a straight answer on fit.
      - generic [ref=e385]:
        - link "Start the conversation" [ref=e386] [cursor=pointer]:
          - /url: contact
        - link "See pricing" [ref=e393] [cursor=pointer]:
          - /url: pricing
  - contentinfo [ref=e400]:
    - generic [ref=e401]:
      - generic [ref=e402]:
        - generic [ref=e403]:
          - link "Matriotic Studios LLC - home" [ref=e404] [cursor=pointer]:
            - /url: ""
            - img "Matriotic Studios LLC logo" [ref=e405]:
              - generic [ref=e436]: MATRIOTIC
              - generic [ref=e437]: STUDIOS LLC
          - paragraph [ref=e438]: A boutique digital studio engineering considered, high-performance web experiences for brands that refuse to blend in.
          - generic [ref=e439]:
            - link "matrioticstudiollc@gmail.com" [ref=e440] [cursor=pointer]:
              - /url: mailto:matrioticstudiollc@gmail.com
            - paragraph [ref=e441]: Mirpur DOHS, Dhaka
          - generic [ref=e442]:
            - link "Matriotic Studios on Facebook" [ref=e443] [cursor=pointer]:
              - /url: https://www.facebook.com/profile.php?id=61594161274028
            - link "Matriotic Studios on Instagram" [ref=e446] [cursor=pointer]:
              - /url: https://instagram.com/matriotic.studios.llc?srtk=bGVlcDlrd2VmbjBn
            - link "Matriotic Studios on LinkedIn" [ref=e451] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/matriotic-studios-llc/about/
        - generic [ref=e454]:
          - navigation "Studio" [ref=e455]:
            - heading "Studio" [level=3] [ref=e456]
            - list [ref=e457]:
              - listitem [ref=e458]:
                - link "About Us" [ref=e459] [cursor=pointer]:
                  - /url: about
              - listitem [ref=e460]:
                - link "Services" [ref=e461] [cursor=pointer]:
                  - /url: services
              - listitem [ref=e462]:
                - link "Portfolio" [ref=e463] [cursor=pointer]:
                  - /url: portfolio
              - listitem [ref=e464]:
                - link "Pricing" [ref=e465] [cursor=pointer]:
                  - /url: pricing
          - navigation "Capabilities" [ref=e466]:
            - heading "Capabilities" [level=3] [ref=e467]
            - list [ref=e468]:
              - listitem [ref=e469]:
                - link "Custom Web Development" [ref=e470] [cursor=pointer]:
                  - /url: services#development
              - listitem [ref=e471]:
                - link "UI/UX Design" [ref=e472] [cursor=pointer]:
                  - /url: services#design
              - listitem [ref=e473]:
                - link "Search Optimisation" [ref=e474] [cursor=pointer]:
                  - /url: services#seo
              - listitem [ref=e475]:
                - link "Website Maintenance" [ref=e476] [cursor=pointer]:
                  - /url: services#care
          - navigation "Legal" [ref=e477]:
            - heading "Legal" [level=3] [ref=e478]
            - list [ref=e479]:
              - listitem [ref=e480]:
                - link "Privacy Policy" [ref=e481] [cursor=pointer]:
                  - /url: legal/privacy
              - listitem [ref=e482]:
                - link "Terms of Service" [ref=e483] [cursor=pointer]:
                  - /url: legal/terms
              - listitem [ref=e484]:
                - link "Cookie Policy" [ref=e485] [cursor=pointer]:
                  - /url: legal/cookies
              - listitem [ref=e486]:
                - link "Contact" [ref=e487] [cursor=pointer]:
                  - /url: contact
      - generic [ref=e488]:
        - generic [ref=e489]:
          - heading "The Dispatch" [level=3] [ref=e490]
          - paragraph [ref=e491]: Quarterly notes on craft, performance and conversion. No noise.
        - generic [ref=e492]:
          - generic [ref=e493]: Email address
          - generic [ref=e494]:
            - textbox "Email address" [ref=e495]:
              - /placeholder: your@email.com
            - button "Subscribe" [ref=e496]
          - status [ref=e499]: placeholder
      - generic [ref=e500]:
        - paragraph [ref=e501]: © 2026 Matriotic Studios LLC. All rights reserved.
        - paragraph [ref=e502]: Designed & engineered in Delaware, USA
  - alert [ref=e503]
  - dialog "Cookie preferences" [ref=e504]:
    - generic [ref=e505]:
      - button "Dismiss and reject non-essential cookies" [ref=e506]
      - generic [ref=e510]: Your privacy
      - heading "A matter of consent." [level=2] [ref=e514]
      - paragraph [ref=e515]:
        - text: We use essential cookies to run this site and optional ones to understand how it performs. You choose - and you can change your mind anytime. Read our
        - link "Cookie Policy" [ref=e516] [cursor=pointer]:
          - /url: legal/cookies
        - text: .
      - generic [ref=e517]:
        - button "Accept all" [ref=e518]
        - button "Essential only" [ref=e519]
        - button "Customise" [ref=e520]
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
  28 |         await page.goto(LIVE + route, { waitUntil: "networkidle" });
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
> 55 |       expect(locked).toBe(true);
     |                      ^ Error: expect(received).toBe(expected) // Object.is equality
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