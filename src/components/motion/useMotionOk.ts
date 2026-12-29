"use client";

import { useSyncExternalStore } from "react";

const subscribeTo = (query: string) => (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = subscribeTo(REDUCE);

/** False when the visitor asked their device for less motion. Scroll-linked styles must check it themselves. */
export const useMotionOk = () =>
  useSyncExternalStore(
    subscribeReduce,
    () => !window.matchMedia(REDUCE).matches,
    () => true,
  );
