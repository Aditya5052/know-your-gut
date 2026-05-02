"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// Top-nav links — exact text match.
const NAV_ROUTES: Record<string, string> = {
  "Colon Cancer & Screening": "/colon-cancer-screening",
  "Resources": "/resources",
  "Diagnosis & Support": "/diagnosis-support",
  "About Us": "/about",
  "Events": "/events",
};

/**
 * Rule-based router for in-page CTA buttons. The Figma pages have dozens of
 * "View All Symptoms" / "Explore Screening Methods" / "Find the Right Screening"
 * style buttons that should funnel to the right destination. We classify by
 * keyword so we don't have to enumerate every variant.
 */
function routeForCtaText(raw: string): string | null {
  const t = raw.toLowerCase();
  if (t === "register now") return null; // handled by RegisterModal
  if (/\bevent/.test(t) || /upcoming/.test(t)) return "/events";
  if (/symptom/.test(t) || /screen/.test(t) || /risk\b/.test(t) || /test/.test(t))
    return "/colon-cancer-screening";
  if (/resource/.test(t) || /toolkit/.test(t) || /download/.test(t) || /guide/.test(t) || /infograph/.test(t) || /article/.test(t))
    return "/resources";
  if (/volunteer/.test(t) || /ambassador/.test(t) || /campaign/.test(t) || /movement/.test(t) || /change/.test(t) || /awareness leads/.test(t))
    return "/about";
  if (/diagnosis/.test(t) || /support/.test(t) || /specialist/.test(t)) return "/diagnosis-support";
  if (/back to home/.test(t) || /home$/.test(t)) return "/";
  return null;
}

export default function NavRouter() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Don't hijack clicks inside the register modal or on real <a> links
      // (the SiteNav uses Link/<a>, which already navigates correctly).
      if (target.closest('[role="dialog"]')) return;
      if (target.closest("a[href]")) return;
      if (target.closest("input, textarea, select")) return;

      // Logo click (Figma-rendered): wordmark wrapper is the only element that's
      // simultaneously inline-grid + leading-[0] inside any Navigation container.
      const logoCandidate = target.closest<HTMLElement>(
        '[class*="leading-[0]"][class*="inline-grid"]'
      );
      if (logoCandidate && logoCandidate.closest('[data-name="Navigation"]')) {
        e.preventDefault();
        e.stopPropagation();
        if (pathname !== "/") {
          router.push("/");
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }

      const routeTarget = target.closest<HTMLElement>("[data-route]");
      const explicitRoute = routeTarget?.dataset.route;
      if (explicitRoute && explicitRoute !== pathname) {
        e.preventDefault();
        e.stopPropagation();
        router.push(explicitRoute);
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      // Any Figma button OR link: try nav exact-match first, then keyword
      // classification. Figma sometimes names nav items as "Button" and sometimes
      // as "Link" depending on the page export.
      const btn = target.closest<HTMLElement>(
        '[data-name="Button"], [data-name="Link"]'
      );
      if (!btn) return;
      const txt = btn.textContent?.trim().replace(/\s+/g, " ");
      if (!txt) return;
      if (txt === "Register Now") return; // modal handler

      const route = NAV_ROUTES[txt] ?? routeForCtaText(txt);
      if (route && route !== pathname) {
        e.preventDefault();
        e.stopPropagation();
        router.push(route);
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, pathname]);

  return null;
}
