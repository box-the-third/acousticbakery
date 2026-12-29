"use client";

import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { useOrder, useBoxText } from "./OrderProvider";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Close, WhatsApp } from "@/components/ui/Icons";
import { boxCutout } from "@/data/images";
import { whatsappLink } from "@/data/site";
import { asset } from "@/lib/asset";

/** Slides up once a box is picked: what is in the order, its total, and one button to send it. */
export function OrderTray() {
  const { t } = useLanguage();
  const { lines, count, total, clear } = useOrder();
  const { price, label } = useBoxText();
  const message = [
    t.boxes.whatsappList,
    ...lines.map((line) => `${line.quantity} × ${label(line.box)}: ${price(line.quantity * line.box.price)}`),
    `${t.boxes.total}: ${price(total)}`,
  ].join("\n");

  return (
    <AnimatePresence>
      {count > 0 ? (
        <m.aside
          key="tray"
          aria-label={t.boxes.tray}
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 bg-ink text-paper shadow-[0_18px_40px_rgb(75_88_90/0.35)] sm:start-auto sm:end-6 sm:w-[27rem] lg:bottom-6"
        >
          <div className="flex items-center gap-3 p-3 ps-4">
            <ul className="flex -space-x-7 rtl:space-x-reverse" aria-hidden>
              <AnimatePresence initial={false}>
                {lines.slice(-3).map(({ box }) => (
                  <m.li
                    key={box.id}
                    initial={{ y: -46, rotate: -14, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="flex size-14 items-center"
                  >
                    <Image
                      src={asset(boxCutout(box.id).small)}
                      alt=""
                      width={boxCutout(box.id).width}
                      height={boxCutout(box.id).height}
                      className="h-auto w-full"
                    />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            <p className="min-w-0 flex-1" aria-live="polite">
              <span className="block text-xs text-cream/75">
                {t.boxes.tray} ({count})
              </span>
              <m.span
                key={total}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="display-title block text-2xl whitespace-nowrap tabular-nums"
              >
                {price(total)}
              </m.span>
            </p>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light !px-4"
            >
              {t.boxes.order}
              <WhatsApp className="size-4" />
            </a>
            <button
              type="button"
              onClick={clear}
              aria-label={t.boxes.clear}
              title={t.boxes.clear}
              className="flex h-12 w-8 items-center justify-center text-cream/70 transition-colors hover:text-paper"
            >
              <Close className="size-4" />
            </button>
          </div>
        </m.aside>
      ) : null}
    </AnimatePresence>
  );
}
