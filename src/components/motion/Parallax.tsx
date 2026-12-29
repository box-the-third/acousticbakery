"use client";

import { m, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useSmoothScroll } from "@/components/motion/useSmoothScroll";
import { useMotionOk } from "./useMotionOk";

type ParallaxProps = {
  /** Travel in pixels either side of rest. Negative moves against the scroll. */
  speed?: number;
  /** Degrees turned across the whole pass. */
  spin?: number;
  className?: string;
  children: ReactNode;
};

/** Drifts its content at its own speed while it crosses the viewport. */
export function Parallax({ speed = 40, spin = 0, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const scrollYProgress = useSmoothScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-spin, spin]);

  return (
    <div ref={ref} className={className}>
      <m.div className="h-full" style={motionOk ? { y, rotate } : undefined}>
        {children}
      </m.div>
    </div>
  );
}
