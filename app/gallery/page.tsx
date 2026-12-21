import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore curated editorial, portrait, wedding, landscape, and architectural photography with full EXIF details.",
};

export default function GalleryPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Archive
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-obsidian sm:text-6xl">
          Selected <span className="text-obsidian/45">Photographs</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Click any frame to open the full-resolution lightbox with camera,
          lens, and exposure notes.
        </p>

        <Suspense
          fallback={
            <div className="py-16 text-sm text-muted">Loading gallery...</div>
          }
        >
          <GalleryClient />
        </Suspense>
      </div>
    </section>
  );
}
