"use client";

import { useEffect } from "react";

export default function RibbonParallax() {
  useEffect(() => {
    const clamp = (value: number, min = 0, max = 1) =>
      Math.min(max, Math.max(min, value));

    const findRibbons = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-name="Vector"]')).filter((el) => {
        if (el.closest(".kyg-ribbon-thread")) return false;
        const r = el.getBoundingClientRect();
        return r.width > 220 && r.height > 220;
      });

    const findRibbonThreads = () =>
      Array.from(document.querySelectorAll<HTMLElement>(".kyg-ribbon-thread"));

    let ribbons: HTMLElement[] = findRibbons();
    let ribbonThreads: HTMLElement[] = findRibbonThreads();
    let raf = 0;

    const setThreadProgress = (ribbon: HTMLElement, progress: number) => {
      ribbon.style.setProperty("--kyg-ribbon-progress", progress.toFixed(4));
    };

    const update = () => {
      const scrollY = window.scrollY;
      for (const el of ribbons) {
        const rect = el.getBoundingClientRect();
        const elTop = rect.top + scrollY;
        // Progress: how far the element's top is from the viewport top, normalized
        const progress = (scrollY - elTop + window.innerHeight) / (window.innerHeight + rect.height);
        // Map progress (0–1) to a -40px..+40px shift so the ribbon drifts as you scroll past it
        const shift = (progress - 0.5) * 80;
        el.style.setProperty("--ribbon-shift", `${shift}px`);
        el.style.setProperty("--ribbon-x-shift", `${shift * 0.3}px`);
        el.classList.add("ribbon-parallax");
      }

      for (const ribbon of ribbonThreads) {
        const rect = ribbon.getBoundingClientRect();
        const elTop = rect.top + scrollY;
        const isEndRibbon = ribbon.classList.contains("kyg-ribbon-thread-end");
        const startY = elTop - window.innerHeight * (isEndRibbon ? 0.82 : 0.92);
        const endY = elTop + rect.height - window.innerHeight * (isEndRibbon ? 0.28 : 0.34);
        const progress = clamp((scrollY - startY) / (endY - startY));
        setThreadProgress(ribbon, progress);
      }

      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Recompute ribbons on resize / mutation
    const refresh = () => {
      ribbons = findRibbons();
      ribbonThreads = findRibbonThreads();
      update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);
    // Multiple initial passes — DOM may not have laid out at first paint, and
    // image/svg loads can shift the ribbons' geometry.
    refresh();
    const timers = [50, 200, 500, 1200].map((delay) => window.setTimeout(refresh, delay));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
      timers.forEach((id) => window.clearTimeout(id));
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
