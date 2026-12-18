"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, WhatsApp } from "@/components/ui/Icons";
import { openEnquiry, whatsappLink } from "@/data/site";
import { asset } from "@/lib/asset";
import { boxPhoto } from "@/data/images";
import { BOX_CATEGORIES, type BoxCategory } from "@/data/boxes";

/**
 * Party boxes are ordered on WhatsApp: tapping a box opens a chat with the box
 * already named. Nothing is sold on this site itself.
 */
export function PartyBoxes() {
  const { t, locale } = useLanguage();

  return (
    <section id="boxes" className="bg-shell py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.boxes.eyebrow}
            title={t.boxes.title}
            titleClassName="max-w-2xl text-5xl sm:text-6xl lg:text-[5.4rem]"
          />
          <Reveal delay={0.15} className="max-w-sm">
            <p className="leading-relaxed text-ink/75">{t.boxes.body}</p>
            <button type="button" onClick={() => openEnquiry("party")} className="btn btn-dark mt-6">
              {t.boxes.orderAll}
              <WhatsApp className="size-4" />
            </button>
          </Reveal>
        </div>

        {/* How it works: three ruled steps */}
        <ol className="mt-14 grid grid-cols-1 border-y border-ink/25 sm:grid-cols-3">
          {t.boxes.steps.map((step, index) => (
            <li
              key={step.title}
              className="border-ink/25 py-6 max-sm:border-b max-sm:last:border-b-0 sm:border-e sm:px-6 sm:first:ps-0 sm:last:border-e-0"
            >
              <Reveal delay={index * 0.08} className="flex gap-4">
                <span className="display-title text-2xl text-ink/60">0{index + 1}</span>
                <span>
                  <span className="block font-bold text-ink">{step.title}</span>
                  <span className="mt-1 block text-sm text-ink/65">{step.body}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Savory and dessert boxes: every box links to ordering */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BOX_CATEGORIES.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.1} className="h-full">
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * One category of boxes. The feature photo shows whichever box is hovered or
 * focused in the list, starting with the first. A box's large photo is only
 * loaded once it has been shown, then kept mounted so switching back fades.
 */
function CategoryCard({ category }: { category: BoxCategory }) {
  const { t, locale } = useLanguage();
  const [activeId, setActiveId] = useState(category.boxes[0].id);
  const [shown, setShown] = useState(() => new Set([category.boxes[0].id]));
  const formatPrice = (price: number) =>
    locale === "ar" ? `${price} ${t.menu.currency}` : `${t.menu.currency} ${price}`;
  const show = (id: string) => {
    setActiveId(id);
    setShown((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  };

  return (
    <article className="flex h-full flex-col border border-ink/20 bg-paper">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#e4e5ea]">
        {category.boxes
          .filter((box) => shown.has(box.id))
          .map((box) => (
            <Image
              key={box.id}
              src={asset(boxPhoto(box.id).src)}
              alt={box.id === activeId ? `${box.name[locale]}, ${box.pieces[locale]}` : ""}
              aria-hidden={box.id !== activeId}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-500 ${box.id === activeId ? "opacity-100" : "opacity-0"}`}
            />
          ))}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-4">
          <h3 className="display-title text-3xl text-ink sm:text-4xl">{category.title[locale]}</h3>
          <span className="text-sm font-bold text-ink/50 tabular-nums">{category.boxes.length}</span>
        </div>
        <ul>
          {category.boxes.map((box) => {
            const label = `${box.name[locale]} (${box.pieces[locale]})`;
            return (
              <li key={box.id} className="border-b border-ink/15 last:border-b-0">
                <a
                  href={whatsappLink(t.boxes.whatsappMessage.replace("{box}", label))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => show(box.id)}
                  onFocus={() => show(box.id)}
                  className="group flex items-start gap-4 py-4 sm:gap-5"
                >
                  <span className="relative block h-12 w-[4.5rem] shrink-0 overflow-hidden bg-[#e4e5ea]">
                    <Image src={asset(boxPhoto(box.id).thumb)} alt="" fill sizes="72px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-ink rtl:tracking-normal">
                      {box.name[locale]}
                    </span>
                    <span className="mt-0.5 block text-xs font-bold tracking-[0.08em] text-ink/55 uppercase rtl:text-sm rtl:tracking-normal">
                      {box.pieces[locale]}
                    </span>
                    <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/65">
                      {box.description[locale]}
                    </span>
                  </span>
                  <span className="mt-1 flex shrink-0 flex-col items-end gap-1.5">
                    <span className="font-display text-lg font-semibold whitespace-nowrap text-ink tabular-nums">
                      {formatPrice(box.price)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-ink/70 uppercase transition-colors group-hover:text-ink rtl:text-sm rtl:tracking-normal">
                      <span className="max-sm:sr-only">{t.boxes.order}</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
