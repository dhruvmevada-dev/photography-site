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
import { SectionReveal } from "./MotionPrimitives";

const locationReel = [photos[0], photos[1], photos[3], photos[5]];

export function HomeSections() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PhotoCategory
  >("All");
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [hoveredMomentIdx, setHoveredMomentIdx] = useState(0);
  const [reelIdx, setReelIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);

  const filteredFrames = useMemo(() => {
    if (selectedCategory === "All") return photos.slice(0, 8);
    return photos.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const safeFrameIdx =
    activeFrameIdx < filteredFrames.length ? activeFrameIdx : 0;
  const currentFrame = filteredFrames[safeFrameIdx] ?? photos[0];

  const momentsList = photos.slice(0, 7);
  const hoveredMoment = momentsList[hoveredMomentIdx] ?? momentsList[0];

  const activeReel = locationReel[reelIdx] ?? locationReel[0];
  const activeStory = stories[storyIdx] ?? stories[0];

  const lightboxIndex = lightboxPhoto
    ? photos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  return (
    <>
      {/* 1. • ABOUT ME */}
      <section className="bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
              • About Me
            </p>
          </div>

          <SectionReveal className="lg:col-span-9">
            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Carrying a camera to notice quiet light and unscripted life.
            </h2>

            <div className="mt-6 grid max-w-2xl gap-6 text-base leading-relaxed text-ink-muted sm:grid-cols-2">
              <p>
                I&apos;m {siteConfig.photographer}—not a full-time or commercial
                photographer. I simply click pictures whenever a street corner,
                a shadow, or a passing expression makes me pause.
              </p>
              <p>
                Every frame here was captured spontaneously on walks, commutes,
                or quiet trips—each kept alongside a short memory from the day
                it happened.
              </p>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-ink/10 pt-8">
              <div>
                <p className="font-display text-3xl font-bold tracking-tight text-ink">
                  {photos.length}+
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Frames Archived
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold tracking-tight text-ink">
                  8+
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Cities Wandered
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold tracking-tight text-ink">
                  35mm
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  &amp; Digital Eye
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 2. • MY FRAMES — FILMSTRIP SHOWCASE */}
      <section className="border-t border-ink/10 bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
              • My Frames
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Selected Shots
            </h2>
          </div>

          <SectionReveal className="lg:col-span-9">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-6 border-b border-ink/10 pb-4 text-xs">
              {PHOTO_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveFrameIdx(0);
                    }}
                    className={`relative pb-1 font-mono uppercase tracking-wider transition-colors ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="frames-cat-underline"
                        className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-cobalt"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Featured Frame + Details */}
            <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <div
                  onClick={() => setLightboxPhoto(currentFrame)}
                  className="group relative aspect-[4/4.2] w-full cursor-pointer overflow-hidden bg-surface"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentFrame.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={getMediaUrl(currentFrame)}
                        alt={currentFrame.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="md:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFrame.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-cobalt">
                      {currentFrame.category} · {currentFrame.location}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                      {currentFrame.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
                      {currentFrame.caption}
                    </p>
                    <p className="mt-4 font-mono text-xs text-ink-muted">
                      {currentFrame.camera} · {currentFrame.settings}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(currentFrame)}
                      className="group mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Filmstrip Thumbnails */}
            <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
              {filteredFrames.map((frame, idx) => {
                const isActive = idx === safeFrameIdx;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setActiveFrameIdx(idx)}
                    className="group relative shrink-0 text-left focus:outline-none"
                  >
                    <div className="relative h-20 w-20 overflow-hidden bg-surface sm:h-24 sm:w-24">
                      <Image
                        src={getMediaUrl(frame)}
                        alt={frame.title}
                        fill
                        className={`object-cover transition-all duration-300 ${
                          isActive
                            ? "grayscale-0 scale-105"
                            : "grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0"
                        }`}
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-ink-muted">
                        0{idx + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="filmstrip-active-bar"
                          className="h-[2px] w-8 bg-cobalt"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 3. • MOMENTS INDEX */}
      <section className="border-t border-ink/10 bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
              • Moments
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Field Index
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Hover any moment to preview the frame, or click to read its
              notes.
            </p>
          </div>

          <SectionReveal className="grid gap-8 lg:col-span-9 lg:grid-cols-12 lg:gap-10">
            <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
              {momentsList.map((item, idx) => {
                const isHovered = idx === hoveredMomentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredMomentIdx(idx)}
                    onFocus={() => setHoveredMomentIdx(idx)}
                    onClick={() => setLightboxPhoto(item)}
                    className="flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors"
                  >
                    <span
                      className={`font-display text-xl font-bold tracking-tight transition-transform duration-200 sm:text-2xl ${
                        isHovered
                          ? "translate-x-2 text-cobalt"
                          : "text-ink/85 hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-ink-muted">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <div
                  onClick={() => setLightboxPhoto(hoveredMoment)}
                  className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-surface"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredMoment.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={getMediaUrl(hoveredMoment)}
                        alt={hoveredMoment.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {hoveredMoment.caption}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. LOCATION REEL */}
      <section className="relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden bg-darkroom py-20 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${activeReel.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <Image
              src={getMediaUrl(activeReel)}
              alt={activeReel.location}
              fill
              className="scale-110 object-cover blur-2xl brightness-75"
            />
            <div className="absolute inset-0 bg-black/25" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
              • On the Road
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              {activeReel.location}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div
              onClick={() => setLightboxPhoto(activeReel)}
              className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReel.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={getMediaUrl(activeReel)}
                    alt={activeReel.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setReelIdx(
                    (reelIdx - 1 + locationReel.length) % locationReel.length
                  )
                }
                aria-label="Previous location"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-darkroom"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs text-white/85">
                0{reelIdx + 1} / 0{locationReel.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setReelIdx((reelIdx + 1) % locationReel.length)
                }
                aria-label="Next location"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-darkroom"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-left lg:col-span-3 lg:text-right">
            <p className="font-mono text-xs text-white/90">
              {activeReel.camera} · {activeReel.year}
            </p>
            <p className="mt-1 text-sm text-white/75">{activeReel.title}</p>
          </div>
        </div>
      </section>

      {/* 5. • STORIES */}
      <section className="border-t border-ink/10 bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
              • Stories
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Field Notes
            </h2>
          </div>

          <SectionReveal className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="max-w-2xl"
              >
                <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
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
                    <span>Read Story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-3">
              {stories.map((story, idx) => {
                const isActive = idx === storyIdx;
                return (
                  <button
                    key={story.slug}
                    type="button"
                    onClick={() => setStoryIdx(idx)}
                    aria-label={story.title}
                    className={`relative h-14 w-14 overflow-hidden transition-all duration-200 ${
                      isActive
                        ? "ring-2 ring-cobalt ring-offset-2 ring-offset-canvas"
                        : "opacity-55 grayscale hover:opacity-100 hover:grayscale-0"
                    }`}
                  >
                    <Image
                      src={getMediaUrl(story)}
                      alt={story.title}
                      fill
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </SectionReveal>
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
