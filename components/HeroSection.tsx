"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

const heroFrames = photos.slice(0, 4);

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = heroFrames[activeIndex];

  return (
    <section className="relative overflow-hidden bg-cream pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Split-line Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <h1 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-obsidian sm:text-6xl lg:text-[5.25rem]">
            <span className="block">Turning Moments</span>
            <span className="mt-1 block text-obsidian/45 sm:pl-24 lg:pl-44">
              Into Memories
            </span>
          </h1>
        </motion.div>

        {/* Hero Grid */}
        <div className="mt-10 grid items-center gap-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          {/* Left: Sliced Mosaic Portrait Frame + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-4"
          >
            <div className="relative mx-auto max-w-[300px] sm:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-emerald-accent/80 bg-obsidian/5 shadow-lg">
                <Image
                  src={getMediaUrl(activePhoto)}
                  alt={activePhoto.title}
                  fill
                  className="object-cover transition-all duration-700"
                  priority
                />
                {/* Subtle editorial 3x3 grid lines inspired by reference */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                  <div className="border-b border-r border-cream/35" />
                  <div className="border-b border-r border-cream/35" />
                  <div className="border-b border-cream/35 bg-emerald-accent/25 backdrop-blur-[1px]" />
                  <div className="border-b border-r border-cream/35" />
                  <div className="border-b border-r border-cream/35" />
                  <div className="border-b border-cream/35" />
                  <div className="border-r border-cream/35 bg-amber-600/25" />
                  <div className="border-r border-cream/35" />
                  <div />
                </div>
              </div>

              {/* Caption pill */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {siteConfig.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-obsidian/20 text-xs font-mono font-semibold text-obsidian transition-colors hover:border-emerald-accent hover:bg-emerald-accent hover:text-white"
                      aria-label={s.label}
                    >
                      {s.label.slice(0, 2)}
                    </a>
                  ))}
                </div>
                <span className="font-mono text-xs text-muted">
                  {activePhoto.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Center: Lead Copy + Circular "Get in touch" Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="flex flex-col items-start lg:col-span-4"
          >
            <p className="text-sm leading-relaxed text-obsidian/75 sm:text-base">
              Every frame we capture is a blend of emotion, natural light, and
              timeless storytelling—crafted with intention, honesty, and a calm
              editorial eye.
            </p>

            <div className="mt-8 flex w-full items-center gap-4">
              <Link
                href="/contact"
                className="group relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-emerald-accent text-center text-xs font-semibold leading-tight text-white shadow-md transition-transform duration-300 hover:scale-105 hover:bg-emerald-bright"
              >
                <span className="relative z-10 px-2">
                  Get in
                  <br />
                  touch
                </span>
                <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/40 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
              <div className="hidden h-px flex-1 bg-obsidian/15 sm:block" />
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-cream"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Interactive Filmstrip & Frame Selector */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-2xl border border-obsidian/12 bg-cream-soft p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-mono text-muted">
                <span className="inline-flex items-center gap-1.5 text-emerald-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured Reel
                </span>
                <span>0{activeIndex + 1} / 0{heroFrames.length}</span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="relative h-28 w-40 shrink-0 overflow-hidden rounded-xl bg-obsidian">
                  <Image
                    src={getMediaUrl(activePhoto)}
                    alt={activePhoto.title}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Filmstrip sprocket decoration */}
                <div className="flex h-28 w-8 shrink-0 flex-col justify-between rounded-md bg-emerald-accent py-2 px-1.5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={i}
                      className="block h-2 w-full rounded-[2px] bg-cream"
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-accent">
                    {activePhoto.category}
                  </p>
                  <p className="mt-1 truncate font-display text-sm font-bold text-obsidian">
                    {activePhoto.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {activePhoto.camera}
                  </p>
                </div>
              </div>

              {/* Interactive frame dots */}
              <div className="mt-5 flex items-center justify-between border-t border-obsidian/10 pt-3">
                <span className="font-mono text-xs text-obsidian/70">
                  Capture
                </span>
                <div className="flex items-center gap-2">
                  {heroFrames.map((frame, idx) => (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Preview ${frame.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-7 bg-obsidian"
                          : "w-2.5 bg-obsidian/25 hover:bg-obsidian/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Signature Notched "Scroll Down" Tab */}
        <div className="flex justify-center">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-t-2xl bg-obsidian px-7 py-3 text-xs font-medium tracking-wide text-cream transition-colors hover:text-emerald-bright"
          >
            <span>Scroll Down</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
