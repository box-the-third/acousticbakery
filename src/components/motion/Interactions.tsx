"use client";

import { useEffect, useRef } from "react";

/**
 * Pointer behaviour for the whole page, from one listener:
 * - `.btn` leans towards the pointer (magnetic);
 * - `[data-tilt]` tips in 3D under it;
 * - `[data-cursor="Label"]` shows that label beside the cursor.
 * Skipped on touch screens and when reduced motion is on.
 */
export function Interactions() {
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const follower = followerRef.current;
    if (!follower || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    const release = (el: HTMLElement | null) =>
      ["--px", "--py"].forEach((name) => el?.style.removeProperty(name));

    const chase = () => {
      at.x += (target.x - at.x) * 0.11;
      at.y += (target.y - at.y) * 0.11;
      follower.style.translate = `${at.x}px ${at.y}px`;
      const moving = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) > 0.3;
      frame = moving ? requestAnimationFrame(chase) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const over = event.target instanceof Element ? event.target : null;
      const el = over?.closest<HTMLElement>(".btn, [data-tilt]") ?? null;
      if (el !== active) {
        release(active);
        active = el;
      }
      if (el) {
        const box = el.getBoundingClientRect();
        el.style.setProperty("--px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
      }

      const label = over?.closest<HTMLElement>("a, button, [data-cursor]")?.dataset.cursor ?? "";
      if (label) follower.textContent = label;
      follower.dataset.on = String(Boolean(label));
      target.x = event.clientX;
      target.y = event.clientY;
      if (!frame) frame = requestAnimationFrame(chase);
    };
    const onLeave = () => {
      release(active);
      active = null;
      follower.dataset.on = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      onLeave();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={followerRef} aria-hidden className="cursor-label" />;
}
