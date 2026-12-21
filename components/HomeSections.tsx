"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import {
  photos,
  PHOTO_CATEGORIES,
  type PhotoCategory,
  type PhotoItem,
} from "@/data/photos";
import { stories } from "@/data/stories";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";
import { PhotoLightbox } from "./PhotoLightbox";
import {
  KineticMarquee,
  ShutterReveal,
  TextMaskReveal,
} from "./MotionPrimitives";

const locationReel = [photos[0], photos[1], photos[3], photos[5]];

export function HomeSections() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PhotoCategory
  >("All");
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [frameDirection, setFrameDirection] = useState(1);
  const [hoveredMomentIdx, setHoveredMomentIdx] = useState(0);
  const [reelIdx, setReelIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);

  const filteredFrames = useMemo(() => {
    if (selectedCategory === "All") return photos.slice(0, 9);
    return photos.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const safeFrameIdx =
    activeFrameIdx < filteredFrames.length ? activeFrameIdx : 0;
  const currentFrame = filteredFrames[safeFrameIdx] ?? photos[0];

  const momentsList = photos.slice(0, 8);
  const hoveredMoment = momentsList[hoveredMomentIdx] ?? momentsList[0];

  const activeReel = locationReel[reelIdx] ?? locationReel[0];
  const activeStory = stories[storyIdx] ?? stories[0];

  const selectFrame = (idx: number) => {
    setFrameDirection(idx >= safeFrameIdx ? 1 : -1);
    setActiveFrameIdx(idx);
  };

  const lightboxIndex = lightboxPhoto
    ? photos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  return (
    <>
      <KineticMarquee />

      {/* 1. • ABOUT ME — BRIGHT ALABASTER CANVAS */}
      <section className="bg-canvas py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
              • About Me
            </p>
          </div>

          <div className="lg:col-span-9">
            <TextMaskReveal>
              <h2 className="max-w-3xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl">
                Carrying a camera to notice{" "}
                <span className="font-serif-accent font-normal italic text-cobalt">
                  quiet light
                </span>{" "}
                and unscripted life.
              </h2>
            </TextMaskReveal>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 grid max-w-3xl gap-6 text-base leading-relaxed text-ink-muted sm:grid-cols-2 sm:text-lg"
            >
              <p>
                I&apos;m {siteConfig.photographer}—not a full-time or commercial
                photographer. I simply click pictures whenever a street corner,
                a shadow, or a passing expression makes me pause.
              </p>
              <p>
                Every frame in this archive was captured spontaneously on walks,
                commutes, or quiet trips—each kept alongside a short memory from
                the day it happened.
              </p>
            </motion.div>

            {/* 3 Aligned Personal Pillars */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-ink/12 pt-10 sm:max-w-2xl">
              {[
                { num: `${photos.length}+`, label: "Frames Archived" },
                { num: "8+", label: "Cities Wandered" },
                { num: "35mm", label: "& Digital Eye" },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <p className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                    {stat.num}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. • MY FRAMES — DARKROOM LIGHT-TABLE SHOWCASE */}
      <section className="bg-darkroom py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          {/* Header + Animated Category Filter */}
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright">
                • My Frames
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-xs lg:col-span-9">
              {PHOTO_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      selectFrame(0);
                    }}
                    className={`relative pb-1.5 font-mono uppercase tracking-wider transition-colors ${
                      active ? "text-white" : "text-white/50 hover:text-white"
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="darkroom-cat-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-cobalt-bright"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Frame + Story Info (Aligned to 12-Col Grid) */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block" />

            <div className="lg:col-span-5">
              <div
                onClick={() => setLightboxPhoto(currentFrame)}
                className="group relative aspect-[4/4.4] w-full cursor-pointer overflow-hidden bg-darkroom-card"
              >
                <AnimatePresence mode="wait" custom={frameDirection}>
                  <motion.div
                    key={currentFrame.id}
                    custom={frameDirection}
                    initial={{
                      opacity: 0,
                      x: frameDirection * 48,
                      clipPath: "inset(0% 10% 0% 10%)",
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      clipPath: "inset(0% 0% 0% 0%)",
                    }}
                    exit={{
                      opacity: 0,
                      x: frameDirection * -48,
                      clipPath: "inset(0% 10% 0% 10%)",
                    }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={getMediaUrl(currentFrame)}
                      alt={currentFrame.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Eye className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFrame.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-cobalt-bright">
                    {currentFrame.category} · {currentFrame.location}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                    {currentFrame.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                    {currentFrame.caption}
                  </p>
                  <p className="mt-4 font-mono text-xs text-white/50">
                    {currentFrame.camera} · {currentFrame.settings}
                  </p>
                  <motion.button
                    whileHover={{ x: 4 }}
                    type="button"
                    onClick={() => setLightboxPhoto(currentFrame)}
                    className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-cobalt-bright hover:bg-cobalt-bright"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Spring-Lift Filmstrip Thumbnails */}
          <div className="mt-14 grid lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block" />
            <div className="flex gap-3.5 overflow-x-auto pb-3 lg:col-span-9">
              {filteredFrames.map((frame, idx) => {
                const isActive = idx === safeFrameIdx;
                return (
                  <motion.button
                    key={frame.id}
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => selectFrame(idx)}
                    className="group relative shrink-0 text-left focus:outline-none"
                  >
                    <div className="relative h-24 w-24 overflow-hidden bg-darkroom-card sm:h-28 sm:w-28">
                      <Image
                        src={getMediaUrl(frame)}
                        alt={frame.title}
                        fill
                        className={`object-cover transition-all duration-300 ${
                          isActive
                            ? "grayscale-0 scale-105"
                            : "grayscale opacity-55 group-hover:opacity-100 group-hover:grayscale-0"
                        }`}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="font-mono text-[10px] text-white/55">
                        0{idx + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="filmstrip-active-bar"
                          className="h-[2px] w-10 bg-cobalt-bright"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. • MOMENTS INDEX — BRIGHT ALABASTER + COBALT HOVER REVEAL */}
      <section className="bg-canvas py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
              • Moments
            </p>
            <p className="mt-3 max-w-[180px] text-xs leading-relaxed text-ink-muted">
              Hover any moment to preview the frame, or click to read its
              notes.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {momentsList.map((item, idx) => {
                const isHovered = idx === hoveredMomentIdx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredMomentIdx(idx)}
                    onFocus={() => setHoveredMomentIdx(idx)}
                    onClick={() => setLightboxPhoto(item)}
                    animate={{ x: isHovered ? 10 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="flex w-full items-baseline justify-between gap-3 py-4 text-left"
                  >
                    <span
                      className={`font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                        isHovered ? "text-cobalt" : "text-ink/80"
                      }`}
                    >
                      {isHovered ? `— ${item.title}` : item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                      ({item.year})
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <ShutterReveal>
                <div
                  onClick={() => setLightboxPhoto(hoveredMoment)}
                  className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-canvas-soft shadow-lg"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredMoment.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={getMediaUrl(hoveredMoment)}
                        alt={hoveredMoment.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ShutterReveal>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {hoveredMoment.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-BLEED BLURRED LOCATION REEL */}
      <section className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden bg-darkroom py-20 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${activeReel.id}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Image
              src={getMediaUrl(activeReel)}
              alt={activeReel.location}
              fill
              className="object-cover blur-2xl brightness-75 saturate-125"
            />
            <div className="absolute inset-0 bg-black/25" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-8 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.h3
                key={activeReel.location}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl"
              >
                {activeReel.location}
              </motion.h3>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6">
            <div
              onClick={() => setLightboxPhoto(activeReel)}
              className="group relative mx-auto aspect-[16/10] w-full max-w-xl cursor-pointer overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReel.id}
                  initial={{
                    clipPath: "inset(0% 100% 0% 0%)",
                    scale: 1.05,
                  }}
                  animate={{
                    clipPath: "inset(0% 0% 0% 0%)",
                    scale: 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={getMediaUrl(activeReel)}
                    alt={activeReel.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              <motion.span
                whileHover={{ scale: 1.12 }}
                className="pointer-events-none absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-darkroom shadow-lg"
              >
                <Eye className="h-4 w-4" />
              </motion.span>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() =>
                  setReelIdx(
                    (reelIdx - 1 + locationReel.length) % locationReel.length
                  )
                }
                aria-label="Previous location"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-darkroom"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <span className="font-mono text-xs text-white/85">
                0{reelIdx + 1} / 0{locationReel.length}
              </span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() =>
                  setReelIdx((reelIdx + 1) % locationReel.length)
                }
                aria-label="Next location"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-darkroom"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          <div className="text-left lg:col-span-3 lg:text-right">
            <p className="font-mono text-xs font-medium text-white/90">
              {activeReel.camera} · {activeReel.year}
            </p>
            <p className="mt-1 text-sm text-white/75">{activeReel.title}</p>
          </div>
        </div>
      </section>

      {/* 5. • STORIES — WARM SAND EDITORIAL SECTION */}
      <section className="bg-canvas-soft py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
              • Stories
            </p>
          </div>

          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="max-w-3xl"
              >
                <p className="font-serif-accent text-2xl italic leading-relaxed text-ink sm:text-4xl sm:leading-snug">
                  &ldquo;{activeStory.content[0]}&rdquo;
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
                  <div>
                    <p className="font-display text-lg font-bold tracking-tight text-ink">
                      {activeStory.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {activeStory.category} · {activeStory.date} ·{" "}
                      {activeStory.readTime}
                    </p>
                  </div>

                  <Link
                    href={`/stories/${activeStory.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-3.5">
              {stories.map((story, idx) => {
                const isActive = idx === storyIdx;
                return (
                  <motion.button
                    key={story.slug}
                    type="button"
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStoryIdx(idx)}
                    aria-label={story.title}
                    className={`relative h-16 w-16 overflow-hidden transition-all duration-300 ${
                      isActive
                        ? "ring-2 ring-cobalt ring-offset-2 ring-offset-canvas-soft"
                        : "opacity-55 grayscale hover:opacity-100 hover:grayscale-0"
                    }`}
                  >
                    <Image
                      src={getMediaUrl(story)}
                      alt={story.title}
                      fill
                      className="object-cover"
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PhotoLightbox
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        onPrev={() =>
          setLightboxPhoto(
            photos[(lightboxIndex - 1 + photos.length) % photos.length]
          )
        }
        onNext={() =>
          setLightboxPhoto(photos[(lightboxIndex + 1) % photos.length])
        }
      />
    </>
  );
}
