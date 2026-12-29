"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ALL_BOXES, type PartyBox } from "@/data/boxes";
import { whatsappLink } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";

type OrderValue = {
  lines: { box: PartyBox; quantity: number }[];
  count: number;
  total: number;
  quantityOf: (id: string) => number;
  change: (id: string, delta: number) => void;
  clear: () => void;
};

const OrderContext = createContext<OrderValue | null>(null);

/**
 * The boxes a visitor has picked. Nothing is sold on the site: the list only
 * becomes one WhatsApp message.
 */
export function OrderProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const change = useCallback(
    (id: string, delta: number) =>
      setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) })),
    [],
  );
  const clear = useCallback(() => setQuantities({}), []);

  const value = useMemo<OrderValue>(() => {
    const lines = ALL_BOXES.filter((box) => quantities[box.id]).map((box) => ({ box, quantity: quantities[box.id] }));
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.box.price, 0),
      quantityOf: (id) => quantities[id] ?? 0,
      change,
      clear,
    };
  }, [quantities, change, clear]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used inside <OrderProvider>");
  return context;
}

/** Price and WhatsApp wording for boxes, in the current language. */
export function useBoxText() {
  const { t, locale } = useLanguage();
  const price = (amount: number) => (locale === "ar" ? `${amount} ${t.menu.currency}` : `${t.menu.currency} ${amount}`);
  const label = (box: PartyBox) => `${box.name[locale]} (${box.pieces[locale]})`;
  const orderLink = (box: PartyBox) => whatsappLink(t.boxes.whatsappMessage.replace("{box}", label(box)));
  return { price, label, orderLink };
}
