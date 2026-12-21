"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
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

  const openLightboxByPhoto = (photo: PhotoItem) => {
    setLightboxPhoto(photo);
  };

  const lightboxIndex = lightboxPhoto
    ? photos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  return (
    <>
      {/* 1. • ABOUT ME (00:06 - 00:10) */}
      <section className="bg-canvas py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              • About Me
            </p>
          </div>

          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink/90 sm:text-2xl sm:leading-relaxed"
            >
              <p>
                I&apos;m {siteConfig.photographer}—not a full-time or commercial
                photographer, just someone who loves carrying a camera and
                noticing quiet moments in everyday life.
              </p>
              <p className="text-ink/75">
                From unplanned street corners to misty morning trails, my photos
                are driven by a fascination with natural light, texture, and the
                small stories that make you pause.
              </p>
              <p className="text-ink/75">
                I click pictures whenever something feels honest—and keep them
                here with the memories attached.
              </p>
            </motion.div>

            {/* 3 Bold Condensed Metrics */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-ink/10 pt-10 sm:max-w-2xl">
              <div>
                <p className="font-condensed text-4xl tracking-tight text-ink sm:text-5xl">
                  {photos.length}+
                </p>
                <p className="mt-1 text-xs text-ink-muted">Frames Archived</p>
              </div>
              <div>
                <p className="font-condensed text-4xl tracking-tight text-ink sm:text-5xl">
                  8+
                </p>
                <p className="mt-1 text-xs text-ink-muted">Cities Wandered</p>
              </div>
              <div>
                <p className="font-condensed text-4xl tracking-tight text-ink sm:text-5xl">
                  35mm
                </p>
                <p className="mt-1 text-xs text-ink-muted">&amp; Digital Eye</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. • MY FRAMES — FILMSTRIP SHOWCASE (00:11 - 00:17) */}
      <section className="border-t border-ink/10 bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          {/* Header + Category Filter */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              • My Frames
            </p>
            <div className="flex flex-wrap gap-5 text-xs">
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
                    className={`transition-colors ${
                      active
                        ? "font-semibold text-ink underline underline-offset-4"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Main Frame + Right Story Info */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3 hidden lg:block" />

            <div className="lg:col-span-5">
              <div
                onClick={() => openLightboxByPhoto(currentFrame)}
                className="group relative aspect-[4/4.4] w-full cursor-pointer overflow-hidden bg-canvas-elevated"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFrame.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={getMediaUrl(currentFrame)}
                      alt={currentFrame.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFrame.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cobalt">
                    {currentFrame.category} · {currentFrame.location}
                  </p>
                  <h2 className="mt-2 font-condensed text-3xl uppercase tracking-wide text-ink sm:text-4xl">
                    {currentFrame.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75">
                    {currentFrame.caption}
                  </p>
                  <p className="mt-3 font-mono text-xs text-ink-muted">
                    {currentFrame.camera} · {currentFrame.settings}
                  </p>
                  <button
                    type="button"
                    onClick={() => openLightboxByPhoto(currentFrame)}
                    className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-cobalt"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Horizontal Filmstrip Thumbnails (B&W -> Color on Active) */}
          <div className="mt-14 flex gap-3 overflow-x-auto pb-3">
            {filteredFrames.map((frame, idx) => {
              const isActive = idx === safeFrameIdx;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveFrameIdx(idx)}
                  className="group relative shrink-0 text-left focus:outline-none"
                >
                  <div className="relative h-24 w-24 overflow-hidden bg-canvas-elevated sm:h-28 sm:w-28">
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
                    <span
                      className={`h-[2px] transition-all duration-300 ${
                        isActive ? "w-10 bg-ink" : "w-0 bg-transparent"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. • MOMENTS INDEX — HOVER PREVIEW LIST (00:17 - 00:24) */}
      <section className="border-t border-ink/10 bg-canvas py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              • Moments
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="space-y-2">
              {momentsList.map((item, idx) => {
                const isHovered = idx === hoveredMomentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredMomentIdx(idx)}
                    onFocus={() => setHoveredMomentIdx(idx)}
                    onClick={() => openLightboxByPhoto(item)}
                    className={`group flex w-full items-baseline gap-2 text-left transition-all duration-200 ${
                      isHovered ? "translate-x-2 text-ink" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`font-condensed text-2xl uppercase tracking-tight sm:text-4xl lg:text-[2.65rem] ${
                        isHovered ? "text-ink" : ""
                      }`}
                    >
                      {isHovered ? `— ${item.title}` : item.title}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      ({item.year})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <div
                onClick={() => openLightboxByPhoto(hoveredMoment)}
                className="relative aspect-[3/4] w-full max-w-sm cursor-pointer overflow-hidden bg-canvas-elevated"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredMoment.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.25 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={getMediaUrl(hoveredMoment)}
                      alt={hoveredMoment.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-ink-muted">
                {hoveredMoment.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-BLEED BLURRED LOCATION REEL (00:25 - 00:31) */}
      <section className="relative flex min-h-[75vh] w-full items-center justify-center overflow-hidden bg-canvas py-20">
        {/* Blurred Full-Bleed Background */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${activeReel.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={getMediaUrl(activeReel)}
              alt={activeReel.location}
              fill
              className="scale-110 object-cover blur-2xl brightness-75"
            />
            <div className="absolute inset-0 bg-black/30" />
          </motion.div>
        </AnimatePresence>

        {/* Center Floating Sharp Card + Side Labels */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-8 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="font-condensed text-3xl uppercase tracking-wide text-ink sm:text-4xl">
              {activeReel.location}
            </h3>
          </div>

          <div className="lg:col-span-6">
            <div
              onClick={() => openLightboxByPhoto(activeReel)}
              className="group relative mx-auto aspect-[16/10] w-full max-w-xl cursor-pointer overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReel.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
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

              {/* Center circular view badge */}
              <span className="pointer-events-none absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/90 text-canvas shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="h-4 w-4 fill-current ml-0.5" />
              </span>
            </div>

            {/* Subtle Prev/Next Controls */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setReelIdx(
                    (reelIdx - 1 + locationReel.length) % locationReel.length
                  )
                }
                aria-label="Previous location"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs text-ink/80">
                0{reelIdx + 1} / 0{locationReel.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setReelIdx((reelIdx + 1) % locationReel.length)
                }
                aria-label="Next location"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-left lg:col-span-3 lg:text-right">
            <p className="text-xs font-medium text-ink/90">
              {activeReel.camera} · {activeReel.year}
            </p>
            <p className="mt-1 text-xs text-ink/65">{activeReel.title}</p>
          </div>
        </div>
      </section>

      {/* 5. • FIELD NOTES / STORIES (00:32 - 00:35) */}
      <section className="border-t border-ink/10 bg-canvas py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              • Stories
            </p>
          </div>

          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl"
              >
                <p className="text-xl leading-relaxed text-ink/90 sm:text-2xl sm:leading-relaxed">
                  &ldquo;{activeStory.content[0]}&rdquo;
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-condensed text-lg uppercase tracking-wide text-ink">
                      {activeStory.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {activeStory.category} · {activeStory.date} ·{" "}
                      {activeStory.readTime}
                    </p>
                  </div>

                  <Link
                    href={`/stories/${activeStory.slug}`}
                    className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-cobalt"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Small Square Story Thumbnails (B&W -> Color on Active) */}
            <div className="mt-10 flex items-center gap-3">
              {stories.map((story, idx) => {
                const isActive = idx === storyIdx;
                return (
                  <button
                    key={story.slug}
                    type="button"
                    onClick={() => setStoryIdx(idx)}
                    aria-label={story.title}
                    className={`relative h-14 w-14 overflow-hidden transition-all duration-300 ${
                      isActive
                        ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas"
                        : "opacity-50 grayscale hover:opacity-90 hover:grayscale-0"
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
