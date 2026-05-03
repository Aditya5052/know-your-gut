"use client";

import Link from "next/link";

const QUICK_LINKS = [
  { label: "About the Campaign" },
  { label: "Colon Cancer & Screening", href: "/colon-cancer-screening" },
  { label: "Resources", href: "/resources" },
  { label: "Get Involved" },
];

/**
 * Site-wide footer. Mobile-first: stacks to a single column on phones, three
 * columns on desktop (Quick Links / Contact / Newsletter).
 *
 * Markup contracts preserved so existing client components keep working:
 *  - `data-name="List Item"` on each Quick Link  (FooterEnhancer routing)
 *  - `data-name="Email Input"` wraps the newsletter input  (FooterEnhancer wires it)
 *  - `data-name="Button"` on the Subscribe button         (FooterEnhancer submit)
 *  - `<p>hello@knowyourgut.org</p>` exact text            (FooterEnhancer mailto)
 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(2,40,135,0.1)] bg-white px-6 py-16 lg:px-[172.5px] lg:py-20">
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 lg:grid-cols-3 lg:gap-16">
        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold leading-[1.3] tracking-tight text-[#022887]">
            Quick Links
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {QUICK_LINKS.map((l) => (
              <li
                key={l.label}
                data-name="List Item"
                className="kyg-footer-link inline-block w-fit"
              >
                {l.href ? (
                  <Link
                    href={l.href}
                    className="text-base text-[#4A4B43] transition-colors"
                  >
                    <span className="relative inline-block">{l.label}</span>
                  </Link>
                ) : (
                  <span className="relative inline-block text-base text-[#4A4B43]">
                    {l.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold leading-[1.3] tracking-tight text-[#022887]">
            Contact
          </h3>
          <p className="mt-4 max-w-[252px] text-base leading-6 text-[#4A4B43]">
            Have questions or want to collaborate?
          </p>
          <p className="mt-3 inline-block w-fit text-base text-[#4A4B43]">
            hello@knowyourgut.org
          </p>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-bold leading-[1.3] tracking-tight text-[#022887]">
            Newsletter
          </h3>
          <p className="mt-4 text-base text-[#4A4B43]">Stay informed. Stay aware.</p>
          <form
            className="mt-4 flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <div
              data-name="Email Input"
              className="relative flex h-12 flex-1 items-center rounded-lg border-[0.5px] border-[#888981] bg-white px-4"
            >
              <p className="text-base text-[#888981]">Enter your email</p>
            </div>
            <button
              type="submit"
              data-name="Button"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#022887] px-6 text-base font-bold text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-[1280px] border-t border-[rgba(2,40,135,0.1)] pt-8 text-center">
        <p className="text-base text-[#4A4B43]">
          © Know Your Gut Campaign. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
