"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const heroPhoto = photos[2]; // Expressive natural-light portrait

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const boxX = useSpring(rawX, { stiffness: 140, damping: 22 });
  const boxY = useSpring(rawY, { stiffness: 140, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 36);
    rawY.set(normY * 24);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative -mt-16 flex min-h-screen w-full items-center justify-center overflow-hidden bg-cobalt select-none"
    >
      {/* Cobalt atmosphere + soft blurred background image */}
      <div className="absolute inset-0">
        <Image
          src={getMediaUrl(heroPhoto)}
          alt={heroPhoto.title}
          fill
          className="scale-110 object-cover object-center opacity-70 blur-xl brightness-95 saturate-125"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(13,78,194,0.28) 0%, rgba(6,43,115,0.72) 100%)",
          }}
        />
      </div>

      {/* Interactive Viewfinder Crop Box (sharp inside, blurred outside) */}
      <motion.div
        style={{ x: boxX, y: boxY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 h-[340px] w-[280px] border border-white/85 shadow-2xl sm:h-[430px] sm:w-[370px] lg:h-[480px] lg:w-[420px]"
      >
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src={getMediaUrl(heroPhoto)}
            alt={heroPhoto.title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-cobalt/15 mix-blend-color" />
        </div>

        {/* 4 White Corner Anchor Handles */}
        <span className="absolute -left-1 -top-1 h-2 w-2 bg-white" />
        <span className="absolute -right-1 -top-1 h-2 w-2 bg-white" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-white" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-white" />
      </motion.div>

      {/* Split Giant Condensed Display Typography */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1400px] flex-col justify-between px-5 pb-10 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
        <motion.h1
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="font-condensed text-[4.5rem] uppercase leading-[0.85] tracking-tight text-ink sm:text-[7.5rem] lg:text-[10rem]"
        >
          {siteConfig.photographer}
        </motion.h1>

        <div className="flex items-end justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="hidden max-w-xs font-mono text-[11px] uppercase tracking-widest text-ink/80 sm:block"
          >
            Not a studio · Just random frames, natural light & stories
          </motion.p>

          <motion.span
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="ml-auto font-condensed text-[4.5rem] uppercase leading-[0.85] tracking-tight text-ink sm:text-[7.5rem] lg:text-[10rem]"
          >
            Frames
          </motion.span>
        </div>
      </div>
    </section>
  );
}
