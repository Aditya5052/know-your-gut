"use client";

/**
 * `template.tsx` re-mounts on every navigation, so the CSS animation runs
 * fresh each time — gives a tight fade-up entrance to every page.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="kyg-page-enter">{children}</div>;
}
