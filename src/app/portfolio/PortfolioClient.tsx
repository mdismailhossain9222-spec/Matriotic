"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";

export default function PortfolioClient() {
  const [activeTab, setActiveTab] = useState<"demo" | "live">("demo");

  const filteredProjects = projects.filter((project) => {
    if (activeTab === "live") return project.category === "live";
    return project.category !== "live";
  });

  return (
    <section className="py-20 md:py-32 relative z-10 max-w-7xl mx-auto px-4 md:px-6">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-playfair italic text-white mb-6">Selected Works</h2>
        <p className="text-sm text-white/50 font-manrope uppercase tracking-widest">A curated collection of digital experiences</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-16 relative z-20">
        <div className="flex items-center p-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full w-full md:w-fit mx-auto">
          <button
            onClick={() => setActiveTab("demo")}
            className={`font-manrope font-bold text-xs tracking-wider px-4 py-2 md:px-8 md:py-3 rounded-full transition-all duration-300 flex-1 md:flex-none text-center ${
              activeTab === "demo" ? "bg-[#d4b47b] text-black" : "text-white/50 hover:text-white"
            }`}
          >
            DEMO PROJECTS
          </button>
          <button
            onClick={() => setActiveTab("live")}
            className={`font-manrope font-bold text-xs tracking-wider px-4 py-2 md:px-8 md:py-3 rounded-full transition-all duration-300 flex-1 md:flex-none text-center ${
              activeTab === "live" ? "bg-[#d4b47b] text-black" : "text-white/50 hover:text-white"
            }`}
          >
            LIVE PROJECTS
          </button>
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group relative flex flex-col justify-end aspect-[4/3] bg-[#050505] border border-white/10 rounded-2xl overflow-hidden hover:border-gold/50 transition-all duration-500"
            >
              {/* Absolute Link Overlay - Safe way to make whole card clickable */}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-20"
                  aria-label={`Visit ${project.name}`}
                />
              )}

              {/* Live Badge */}
              {project.category === "live" && (
                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gold text-black text-[10px] font-bold uppercase tracking-widest rounded-full pointer-events-none">
                  Live
                </div>
              )}

              {/* Image Background */}
              <div className="absolute inset-0 w-full h-full pointer-events-none">
                {/* First 3 marketing images: priority load, no lazy, with skeleton */}
                {(project.name === "Mujeeb Tailoring Workshop" ||
                  project.name === "Germanoil BD" ||
                  project.name === "Sabr By Simran") ? (
                  <>
                    {/* Skeleton */}
                    <div className="w-full h-full bg-[#050505] animate-pulse" />

                    {/* Actual Image */}
                    <Image
                      src={project.thumbnail!}
                      alt={project.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      priority
                      sizes="(max-width: 1024px) 50vw, (max-width: 768px) 100vw, 33vw"
                      quality={85}
                      decoding="async"
                    />
                  </>
                ) : (
                  <Image
                    src={project.thumbnail!}
                    alt={project.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, (max-width: 768px) 100vw, 33vw"
                    quality={75}
                    decoding="async"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhYWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg=="
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent opacity-90" />
              </div>

              {/* Text Content */}
              <div className="relative z-10 pb-8 px-8 w-full pointer-events-none">
                <p className="text-[10px] font-manrope text-gold uppercase tracking-[0.2em] mb-1">
                  {project.tagline || project.category}
                </p>
                <h3 className="text-xl md:text-3xl font-['Times_New_Roman',_Times,_serif] italic text-white mb-2 group-hover:text-gold transition-colors duration-300">
                  {project.name}
                </h3>

                {/* Description reveals on hover */}
                <div className="overflow-hidden mb-2 max-h-24 md:max-h-0 md:group-hover:max-h-24 transition-all duration-300">
                  <p className="text-[11px] md:text-xs text-white/60 leading-relaxed line-clamp-2 mb-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>

                {project.liveUrl && (
                  <div className="mt-2 flex items-center text-sm font-medium text-white transition-colors duration-300">
                    Visit Website <span className="ml-2 transform transition-transform duration-300">↗</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}