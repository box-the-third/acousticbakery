"use client";

import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";
import { useBoxText, useOrder } from "@/components/order/OrderProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Isotype } from "@/components/ui/Isotype";
import { Minus, Plus, WhatsApp } from "@/components/ui/Icons";
import { openEnquiry } from "@/data/site";
import { asset } from "@/lib/asset";
import { boxCutout } from "@/data/images";
import { BOX_CATEGORIES, BOX_PRODUCTS, type BoxProduct } from "@/data/boxes";

type Filter = "all" | BoxProduct["category"];

/**
 * The box shop. "Order" opens WhatsApp with that box named; "+" collects several
 * boxes into one message (see OrderTray). Nothing is sold on this site itself.
 */
export function PartyBoxes() {
  const { t, locale } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const products = BOX_PRODUCTS.filter((product) => filter === "all" || product.category === filter);
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.boxes.all },
    ...BOX_CATEGORIES.map((category) => ({ id: category.id, label: category.title[locale] })),
  ];

  return (
    <section id="boxes" className="bg-paper py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.boxes.eyebrow}
            title={t.boxes.title}
            titleClassName="max-w-2xl text-5xl sm:text-6xl lg:text-[5.4rem]"
          />
          <Reveal delay={0.15} className="max-w-sm">
            <p className="leading-relaxed text-ink/85">{t.boxes.body}</p>
            <button type="button" onClick={() => openEnquiry("party")} className="btn btn-dark mt-6">
              {t.boxes.orderAll}
              <WhatsApp className="size-4" />
            </button>
          </Reveal>
        </div>

        <div role="group" aria-label={t.boxes.filter} className="mt-12 flex border-b border-ink/25">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`relative px-4 py-4 text-sm font-bold transition-colors first:ps-0 sm:px-6 sm:text-base ${
                filter === item.id ? "text-ink" : "text-ink/70 hover:text-ink"
              }`}
            >
              {item.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-px h-[3px] bg-ink transition-transform duration-500 ${
                  filter === item.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 sm:mt-8 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {products.map((product, index) => (
              <m.li
                key={product.key}
                initial={{ opacity: 0, y: 60, rotate: index % 2 ? 2.5 : -2.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                transition={{ type: "spring", stiffness: 120, damping: 18, delay: (index % 3) * 0.07 }}
              >
                <ProductCard product={product} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>

        <ol className="mt-20 grid grid-cols-1 border-y border-ink/25 sm:grid-cols-3">
          {t.boxes.steps.map((step, index) => (
            <li
              key={step.title}
              className="border-ink/25 py-6 max-sm:border-b max-sm:last:border-b-0 sm:border-e sm:px-6 sm:first:ps-0 sm:last:border-e-0"
            >
              <Reveal delay={index * 0.08} className="flex gap-4">
                <span className="display-title text-2xl text-ink/70">{index + 1}</span>
                <span>
                  <span className="block font-bold text-ink">{step.title}</span>
                  <span className="mt-1 block text-sm text-ink/80">{step.body}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: BoxProduct }) {
  const { t, locale } = useLanguage();
  const { price, label, orderLink } = useBoxText();
  const { quantityOf, change } = useOrder();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const box = product.sizes.find((size) => size.id === sizeId) ?? product.sizes[0];
  const cutout = boxCutout(box.id);
  const quantity = quantityOf(box.id);

  return (
    <article className="flex h-full flex-col">
      <a
        href={orderLink(box)}
        target="_blank"
        rel="noopener noreferrer"
        data-tilt
        data-cursor={t.boxes.order}
        aria-label={`${t.boxes.order}: ${label(box)}`}
        className="box-tile group relative flex aspect-[4/3] items-center justify-center overflow-hidden p-[7%]"
      >
        <Isotype tone="white" className="strings absolute w-[118%] max-w-none" />
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={box.id}
            className="relative flex size-full items-center justify-center"
            initial={{ y: "-60%", rotate: -10, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            exit={{ y: "50%", rotate: 8, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 200, damping: 17 }}
          >
            <span className="tilt flex size-full items-center justify-center">
            <Image
              src={asset(cutout.small)}
              alt=""
              width={cutout.width}
              height={cutout.height}
              className="box-shadow max-h-full w-full object-contain transition-[scale] duration-500 ease-soft group-hover:scale-[1.07]"
            />
            </span>
          </m.span>
        </AnimatePresence>
      </a>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-col justify-between gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
          <h3 className="font-display text-lg leading-tight font-semibold tracking-[-0.02em] sm:text-2xl rtl:tracking-normal">
            {box.name[locale]}
          </h3>
          <m.p
            key={box.price}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-display text-lg font-semibold whitespace-nowrap tabular-nums sm:text-2xl"
          >
            {price(box.price)}
          </m.p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/85 max-sm:hidden">{box.description[locale]}</p>

        {product.sizes.length > 1 ? (
          <div role="group" aria-label={t.boxes.size} className="mt-3 flex gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size.id}
                type="button"
                aria-pressed={size.id === box.id}
                onClick={() => setSizeId(size.id)}
                className={`min-h-9 flex-1 border px-1.5 text-xs font-semibold transition-colors duration-300 sm:flex-none sm:px-3 ${
                  size.id === box.id ? "border-ink bg-sky" : "border-ink/30 hover:border-ink"
                }`}
              >
                {size.pieces[locale]}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-3 flex min-h-9 items-center text-xs font-semibold">{box.pieces[locale]}</p>
        )}

        <div className="mt-auto flex gap-1.5 pt-3">
          <a href={orderLink(box)} target="_blank" rel="noopener noreferrer" className="btn btn-dark flex-1 !px-2">
            {t.boxes.order}
            <WhatsApp className="size-4" />
          </a>
          {/* Opens into a stepper once the box is in the order */}
          <div className={`flex items-center border transition-colors duration-300 ${quantity ? "border-ink bg-sky" : "border-ink/40"}`}>
            {quantity ? (
              <>
                <button
                  type="button"
                  onClick={() => change(box.id, -1)}
                  aria-label={t.boxes.remove.replace("{box}", label(box))}
                  className="press flex h-full w-8 items-center justify-center sm:w-10"
                >
                  <Minus />
                </button>
                <m.span
                  key={quantity}
                  initial={{ scale: 1.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  className="w-4 text-center text-sm font-bold tabular-nums"
                >
                  {quantity}
                </m.span>
              </>
            ) : null}
            <button
              type="button"
              onClick={() => change(box.id, 1)}
              aria-label={t.boxes.add.replace("{box}", label(box))}
              className={`press flex h-full items-center justify-center ${quantity ? "w-8 sm:w-10" : "w-11 sm:w-12"}`}
            >
              <Plus />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
