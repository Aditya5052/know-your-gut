"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  logoVector,
  logoGroup,
  logoGroup1,
  logoGroup2,
  iconChevron,
} from "@/lib/figmaAssets";

const NAV_LINKS = [
  { label: "Colon Cancer & Screening", href: "/colon-cancer-screening" },
  { label: "Resources", href: "/resources" },
  { label: "Diagnosis & Support" },
  { label: "About Us", href: "/about" },
  { label: "Events" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  // Close mobile menu on route change / Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav
      data-name="Navigation"
      className="sticky top-0 z-40 border-b-[0.5px] border-[#888981] bg-white"
    >
      <div className="mx-auto flex h-[73px] w-full max-w-[1497px] items-center justify-between px-6 lg:px-[132.5px]">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Know Your Gut — Home"
          className="grid grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 leading-[0]"
          onClick={() => setOpen(false)}
        >
          <div className="col-1 mt-[15.19px] h-[15.896px] w-[6.565px] relative row-1">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={logoVector} />
          </div>
          <div className="col-1 ml-[8.9px] mt-0 grid grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative row-1">
            <div className="col-1 ml-[0.16px] mt-0 h-[27.282px] w-[46.955px] relative row-1">
              <img alt="" className="absolute inset-0 block size-full max-w-none" src={logoGroup} />
            </div>
            <div className="col-1 ml-0 mt-[25.46px] h-[20.454px] w-[47.292px] relative row-1">
              <img alt="" className="absolute inset-0 block size-full max-w-none" src={logoGroup1} />
            </div>
          </div>
          <div className="col-1 ml-[59.51px] mt-[2.36px] h-[41.566px] w-[19.486px] relative row-1">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={logoGroup2} />
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                data-name="Link"
                className="relative inline-flex h-10 items-center gap-1 rounded-lg px-4 transition-colors"
              >
                <span className="font-helvetica text-base text-[#022887] whitespace-nowrap">
                  {l.label}
                </span>
                <img src={iconChevron} alt="" className="block size-4" />
              </Link>
            ) : (
              <button
                key={l.label}
                type="button"
                data-name="Link"
                className="relative inline-flex h-10 cursor-default items-center gap-1 rounded-lg px-4"
                aria-disabled="true"
              >
                <span className="font-helvetica text-base text-[#022887] whitespace-nowrap">
                  {l.label}
                </span>
                <img src={iconChevron} alt="" className="block size-4" />
              </button>
            )
          ))}
          <button
            data-name="Button"
            type="button"
            className="ml-2 inline-flex h-10 items-center rounded-lg bg-[#fec200] px-5 text-base font-bold text-[#022887]"
          >
            Register Now
          </button>
        </div>

        {/* Mobile: Register + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            data-name="Button"
            type="button"
            className="inline-flex h-10 items-center rounded-lg bg-[#fec200] px-4 text-sm font-bold text-[#022887]"
          >
            Register Now
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#022887]/15 text-[#022887]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {open ? (
                <>
                  <path d="M6 6L18 18M18 6L6 18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu drawer — always rendered, animated via CSS grid */}
      <div className={`lg:hidden border-t border-[#888981]/30 bg-white kyg-drawer ${open ? "kyg-drawer-open" : ""}`}>
        <div className="kyg-drawer-inner">
          <ul className="flex flex-col gap-1 px-6 py-6">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="kyg-drawer-link">
                {l.href ? (
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    data-name="Link"
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#022887] hover:bg-[#022887]/5"
                  >
                    <span>{l.label}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                ) : (
                  <button
                    type="button"
                    data-name="Link"
                    className="flex w-full cursor-default items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#022887]"
                    aria-disabled="true"
                  >
                    <span>{l.label}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
