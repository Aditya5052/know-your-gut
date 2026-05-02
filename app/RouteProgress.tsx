"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Slim top progress bar that re-runs its sweep animation whenever pathname
 * changes. Feels like a "page loading" cue without needing to instrument the
 * real router transition state.
 */
export default function RouteProgress() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return; // don't fire on initial mount
    }
    const el = ref.current;
    if (!el) return;
    el.classList.remove("kyg-progress-anim");
    // Force reflow so the animation actually restarts
    void el.offsetWidth;
    el.classList.add("kyg-progress-anim");
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[1100] h-[3px] overflow-hidden">
      <div
        ref={ref}
        className="h-full origin-left scale-x-0"
        style={{
          background:
            "linear-gradient(90deg, #FEC200 0%, #022887 50%, #FEC200 100%)",
          backgroundSize: "200% 100%",
        }}
      />
    </div>
  );
}
