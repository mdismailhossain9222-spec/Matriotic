# BUG 2 — Mobile Optimisation Audit

| # | File:Line | Current Value | Proposed Value | Reason |
|---|-----------|-------------|----------------|--------|
| 1 | `src/components/home/Hero.tsx:29` | `max-w-[16ch] text-[clamp(2.75rem,8vw,7rem)]` | `max-w-[16ch] text-[clamp(2.5rem,8vw,6rem)]` | Reduce max size to prevent overflow at 375px; clamp already responsive |
| 2 | `src/app/page.tsx:214` | `blur-[140px]` | `blur-md` on mobile, `blur-xl` from `md` up | `140px` is a severe repaint hazard on mobile; `blur-md` = 12px threshold |
| 3 | `src/app/page.tsx:255` | `sizes="100vw"` | `sizes="(max-width: 768px) 100vw, 46vw"` | `100vw` includes mobile chrome, causing horizontal overflow at 375px |
| 4 | `src/app/page.tsx:183` | `sizes="(max-width: 768px) 100vw, 46vw"` | Keep as-is | Already correct; no change needed |
| 5 | `src/app/portal/page.tsx:35` | `sizes="100vw"` | `sizes="(max-width: 768px) 100vw, 46vw"` | Same overflow issue as #3 |
| 6 | `src/app/portal/dashboard/page.tsx:53` | `blur-[130px]` | `blur-md` on mobile, `blur-xl` from `md` up | Same repaint hazard as #2 |
| 7 | `src/components/SiteFooter.tsx:41` | `blur-[120px]` | `blur-md` on mobile, `blur-xl` from `md` up | Same repaint hazard as #2 |
| 8 | `src/app/about/page.tsx:96` | `sizes="(max-width: 1024px) 100vw, 40vw"` | `sizes="(max-width: 768px) 100vw, 40vw"` | Tighten breakpoint to 768px for mobile precision |
| 9 | `src/app/portfolio/PortfolioClient.tsx:25` | `backdrop-blur-xl` | `backdrop-blur-md` on mobile, `blur-xl` from `md` up | Reduce repaint hazard on mobile |
|10 | `src/components/ScrollTextSpread.tsx:92` | `text-3xl sm:text-5xl md:text-6xl lg:text-7xl` | `text-3xl sm:text-4xl md:text-5xl lg:text-6xl` | Tighter scale; confirm zero overflow at 375px |
|11 | `src/components/ScrollTextSpread.tsx:134` | `text-3xl sm:text-5xl md:text-6xl lg:text-7xl` | `text-3xl sm:text-4xl md:text-5xl lg:text-6xl` | Same as #10 |
|12 | Horizontal overflow check | Not verified | `document.documentElement.scrollWidth <= window.innerWidth` at 375px | Ensure no horizontal scroll at iPhone SE width |

**Summary of proposed changes:**

- **blur reductions**: 7 instances of `backdrop-blur` or `blur-` greater than 12px on mobile → reduce to `blur-md` (`12px`), with `blur-xl` (`16px`) from `md` breakpoint up. This eliminates repaint hazards on mobile.
- **sizes attribute**: 4 instances of `sizes="100vw"` without a conditional → add `(max-width: 768px) 100vw, ...` pattern to avoid including mobile browser chrome in the viewport width.
- **typography scale**: 2 instances of `lg:text-7xl` → reduce to `lg:text-6xl` to guarantee zero overflow at 375px iPhone SE width.
- **Hero headline**: Already using `clamp()` — no change needed beyond what's documented.

**Mobile test sizes:**
- 375×667 (iPhone SE)
- 390×844 (iPhone 14)
- 393×852 (Pixel 7)