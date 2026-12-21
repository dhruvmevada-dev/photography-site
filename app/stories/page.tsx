import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stories } from "@/data/stories";
import { getMediaUrl } from "@/lib/media";

export const metadata: Metadata = {
  title: "Stories & Journal",
  description:
    "Behind-the-lens essays, travel notes, and visual storytelling insights.",
};

export default function StoriesPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Journal
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-obsidian sm:text-6xl">
          Behind the <span className="text-obsidian/45">Lens</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Personal notes, travel memories, and small reflections on noticing
          light.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={`/stories/${story.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-obsidian/10 bg-cream-soft shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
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
                    <span className="text-muted">{story.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold leading-snug text-obsidian transition-colors group-hover:text-emerald-accent">
                    {story.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {story.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-obsidian/10 pt-4 text-xs font-semibold text-obsidian">
                  <span>{story.readTime}</span>
                  <span className="inline-flex items-center gap-1">
                    Read Essay <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
