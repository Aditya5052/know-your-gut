"use client";

import Link from "next/link";

type Props = {
  title: string;
  description: string;
  bullets?: string[];
};

/**
 * Mobile-first coming-soon experience styled in the same vocabulary as the
 * Figma-built pages: gradient hero, light-blue card grid, navy CTA strip.
 * Renders cleanly from 320px to 1920px+ — no fixed widths.
 */
export default function ComingSoon({ title, description, bullets }: Props) {
  return (
    <div className="bg-white" data-name="ComingSoonPage">
      {/* Hero — gradient bg, big headline, grey subhead */}
      <section
        data-name="Section"
        className="relative overflow-hidden lg:h-[347.188px]"
        style={{
          backgroundImage:
            "linear-gradient(164.321deg, rgb(224, 237, 253) 0%, rgb(226, 238, 252) 7.1429%, rgb(228, 240, 252) 14.286%, rgb(231, 241, 251) 21.429%, rgb(233, 242, 251) 28.571%, rgb(235, 243, 250) 35.714%, rgb(237, 245, 250) 42.857%, rgb(239, 246, 249) 50%, rgb(242, 247, 249) 57.143%, rgb(244, 249, 248) 64.286%, rgb(246, 250, 247) 71.429%, rgb(248, 251, 247) 78.571%, rgb(251, 252, 246) 85.714%, rgb(253, 254, 246) 92.857%, rgb(255, 255, 245) 100%)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[896px] flex-col items-center gap-6 px-6 py-16 text-center lg:px-0 lg:py-0 lg:pt-[55px]">
          <h1 className="font-bold font-helvetica text-[clamp(36px,7vw,56px)] leading-[1.1] tracking-[-1.12px] text-[#022887]">
            {title}
          </h1>
          <p className="text-lg leading-[1.625] text-[#4A4B43] sm:text-xl">
            {description}
          </p>
        </div>
      </section>

      {/* Bullet section — white section, bordered cards */}
      {bullets && bullets.length > 0 && (
        <section data-name="Section" className="bg-white py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-12">
            <div className="text-center">
              <h2 className="font-bold font-helvetica text-[clamp(28px,5vw,40px)] leading-[1.15] tracking-[-0.4px] text-[#022887]">
                What we&apos;re building
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-[1.6] text-[#4A4B43]">
                The page is in production. Here&apos;s what you can expect when it goes live.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {bullets.map((b) => (
                <div
                  key={b}
                  data-name="Container"
                  className="flex items-start gap-4 rounded-[16px] border border-[#888981] bg-white p-6 sm:gap-5 sm:p-8"
                >
                  <div
                    data-name="Container"
                    className="bg-[#e0edfd] flex shrink-0 items-center justify-center rounded-[16px] size-14 sm:size-16"
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#022887" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="font-medium font-helvetica-neue text-base text-[#022887] leading-6 sm:text-lg sm:leading-[1.4] sm:pt-2">
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navy CTA strip */}
      <section data-name="Section" className="bg-[#022887] px-6 py-16 text-center text-white lg:py-20">
        <div className="mx-auto flex w-full max-w-[896px] flex-col items-center gap-6">
          <h2 className="font-bold font-helvetica text-[clamp(28px,5vw,40px)] leading-[1.15] tracking-[-0.4px] text-white">
            Don&apos;t wait — get the first signal.
          </h2>
          <p className="max-w-xl text-lg leading-[1.6] text-white/80">
            We&apos;ll send you a single, plain-text email the day this page goes live. No marketing,
            no spam, no list-rental.
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/"
              className="inline-flex h-[54px] items-center justify-center gap-2 rounded-[10px] bg-white px-7 text-base font-bold text-[#022887]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Return home
            </Link>
            <button
              data-name="Button"
              type="button"
              className="inline-flex h-[54px] items-center justify-center rounded-[10px] bg-[#fec200] px-7 text-base font-bold text-[#022887]"
            >
              Tell me when it&apos;s live
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
