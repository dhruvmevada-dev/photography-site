"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const heroPhoto = photos[2];

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const boxX = useSpring(rawX, { stiffness: 150, damping: 20 });
  const boxY = useSpring(rawY, { stiffness: 150, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textLeftX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textRightX = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 42);
    rawY.set(normY * 28);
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
      {/* Vibrant Cobalt Backdrop + Soft Blurred Portrait */}
      <div className="absolute inset-0">
        <Image
          src={getMediaUrl(heroPhoto)}
          alt={heroPhoto.title}
          fill
          className="scale-110 object-cover object-center opacity-75 blur-xl brightness-100 saturate-125"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(20,86,209,0.22) 0%, rgba(10,58,168,0.68) 100%)",
          }}
        />
      </div>

      {/* Interactive Viewfinder Crop Box with Scroll Scale & Cursor Spring */}
      <motion.div
        style={{ x: boxX, y: boxY, scale: frameScale }}
        initial={{ clipPath: "inset(25% 25% 25% 25%)", opacity: 0 }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-[340px] w-[280px] border border-white/90 shadow-2xl sm:h-[430px] sm:w-[370px] lg:h-[490px] lg:w-[430px]"
      >
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src={getMediaUrl(heroPhoto)}
            alt={heroPhoto.title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-cobalt/10 mix-blend-color" />
        </div>

        {/* 4 Corner Anchor Handles */}
        <span className="absolute -left-1 -top-1 h-2.5 w-2.5 bg-white" />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 bg-white" />
        <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 bg-white" />
        <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 bg-white" />

        {/* Subtle Center Focus Reticle */}
        <motion.div
          animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60"
        />
      </motion.div>

      {/* Aligned 1360px Editorial Typography Overlay with Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1360px] flex-col justify-between px-6 pb-10 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
        <motion.div style={{ x: textLeftX }} className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[4rem] font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-[6.5rem] lg:text-[8.5rem]"
          >
            {siteConfig.photographer}
          </motion.h1>
        </motion.div>

        <div className="flex items-end justify-between gap-4">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="hidden max-w-xs font-serif-accent text-xl italic leading-snug text-white/95 sm:block"
          >
            &ldquo;Not a studio—just random frames, natural light, and the
            stories that made me pause.&rdquo;
          </motion.p>

          <motion.div
            style={{ x: textRightX }}
            className="ml-auto overflow-hidden"
          >
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block font-display text-[4rem] font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-[6.5rem] lg:text-[8.5rem]"
            >
              Frames
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
