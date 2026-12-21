"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

export function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const footerPhoto = photos[2];

  return (
    <footer className="bg-darkroom text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <Link
              href={isContactPage ? "/gallery" : "/contact"}
              className="group inline-flex items-center gap-4 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-white transition-colors hover:text-cobalt-bright sm:text-7xl"
            >
              <span>{isContactPage ? "See Frames." : "Let's Talk."}</span>
              <ArrowRight className="h-9 w-9 transition-transform duration-300 group-hover:translate-x-2 sm:h-11 sm:w-11" />
            </Link>

            <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:mt-20">
              <div>
                <p className="font-mono text-xs text-white/45">[ Q ]</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {siteConfig.navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/80 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-xs text-white/45">[ S ]</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {siteConfig.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-white"
                      >
                        <span>{social.label}</span>
                        <span className="text-xs opacity-60">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-xs text-white/45">[ C ]</p>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="transition-colors hover:text-white"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="text-white/55">{siteConfig.location}</li>
                  <li className="text-xs text-white/45">
                    Personal Hobby · Not for Hire
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3.5] w-full overflow-hidden bg-darkroom-card">
              <Image
                src={getMediaUrl(footerPhoto)}
                alt={footerPhoto.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.photographer}. All moments kept with care.</p>
          <p className="font-mono">Personal Visual Diary · Cloudflare R2 Ready</p>
        </div>
      </div>
    </footer>
  );
}
