"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Pathname → exact text in the nav item
const PATH_TO_LABEL: Record<string, string> = {
  "/colon-cancer-screening": "Colon Cancer & Screening",
  "/resources": "Resources",
  "/diagnosis-support": "Diagnosis & Support",
  "/about": "About Us",
  "/events": "Events",
};

/**
 * Marks the current page's nav item with `data-current="true"` so CSS can show a
 * persistent yellow underline. Works across both the Figma-rendered nav (Home /
 * Colon Cancer / Resources) and the SiteNav used by placeholder pages.
 */
export default function NavActiveIndicator() {
  const pathname = usePathname();

  useEffect(() => {
    const label = PATH_TO_LABEL[pathname];

    const apply = () => {
      // Clear any existing markers
      document
        .querySelectorAll('[data-name="Navigation"] [data-current="true"]')
        .forEach((el) => el.removeAttribute("data-current"));
      if (!label) return; // home page — no nav item to highlight

      document.querySelectorAll('[data-name="Navigation"]').forEach((nav) => {
        const items = nav.querySelectorAll<HTMLElement>(
          '[data-name="Button"], [data-name="Link"], a[href]'
        );
        items.forEach((btn) => {
          const txt = btn.textContent?.trim().replace(/\s+/g, " ");
          if (txt === label) btn.dataset.current = "true";
        });
      });
    };

    // Run immediately, then a couple of retries to catch the freshly-rendered
    // page DOM (Figma pages re-mount inside template.tsx on each navigation).
    apply();
    const timers = [setTimeout(apply, 80), setTimeout(apply, 240), setTimeout(apply, 600)];
    return () => timers.forEach(clearTimeout);
  }, [pathname]);

  return null;
}
