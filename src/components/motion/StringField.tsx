"use client";

import { useEffect, useRef } from "react";

type StringFieldProps = {
  count?: number;
  /** Plucks every string whenever this value changes. */
  pluck?: unknown;
  className?: string;
};

type StringState = { y: number; at: number; amp: number; phase: number };

/**
 * White strings across the section. They ring when the pointer crosses them,
 * bending from the exact point that was touched, then settle back to straight.
 */
export function StringField({ count = 5, pluck, className = "" }: StringFieldProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const strumRef = useRef<() => void>(() => {});

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = [...svg.querySelectorAll("path")];
    const strings: StringState[] = paths.map(() => ({ y: 0, at: 0, amp: 0, phase: 0 }));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let frame = 0;
    let last: { x: number; y: number } | null = null;

    const draw = () => {
      let ringing = false;
      strings.forEach((s, i) => {
        const bend = Math.cos(s.phase) * s.amp * 2;
        paths[i].setAttribute("d", `M0 ${s.y}Q${s.at} ${s.y + bend} ${width} ${s.y}`);
        s.phase += 0.62 + i * 0.05;
        s.amp *= 0.955;
        if (s.amp > 0.15) ringing = true;
        else s.amp = 0;
      });
      frame = ringing ? requestAnimationFrame(draw) : 0;
    };
    const ring = (s: StringState, at: number, amp: number) => {
      if (still) return;
      Object.assign(s, { at, amp, phase: 0 });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      const box = svg.getBoundingClientRect();
      width = svg.clientWidth || box.width;
      const height = svg.clientHeight || box.height;
      strings.forEach((s, i) => {
        // Grouped like the strings of an instrument, clear of the small text below.
        s.y = height * (0.24 + (0.33 * i) / (strings.length - 1));
        s.at = width / 2;
      });
      draw();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(svg);

    const onMove = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      const point = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (last && point.x >= 0 && point.x <= box.width) {
        for (const s of strings) {
          const crossed = (last.y - s.y) * (point.y - s.y) <= 0 && last.y !== point.y;
          if (crossed) ring(s, point.x, Math.sign(point.y - last.y) * Math.min(30, 8 + Math.abs(point.y - last.y)));
        }
      }
      last = point;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const timers: number[] = [];
    strumRef.current = () =>
      strings.forEach((s, i) => timers.push(window.setTimeout(() => ring(s, width * 0.62, 14), i * 70)));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      window.removeEventListener("pointermove", onMove);
    };
  }, [count]);

  useEffect(() => strumRef.current(), [pluck]);

  return (
    <svg ref={svgRef} aria-hidden className={`pointer-events-none absolute inset-0 size-full overflow-visible ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} fill="none" stroke="currentColor" strokeWidth={2} />
      ))}
    </svg>
  );
}
