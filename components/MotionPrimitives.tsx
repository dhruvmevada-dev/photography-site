"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cobalt via-cobalt-bright to-coral"
    />
  );
}

export function ShutterReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(18% 0% 18% 0%)", scale: 1.07, opacity: 0.3 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextMaskReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const marqueeItems = [
  "35mm & Digital",
  "Kyoto",
  "Natural Light",
  "Dolomites",
  "Unplanned Moments",
  "Tokyo",
  "Quiet Streets",
  "Lofoten",
];

export function KineticMarquee() {
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-canvas-soft py-3.5 select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink/75">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
