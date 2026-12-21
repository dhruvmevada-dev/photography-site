"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus, Eye } from "lucide-react";
import {
  photos,
  serviceShowcase,
  PHOTO_CATEGORIES,
  type PhotoCategory,
  type PhotoItem,
} from "@/data/photos";
import { processSteps } from "@/data/process";
import { stories } from "@/data/stories";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";
import { PhotoLightbox } from "./PhotoLightbox";

export function HomeSections() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | PhotoCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openStep, setOpenStep] = useState<string>("01");

  const featuredPhotos = useMemo(() => {
    const base = photos.slice(0, 8);
    if (selectedCategory === "All") return base;
    return photos.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activePhoto: PhotoItem | null =
    lightboxIndex !== null ? featuredPhotos[lightboxIndex] ?? null : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + featuredPhotos.length) % featuredPhotos.length
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % featuredPhotos.length);
  };

  return (
    <>
      {/* (01) ABOUT US — OBSIDIAN DARK */}
      <section id="about" className="bg-obsidian py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cream/50">
            (01) About us
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mt-6 max-w-5xl font-display text-2xl font-medium leading-[1.35] tracking-tight sm:text-4xl lg:text-[2.65rem]"
          >
            We are {siteConfig.name}, a passionate creative{" "}
            <span className="relative mx-1.5 inline-flex h-8 w-14 translate-y-1.5 overflow-hidden rounded-md border border-emerald-bright/80 align-baseline sm:h-10 sm:w-20">
              <Image
                src={getMediaUrl(photos[5])}
                alt="Analog film camera detail"
                fill
                className="object-cover"
              />
            </span>{" "}
            studio with 10+ years of experience in editorial, portrait, wedding,
            and architectural stories that remain timeless.
          </motion.h2>

          <div className="mt-14 grid items-end gap-10 lg:grid-cols-12">
            {/* Featured artistic portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4"
            >
              <div className="relative aspect-[4/4.3] max-w-xs overflow-hidden rounded-2xl border border-cream/15 bg-obsidian-card">
                <Image
                  src={getMediaUrl(photos[11])}
                  alt={photos[11].title}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Key Stats */}
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {siteConfig.stats.map((stat, idx) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="border-t border-cream/15 pt-5"
                >
                  <p className="font-display text-3xl font-bold text-cream sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-cream/65 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (02) SERVICES / CRAFTED FOR EVERY MOMENT — WARM CREAM */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                (02) Services
              </p>
            </div>
            <div className="lg:col-span-10">
              <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-obsidian sm:text-5xl lg:text-6xl">
                <span className="block">Crafted for</span>
                <span className="mt-1 block text-obsidian/45 sm:pl-20">
                  Every Moment
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm text-muted">
                Timeless memories, authentic portraits, and creative visual
                storytelling in every frame.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceShowcase.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Link
                  href={`/gallery?category=${service.category}`}
                  className="group relative block overflow-hidden rounded-2xl border-2 border-emerald-accent/60 bg-obsidian-card transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-accent hover:shadow-xl"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={getMediaUrl(service.photo)}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  </div>

                  {/* Alternating top/bottom emerald pill badge like Screenshot 2 */}
                  <div
                    className={`absolute left-3 right-3 flex items-center justify-between rounded-lg bg-emerald-accent px-3.5 py-2 text-xs font-semibold text-white shadow-md ${
                      idx % 2 === 1 ? "top-3" : "bottom-3"
                    }`}
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* (03) INTERACTIVE PORTFOLIO BENTO — CREAM SOFT */}
      <section className="border-t border-obsidian/10 bg-cream-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                (03) Selected Works
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
                Curated Portfolio
              </h2>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {PHOTO_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-obsidian text-cream shadow-sm"
                        : "border border-obsidian/15 bg-cream text-obsidian/75 hover:border-obsidian/40 hover:text-obsidian"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {featuredPhotos.map((photo, index) => (
                <motion.button
                  layout
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative overflow-hidden rounded-2xl bg-obsidian text-left shadow-sm ${
                    photo.aspect === "landscape"
                      ? "sm:col-span-2 aspect-[16/10]"
                      : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={getMediaUrl(photo)}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-cream opacity-0 transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-bright">
                        {photo.category} · {photo.location}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold">
                        {photo.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/20 backdrop-blur-sm">
                      <Eye className="h-4 w-4 text-cream" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-obsidian px-7 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-obsidian hover:text-cream"
            >
              <span>Explore Full Archive ({photos.length} Frames)</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* (04) PROCESS — FROM FIRST CALL TO FINAL DELIVERY (OBSIDIAN DARK) */}
      <section className="bg-obsidian py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cream/50">
                (04) Workflow
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight sm:text-5xl">
                <span className="block">From First Call to</span>
                <span className="mt-1 block text-cream/45 sm:pl-24">
                  Final Delivery
                </span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-cream/65 sm:text-sm">
              A simple, transparent process designed to make every shoot feel
              calm and effortless.
            </p>
          </div>

          <div className="mt-12 divide-y divide-dashed divide-cream/20 border-y border-dashed border-cream/20">
            {processSteps.map((step) => {
              const isOpen = openStep === step.number;
              return (
                <div key={step.number} className="py-6">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenStep(isOpen ? "" : step.number)
                    }
                    className="flex w-full items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs text-emerald-bright">
                        {step.number}
                      </span>
                      <span className="font-display text-xl font-medium tracking-tight text-cream sm:text-2xl">
                        {step.title}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-4 py-1.5 text-xs font-medium text-cream/80 transition-colors hover:border-emerald-bright hover:text-emerald-bright">
                      <span>{isOpen ? "Less Info" : "More Info"}</span>
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid gap-4 pl-8 sm:grid-cols-12 sm:pl-14">
                          <p className="text-sm leading-relaxed text-cream/75 sm:col-span-7">
                            {step.summary}
                          </p>
                          <ul className="space-y-1.5 text-xs text-emerald-bright sm:col-span-5">
                            {step.deliverables.map((d) => (
                              <li key={d} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-bright" />
                                <span className="text-cream/85">{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* (05) BEHIND THE LENS — STORIES & INSIGHTS (VIBRANT EMERALD) */}
      <section className="bg-emerald-accent py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-white/80">
                (05) Journal
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[0.98] tracking-tight sm:text-5xl">
                <span className="block">Behind the Lens</span>
                <span className="mt-1 block text-white/80 sm:pl-12">
                  Stories & Insights
                </span>
              </h2>
            </div>
            <Link
              href="/stories"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold text-cream transition-transform hover:scale-[1.03]"
            >
              <span>Read All Stories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
              <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-cream text-obsidian shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <Image
                    src={getMediaUrl(story)}
                    alt={story.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-emerald-accent">
                      <span>{story.category}</span>
                      <span className="text-muted">{story.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-obsidian group-hover:text-emerald-accent transition-colors">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {story.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian">
                    <span>Read Essay</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PhotoLightbox
        photo={activePhoto}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
