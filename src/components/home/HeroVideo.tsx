"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed hero loop. Session order: the sharp poster paints first (LCP),
 * then the high-quality video starts loading (preload="none" until the
 * poster has painted + idle) and autoplays when ready. No controls, no
 * play button, no overlay, no click-to-play chrome — if iOS blocks autoplay
 * (Low Power Mode) the poster stays and play() is silently retried on the
 * first scroll/touch. Quality is never traded for a metric.
 */
export function HeroVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Start loading only after first paint (poster is the LCP), then idle.
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (!cancelled) setStarted(true);
    };
    const ric = window.requestIdleCallback as
      | ((cb: () => void, opts?: { timeout: number }) => number)
      | undefined;
    if (ric) {
      ric(start, { timeout: 1500 });
    } else {
      const t = window.setTimeout(start, 600);
      return () => {
        cancelled = true;
        window.clearTimeout(t);
      };
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    const tryPlay = () => {
      const p = el.play();
      if (p) p.catch(() => {});
    };
    tryPlay();
    el.addEventListener("loadeddata", tryPlay, { once: true });
    el.addEventListener("canplay", tryPlay, { once: true });
    const onVis = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    document.addEventListener("visibilitychange", onVis);
    // Silent retry on first scroll/touch ONLY if autoplay was blocked.
    // No button, no overlay, no visible chrome — ever.
    const onGesture = () => tryPlay();
    window.addEventListener("touchstart", onGesture, { once: true, passive: true });
    window.addEventListener("scroll", onGesture, { once: true, passive: true });
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("scroll", onGesture);
    };
  }, [started]);

  return (
    <video
      ref={ref}
      src={started ? src : undefined}
      data-src={src}
      poster={poster}
      loop
      muted
      autoPlay
      playsInline
      preload="none"
      className={className}
      aria-hidden="true"
    />
  );
}
