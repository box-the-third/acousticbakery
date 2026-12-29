"use client";

import Image from "next/image";
import { m, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useSmoothScroll } from "@/components/motion/useSmoothScroll";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useMotionOk } from "@/components/motion/useMotionOk";
import { JOURNEY_PHOTOS } from "@/data/images";
import { asset } from "@/lib/asset";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const part = (p: number, from: number, to: number) => clamp((p - from) / (to - from));

/** Vertical strips that rise one after another until they cover the frame. */
function stripsClip(progress: number) {
  const strips = 7;
  const width = 100 / strips;
  const edge = Array.from({ length: strips }, (_, i) => {
    const y = (100 - clamp(progress * 2 - i / strips) * 100).toFixed(2);
    return `${(i * width).toFixed(3)}% ${y}%,${((i + 1) * width).toFixed(3)}% ${y}%`;
  });
  return `polygon(${edge.join(",")},100% 100%,0% 100%)`;
}

/**
 * Photo-to-photo sequence between the boxes and the bakery: dough turns into
 * croissants strip by strip, then the storefront opens like doors to fill the screen.
 */
export function Journey() {
  const { t, locale } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const motionOk = useMotionOk();
  const scrollYProgress = useSmoothScroll({ target: ref, offset: ["start start", "end end"] });
  const [dough, tray] = JOURNEY_PHOTOS;

  const trayClip = useTransform(scrollYProgress, (p) => stripsClip(part(p, 0.12, 0.38)));
  const doughScale = useTransform(scrollYProgress, [0, 0.4], [1.08, 1.22]);
  const trayScale = useTransform(scrollYProgress, [0.12, 0.7], [1.3, 1.08]);
  const signClip = useTransform(scrollYProgress, (p) => {
    const open = part(p, 0.48, 0.62);
    const grow = part(p, 0.62, 0.82);
    const x = 50 - open * 31 - grow * 19;
    return grow === 1 ? "none" : `inset(${16 * (1 - grow)}% ${x}%)`;
  });
  const signScale = useTransform(scrollYProgress, [0.48, 1], [1.18, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.76, 0.86], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.76, 0.92], [60, 0]);

  const title = (
    <>
      <h2 className="display-title text-[3.6rem] sm:text-[6.5rem] lg:text-[8.4rem] rtl:text-[3.2rem] lg:rtl:text-[6rem]">
        {t.journey.title}
      </h2>
      <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">{t.journey.body}</p>
    </>
  );
  const sign = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/images/hero-sign.webp")}
      srcSet={`${asset("/images/hero-sign-640.webp")} 640w, ${asset("/images/hero-sign-1080.webp")} 1080w, ${asset("/images/hero-sign.webp")} 1920w`}
      sizes="100vw"
      alt={locale === "ar" ? "لافتة أكوستيك للمخبوزات والحلويات في الرياض" : "The Acoustic Bakery & Pâtisserie storefront sign in Riyadh"}
      loading="lazy"
      decoding="async"
      className="size-full object-cover saturate-[0.75]"
    />
  );
  const wash = <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/15" />;

  if (!motionOk) {
    return (
      <section ref={ref} aria-label={t.journey.label} className="relative isolate flex min-h-svh items-end bg-ink text-paper">
        <div className="absolute inset-0 -z-10">
          {sign}
          {wash}
        </div>
        <div className="container-page pb-28">{title}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={t.journey.label} className="relative h-[480svh] bg-ink text-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-x-[6%] inset-y-[16%] overflow-hidden lg:inset-x-[19%]">
          <m.div style={{ scale: doughScale }} className="absolute inset-0">
            <Image src={asset(dough.src)} alt={dough.alt[locale]} fill sizes="(min-width: 1024px) 62vw, 88vw" className="object-cover" />
          </m.div>
          <m.div style={{ clipPath: trayClip }} className="absolute inset-0">
            <m.div style={{ scale: trayScale }} className="absolute inset-0">
              <Image src={asset(tray.src)} alt={tray.alt[locale]} fill sizes="(min-width: 1024px) 62vw, 88vw" className="object-cover" />
            </m.div>
          </m.div>
        </div>
        <Step text={t.journey.steps[0]} progress={scrollYProgress} from={-0.1} to={0.22} />
        <Step text={t.journey.steps[1]} progress={scrollYProgress} from={0.27} to={0.5} />

        <m.div style={{ clipPath: signClip }} className="absolute inset-0">
          <m.div style={{ scale: signScale }} className="absolute inset-0">
            {sign}
          </m.div>
          {wash}
          <m.div style={{ opacity: titleOpacity, y: titleY }} className="container-page absolute inset-x-0 bottom-28 lg:bottom-20">
            {title}
          </m.div>
        </m.div>
      </div>
    </section>
  );
}

/** A word that crosses the photos at its own speed. */
function Step({ text, progress, from, to }: { text: string; progress: MotionValue<number>; from: number; to: number }) {
  const { dir } = useLanguage();
  const side = dir === "rtl" ? -1 : 1;
  const opacity = useTransform(progress, (p) => part(p, from, from + 0.07) * (1 - part(p, to - 0.05, to)));
  const x = useTransform(progress, (p) => `${(9 - part(p, from, to) * 18) * side}vw`);
  return (
    <m.p
      style={{ opacity, x }}
      className="display-title absolute inset-x-0 bottom-[11%] text-center text-[4.4rem] drop-shadow-[0_4px_30px_rgb(75_88_90/0.6)] sm:text-[7rem] lg:text-[10rem]"
    >
      {text}
    </m.p>
  );
}
