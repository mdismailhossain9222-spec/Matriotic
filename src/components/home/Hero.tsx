"use client";

import { useEffect, useState } from "react";
import { HeroVideo } from "@/components/home/HeroVideo";

export default function Hero() {
  // SSR renders the <video> (identical on every viewport — exactly ONE hero
  // backdrop is ever in the DOM). The state below only enriches behaviour:
  // on touch/small screens we defer the heavy playback attempt until the
  // first user gesture, so iOS Safari autoplay policies never block it.
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#001f2b" }}
    >
      {/* ── Fullscreen video backdrop — ONE <video> on every viewport.
           Desktop behaviour unchanged; mobile plays muted+inline and falls
           back to tap-to-play on the surface if iOS blocks autoplay. ── */}
      <HeroVideo
        src="/v"
        poster="/hero-poster.jpg"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />
      {/* subtle navy scrim keeps the white text legible over any frame */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,31,43,0.55) 0%, rgba(0,31,43,0.25) 45%, rgba(0,31,43,0.65) 100%)",
        }}
      />

      {/* ── Centered hero content ─────────────────────────────── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
        <h1
          className="animate-fade-rise max-w-[16ch] text-[clamp(2.5rem,8vw,6rem)] leading-[1.02] text-white"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Digital experiences with absolute precision.
        </h1>

        <p
          className="animate-fade-rise-delay mt-8 max-w-xl text-base leading-relaxed md:text-lg"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          We&apos;re designing tools for deep thinkers, bold creators, and quiet rebels.
        </p>

        <a
          href="/contact"
          className="liquid-glass animate-fade-rise-delay-2 mt-12 inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] text-white transition-colors duration-500 hover:bg-white/[0.06]"
        >
          Start a Project
        </a>
      </div>
    </section>
  );
}