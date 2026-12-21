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
import { getMediaUrl } from "@/lib/media";

const HERO_PORTRAIT = {
  r2Key: "images/hero-portrait.jpg",
  fallbackUrl: "/images/hero-portrait.jpg",
};

interface Metrics {
  lensesW: number;
  nameW: number;
  domainFullW: number;
  fW: number;
  fontSize: number;
  circlePx: number;
  stageHalfW: number;
}

const DEFAULT_METRICS: Metrics = {
  lensesW: 160,
  nameW: 320,
  domainFullW: 410,
  fW: 22,
  fontSize: 52,
  circlePx: 300,
  stageHalfW: 520,
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const lensesRef = useRef<HTMLSpanElement>(null);
  const fRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const domainRef = useRef<HTMLSpanElement>(null);

  const heroPhoto = HERO_PORTRAIT;
  const [metrics, setMetrics] = useState<Metrics>(DEFAULT_METRICS);
  const [ready, setReady] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 130, damping: 22 });
  const mouseY = useSpring(rawMouseY, { stiffness: 130, damping: 22 });

  // 0 = single-line "lenses.dhruvmevada.dev"
  // 1 = 3-line editorial composition:
  //     Line 1 (left):   lenses
  //     Line 2 (center): [photo "o"]f
  //     Line 3 (right):  dhruvmevada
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

  // Measure real text widths & viewport bounds (after fonts load and on resize)
  const measure = () => {
    if (
      !lensesRef.current ||
      !fRef.current ||
      !nameRef.current ||
      !domainRef.current
    )
      return;
    const lensesW = lensesRef.current.offsetWidth;
    const fW = fRef.current.offsetWidth;
    const nameW = nameRef.current.offsetWidth;
    const domainFullW = domainRef.current.offsetWidth;
    const fontSize = parseFloat(
      getComputedStyle(lensesRef.current).fontSize || "52"
    );
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const circlePx = Math.round(
      Math.min(310, vh * 0.34, Math.max(140, vw * 0.22))
    );
    const horizontalPad = vw < 640 ? 24 : 56;
    const stageHalfW = Math.min(560, vw / 2 - horizontalPad);

    setMetrics({
      lensesW,
      nameW,
      domainFullW,
      fW,
      fontSize,
      circlePx,
      stageHalfW,
    });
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
  const gap1 = Math.max(4, metrics.fontSize * 0.1);

  // t = 0 (single centered line: lenses.dhruvmevada.dev)
  const totalW0 =
    metrics.lensesW + gap0 + dotPx + gap0 + metrics.domainFullW;
  const startX0 = -totalW0 / 2;
  const lensesLeftX0 = startX0;
  const circleLeftX0 =
    startX0 + metrics.lensesW + gap0 + dotPx / 2 - metrics.circlePx / 2;
  const fLeftX0 = startX0 + metrics.lensesW + gap0 + dotPx + gap0;
  const domainLeftX0 = startX0 + metrics.lensesW + gap0 + dotPx + gap0;

  // t = 1 (3-line layout: lenses [top-left], [photo]f [center], dhruvmevada [bottom-right])
  // Tuck "lenses" close to the left of "O" and "dhruvmevada" close under/right of "O"
  // so both have symmetric proximity to the center circle.
  const line2W = metrics.circlePx + gap1 + metrics.fW;
  const circleLeftX1 = -line2W / 2;
  const fLeftX1 = circleLeftX1 + metrics.circlePx + gap1;

  const lensesLeftX1 = Math.max(
    -metrics.stageHalfW,
    circleLeftX1 - metrics.lensesW + metrics.circlePx * 0.15
  );
  const lensesY1 = -(metrics.circlePx / 2 + metrics.fontSize * 0.95);

  // Right-align "dhruvmevada" close under/right of "O" (since ".dev" fades out when expanded)
  const domainLeftX1 = Math.min(
    metrics.stageHalfW - metrics.nameW,
    circleLeftX1 + metrics.circlePx * 0.25
  );
  const domainY1 = metrics.circlePx / 2 + metrics.fontSize * 1.15;

  const lensesX = useTransform(expansion, (t) =>
    lerp(lensesLeftX0, lensesLeftX1, t)
  );
  const lensesY = useTransform(expansion, (t) => lerp(0, lensesY1, t));

  const domainX = useTransform(expansion, (t) =>
    lerp(domainLeftX0, domainLeftX1, t)
  );
  const domainY = useTransform(expansion, (t) => lerp(0, domainY1, t));

  const fX = useTransform(expansion, (t) => lerp(fLeftX0, fLeftX1, t));

  const circleX = useTransform(
    [expansion, mouseX],
    ([t, mx]: number[]) => lerp(circleLeftX0, circleLeftX1, t) + mx * t
  );
  const circleY = useTransform([expansion, mouseY], ([t, my]: number[]) => {
    const dotBaselineOffset = metrics.fontSize * 0.25;
    const baseT = Math.max(0, 1 - t / 0.35);
    return dotBaselineOffset * baseT + my * t;
  });
  const circleScale = useTransform(
    expansion,
    (t) => lerp(dotPx, metrics.circlePx, t) / metrics.circlePx
  );

  const photoOpacity = useTransform(expansion, [0.16, 0.78], [0, 1]);
  const fOpacity = useTransform(expansion, [0.42, 0.88], [0, 1]);
  // ".dev" disappears when zoomed/expanded, and reappears when collapsing inline
  const devOpacity = useTransform(expansion, [0.1, 0.55], [1, 0]);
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
              alt="Dhruv Mevada taking a photo"
              fill
              className="scale-110 object-cover object-[50%_40%] opacity-100 blur-xl saturate-125"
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
            className={`relative z-20 flex h-[1em] w-0 items-center justify-center whitespace-nowrap font-display text-[clamp(1.4rem,3.8vw,3.75rem)] font-extrabold leading-none tracking-tight text-white transition-opacity duration-200 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* "lenses" -> Line 1 (left-aligned) */}
            <motion.span
              ref={lensesRef}
              style={{ x: lensesX, y: lensesY }}
              className="absolute left-0 will-change-transform"
            >
              lenses
            </motion.span>

            {/* Expanding "." -> Circular Photo "o" on Line 2 (center) */}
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
                  alt="Dhruv Mevada taking a photo"
                  fill
                  className="object-cover object-[50%_40%]"
                  priority
                />
              </motion.span>
            </motion.span>

            {/* Appearing "f" on Line 2 (center, snug right of "o") */}
            <motion.span
              ref={fRef}
              style={{ x: fX, opacity: fOpacity }}
              className="absolute left-0 will-change-transform"
            >
              f
            </motion.span>

            {/* "dhruvmevada(.dev)" -> Line 3 (right-aligned) */}
            <motion.span
              ref={domainRef}
              style={{ x: domainX, y: domainY }}
              className="absolute left-0 will-change-transform"
            >
              <span ref={nameRef}>dhruvmevada</span>
              <motion.span style={{ opacity: devOpacity }}>.dev</motion.span>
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
