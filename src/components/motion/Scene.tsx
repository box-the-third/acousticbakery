"use client";

import { m, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useSmoothScroll } from "@/components/motion/useSmoothScroll";
import { useMotionOk } from "./useMotionOk";

/** How a section takes over from the one before it. Each section on the page uses a different one. */
export type SceneEffect =
  | "equaliser"
  | "rise"
  | "wedge"
  | "fold"
  | "soundhole"
  | "frame"
  | "doors"
  | "slide"
  | "lift"
  | "steps"
  | "wedgeBack";

type SceneProps = {
  effect: SceneEffect;
  /** Background of the previous section, seen while this one is still opening. */
  under: string;
  children: ReactNode;
};

const COLUMNS = [0.55, 0.2, 0.8, 0.35, 1, 0.5, 0.15, 0.7];

/** A top edge made of columns of different depths that level out, like an equaliser settling. */
function columnsClip(depths: number[], left: number) {
  const width = 100 / depths.length;
  const edge = depths.flatMap((depth, i) => {
    const y = `${(depth * left * 34).toFixed(2)}vh`;
    return [`${i * width}% ${y}`, `${(i + 1) * width}% ${y}`];
  });
  return `polygon(${edge.join(",")},100% 100%,0% 100%)`;
}

/** Clip shapes by effect. `left` runs from 1 (section entering) to 0 (settled). */
const CLIPS: Partial<Record<SceneEffect, (left: number) => string>> = {
  equaliser: (left) => columnsClip(COLUMNS, left),
  steps: (left) => columnsClip([0, 0.2, 0.4, 0.6, 0.8, 1], left),
  wedge: (left) => `polygon(0% ${left * 32}vh,100% 0%,100% 100%,0% 100%)`,
  wedgeBack: (left) => `polygon(0% 0%,100% ${left * 32}vh,100% 100%,0% 100%)`,
  soundhole: (left) => `circle(${10 + (1 - left) ** 2 * 125}vmax at 50% 38vh)`,
  frame: (left) => `inset(${left * 14}vh ${left * 16}% 0% ${left * 16}%)`,
  doors: (left) => `inset(0% ${left * 46}% 0% ${left * 46}%)`,
};

export function Scene({ effect, under, children }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const scrollYProgress = useSmoothScroll({ target: ref, offset: ["start end", "start 0.04"] });
  // Finish cleanly: the glide's last sliver would show as a hairline at the section edge.
  const progress = useTransform(scrollYProgress, (p) => (p > 0.995 ? 1 : p));
  const style = useSceneStyle(effect, progress);

  return (
    // Overlaps the next section by a pixel: heights are fractional, and the seam would show `under`.
    <div ref={ref} data-scene={effect} className={`relative -mb-px ${under}`} style={{ perspective: "1400px" }}>
      {/* Keyed so that turning motion off drops the inline clip along with the element. */}
      <m.div key={String(motionOk)} style={motionOk ? style : undefined}>{children}</m.div>
    </div>
  );
}

function useSceneStyle(effect: SceneEffect, progress: MotionValue<number>): MotionStyle {
  const clip = CLIPS[effect];
  // "none" once settled, so nothing is clipped while the section is being read.
  const clipPath = useTransform(progress, (p) => (clip && p < 1 ? clip(1 - p) : "none"));
  const left = useTransform(progress, [0, 1], [1, 0]);
  const riseScale = useTransform(progress, [0, 1], [0.9, 1]);
  const foldAngle = useTransform(progress, [0, 1], [-24, 0]);
  const slideX = useTransform(left, (l) => `${l * 9}%`);
  const slideAngle = useTransform(progress, [0, 1], [2.5, 0]);
  const liftY = useTransform(left, (l) => `${l * -9}vh`);

  switch (effect) {
    case "rise":
      return { scale: riseScale, transformOrigin: "50% 0%" };
    case "fold":
      return { rotateX: foldAngle, transformOrigin: "50% 0%" };
    case "slide":
      return { x: slideX, rotate: slideAngle, transformOrigin: "0% 0%" };
    case "lift":
      return { y: liftY };
    default:
      return { clipPath };
  }
}
