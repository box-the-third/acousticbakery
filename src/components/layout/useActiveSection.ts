"use client";

import { useEffect, useState } from "react";

/** Id of the section crossing the middle of the screen, among the given ones. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState("");
  const key = ids.join(",");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          setActive((current) => (isIntersecting ? target.id : current === target.id ? "" : current)),
        ),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    key.split(",").forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
