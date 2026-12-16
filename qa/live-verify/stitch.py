from PIL import Image
pairs = [
  (r"qa/live-verify/cloudflare-mobile-iphone11-webkit.png", r"qa/live-verify/vercel-mobile-iphone11.png", r"qa/live-verify/mobile-side-by-side.png"),
  (r"qa/live-verify/cloudflare-desktop-1440-v2.png", r"qa/live-verify/vercel-desktop-1440-v2.png", r"qa/live-verify/desktop-side-by-side-v2.png"),
]
for a, b, o in pairs:
    ia, ib = Image.open(a), Image.open(b)
    w = max(ia.width, ib.width); hhi = max(ia.height, ib.height)
    out = Image.new("RGB", (ia.width + ib.width, hhi), "white")
    out.paste(ia, (0, 0)); out.paste(ib, (ia.width, 0))
    out.save(o); print("side-by-side:", o, out.size)
