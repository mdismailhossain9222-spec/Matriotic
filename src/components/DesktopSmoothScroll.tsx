"use client";

import dynamic from "next/dynamic";

// Client-side lazy gate for Lenis: chunk is fetched only after hydration,
// and the component itself no-ops on touch/coarse/reduced/narrow.
const SmoothScrollInner = dynamic(() => import("@/components/SmoothScroll"), {
  ssr: false,
});

export default function DesktopSmoothScroll() {
  return <SmoothScrollInner />;
}
