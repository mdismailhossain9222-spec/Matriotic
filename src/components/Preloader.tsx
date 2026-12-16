"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";

type Phase = "playing" | "exiting" | "gone";

function lockScroll() {
  // Lock only the root element. The drawer (SiteHeader) is the sole owner of
  // the body position:fixed lock — two components writing the same inline
  // styles raced: the preloader's delayed unlock clobbered the drawer lock.
  document.documentElement.style.overflow = "hidden";
  window.__msLenis?.stop?.();
}

function unlockScroll() {
  document.documentElement.style.overflow = "";
  window.__msLenis?.start?.();
}

export default function Preloader() {
  // SSR must always render the preloader so the intro works pre-hydration.
  const [phase, setPhase] = useState<Phase>("playing");
  const seenRef = useRef(false);
  const dispatchedRef = useRef(false);
  const timers = useRef<number[]>([]);

  const announceDone = useCallback(() => {
    if (dispatchedRef.current) return;
    dispatchedRef.current = true;
    window.__msPreloaderDone = true;
    window.dispatchEvent(new Event("ms:preloader-done"));
  }, []);

  useEffect(() => {
    // The inline script already decided: window.__msPlShouldPlay === false means skip.
    const shouldPlay = true;
    seenRef.current = !shouldPlay;
    if (!shouldPlay) {
      if (!window.__msPreloaderDone) announceDone();
      setPhase("gone");
      return;
    }

    lockScroll();
    window.__msPreloaderClear?.(); // React is alive — component now owns the lifecycle

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Mobile-only trim: the preloader overlay covers the hero (the LCP
    // element), so a full-length sequence delays first paint on phones.
    // Desktop timing is untouched (frozen).
    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
    const exitAt = reduced ? 780 : isMobileViewport ? 620 : 2950;
    const goneAt = reduced ? 1050 : isMobileViewport ? 900 : 3650;

    timers.current.push(
      window.setTimeout(() => {
        try {
          announceDone();
        } finally {
          setPhase("exiting");
        }
      }, exitAt),
      window.setTimeout(() => {
        try {
          unlockScroll();
        } finally {
          setPhase("gone");
        }
      }, goneAt),
      // failsafe: always leave in under 4s (desktop) / 1.5s (mobile)
      window.setTimeout(() => {
        try {
          announceDone();
        } finally {
          setPhase("gone");
        }
        unlockScroll();
      }, isMobileViewport ? 1500 : 3900),
    );

    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      try {
        unlockScroll();
      } finally {
        // no-op: component unmount cleanup
      }
    };
  }, [announceDone]);

  const skip = useCallback(() => {
    if (phase === "gone") return;
    announceDone();
    setPhase("exiting");
    window.setTimeout(() => {
      unlockScroll();
      setPhase("gone");
    }, 480);
  }, [phase, announceDone]);

  if (phase === "gone") return null;

  return (
    <div
      className={`preloader gpu ${phase === "exiting" ? "pl-exit" : ""}`}
      role="status"
      aria-label="Welcome to Matriotic Studios"
    >
      <div className="preloader-inner">
        <BrandLogo />
        <span className="preloader-shimmer" aria-hidden />
      </div>
      <button type="button" onClick={skip} className="preloader-skip">
        Skip
      </button>
    </div>
  );
}
