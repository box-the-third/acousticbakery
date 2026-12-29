"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { BoxIcon, MapPin, MenuIcon, WhatsApp } from "@/components/ui/Icons";
import { WHATSAPP_NUMBER } from "@/data/site";
import { useActiveSection } from "./useActiveSection";

const TABS = ["boxes", "menu", "visit"] as const;

/** App-style tab bar on phones and tablets. */
export function Dock() {
  const { t } = useLanguage();
  const active = useActiveSection(TABS);
  const tabs = [
    { id: "boxes", label: t.nav.boxesShort, icon: <BoxIcon /> },
    { id: "menu", label: t.nav.menu, icon: <MenuIcon /> },
    { id: "visit", label: t.nav.visit, icon: <MapPin /> },
  ];
  const itemClass = "press relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold";

  return (
    <nav
      aria-label={t.nav.primary}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/15 bg-paper/95 pb-[env(safe-area-inset-bottom)] text-ink backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <a href={`#${tab.id}`} aria-current={active === tab.id ? "true" : undefined} className={itemClass}>
              <span
                aria-hidden
                className={`absolute inset-x-3 top-0 h-[3px] bg-ink transition-transform duration-300 ${
                  active === tab.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span className={`transition-transform duration-300 ${active === tab.id ? "-translate-y-0.5 scale-110" : ""}`}>
                {tab.icon}
              </span>
              {tab.label}
            </a>
          </li>
        ))}
        <li>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className={itemClass}>
            <WhatsApp />
            {t.social.whatsapp}
          </a>
        </li>
      </ul>
    </nav>
  );
}
