"use client";

import { useScroll, useSpring } from "framer-motion";

/** Lower stiffness trails the scroll for longer. Damped enough never to overshoot. */
const GLIDE = { stiffness: 70, damping: 22, mass: 0.4, restDelta: 0.0005 };

/**
 * Scroll progress that glides after the scroll instead of tracking it one to
 * one, so wheel notches never show. Drives every scroll-linked effect.
 */
export function useSmoothScroll(options: Parameters<typeof useScroll>[0]) {
  const { scrollYProgress } = useScroll(options);
  return useSpring(scrollYProgress, GLIDE);
}
