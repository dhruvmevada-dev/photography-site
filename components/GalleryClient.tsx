"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Search } from "lucide-react";
import {
  photos,
  PHOTO_CATEGORIES,
  type PhotoCategory,
  type PhotoItem,
} from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { PhotoLightbox } from "./PhotoLightbox";

interface GalleryClientProps {
  initialCategory?: string;
}

export function GalleryClient({ initialCategory }: GalleryClientProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") ?? initialCategory;

  const validInitial: "All" | PhotoCategory = PHOTO_CATEGORIES.includes(
    urlCategory as PhotoCategory
  )
    ? (urlCategory as PhotoCategory)
    : "All";

  const [category, setCategory] = useState<"All" | PhotoCategory>(validInitial);
  const [query, setQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return photos.filter((photo) => {
      const matchesCat = category === "All" || photo.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        photo.title.toLowerCase().includes(q) ||
        photo.location.toLowerCase().includes(q) ||
        photo.camera.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const activePhoto: PhotoItem | null =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  return (
    <>
      {/* Filter & Search Bar */}
      <div className="mt-10 flex flex-col justify-between gap-4 border-y border-obsidian/10 py-5 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {PHOTO_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-obsidian text-cream"
                    : "border border-obsidian/15 bg-cream-soft text-obsidian/75 hover:border-obsidian/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location, camera..."
            className="w-full rounded-full border border-obsidian/15 bg-cream-soft py-2 pl-10 pr-4 text-xs text-obsidian placeholder:text-muted focus:border-emerald-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Masonry-like Responsive Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-xl font-semibold text-obsidian">
            No frames match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-obsidian px-5 py-2 text-xs font-semibold text-cream"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, index) => (
              <motion.button
                layout
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-obsidian/10 bg-cream-soft text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={getMediaUrl(photo)}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/70 text-cream opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Eye className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex w-full items-center justify-between p-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-accent">
                      {photo.category} · {photo.location}
                    </p>
                    <h2 className="mt-1 font-display text-base font-bold text-obsidian">
                      {photo.title}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {photo.year}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <PhotoLightbox
        photo={activePhoto}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev !== null ? (prev - 1 + filtered.length) % filtered.length : 0
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev !== null ? (prev + 1) % filtered.length : 0
          )
        }
      />
    </>
  );
}
