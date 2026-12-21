"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

interface Metrics {
  lensesW: number;
  domainW: number;
  fW: number;
  fontSize: number;
  circlePx: number;
}

const DEFAULT_METRICS: Metrics = {
  lensesW: 160,
  domainW: 410,
  fW: 22,
  fontSize: 52,
  circlePx: 320,
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const lensesRef = useRef<HTMLSpanElement>(null);
  const fRef = useRef<HTMLSpanElement>(null);
  const domainRef = useRef<HTMLSpanElement>(null);

  const heroPhoto = photos[2];
  const [metrics, setMetrics] = useState<Metrics>(DEFAULT_METRICS);
  const [ready, setReady] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 130, damping: 22 });
  const mouseY = useSpring(rawMouseY, { stiffness: 130, damping: 22 });

  // 0 = single-line "lenses.dhruvmevada.dev"
  // 1 = expanded "lenses [photo]f dhruvmevada.dev"
  const introProgress = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });
  const collapseProgress = useTransform(smoothScroll, [0, 0.85], [0, 1]);

  const expansion = useTransform(
    [introProgress, collapseProgress],
    ([intro, collapse]: number[]) =>
      Math.max(0, Math.min(1, intro * (1 - collapse)))
  );

  // Measure real text widths (after fonts load and on resize)
  const measure = () => {
    if (!lensesRef.current || !fRef.current || !domainRef.current) return;
    const lensesW = lensesRef.current.offsetWidth;
    const fW = fRef.current.offsetWidth;
    const domainW = domainRef.current.offsetWidth;
    const fontSize = parseFloat(
      getComputedStyle(lensesRef.current).fontSize || "52"
    );
    const vw = window.innerWidth;
    const circlePx = Math.round(Math.min(340, Math.max(115, vw * 0.24)));
    setMetrics({ lensesW, domainW, fW, fontSize, circlePx });
    setReady(true);
  };

  useLayoutEffect(() => {
    measure();
  }, []);

  useEffect(() => {
    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) measure();
    });
    window.addEventListener("resize", measure);
    return () => {
      active = false;
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const controls = animate(introProgress, 1, {
      duration: 1.25,
      delay: 0.35,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [introProgress]);

  // Blue background scales in both width & height with the expansion
  const bgScale = useTransform(expansion, [0, 1], [0.86, 1]);
  const bgRadius = useTransform(expansion, [0, 1], [32, 0]);
  const bgPhotoOpacity = useTransform(expansion, [0.1, 0.85], [0, 0.7]);

  // Pure GPU-composited layout math (zero reflow / zero string interpolation)
  const dotPx = Math.max(5, metrics.fontSize * 0.16);
  const gap0 = Math.max(1, metrics.fontSize * 0.04);
  const gap1 = Math.max(6, metrics.fontSize * 0.24);

  const getPositions = (t: number) => {
    const d = lerp(dotPx, metrics.circlePx, t);
    const gL = lerp(gap0, gap1, t);
    const gR = lerp(gap0, gap1, t);
    // Smoothly open space for "f" after the dot starts expanding
    const fT = Math.max(0, Math.min(1, (t - 0.35) / 0.55));
    const fSpace = lerp(0, metrics.fW + gap1, fT);

    const totalW = metrics.lensesW + gL + d + gR + fSpace + metrics.domainW;
    const startX = -totalW / 2;

    return {
      lensesLeftX: startX,
      circleLeftX:
        startX + metrics.lensesW + gL + d / 2 - metrics.circlePx / 2,
      fLeftX: startX + metrics.lensesW + gL + d + gR,
      domainLeftX: startX + metrics.lensesW + gL + d + gR + fSpace,
      circleScale: d / metrics.circlePx,
    };
  };

  const lensesX = useTransform(expansion, (t) => getPositions(t).lensesLeftX);
  const domainX = useTransform(expansion, (t) => getPositions(t).domainLeftX);
  const fX = useTransform(expansion, (t) => getPositions(t).fLeftX);

  const circleX = useTransform(
    [expansion, mouseX],
    ([t, mx]: number[]) => getPositions(t).circleLeftX + mx * t
  );
  const circleY = useTransform([expansion, mouseY], ([t, my]: number[]) => {
    const dotBaselineOffset = metrics.fontSize * 0.25;
    const baseT = Math.max(0, 1 - t / 0.35);
    return dotBaselineOffset * baseT + my * t;
  });
  const circleScale = useTransform(
    expansion,
    (t) => getPositions(t).circleScale
  );

  const photoOpacity = useTransform(expansion, [0.16, 0.78], [0, 1]);
  const fOpacity = useTransform(expansion, [0.42, 0.88], [0, 1]);
  const taglineOpacity = useTransform(expansion, [0.65, 1], [0, 1]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(normX * 22);
    rawMouseY.set(normY * 16);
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
      className="relative -mt-16 h-[185vh] w-full bg-canvas select-none"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Cobalt Background Card (scales in width & height) */}
        <motion.div
          style={{ scale: bgScale, borderRadius: bgRadius }}
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-cobalt shadow-2xl"
        >
          {/* Blurred Photo Atmosphere */}
          <motion.div
            style={{ opacity: bgPhotoOpacity }}
            className="absolute inset-0"
          >
            <Image
              src={getMediaUrl(heroPhoto)}
              alt={heroPhoto.title}
              fill
              className="scale-110 object-cover object-center blur-xl saturate-125"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(19,82,209,0.28) 0%, rgba(10,48,136,0.72) 100%)",
              }}
            />
          </motion.div>

          {/* Center GPU-Animated Typography + Expanding Dot */}
          <h1
            className={`relative z-20 flex h-[1em] w-0 items-center justify-center whitespace-nowrap font-display text-[clamp(1.25rem,3.6vw,3.75rem)] font-extrabold leading-none tracking-tight text-white transition-opacity duration-200 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* "lenses" */}
            <motion.span
              ref={lensesRef}
              style={{ x: lensesX }}
              className="absolute left-0 will-change-transform"
            >
              lenses
            </motion.span>

            {/* Expanding "." -> Circular Photo "o" */}
            <motion.span
              style={{
                width: metrics.circlePx,
                height: metrics.circlePx,
                x: circleX,
                y: circleY,
                scale: circleScale,
              }}
              className="absolute left-0 origin-center overflow-hidden rounded-full border-2 border-white/95 bg-white shadow-2xl will-change-transform"
            >
              <motion.span
                style={{ opacity: photoOpacity }}
                className="relative block h-full w-full"
              >
                <Image
                  src={getMediaUrl(heroPhoto)}
                  alt={heroPhoto.title}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </motion.span>
            </motion.span>

            {/* Appearing "f" to complete "of" */}
            <motion.span
              ref={fRef}
              style={{ x: fX, opacity: fOpacity }}
              className="absolute left-0 will-change-transform"
            >
              f
            </motion.span>

            {/* "dhruvmevada.dev" */}
            <motion.span
              ref={domainRef}
              style={{ x: domainX }}
              className="absolute left-0 will-change-transform"
            >
              dhruvmevada.dev
            </motion.span>
          </h1>

          {/* Tagline (bottom-left) */}
          <motion.p
            style={{ opacity: taglineOpacity }}
            className="pointer-events-none absolute bottom-8 left-6 z-20 hidden max-w-xs text-sm leading-relaxed text-white/90 sm:bottom-12 sm:left-10 sm:block"
          >
            Not a studio—just random frames, natural light, and the stories
            that made me pause.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
