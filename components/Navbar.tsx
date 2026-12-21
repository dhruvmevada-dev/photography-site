"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { photos } from "@/data/photos";
import { ScrollProgressBar } from "./MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled;

  const navBg = overHero
    ? "bg-transparent border-transparent text-white"
    : "bg-canvas/90 backdrop-blur-md border-ink/10 text-ink";

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${navBg}`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 sm:px-10">
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Primary"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              const label =
                link.href === "/gallery"
                  ? `${link.label} (${photos.length})`
                  : link.label;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-medium tracking-wide transition-opacity ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute -bottom-1 left-0 right-0 h-[1.5px] ${
                        overHero ? "bg-white" : "bg-cobalt"
                      }`}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="font-display text-lg font-extrabold uppercase tracking-tight md:hidden"
          >
            {siteConfig.photographer}
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 text-xs font-medium tracking-wide transition-opacity hover:opacity-80 md:inline-flex"
            >
              <span>Say Hello</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border md:hidden ${
                overHero ? "border-white/30 text-white" : "border-ink/20 text-ink"
              }`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="overflow-hidden border-t border-ink/10 bg-canvas text-ink md:hidden"
            >
              <div className="flex flex-col gap-2 px-6 py-5">
                {siteConfig.navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-ink text-white"
                          : "text-ink/80 hover:bg-ink/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt px-5 py-3 text-sm font-semibold text-white"
                >
                  <span>Say Hello</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
