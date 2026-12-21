import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

export function Footer() {
  const footerPhoto = photos[2];

  return (
    <footer className="border-t border-ink/10 bg-canvas text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 lg:py-20">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left: Giant LET'S TALK. -> + 3 Bracketed Columns */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 font-condensed text-6xl uppercase leading-none tracking-tight text-ink transition-colors hover:text-cobalt sm:text-8xl lg:text-[7.5rem]"
            >
              <span>Let&apos;s Talk.</span>
              <ArrowRight className="h-10 w-10 transition-transform duration-300 group-hover:translate-x-3 sm:h-14 sm:w-14" />
            </Link>

            <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:mt-24">
              <div>
                <p className="font-mono text-xs text-ink-muted">[ Q ]</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {siteConfig.navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-ink/80 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-xs text-ink-muted">[ S ]</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {siteConfig.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ink/80 transition-colors hover:text-ink"
                      >
                        <span>{social.label}</span>
                        <span className="text-xs opacity-60">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-xs text-ink-muted">[ C ]</p>
                <ul className="mt-4 space-y-2 text-sm text-ink/80">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="transition-colors hover:text-ink"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="text-ink-muted">{siteConfig.location}</li>
                  <li className="text-xs text-ink-muted">
                    Personal Hobby · Not for Hire
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Crisp Featured Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-canvas-elevated">
              <Image
                src={getMediaUrl(footerPhoto)}
                alt={footerPhoto.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.photographer}. All moments kept with care.</p>
          <p className="font-mono">Personal Visual Diary · Cloudflare R2 Ready</p>
        </div>
      </div>
    </footer>
  );
}
