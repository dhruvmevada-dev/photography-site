import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-obsidian text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 border-b border-cream/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-emerald-bright">
              <Camera className="h-3.5 w-3.5" />
              <span>{siteConfig.availability}</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Thanks for{" "}
              <span className="text-emerald-bright">wandering through.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
              This is a personal corner of the internet for random frames,
              natural light, and the small stories behind them. If a photo
              resonated with you, feel free to drop a note.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:bg-emerald-bright"
              >
                <span>Say Hello</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-medium text-cream/80 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:justify-items-end">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-cream/50">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-cream/80 transition-colors hover:text-emerald-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="text-cream/80 transition-colors hover:text-emerald-bright"
                  >
                    Say Hello
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-cream/50">
                Elsewhere
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cream/80 transition-colors hover:text-emerald-bright"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs uppercase tracking-widest text-cream/50">
                Note
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-cream/80">
                {siteConfig.location}
              </p>
              <p className="mt-2 text-xs text-cream/50">
                Just a passion project—no bookings or commercial shoots.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-cream/50 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.studioTitle}.</p>
          <p className="font-mono">
            Personal Visual Diary · Cloudflare R2 Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
