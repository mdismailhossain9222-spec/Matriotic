# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: live-mobile.spec.ts >> iPhone 14 >> PROOF NOT PROMISES section hidden on mobile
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
        - button "Open menu" [ref=e12]
  - main [ref=e14]:
    - generic [ref=e18]:
      - heading "Digital experiences with absolute precision." [level=1] [ref=e19]
      - paragraph [ref=e20]: We're designing tools for deep thinkers, bold creators, and quiet rebels.
      - link "Start a Project" [ref=e21] [cursor=pointer]:
        - /url: contact
    - generic [ref=e23]:
      - generic [ref=e24]:
        - generic [ref=e25]: Custom Web Development
        - generic [ref=e28]: UI/UX Design
        - generic [ref=e31]: Search Optimisation
        - generic [ref=e34]: Website Maintenance
        - generic [ref=e37]: Design Systems
        - generic [ref=e40]: Brand Experience
      - generic [ref=e43]:
        - generic [ref=e44]: Custom Web Development
        - generic [ref=e47]: UI/UX Design
        - generic [ref=e50]: Search Optimisation
        - generic [ref=e53]: Website Maintenance
        - generic [ref=e56]: Design Systems
        - generic [ref=e59]: Brand Experience
    - generic [ref=e64]:
      - generic [ref=e65]:
        - paragraph [ref=e67]: The Studio
        - heading "We build the version of your brand you keep describing in meetings." [level=2] [ref=e68]:
          - generic [aria-hidden] [ref=e70]:
            - generic [ref=e71]: We
            - generic [ref=e73]: build
            - generic [ref=e75]: the
            - generic [ref=e77]: version
            - generic [ref=e79]: of
            - generic [ref=e81]: your
            - generic [ref=e83]: brand
            - generic [ref=e85]: you
            - generic [ref=e87]: keep
            - generic [ref=e89]: describing
            - generic [ref=e91]: in
            - generic [ref=e93]: meetings.
      - generic [ref=e95]:
        - generic [ref=e96]:
          - paragraph [ref=e98]: Matriotic Studios is deliberately small. No account layers, no hand-offs to a junior team, no templates dressed up as strategy. The people who design your product are the people who build it.
          - paragraph [ref=e100]: We work with a handful of clients each quarter so that every detail receives the time it deserves - the kerning of a headline, the easing curve of a hover, the 40 kilobytes we refused to ship. It is a slower way to work. It is also the only way we know how to produce something genuinely rare.
          - link "Read our story" [ref=e102] [cursor=pointer]:
            - /url: about
        - generic [ref=e106]:
          - generic [ref=e107]:
            - paragraph [ref=e108]: "6"
            - paragraph [ref=e109]: Years of studio craft
          - generic [ref=e110]:
            - paragraph [ref=e111]: "84"
            - paragraph [ref=e112]: Flagship launches
          - generic [ref=e113]:
            - paragraph [ref=e114]: "98"
            - paragraph [ref=e115]: Avg. Lighthouse score
          - generic [ref=e116]:
            - paragraph [ref=e117]: 100%
            - paragraph [ref=e118]: Client retention, 2025
    - generic [ref=e120]:
      - paragraph [ref=e121]: What we stand for
      - generic [ref=e122]:
        - generic [ref=e123]: P
        - generic [ref=e124]: R
        - generic [ref=e125]: O
        - generic [ref=e126]: O
        - generic [ref=e127]: F
        - generic [ref=e128]: "N"
        - generic [ref=e129]: O
        - generic [ref=e130]: T
        - generic [ref=e131]: P
        - generic [ref=e132]: R
        - generic [ref=e133]: O
        - generic [ref=e134]: M
        - generic [ref=e135]: I
        - generic [ref=e136]: S
        - generic [ref=e137]: E
        - generic [ref=e138]: S
    - generic [ref=e140]:
      - generic [ref=e141]:
        - generic [ref=e142]:
          - paragraph [ref=e144]: What we do
          - heading "Four disciplines. One standard." [level=2] [ref=e145]:
            - generic [aria-hidden] [ref=e147]:
              - generic [ref=e148]: Four
              - generic [ref=e150]: disciplines.
              - generic [ref=e152]: One
              - generic [ref=e154]: standard.
        - link "All services" [ref=e157] [cursor=pointer]:
          - /url: services
      - generic [ref=e164]:
        - link "01 Custom Web Development Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts. Explore" [ref=e166] [cursor=pointer]:
          - /url: services#development
          - generic [ref=e167]: "01"
          - heading "Custom Web Development" [level=3] [ref=e168]
          - paragraph [ref=e169]: Hand-written Next.js and TypeScript architectures built for speed, resilience and longevity — no page builders, no bloat, no shortcuts.
          - generic [ref=e170]: Explore
        - link "02 UI/UX Design Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere. Explore" [ref=e176] [cursor=pointer]:
          - /url: services#design
          - generic [ref=e177]: "02"
          - heading "UI/UX Design" [level=3] [ref=e178]
          - paragraph [ref=e179]: Interfaces shaped by research and refined to the pixel. We design systems, not screens - typography, motion and spacing that hold up everywhere.
          - generic [ref=e180]: Explore
        - link "03 Search Optimisation Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month. Explore" [ref=e186] [cursor=pointer]:
          - /url: services#seo
          - generic [ref=e187]: "03"
          - heading "Search Optimisation" [level=3] [ref=e188]
          - paragraph [ref=e189]: Technical SEO baked into the build, paired with content strategy and structured data that compounds your organic visibility month over month.
          - generic [ref=e190]: Explore
        - link "04 Website Maintenance Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day. Explore" [ref=e196] [cursor=pointer]:
          - /url: services#care
          - generic [ref=e197]: "04"
          - heading "Website Maintenance" [level=3] [ref=e198]
          - paragraph [ref=e199]: Proactive monitoring, security patching and iterative improvement. Your site stays fast, safe and current — long after launch day.
          - generic [ref=e200]: Explore
    - generic [ref=e206]:
      - generic [ref=e207]:
        - generic [ref=e208]:
          - paragraph [ref=e210]: Selected work
          - heading "Proof, not promises." [level=2] [ref=e211]:
            - generic [aria-hidden] [ref=e213]:
              - generic [ref=e214]: Proof,
              - generic [ref=e216]: not
              - generic [ref=e218]: promises.
        - link "Full portfolio" [ref=e221] [cursor=pointer]:
          - /url: portfolio
      - generic [ref=e228]:
        - link "Mujeeb Tailoring Workshop uniform manufacturer website screenshot live Mujeeb Tailoring Workshop 2026 Premium Uniform Manufacturer" [ref=e230] [cursor=pointer]:
          - /url: https://mujeebtw.com/
          - generic [ref=e231]:
            - img "Mujeeb Tailoring Workshop uniform manufacturer website screenshot" [ref=e232]
            - paragraph [ref=e239]: live
          - generic [ref=e240]:
            - heading "Mujeeb Tailoring Workshop" [level=3] [ref=e241]
            - generic [ref=e242]: "2026"
          - paragraph [ref=e243]: Premium Uniform Manufacturer
        - link "Germanoil BD automotive lubricants website screenshot live Germanoil BD 2026 Premium Automotive & Industrial Lubricants" [ref=e245] [cursor=pointer]:
          - /url: https://germanoil.bd/
          - generic [ref=e246]:
            - img "Germanoil BD automotive lubricants website screenshot" [ref=e247]
            - paragraph [ref=e254]: live
          - generic [ref=e255]:
            - heading "Germanoil BD" [level=3] [ref=e256]
            - generic [ref=e257]: "2026"
          - paragraph [ref=e258]: Premium Automotive & Industrial Lubricants
        - link "Sabr By Simran luxury clothing website screenshot live Sabr By Simran 2026 Premium Luxury Clothing" [ref=e260] [cursor=pointer]:
          - /url: https://sabrbysimran.com/
          - generic [ref=e261]:
            - img "Sabr By Simran luxury clothing website screenshot" [ref=e262]
            - paragraph [ref=e269]: live
          - generic [ref=e270]:
            - heading "Sabr By Simran" [level=3] [ref=e271]
            - generic [ref=e272]: "2026"
          - paragraph [ref=e273]: Premium Luxury Clothing
    - generic [ref=e275]:
      - paragraph [ref=e277]: In their words
      - heading "Partners, not vendors." [level=2] [ref=e278]:
        - generic [aria-hidden] [ref=e280]:
          - generic [ref=e281]: Partners,
          - generic [ref=e283]: not
          - generic [ref=e285]: vendors.
      - generic [ref=e287]:
        - figure "Camille Rousseau Creative Director, Aurelia Maison" [ref=e289]:
          - blockquote [ref=e293]: “Matriotic did not hand us a website. They handed us an argument for why our brand deserves attention — and then made it load in under a second.”
          - generic [ref=e294]:
            - paragraph [ref=e296]: Camille Rousseau
            - paragraph [ref=e297]: Creative Director, Aurelia Maison
        - figure "Daniel Okafor Managing Partner, Northbridge Capital" [ref=e299]:
          - blockquote [ref=e303]: “The most rigorous engineering partner we have worked with. Every decision was defended with data, and every deadline was met without drama.”
          - generic [ref=e304]:
            - paragraph [ref=e306]: Daniel Okafor
            - paragraph [ref=e307]: Managing Partner, Northbridge Capital
        - figure "Inês Marques Founder, Casa Solène" [ref=e309]:
          - blockquote [ref=e313]: “They obsess over the details nobody asks for — and those details are exactly what our guests notice. Direct bookings nearly doubled.”
          - generic [ref=e314]:
            - paragraph [ref=e316]: Inês Marques
            - paragraph [ref=e317]: Founder, Casa Solène
    - generic [ref=e322]:
      - paragraph [ref=e324]: Let's begin
      - heading "Your next site should be the last one you need for years." [level=2] [ref=e325]:
        - generic [aria-hidden] [ref=e327]:
          - generic [ref=e328]: Your
          - generic [ref=e330]: next
          - generic [ref=e332]: site
          - generic [ref=e334]: should
          - generic [ref=e336]: be
          - generic [ref=e338]: the
          - generic [ref=e340]: last
          - generic [ref=e342]: one
          - generic [ref=e344]: you
          - generic [ref=e346]: need
          - generic [ref=e348]: for
          - generic [ref=e350]: years.
      - paragraph [ref=e353]: Tell us what you are building. We reply within one business day with honest thoughts, a rough shape and a straight answer on fit.
      - generic [ref=e355]:
        - link "Start the conversation" [ref=e356] [cursor=pointer]:
          - /url: contact
        - link "See pricing" [ref=e363] [cursor=pointer]:
          - /url: pricing
  - contentinfo [ref=e370]:
    - generic [ref=e371]:
      - generic [ref=e372]:
        - generic [ref=e373]:
          - link "Matriotic Studios LLC - home" [ref=e374] [cursor=pointer]:
            - /url: ""
            - img "Matriotic Studios LLC logo" [ref=e375]:
              - generic [ref=e406]: MATRIOTIC
              - generic [ref=e407]: STUDIOS LLC
          - paragraph [ref=e408]: A boutique digital studio engineering considered, high-performance web experiences for brands that refuse to blend in.
          - generic [ref=e409]:
            - link "matrioticstudiollc@gmail.com" [ref=e410] [cursor=pointer]:
              - /url: mailto:matrioticstudiollc@gmail.com
            - paragraph [ref=e411]: Mirpur DOHS, Dhaka
          - generic [ref=e412]:
            - link "Matriotic Studios on Facebook" [ref=e413] [cursor=pointer]:
              - /url: https://www.facebook.com/profile.php?id=61594161274028
            - link "Matriotic Studios on Instagram" [ref=e416] [cursor=pointer]:
              - /url: https://instagram.com/matriotic.studios.llc?srtk=bGVlcDlrd2VmbjBn
            - link "Matriotic Studios on LinkedIn" [ref=e421] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/matriotic-studios-llc/about/
        - generic [ref=e424]:
          - navigation "Studio" [ref=e425]:
            - heading "Studio" [level=3] [ref=e426]
            - list [ref=e427]:
              - listitem [ref=e428]:
                - link "About Us" [ref=e429] [cursor=pointer]:
                  - /url: about
              - listitem [ref=e430]:
                - link "Services" [ref=e431] [cursor=pointer]:
                  - /url: services
              - listitem [ref=e432]:
                - link "Portfolio" [ref=e433] [cursor=pointer]:
                  - /url: portfolio
              - listitem [ref=e434]:
                - link "Pricing" [ref=e435] [cursor=pointer]:
                  - /url: pricing
          - navigation "Capabilities" [ref=e436]:
            - heading "Capabilities" [level=3] [ref=e437]
            - list [ref=e438]:
              - listitem [ref=e439]:
                - link "Custom Web Development" [ref=e440] [cursor=pointer]:
                  - /url: services#development
              - listitem [ref=e441]:
                - link "UI/UX Design" [ref=e442] [cursor=pointer]:
                  - /url: services#design
              - listitem [ref=e443]:
                - link "Search Optimisation" [ref=e444] [cursor=pointer]:
                  - /url: services#seo
              - listitem [ref=e445]:
                - link "Website Maintenance" [ref=e446] [cursor=pointer]:
                  - /url: services#care
          - navigation "Legal" [ref=e447]:
            - heading "Legal" [level=3] [ref=e448]
            - list [ref=e449]:
              - listitem [ref=e450]:
                - link "Privacy Policy" [ref=e451] [cursor=pointer]:
                  - /url: legal/privacy
              - listitem [ref=e452]:
                - link "Terms of Service" [ref=e453] [cursor=pointer]:
                  - /url: legal/terms
              - listitem [ref=e454]:
                - link "Cookie Policy" [ref=e455] [cursor=pointer]:
                  - /url: legal/cookies
              - listitem [ref=e456]:
                - link "Contact" [ref=e457] [cursor=pointer]:
                  - /url: contact
      - generic [ref=e458]:
        - generic [ref=e459]:
          - heading "The Dispatch" [level=3] [ref=e460]
          - paragraph [ref=e461]: Quarterly notes on craft, performance and conversion. No noise.
        - generic [ref=e462]:
          - generic [ref=e463]: Email address
          - generic [ref=e464]:
            - textbox "Email address" [ref=e465]:
              - /placeholder: your@email.com
            - button "Subscribe" [ref=e466]
          - status [ref=e469]: placeholder
      - generic [ref=e470]:
        - paragraph [ref=e471]: © 2026 Matriotic Studios LLC. All rights reserved.
        - paragraph [ref=e472]: Designed & engineered in Delaware, USA
  - alert [ref=e473]
  - dialog "Cookie preferences" [ref=e474]:
    - generic [ref=e475]:
      - button "Dismiss and reject non-essential cookies" [ref=e476]
      - generic [ref=e480]: Your privacy
      - heading "A matter of consent." [level=2] [ref=e484]
      - paragraph [ref=e485]:
        - text: We use essential cookies to run this site and optional ones to understand how it performs. You choose - and you can change your mind anytime. Read our
        - link "Cookie Policy" [ref=e486] [cursor=pointer]:
          - /url: legal/cookies
        - text: .
      - generic [ref=e487]:
        - button "Accept all" [ref=e488]
        - button "Essential only" [ref=e489]
        - button "Customise" [ref=e490]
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