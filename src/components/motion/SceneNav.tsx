"use client";

import { AnimatePresence, m, type TargetAndTransition } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Isotype } from "@/components/ui/Isotype";
import { GOTO_EVENT } from "@/data/site";

type Transition = {
  /** Panels sweep vertically (columns) or horizontally (rows). */
  axis: "x" | "y";
  /** Edge the panels grow from; they leave through the opposite one. */
  from: 0 | 1;
  /** Which panel moves first. */
  lead: "first" | "last" | "centre";
  tone: string;
  isotype: "white" | "slate";
};

/** Every destination has its own transition, so moving around feels like changing screens in an app. */
const TRANSITIONS: Record<string, Transition> = {
  top: { axis: "y", from: 0, lead: "centre", tone: "bg-sky", isotype: "white" },
  boxes: { axis: "y", from: 1, lead: "centre", tone: "bg-sky-deep", isotype: "white" },
  offerings: { axis: "x", from: 0, lead: "first", tone: "bg-ink", isotype: "white" },
  menu: { axis: "x", from: 1, lead: "last", tone: "bg-shell", isotype: "slate" },
  catering: { axis: "y", from: 1, lead: "first", tone: "bg-ink", isotype: "white" },
  story: { axis: "x", from: 0, lead: "centre", tone: "bg-gold", isotype: "slate" },
  clients: { axis: "y", from: 0, lead: "last", tone: "bg-mist", isotype: "slate" },
  visit: { axis: "x", from: 1, lead: "first", tone: "bg-shell", isotype: "slate" },
};

const PANELS = 5;
const COVER = 0.65;
const STAGGER = 0.065;

/** Distance from the top of the page, ignoring transforms: entering sections are still in motion. */
function pageTop(element: HTMLElement) {
  let top = 0;
  for (let el: HTMLElement | null = element; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
  return top;
}

/** Puts a section at the top of the screen. */
function jump(target: HTMLElement) {
  const inner = target.tagName !== "SECTION";
  window.scrollTo({ top: pageTop(target) - (inner ? 96 : 0), behavior: "instant" });
}

/** Intercepts in-page links and plays a transition instead of scrolling through everything in between. */
export function SceneNav() {
  const { dir } = useLanguage();
  const [active, setActive] = useState<Transition | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    let timer = 0;
    const go = (id: string) => {
      const target = document.getElementById(id);
      if (!target || busy.current) return;
      const arrive = () => {
        jump(target);
        history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return arrive();
      const section = target.closest("section")?.id ?? id;
      busy.current = true;
      setActive(TRANSITIONS[id] ?? TRANSITIONS[section] ?? TRANSITIONS.visit);
      timer = window.setTimeout(
        () => {
          arrive();
          timer = window.setTimeout(() => {
            setActive(null);
            busy.current = false;
          }, 200);
        },
        (COVER + STAGGER * PANELS) * 1000,
      );
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const id = link?.getAttribute("href")?.slice(1);
      // "#main" is the skip link: keep the browser's own behaviour.
      if (!id || id === "main" || !document.getElementById(id)) return;
      event.preventDefault();
      go(id);
    };
    const onGoTo = (event: Event) => go((event as CustomEvent<string>).detail);

    document.addEventListener("click", onClick);
    window.addEventListener(GOTO_EVENT, onGoTo);
    return () => {
      window.clearTimeout(timer);
      busy.current = false;
      document.removeEventListener("click", onClick);
      window.removeEventListener(GOTO_EVENT, onGoTo);
    };
  }, []);

  return (
    <AnimatePresence>
      {active ? <Curtain key="curtain" transition={active} rtl={dir === "rtl"} /> : null}
    </AnimatePresence>
  );
}

function Curtain({ transition, rtl }: { transition: Transition; rtl: boolean }) {
  const { axis, from, lead, tone, isotype } = transition;
  const edge = axis === "x" && rtl ? 1 - from : from;
  const pose = (size: number, side: number): TargetAndTransition =>
    axis === "x" ? { scaleX: size, originX: side, originY: 0.5 } : { scaleY: size, originX: 0.5, originY: side };
  const order = (i: number) =>
    lead === "first" ? i : lead === "last" ? PANELS - 1 - i : Math.abs(i - (PANELS - 1) / 2) * 1.6;

  return (
    <m.div
      aria-hidden
      // The leaving curtain must not swallow clicks.
      exit={{ pointerEvents: "none" }}
      className={`fixed inset-0 z-[80] flex ${axis === "x" ? "flex-col" : "flex-row"}`}
    >
      {Array.from({ length: PANELS }, (_, i) => (
        <m.span
          key={i}
          className={`-m-px flex-1 ${tone}`}
          initial={pose(0, edge)}
          animate={{ ...pose(1, edge), transition: { duration: COVER, delay: order(i) * STAGGER, ease: [0.76, 0, 0.24, 1] } }}
          exit={{
            ...pose(0, 1 - edge),
            transition: {
              duration: 0.85,
              delay: order(i) * STAGGER,
              ease: [0.76, 0, 0.24, 1],
              originX: { duration: 0 },
              originY: { duration: 0 },
            },
          }}
        />
      ))}
      <m.span
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.45 } }}
        exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.4 } }}
      >
        <Isotype tone={isotype} className="h-auto w-44 sm:w-60" />
      </m.span>
    </m.div>
  );
}
