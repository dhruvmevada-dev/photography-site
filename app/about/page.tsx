import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the studio behind LUMINA—our creative philosophy, camera kit, and approach to timeless visual storytelling.",
};

const gearKit = [
  "Hasselblad X2D 100C · XCD 55mm f/2.5V & 90mm f/2.5V",
  "Leica Q3 · Summilux 28mm f/1.7 ASPH",
  "Leica M11 Monochrom · APO-Summicron 50mm f/2",
  "Contax G2 (35mm Film) · Kodak Portra 400 & Ilford HP5",
];

export default function AboutPage() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              About the Studio
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-obsidian sm:text-6xl">
              Honest Light,{" "}
              <span className="text-obsidian/45">Quiet Presence</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-obsidian/80">
              Led by {siteConfig.photographer} between {siteConfig.location}, our
              studio approaches photography with patience and restraint. Whether
              documenting an intimate wedding in Big Sur or an architectural
              monograph in Zurich, we prioritize natural light, tactile color,
              and unscripted emotion.
            </p>
            <p className="mt-4 text-base leading-relaxed text-obsidian/80">
              Every gallery is curated for longevity—delivered via high-speed
              global edge storage and calibrated for museum-grade archival
              prints.
            </p>

            <div className="mt-8 rounded-2xl border border-obsidian/10 bg-cream-soft p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-accent">
                <Camera className="h-4 w-4" />
                <span>Primary Camera Kit</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-obsidian/80">
                {gearKit.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-accent px-7 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:bg-emerald-bright"
              >
                <span>Inquire for 2026–2027</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-emerald-accent/60 bg-obsidian shadow-xl">
              <Image
                src={getMediaUrl(photos[2])}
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
