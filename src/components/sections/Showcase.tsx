"use client";

import Image from "next/image";
import { m, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useSmoothScroll } from "@/components/motion/useSmoothScroll";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useMotionOk } from "@/components/motion/useMotionOk";
import { useBoxText, useOrder } from "@/components/order/OrderProvider";
import { Plus, WhatsApp } from "@/components/ui/Icons";
import { SHOWCASE_BOXES, type PartyBox } from "@/data/boxes";
import { boxCutout } from "@/data/images";
import { asset } from "@/lib/asset";

const COUNT = SHOWCASE_BOXES.length;

/** Where each box comes from and where it leaves to: x and y in % of its frame, then degrees and scale. */
const MOVES = [
  { in: [-90, 30, -28, 0.8], out: [40, -90, 18, 0.9] },
  { in: [0, -130, 14, 1], out: [-110, 10, -14, 1] },
  { in: [0, 10, -50, 0.1], out: [0, 110, 12, 0.9] },
  { in: [-120, -20, 20, 1], out: [-20, -10, -30, 0.2] },
  { in: [-20, 130, 24, 0.8], out: [0, 0, 0, 1] },
];
const TONES = ["#aed4dd", "#ffffff", "#e7e5df", "#ffffff", "#aed4dd"];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => {
  const c = clamp(n);
  return c * c * (3 - 2 * c);
};

/**
 * Pinned product reveal. Scrolling brings the featured boxes in one at a time,
 * each with its own entrance. With reduced motion it is a plain list.
 */
export function Showcase() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const motionOk = useMotionOk();
  const scrollYProgress = useSmoothScroll({ target: ref, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, (p) => p * COUNT);
  const background = useTransform(
    position,
    TONES.flatMap((_, i) => [i + 0.2, i + 0.8]),
    TONES.flatMap((tone) => [tone, tone]),
  );

  if (!motionOk) {
    return (
      <section ref={ref} aria-label={t.showcase.label} className="bg-sky">
        <ul className="container-page py-16">
          {SHOWCASE_BOXES.map((box) => (
            <li key={box.id} className="grid items-center gap-8 py-10 lg:grid-cols-2">
              <Cutout box={box} />
              <SlideCopy box={box} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={t.showcase.label} className="relative" style={{ height: `${COUNT * 130 + 60}svh` }}>
      <m.div style={{ backgroundColor: background }} className="sticky top-0 h-svh overflow-hidden">
        {SHOWCASE_BOXES.map((box, i) => (
          <Slide key={box.id} box={box} index={i} position={position} />
        ))}
        {/* One string per box; it fills as that box plays. */}
        <div aria-hidden className="container-page absolute inset-x-0 bottom-24 flex gap-2 lg:bottom-8">
          {SHOWCASE_BOXES.map((box, i) => (
            <Rail key={box.id} index={i} position={position} />
          ))}
        </div>
      </m.div>
    </section>
  );
}

function Rail({ index, position }: { index: number; position: MotionValue<number> }) {
  const scaleX = useTransform(position, (p) => clamp(p - index));
  return (
    <span className="h-0.5 flex-1 bg-ink/20">
      <m.span style={{ scaleX }} className="block h-full origin-left bg-ink rtl:origin-right" />
    </span>
  );
}

function Slide({ box, index, position }: { box: PartyBox; index: number; position: MotionValue<number> }) {
  const { locale, dir } = useLanguage();
  const side = dir === "rtl" ? -1 : 1;
  const move = MOVES[index];
  const first = index === 0;
  const last = index === COUNT - 1;

  /** 0 before the box has arrived, 1 once it has; then the same for leaving. */
  const arrive = (p: number) => (first ? 1 : smooth((p - index + 0.3) / 0.5));
  const leave = (p: number) => (last ? 0 : smooth((p - index - 0.7) / 0.5));
  const along = (axis: number, rest: number) => (p: number) =>
    rest + (move.in[axis] - rest) * (1 - arrive(p)) + (move.out[axis] - rest) * leave(p);

  const x = useTransform(position, (p) => `${along(0, 0)(p) * side}%`);
  const y = useTransform(position, (p) => `${along(1, 0)(p)}%`);
  const rotate = useTransform(position, (p) => (along(2, 0)(p) + (p - index - 0.5) * 4) * side);
  const scale = useTransform(position, along(3, 1));
  const shown = (p: number) => (first ? 1 : smooth((p - index + 0.05) / 0.25)) * (last ? 1 : 1 - smooth((p - index - 0.7) / 0.22));
  const boxOpacity = useTransform(position, (p) => clamp(arrive(p) * 4) * clamp((1 - leave(p)) * 4));
  const copyOpacity = useTransform(position, shown);
  const nameOpacity = useTransform(position, (p) => shown(p) * 0.1);
  const copyY = useTransform(position, (p) => (1 - shown(p)) * (p > index + 0.5 ? -50 : 50));
  // Off-stage slides leave the tab order and the accessibility tree.
  const visibility = useTransform(position, (p) => (shown(p) > 0.02 ? "visible" : "hidden"));
  // The name runs behind the box, faster than everything else.
  const nameX = useTransform(position, (p) => `${(p - index - 0.5) * -34 * side}%`);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <m.p
        aria-hidden
        style={{ x: nameX, opacity: nameOpacity }}
        className="display-title absolute inset-x-0 top-[13svh] text-center text-[21vw] whitespace-nowrap lg:top-[14svh] lg:text-[15vw]"
      >
        {box.name[locale]}
      </m.p>
      <div className="container-page flex h-full flex-col justify-center gap-6 pt-16 pb-28 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14 lg:pb-16">
        <m.div style={{ x, y, rotate, scale, opacity: boxOpacity }}>
          <Cutout box={box} />
        </m.div>
        <m.div style={{ opacity: copyOpacity, y: copyY, visibility }}>
          <SlideCopy box={box} />
        </m.div>
      </div>
    </div>
  );
}

function Cutout({ box }: { box: PartyBox }) {
  const { locale } = useLanguage();
  const { src, width, height } = boxCutout(box.id);
  return (
    <div data-tilt className="tilt">
      <Image
        src={asset(src)}
        alt={box.name[locale]}
        width={width}
        height={height}
        className="box-shadow mx-auto h-auto max-h-[62svh] w-full object-contain max-lg:max-h-[38svh]"
      />
    </div>
  );
}

function SlideCopy({ box }: { box: PartyBox }) {
  const { t, locale } = useLanguage();
  const { price, orderLink } = useBoxText();
  const { change } = useOrder();
  return (
    <div className="max-w-md">
      <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl">{box.name[locale]}</h2>
      <p className="mt-4 leading-relaxed lg:mt-6">{box.description[locale]}</p>
      <p className="mt-4 flex items-baseline gap-4 lg:mt-6">
        <span className="display-title text-4xl tabular-nums">{price(box.price)}</span>
        <span className="text-sm font-semibold">{box.pieces[locale]}</span>
      </p>
      <div className="mt-5 flex flex-wrap gap-3 lg:mt-8">
        <a href={orderLink(box)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
          {t.boxes.order}
          <WhatsApp className="size-4" />
        </a>
        <button type="button" onClick={() => change(box.id, 1)} className="btn btn-ghost-dark">
          {t.showcase.add}
          <Plus />
        </button>
      </div>
    </div>
  );
}
