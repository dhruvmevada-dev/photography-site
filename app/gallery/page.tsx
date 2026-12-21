import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Frames",
  description:
    "A personal archive of spontaneous street, nature, portrait, architectural, and everyday photographs with the stories behind them.",
};

export default function GalleryPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Visual Archive
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-obsidian sm:text-6xl">
          Captured <span className="text-obsidian/45">Moments</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Click any photograph to open it full-screen and read the short story,
          location, and camera notes from when it was taken.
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
