import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Who I am, why I carry a camera, and what kind of light and moments make me stop and click.",
};

const everydayGear = [
  "Fujifilm X100VI · My everyday pocket companion",
  "Ricoh GR IIIx · For quiet street walks",
  "Contax G2 (35mm Film) · When I want to slow down",
  "Sony A7C II · For mountains, mist, and low light",
];

export default function AboutPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              About Me
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-obsidian sm:text-6xl">
              Not a Studio.{" "}
              <span className="text-obsidian/45">Just a Passion.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-obsidian/80">
              Hi, I’m {siteConfig.photographer}. I don’t shoot full-time and I’m
              not a commercial photographer—photography is simply how I slow
              down and notice the world around me.
            </p>
            <p className="mt-4 text-base leading-relaxed text-obsidian/80">
              Whenever I’m walking through an unfamiliar street, sitting by a
              window, or up early on a quiet trail, I like keeping a small
              camera nearby. Most of these photos were clicked spontaneously in
              a few seconds—and this site is where I keep them alongside the
              memories and stories attached to each frame.
            </p>

            <div className="mt-8 rounded-2xl border border-obsidian/10 bg-cream-soft p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-accent">
                <Camera className="h-4 w-4" />
                <span>What’s Usually in My Bag</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-obsidian/80">
                {everydayGear.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-accent px-7 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:bg-emerald-bright"
              >
                <span>Explore My Frames</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 px-7 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-obsidian hover:text-cream"
              >
                <span>Read the Stories</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-emerald-accent/60 bg-obsidian shadow-xl">
              <Image
                src={getMediaUrl(photos[0])}
                alt={siteConfig.photographer}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
