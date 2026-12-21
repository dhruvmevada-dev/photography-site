"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Aperture,
  MapPin,
} from "lucide-react";
import type { PhotoItem } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

interface PhotoLightboxProps {
  photo: PhotoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoLightbox({
  photo,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [photo, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/95 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-canvas/80 text-ink transition-colors hover:bg-ink hover:text-canvas sm:right-6 sm:top-6"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-canvas/80 text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white sm:inline-flex"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-canvas/80 text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white sm:inline-flex"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden border border-ink/15 bg-canvas-elevated text-ink shadow-2xl lg:grid-cols-12"
          >
            <div className="relative flex min-h-[300px] items-center justify-center bg-black/60 lg:col-span-8 lg:min-h-[540px]">
              <Image
                src={getMediaUrl(photo)}
                alt={photo.title}
                width={1400}
                height={1000}
                className="max-h-[60vh] w-auto object-contain lg:max-h-[82vh]"
                priority
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-cobalt/20 px-3 py-1 font-mono text-xs font-medium text-blue-400">
                    {photo.category}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {photo.year}
                  </span>
                </div>

                <h3 className="mt-4 font-condensed text-3xl uppercase tracking-wide text-ink">
                  {photo.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {photo.caption}
                </p>

                <div className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-xs">
                  <div className="flex items-center gap-2.5 text-ink/80">
                    <MapPin className="h-4 w-4 text-blue-400" />
                    <span>{photo.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink/80">
                    <Camera className="h-4 w-4 text-blue-400" />
                    <span>
                      {photo.camera} · {photo.lens}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 font-mono text-ink-muted">
                    <Aperture className="h-4 w-4 text-blue-400" />
                    <span>{photo.settings}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 sm:hidden">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1 border border-ink/20 px-4 py-2 text-xs font-medium"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1 border border-ink/20 px-4 py-2 text-xs font-medium"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
