"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const heroPhoto = photos[2];
  const [introDone, setIntroDone] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 130, damping: 22 });
  const mouseY = useSpring(rawMouseY, { stiffness: 130, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  // Shrink the blue background card with scroll to reveal the canvas underneath
  const bgScale = useTransform(smoothProgress, [0, 0.9], [1, 0.86]);
  const bgRadius = useTransform(smoothProgress, [0, 0.9], [0, 32]);

  // Center round image <-> small "." dot
  const circleScale = useTransform(smoothProgress, [0, 0.85], [1, 0.025]);
  const photoOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const taglineOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);

  // "lenses" glides from top-left (0,0) to just left of center dot (50%, 50%)
  const lensesLeft = useTransform(smoothProgress, [0, 0.85], ["0%", "50%"]);
  const lensesTop = useTransform(smoothProgress, [0, 0.85], ["0%", "50%"]);
  const lensesTranslateX = useTransform(
    smoothProgress,
    [0, 0.85],
    ["0%", "-106%"]
  );
  const lensesTranslateY = useTransform(
    smoothProgress,
    [0, 0.85],
    ["0%", "-50%"]
  );
  const lensesScale = useTransform(smoothProgress, [0, 0.85], [1, 0.55]);

  // "dhruvmevada.dev" glides from bottom-right (0,0) to just right of center dot (50%, 50%)
  const domainRight = useTransform(smoothProgress, [0, 0.85], ["0%", "50%"]);
  const domainBottom = useTransform(smoothProgress, [0, 0.85], ["0%", "50%"]);
  const domainTranslateX = useTransform(
    smoothProgress,
    [0, 0.85],
    ["0%", "104%"]
  );
  const domainTranslateY = useTransform(
    smoothProgress,
    [0, 0.85],
    ["0%", "50%"]
  );
  const domainScale = useTransform(smoothProgress, [0, 0.85], [1, 0.82]);

  useEffect(() => {
    const timer = setTimeout(() => setIntroDone(true), 380);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(normX * 24);
    rawMouseY.set(normY * 18);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative -mt-16 h-[175vh] w-full bg-canvas select-none"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Shrinking Cobalt Frame */}
        <motion.div
          style={{ scale: bgScale, borderRadius: bgRadius }}
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-cobalt shadow-2xl"
        >
          {/* Blurred Photo Atmosphere */}
          <div className="absolute inset-0">
            <Image
              src={getMediaUrl(heroPhoto)}
              alt={heroPhoto.title}
              fill
              className="scale-110 object-cover object-center opacity-70 blur-xl saturate-125"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(19,82,209,0.28) 0%, rgba(10,48,136,0.72) 100%)",
              }}
            />
          </div>

          {/* Center Dot <-> Growing Round Portrait */}
          <motion.div
            initial={{ scale: 0.025 }}
            animate={{ scale: introDone ? 1 : 0.025 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            <motion.div
              style={{
                scale: circleScale,
                x: mouseX,
                y: mouseY,
              }}
              className="relative h-[270px] w-[270px] overflow-hidden rounded-full border-2 border-white/90 bg-white shadow-2xl sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]"
            >
              <motion.div
                style={{ opacity: photoOpacity }}
                initial={{ opacity: 0 }}
                animate={{ opacity: introDone ? 1 : 0 }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="relative h-full w-full"
              >
                <Image
                  src={getMediaUrl(heroPhoto)}
                  alt={heroPhoto.title}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Typography Overlay Stage */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-6xl px-6 pb-10 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
            <div className="relative h-full w-full">
              {/* "lenses" */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  left: lensesLeft,
                  top: lensesTop,
                  x: lensesTranslateX,
                  y: lensesTranslateY,
                  scale: lensesScale,
                }}
                className="absolute origin-right"
              >
                <h1 className="whitespace-nowrap font-display text-4xl font-extrabold leading-none tracking-tight text-white sm:text-6xl lg:text-8xl">
                  lenses
                </h1>
              </motion.div>

              {/* Tagline (bottom-left) */}
              <motion.p
                style={{ opacity: taglineOpacity }}
                initial={{ opacity: 0 }}
                animate={{ opacity: introDone ? 1 : 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="absolute bottom-0 left-0 hidden max-w-xs text-sm leading-relaxed text-white/90 sm:block"
              >
                Not a studio—just random frames, natural light, and the stories
                that made me pause.
              </motion.p>

              {/* "dhruvmevada.dev" */}
              <motion.div
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  right: domainRight,
                  bottom: domainBottom,
                  x: domainTranslateX,
                  y: domainTranslateY,
                  scale: domainScale,
                }}
                className="absolute origin-left"
              >
                <span className="block whitespace-nowrap font-display text-2xl font-extrabold leading-none tracking-tight text-white sm:text-4xl lg:text-6xl">
                  dhruvmevada.dev
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
