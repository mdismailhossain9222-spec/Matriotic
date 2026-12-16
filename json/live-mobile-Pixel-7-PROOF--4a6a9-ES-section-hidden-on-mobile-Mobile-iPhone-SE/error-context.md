# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: live-mobile.spec.ts >> Pixel 7 >> PROOF NOT PROMISES section hidden on mobile
- Location: tests\live-mobile.spec.ts:62:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - status "Welcome to Matriotic Studios" [ref=e2]:
    - img "Matriotic Studios LLC logo" [ref=e4]:
      - generic [ref=e35]: MATRIOTIC
      - generic [ref=e36]: STUDIOS LLC
    - button "Skip" [ref=e37]
  - link "Skip to content" [ref=e38]:
    - /url: "#main"
  - banner [ref=e39]:
    - generic [ref=e40]:
      - link "Matriotic Studios — home" [ref=e41]:
        - /url: ""
        - generic [ref=e42]:
          - text: Matriotic
          - superscript [ref=e43]: ®
      - generic [ref=e44]:
        - button "Switch to dark theme" [ref=e45]
        - button "Open menu" [ref=e48]
  - main [ref=e50]:
    - generic [ref=e54]:
      - heading "Digital experiences with absolute precision." [level=1] [ref=e55]
      - paragraph [ref=e56]: We're designing tools for deep thinkers, bold creators, and quiet rebels.
      - link "Start a Project" [ref=e57]:
        - /url: contact
    - generic [ref=e59]:
      - generic [ref=e60]:
        - generic [ref=e61]: Custom Web Development
        - generic [ref=e64]: UI/UX Design
        - generic [ref=e67]: Search Optimisation
        - generic [ref=e70]: Website Maintenance
        - generic [ref=e73]: Design Systems
        - generic [ref=e76]: Brand Experience
      - generic [ref=e79]:
        - generic [ref=e80]: Custom Web Development
        - generic [ref=e83]: UI/UX Design
        - generic [ref=e86]: Search Optimisation
        - generic [ref=e89]: Website Maintenance
        - generic [ref=e92]: Design Systems
        - generic [ref=e95]: Brand Experience
    - generic [ref=e100]:
      - generic [ref=e101]:
        - paragraph [ref=e103]: The Studio
        - heading "We build the version of your brand you keep describing in meetings." [level=2] [ref=e104]:
          - generic [aria-hidden] [ref=e106]:
            - generic [ref=e107]: We
            - generic [ref=e109]: build
            - generic [ref=e111]: the
            - generic [ref=e113]: version
            - generic [ref=e115]: of
            - generic [ref=e117]: your
            - generic [ref=e119]: brand
            - generic [ref=e121]: you
            - generic [ref=e123]: keep
            - generic [ref=e125]: describing
            - generic [ref=e127]: in
            - generic [ref=e129]: meetings.
      - generic [ref=e131]:
        - generic [ref=e132]:
          - paragraph [ref=e134]: Matriotic Studios is deliberately small. No account layers, no hand-offs to a junior team, no templates dressed up as strategy. The people who design your product are the people who build it.
          - paragraph [ref=e136]: We work with a handful of clients each quarter so that every detail receives the time it deserves - the kerning of a headline, the easing curve of a hover, the 40 kilobytes we refused to ship. It is a slower way to work. It is also the only way we know how to produce something genuinely rare.
          - link "Read our story" [ref=e138]:
            - /url: about
        - generic [ref=e142]:
          - generic [ref=e143]:
            - paragraph [ref=e144]: "6"
            - paragraph [ref=e145]: Years of studio craft
          - generic [ref=e146]:
            - paragraph [ref=e147]: "84"
            - paragraph [ref=e148]: Flagship launches
          - generic [ref=e149]:
            - paragraph [ref=e150]: "98"
            - paragraph [ref=e151]: Avg. Lighthouse score
          - generic [ref=e152]:
            - paragraph [ref=e153]: 100%
            - paragraph [ref=e154]: Client retention, 2025
    - generic [ref=e156]:
      - paragraph [ref=e157]: What we stand for
      - generic [ref=e158]:
        - generic [ref=e159]: P
        - generic [ref=e160]: R
        - generic [ref=e161]: O
        - generic [ref=e162]: O
        - generic [ref=e163]: F
        - generic [ref=e164]: "N"
        - generic [ref=e165]: O
        - generic [ref=e166]: T
        - generic [ref=e167]: P
        - generic [ref=e168]: R
        - generic [ref=e169]: O
        - generic [ref=e170]: M
        - generic [ref=e171]: I
        - generic [ref=e172]: S
        - generic [ref=e173]: E
        - generic [ref=e174]: S
    - generic [ref=e176]:
      - generic [ref=e177]:
        - generic [ref=e178]:
          - paragraph [ref=e180]: What we do
          - heading "Four disciplines. One standard." [level=2] [ref=e181]:
            - generic [aria-hidden] [ref=e183]:
              - generic [ref=e184]: Four
              - generic [ref=e186]: disciplines.
              - generic [ref=e188]: One
              - generic [ref=e190]: standard.
        - link "All services" [ref=e193]:
          - /url: services
      - generic [ref=e200]:
        - link "01 Custom Web Development Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts. Explore" [ref=e202]:
          - /url: services#development
          - generic [ref=e203]: "01"
          - heading "Custom Web Development" [level=3] [ref=e204]
          - paragraph [ref=e205]: Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts.
          - generic [ref=e206]: Explore
        - link "02 UI/UX Design Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere. Explore" [ref=e212]:
          - /url: services#design
          - generic [ref=e213]: "02"
          - heading "UI/UX Design" [level=3] [ref=e214]
          - paragraph [ref=e215]: Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere.
          - generic [ref=e216]: Explore
        - link "03 Search Optimisation Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month. Explore" [ref=e222]:
          - /url: services#seo
          - generic [ref=e223]: "03"
          - heading "Search Optimisation" [level=3] [ref=e224]
          - paragraph [ref=e225]: Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month.
          - generic [ref=e226]: Explore
        - link "04 Website Maintenance Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day. Explore" [ref=e232]:
          - /url: services#care
          - generic [ref=e233]: "04"
          - heading "Website Maintenance" [level=3] [ref=e234]
          - paragraph [ref=e235]: Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day.
          - generic [ref=e236]: Explore
    - generic [ref=e242]:
      - generic [ref=e243]:
        - generic [ref=e244]:
          - paragraph [ref=e246]: Selected work
          - heading "Proof, not promises." [level=2] [ref=e247]:
            - generic [aria-hidden] [ref=e249]:
              - generic [ref=e250]: Proof,
              - generic [ref=e252]: not
              - generic [ref=e254]: promises.
        - link "Full portfolio" [ref=e257]:
          - /url: portfolio
      - generic [ref=e264]:
        - link "Mujeeb Tailoring Workshop uniform manufacturer website screenshot live Mujeeb Tailoring Workshop 2026 Premium Uniform Manufacturer" [ref=e266]:
          - /url: https://mujeebtw.com/
          - generic [ref=e267]:
            - img "Mujeeb Tailoring Workshop uniform manufacturer website screenshot" [ref=e268]
            - paragraph [ref=e275]: live
          - generic [ref=e276]:
            - heading "Mujeeb Tailoring Workshop" [level=3] [ref=e277]
            - generic [ref=e278]: "2026"
          - paragraph [ref=e279]: Premium Uniform Manufacturer
        - link "Germanoil BD automotive lubricants website screenshot live Germanoil BD 2026 Premium Automotive & Industrial Lubricants" [ref=e281]:
          - /url: https://germanoil.bd/
          - generic [ref=e282]:
            - img "Germanoil BD automotive lubricants website screenshot" [ref=e283]
            - paragraph [ref=e290]: live
          - generic [ref=e291]:
            - heading "Germanoil BD" [level=3] [ref=e292]
            - generic [ref=e293]: "2026"
          - paragraph [ref=e294]: Premium Automotive & Industrial Lubricants
        - link "Sabr By Simran luxury clothing website screenshot live Sabr By Simran 2026 Premium Luxury Clothing" [ref=e296]:
          - /url: https://sabrbysimran.com/
          - generic [ref=e297]:
            - img "Sabr By Simran luxury clothing website screenshot" [ref=e298]
            - paragraph [ref=e305]: live
          - generic [ref=e306]:
            - heading "Sabr By Simran" [level=3] [ref=e307]
            - generic [ref=e308]: "2026"
          - paragraph [ref=e309]: Premium Luxury Clothing
    - generic [ref=e311]:
      - paragraph [ref=e313]: In their words
      - heading "Partners, not vendors." [level=2] [ref=e314]:
        - generic [aria-hidden] [ref=e316]:
          - generic [ref=e317]: Partners,
          - generic [ref=e319]: not
          - generic [ref=e321]: vendors.
      - generic [ref=e323]:
        - figure "Camille Rousseau Creative Director, Aurelia Maison" [ref=e325]:
          - blockquote [ref=e329]: “Matriotic did not hand us a website. They handed us an argument for why our brand deserves attention — and then made it load in under a second.”
          - generic [ref=e330]:
            - paragraph [ref=e332]: Camille Rousseau
            - paragraph [ref=e333]: Creative Director, Aurelia Maison
        - figure "Daniel Okafor Managing Partner, Northbridge Capital" [ref=e335]:
          - blockquote [ref=e339]: “The most rigorous engineering partner we have worked with. Every decision was defended with data, and every deadline was met without drama.”
          - generic [ref=e340]:
            - paragraph [ref=e342]: Daniel Okafor
            - paragraph [ref=e343]: Managing Partner, Northbridge Capital
        - figure "Inês Marques Founder, Casa Solène" [ref=e345]:
          - blockquote [ref=e349]: “They obsess over the details nobody asks for — and those details are exactly what our guests notice. Direct bookings nearly doubled.”
          - generic [ref=e350]:
            - paragraph [ref=e352]: Inês Marques
            - paragraph [ref=e353]: Founder, Casa Solène
    - generic [ref=e358]:
      - paragraph [ref=e360]: Let's begin
      - heading "Your next site should be the last one you need for years." [level=2] [ref=e361]:
        - generic [aria-hidden] [ref=e363]:
          - generic [ref=e364]: Your
          - generic [ref=e366]: next
          - generic [ref=e368]: site
          - generic [ref=e370]: should
          - generic [ref=e372]: be
          - generic [ref=e374]: the
          - generic [ref=e376]: last
          - generic [ref=e378]: one
          - generic [ref=e380]: you
          - generic [ref=e382]: need
          - generic [ref=e384]: for
          - generic [ref=e386]: years.
      - paragraph [ref=e389]: Tell us what you are building. We reply within one business day with honest thoughts, a rough shape and a straight answer on fit.
      - generic [ref=e391]:
        - link "Start the conversation" [ref=e392]:
          - /url: contact
        - link "See pricing" [ref=e399]:
          - /url: pricing
  - contentinfo [ref=e406]:
    - generic [ref=e407]:
      - generic [ref=e408]:
        - generic [ref=e409]:
          - link "Matriotic Studios LLC - home" [ref=e410]:
            - /url: ""
            - img "Matriotic Studios LLC logo" [ref=e411]:
              - generic [ref=e442]: MATRIOTIC
              - generic [ref=e443]: STUDIOS LLC
          - paragraph [ref=e444]: A boutique digital studio engineering considered, high-performance web experiences for brands that refuse to blend in.
          - generic [ref=e445]:
            - link "matrioticstudiollc@gmail.com" [ref=e446]:
              - /url: mailto:matrioticstudiollc@gmail.com
            - paragraph [ref=e447]: Mirpur DOHS, Dhaka
          - generic [ref=e448]:
            - link "Matriotic Studios on Facebook" [ref=e449] [cursor=pointer]:
              - /url: https://www.facebook.com/profile.php?id=61594161274028
            - link "Matriotic Studios on Instagram" [ref=e452] [cursor=pointer]:
              - /url: https://instagram.com/matriotic.studios.llc?srtk=bGVlcDlrd2VmbjBn
            - link "Matriotic Studios on LinkedIn" [ref=e457] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/matriotic-studios-llc/about/
        - generic [ref=e460]:
          - navigation "Studio" [ref=e461]:
            - heading "Studio" [level=3] [ref=e462]
            - list [ref=e463]:
              - listitem [ref=e464]:
                - link "About Us" [ref=e465]:
                  - /url: about
              - listitem [ref=e466]:
                - link "Services" [ref=e467]:
                  - /url: services
              - listitem [ref=e468]:
                - link "Portfolio" [ref=e469]:
                  - /url: portfolio
              - listitem [ref=e470]:
                - link "Pricing" [ref=e471]:
                  - /url: pricing
          - navigation "Capabilities" [ref=e472]:
            - heading "Capabilities" [level=3] [ref=e473]
            - list [ref=e474]:
              - listitem [ref=e475]:
                - link "Custom Web Development" [ref=e476]:
                  - /url: services#development
              - listitem [ref=e477]:
                - link "UI/UX Design" [ref=e478]:
                  - /url: services#design
              - listitem [ref=e479]:
                - link "Search Optimisation" [ref=e480]:
                  - /url: services#seo
              - listitem [ref=e481]:
                - link "Website Maintenance" [ref=e482]:
                  - /url: services#care
          - navigation "Legal" [ref=e483]:
            - heading "Legal" [level=3] [ref=e484]
            - list [ref=e485]:
              - listitem [ref=e486]:
                - link "Privacy Policy" [ref=e487]:
                  - /url: legal/privacy
              - listitem [ref=e488]:
                - link "Terms of Service" [ref=e489]:
                  - /url: legal/terms
              - listitem [ref=e490]:
                - link "Cookie Policy" [ref=e491]:
                  - /url: legal/cookies
              - listitem [ref=e492]:
                - link "Contact" [ref=e493]:
                  - /url: contact
      - generic [ref=e494]:
        - generic [ref=e495]:
          - heading "The Dispatch" [level=3] [ref=e496]
          - paragraph [ref=e497]: Quarterly notes on craft, performance and conversion. No noise.
        - generic [ref=e498]:
          - generic [ref=e499]: Email address
          - generic [ref=e500]:
            - textbox "Email address" [ref=e501]:
              - /placeholder: your@email.com
            - button "Subscribe" [ref=e502]
          - status [ref=e505]: placeholder
      - generic [ref=e506]:
        - paragraph [ref=e507]: © 2026 Matriotic Studios LLC. All rights reserved.
        - paragraph [ref=e508]: Designed & engineered in Delaware, USA
  - alert [ref=e509]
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
> 66 |       expect(visible).toBe(false);
     |                       ^ Error: expect(received).toBe(expected) // Object.is equality
  67 |     });
  68 |   });
  69 | }
```