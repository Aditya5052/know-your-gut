"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";

const TARGETS = [
  { nodeId: "58:1475", Icon: HeartHandIcon }, // Volunteer With Us
  { nodeId: "58:1486", Icon: MegaphoneIcon }, // Become an Ambassador
  { nodeId: "58:1495", Icon: CalendarIcon },  // Host an Event
  { nodeId: "58:1506", Icon: BellIcon },      // Stay Updated
];

export default function AnimatedSectionIcons() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<Record<string, HTMLElement>>({});

  useEffect(() => {
    if (pathname !== "/") {
      setHosts({});
      return;
    }

    // Retry over a short window to wait for the freshly-rendered DOM to settle
    // (page-enter animation, hydration, etc.).
    const timers: ReturnType<typeof setTimeout>[] = [];
    const attempt = () => {
      const next: Record<string, HTMLElement> = {};
      for (const { nodeId } of TARGETS) {
        const btn = document.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        const iconBox = btn?.querySelector<HTMLElement>('[data-name="Icon"]');
        if (!btn || !iconBox) continue;
        const img = iconBox.querySelector<HTMLImageElement>("img");
        if (img) img.style.display = "none";
        btn.classList.add("kyg-anim-btn");
        btn.dataset.kygIcon = nodeId;
        next[nodeId] = iconBox;
      }
      // Update state on every successful pass — portals reattach to fresh hosts
      // after a route change without dropping animations.
      setHosts((prev) => {
        const sameLength =
          Object.keys(prev).length === Object.keys(next).length;
        const allEqual =
          sameLength && Object.entries(next).every(([k, v]) => prev[k] === v);
        return allEqual ? prev : next;
      });
    };

    [0, 80, 240, 600, 1200].forEach((d) => {
      timers.push(setTimeout(attempt, d));
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
      // Best-effort cleanup so we don't leave orphan classes/styles after navigation.
      for (const { nodeId } of TARGETS) {
        const btn = document.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        const iconBox = btn?.querySelector<HTMLElement>('[data-name="Icon"]');
        const img = iconBox?.querySelector<HTMLImageElement>("img");
        if (img) img.style.display = "";
        btn?.classList.remove("kyg-anim-btn");
        if (btn) delete btn.dataset.kygIcon;
      }
    };
  }, [pathname]);

  return (
    <>
      {TARGETS.map(({ nodeId, Icon }) => {
        const host = hosts[nodeId];
        return host ? createPortal(<Icon key={nodeId} />, host) : null;
      })}
    </>
  );
}

/* --------------- Heart on Hand (original Figma paths, heart animates) --------------- */
function HeartHandIcon() {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 3.33333,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  return (
    <svg
      className="kyg-anim-svg kyg-icon-heart"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      preserveAspectRatio="none"
      style={{ overflow: "visible", display: "block" }}
    >
      {/* Hand — three paths, exact from Figma */}
      <path
        {...stroke}
        d="M18.3333 23.3333H21.6667C22.5507 23.3333 23.3986 22.9821 24.0237 22.357C24.6488 21.7319 25 20.8841 25 20C25 19.1159 24.6488 18.2681 24.0237 17.643C23.3986 17.0179 22.5507 16.6667 21.6667 16.6667H16.6667C15.6667 16.6667 14.8333 17 14.3333 17.6667L5 26.6667"
      />
      <path
        {...stroke}
        d="M11.6667 33.3333L14.3333 31C14.8333 30.3333 15.6667 30 16.6667 30H23.3333C25.1667 30 26.8333 29.3333 28 28L35.6667 20.6667C36.3098 20.0589 36.6852 19.2205 36.7102 18.3359C36.7352 17.4514 36.4078 16.5931 35.8 15.95C35.1922 15.3068 34.3538 14.9315 33.4693 14.9065C32.5847 14.8815 31.7265 15.2089 31.0833 15.8167L24.0833 22.3167"
      />
      <path {...stroke} d="M3.33333 25L13.3333 35" />
      {/* Heart — exact from Figma; we animate this on hover */}
      <path
        className="kyg-heart-shape"
        {...stroke}
        d="M32.5 14.1667C33.6667 13 35 11.5 35 9.66667C35.1165 8.64821 34.8857 7.62026 34.3449 6.7494C33.8041 5.87853 32.9851 5.21579 32.0206 4.86857C31.0561 4.52135 30.0027 4.51 29.0309 4.83636C28.0591 5.16272 27.2261 5.80766 26.6667 6.66667C26.0717 5.8743 25.2384 5.29354 24.2891 5.00964C23.3398 4.72574 22.3244 4.75365 21.3921 5.08927C20.4598 5.4249 19.6597 6.05056 19.1092 6.87441C18.5586 7.69826 18.2867 8.6769 18.3333 9.66667C18.3333 11.6667 19.6667 13 20.8333 14.3333L26.6667 20L32.5 14.1667Z"
      />
    </svg>
  );
}

/* --------------- Megaphone with Sound Waves --------------- */
function MegaphoneIcon() {
  return (
    <svg
      className="kyg-anim-svg kyg-icon-megaphone"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Megaphone body */}
      <path
        className="kyg-mega-body"
        d="M5 17 L5 23 L11 23 L23 30 L23 10 L11 17 Z"
        fill="currentColor"
        fillOpacity="0.9"
        stroke="currentColor"
      />
      {/* Handle */}
      <path d="M9 23 L9 30 Q9 32 11 32 L13 32 Q15 32 15 30 L15 24" />
      {/* Sound waves */}
      <path className="kyg-mega-wave kyg-wave-1" d="M27 16 Q30 20 27 24" />
      <path className="kyg-mega-wave kyg-wave-2" d="M30 13 Q34.5 20 30 27" />
      <path className="kyg-mega-wave kyg-wave-3" d="M33 10 Q39 20 33 30" />
    </svg>
  );
}

/* --------------- Calendar with Flipping Dates --------------- */
function CalendarIcon() {
  return (
    <svg
      className="kyg-anim-svg kyg-icon-calendar"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Calendar body */}
      <rect x="6" y="9" width="28" height="26" rx="3" />
      {/* Header strip */}
      <line x1="6" y1="16" x2="34" y2="16" />
      {/* Top rings */}
      <line x1="13" y1="6" x2="13" y2="11" />
      <line x1="27" y1="6" x2="27" y2="11" />
      {/* Date number — multiple stacked, animated to swap */}
      <g className="kyg-cal-dates" fill="currentColor" stroke="none">
        <text x="20" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Helvetica" className="kyg-cal-d kyg-cal-d1">15</text>
        <text x="20" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Helvetica" className="kyg-cal-d kyg-cal-d2">22</text>
        <text x="20" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Helvetica" className="kyg-cal-d kyg-cal-d3">8</text>
      </g>
    </svg>
  );
}

/* --------------- Bell (original Figma paths, body+clapper swing together) --------------- */
function BellIcon() {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 3.33333,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  return (
    <svg
      className="kyg-anim-svg kyg-icon-bell"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      preserveAspectRatio="none"
      style={{ overflow: "visible", display: "block" }}
    >
      {/* Whole bell (body + clapper, exact from Figma) swings as a unit */}
      <g className="kyg-bell-body">
        <path
          {...stroke}
          d="M17.1132 35.0003C17.4058 35.507 17.8266 35.9277 18.3333 36.2203C18.84 36.5128 19.4148 36.6668 19.9999 36.6668C20.585 36.6668 21.1598 36.5128 21.6665 36.2203C22.1732 35.9277 22.594 35.507 22.8866 35.0003"
        />
        <path
          {...stroke}
          d="M5.43667 25.5433C5.21894 25.782 5.07526 26.0787 5.02309 26.3975C4.97093 26.7163 5.01253 27.0434 5.14284 27.339C5.27316 27.6346 5.48656 27.8859 5.75709 28.0625C6.02763 28.239 6.34363 28.3331 6.66667 28.3333H33.3333C33.6563 28.3334 33.9724 28.2397 34.2431 28.0635C34.5138 27.8873 34.7275 27.6362 34.8581 27.3409C34.9888 27.0455 35.0308 26.7185 34.9791 26.3996C34.9273 26.0808 34.784 25.7839 34.5667 25.545C32.35 23.26 30 20.8317 30 13.3333C30 10.6812 28.9464 8.13763 27.0711 6.26227C25.1957 4.3869 22.6522 3.33333 20 3.33333C17.3478 3.33333 14.8043 4.3869 12.9289 6.26227C11.0536 8.13763 10 10.6812 10 13.3333C10 20.8317 7.64833 23.26 5.43667 25.5433Z"
        />
      </g>
      {/* Tiny shimmer dots flanking the bell on hover */}
      <circle className="kyg-bell-dot kyg-dot-l" cx="3" cy="13" r="1.4" fill="currentColor" />
      <circle className="kyg-bell-dot kyg-dot-r" cx="37" cy="13" r="1.4" fill="currentColor" />
    </svg>
  );
}
