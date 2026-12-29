"use client";

import Image from "next/image";
import { AnimatePresence, m, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/useSmoothScroll";
import { useLanguage } from "@/i18n/LanguageProvider";
import { StaggerText } from "@/components/motion/StaggerText";
import { StringField } from "@/components/motion/StringField";
import { useMotionOk } from "@/components/motion/useMotionOk";
import { useBoxText } from "@/components/order/OrderProvider";
import { ArrowUpRight, WhatsApp } from "@/components/ui/Icons";
import { HERO_BOXES, LOWEST_BOX_PRICE } from "@/data/boxes";
import { boxCutout } from "@/data/images";
import { asset } from "@/lib/asset";

const SWAP_MS = 5600;

/** Campaign opening: one party box at a time over playable strings, ready to order. */
export function Hero() {
  const { t, locale, dir } = useLanguage();
  const { price, orderLink } = useBoxText();
  const sectionRef = useRef<HTMLElement>(null);
  const motionOk = useMotionOk();
  const [index, setIndex] = useState(0);
  // Stops for good once the visitor chooses a box; pauses while they point at one.
  const [chosen, setChosen] = useState(false);
  const [held, setHeld] = useState(false);
  const box = HERO_BOXES[index];
  const cutout = boxCutout(box.id);

  useEffect(() => {
    if (!motionOk || chosen || held) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.6) setIndex((i) => (i + 1) % HERO_BOXES.length);
    }, SWAP_MS);
    return () => window.clearInterval(timer);
  }, [motionOk, chosen, held]);

  // Copy, box and strings leave at different speeds.
  const scrollYProgress = useSmoothScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const boxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const boxTurn = useTransform(scrollYProgress, [0, 1], [0, -7]);
  const stringsY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const side = dir === "rtl" ? -1 : 1;
  const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

  return (
    <section ref={sectionRef} id="top" className="relative isolate overflow-hidden bg-sky text-ink">
      <m.div aria-hidden style={motionOk ? { y: stringsY } : undefined} className="absolute inset-0 -z-10 text-paper">
        <StringField count={6} pluck={index} />
      </m.div>

      <div className="container-page grid min-h-[max(38rem,100svh)] grid-cols-1 content-center gap-x-8 pt-24 pb-28 sm:pt-28 lg:grid-cols-[0.82fr_1.18fr] lg:grid-rows-[auto_auto] lg:pb-14">
        <m.div style={motionOk ? { y: copyY } : undefined} className="relative z-10 lg:self-end">
          <p {...rise(0.05)} className="animate-rise eyebrow">
            {t.hero.eyebrow}
          </p>
          <StaggerText
            key={`title-${locale}`}
            as="h1"
            immediate
            delay={0.1}
            text={t.hero.title}
            className="display-title mt-4 text-[4rem] min-[400px]:text-[4.8rem] sm:text-[6.5rem] lg:mt-6 lg:text-[clamp(5rem,min(9.4vw,17svh),9rem)] rtl:text-[3.6rem] sm:rtl:text-[5.4rem] lg:rtl:text-[6.4rem]"
          />
        </m.div>

        {/* The box */}
        <m.div
          style={motionOk ? { y: boxY, rotate: boxTurn } : undefined}
          className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
        >
          <a
            href={orderLink(box)}
            target="_blank"
            rel="noopener noreferrer"
            data-tilt
            data-cursor={t.hero.order}
            aria-label={`${t.hero.order}: ${box.name[locale]}, ${box.pieces[locale]}, ${price(box.price)}`}
            className="tilt relative -mx-3 block aspect-[1.32] lg:ms-auto lg:max-w-[calc((100svh-12rem)*1.32)] lg:-me-10 xl:-me-20"
          >
            <AnimatePresence initial={false}>
              <m.span
                key={box.id}
                className="absolute inset-0 flex items-center justify-center"
                initial={{ x: `${side * 70}%`, y: "18%", rotate: side * 16, opacity: 0 }}
                animate={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
                exit={{ x: `${side * -45}%`, y: "-22%", rotate: side * -12, opacity: 0, transition: { duration: 0.9, ease: [0.5, 0, 0.75, 0.3] } }}
                transition={{ type: "spring", stiffness: 38, damping: 12, opacity: { duration: 0.5 } }}
              >
                <Image
                  src={asset(cutout.src)}
                  alt={box.name[locale]}
                  width={cutout.width}
                  height={cutout.height}
                  priority={index === 0}
                  loading={index === 0 ? undefined : "eager"}
                  className="box-shadow max-h-full w-full object-contain"
                />
              </m.span>
            </AnimatePresence>
          </a>

          {/* Name and price of the box on show */}
          <div className="relative z-10 -mt-6 flex items-end justify-between gap-4 sm:-mt-10 lg:-mt-6 lg:justify-end lg:gap-10">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={`${box.id}-${locale}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                transition={{ duration: 0.4 }}
                className="lg:text-end"
              >
                <span className="block font-semibold">{box.name[locale]}</span>
                <span className="block text-sm">{box.pieces[locale]}</span>
              </m.p>
            </AnimatePresence>
            <span className="display-title text-4xl whitespace-nowrap tabular-nums sm:text-5xl">{price(box.price)}</span>
          </div>
        </m.div>

        <m.div style={motionOk ? { y: copyY } : undefined} className="relative z-10 mt-6 lg:mt-7 lg:self-start">
          <p {...rise(0.25)} className="animate-rise max-w-md leading-relaxed max-sm:hidden sm:text-lg">
            {t.hero.body}
          </p>
          <div {...rise(0.35)} className="animate-rise flex flex-wrap items-center gap-3 sm:mt-7">
            <a href="#boxes" className="btn btn-dark whitespace-nowrap max-sm:flex-1 max-sm:!px-3">
              {t.hero.primary}
              <ArrowUpRight />
            </a>
            <a href={orderLink(box)} target="_blank" rel="noopener noreferrer" className="btn btn-light max-sm:flex-1">
              {t.boxes.order}
              <WhatsApp className="size-4" />
            </a>
            <p className="text-sm font-semibold max-sm:hidden">
              {t.hero.from} {price(LOWEST_BOX_PRICE)}
            </p>
          </div>

          <ul aria-label={t.hero.choose} className="mt-6 flex gap-2 lg:mt-9">
            {HERO_BOXES.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  aria-label={item.name[locale]}
                  onClick={() => {
                    setChosen(true);
                    setIndex(i);
                  }}
                  className={`box-tile flex h-12 w-14 items-center justify-center p-1.5 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 sm:h-14 sm:w-18 ${
                    i === index ? "shadow-[inset_0_-3px_0_var(--color-ink)]" : ""
                  }`}
                >
                  <Image
                    src={asset(boxCutout(item.id).small)}
                    alt=""
                    width={boxCutout(item.id).width}
                    height={boxCutout(item.id).height}
                    className="relative max-h-full w-full object-contain"
                  />
                </button>
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  );
}
