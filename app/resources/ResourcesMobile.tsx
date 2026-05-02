import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  iconInfographics,
  iconVideos,
  iconGuides,
  iconResource1,
  iconResource2,
  iconResource3,
  iconResource4,
  iconResource5,
  iconResource6,
  iconResource7,
} from "@/lib/figmaAssets";

const CATEGORIES = [
  {
    icon: iconInfographics,
    title: "Infographics",
    description: "Visual guides to symptoms, risks, and prevention.",
  },
  {
    icon: iconVideos,
    title: "Videos & Explainers",
    description: "Short, easy-to-understand content on colon health.",
  },
  {
    icon: iconGuides,
    title: "Guides & Articles",
    description: "In-depth yet accessible reading materials.",
  },
];

const FILTERS = ["All", "Symptoms", "Screening", "Prevention", "Lifestyle"];

const DOWNLOADS = [
  { icon: iconResource1, title: "Awareness posters", type: "PDF", size: "2.4 MB" },
  { icon: iconResource2, title: "Symptom checklists", type: "PDF", size: "1.2 MB" },
  { icon: iconResource3, title: "Screening guides", type: "PDF", size: "3.1 MB" },
  { icon: iconResource4, title: "Educational presentation", type: "PPTX", size: "12.5 MB" },
  { icon: iconResource5, title: "Lifestyle tips booklet", type: "PDF", size: "2.8 MB" },
  { icon: iconResource6, title: "Risk assessment chart", type: "PDF", size: "0.9 MB" },
];

const TOOLKIT_ITEMS = [
  "Facilitator guides for community sessions",
  "Presentation templates",
  "Social media graphics",
  "Email templates for outreach",
  "Event planning checklist",
  "Sample awareness campaign materials",
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.5 9 9" />
    </svg>
  );
}

export default function ResourcesMobile() {
  return (
    <div className="bg-white" data-name="ResourcesMobile">
      <SiteNav />

      {/* Hero */}
      <section
        className="px-5 py-14"
        style={{
          backgroundImage:
            "linear-gradient(165.481deg, rgb(224, 237, 253) 0%, rgb(228, 240, 252) 14%, rgb(235, 243, 250) 36%, rgb(244, 249, 248) 64%, rgb(253, 254, 246) 93%, rgb(255, 255, 245) 100%)",
        }}
      >
        <h1 className="font-bold font-helvetica text-[#022887] text-[36px] leading-[1.1] tracking-[-0.72px] text-center">
          Resources That Help You Take Action
        </h1>
        <p className="mt-5 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px] text-center">
          Simple, clear, and reliable information—designed to help you understand
          and act with confidence.
        </p>
      </section>

      {/* Start Here */}
      <section className="bg-white px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Start Here
        </h2>
        <div className="mt-8 flex flex-col gap-4">
          {CATEGORIES.map((c) => (
            <div
              key={c.title}
              data-name="Container"
              className="bg-white border border-[#888981] rounded-[16px] flex flex-col items-center text-center px-6 py-7 gap-3"
            >
              <div className="bg-[#e0edfd] flex items-center justify-center rounded-[16px] size-[64px]">
                <img alt="" src={c.icon} className="size-8" />
              </div>
              <h3 className="mt-1 font-bold font-helvetica text-[#022887] text-[20px] leading-[1.3]">
                {c.title}
              </h3>
              <p className="font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
                {c.description}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/resources"
          data-name="Button"
          className="mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#022887] px-6 text-[15px] font-bold text-white"
        >
          Explore All Resources
          <ArrowIcon className="text-white" />
        </Link>
      </section>

      {/* Find What You Need (filter strip) */}
      <section className="bg-[#e0edfd] px-5 py-6">
        <p className="font-medium font-helvetica-neue text-[#022887] text-[15px]">
          Find What You Need
        </p>
        <div className="kyg-no-scrollbar mt-3 -mx-5 overflow-x-auto">
          <div className="flex w-max gap-2 px-5">
            {FILTERS.map((f, i) => (
              <button
                key={f}
                type="button"
                data-name="Tab"
                className={`h-10 rounded-full px-5 text-[14px] whitespace-nowrap ${
                  i === 0
                    ? "bg-[#fec200] font-medium text-[#022887] shadow-sm"
                    : "bg-white text-[#888981]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Take It With You */}
      <section className="bg-white px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px]">
          Take It With You
        </h2>
        <p className="mt-3 font-normal font-helvetica text-[#888981] text-[16px] leading-[24px]">
          Download and share resources to spread awareness in your community.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          {DOWNLOADS.map((d) => (
            <div
              key={d.title}
              data-name="Container"
              className="bg-white border border-[#888981] rounded-[12px] flex items-center gap-4 px-5 py-4"
            >
              <div className="bg-[#e0edfd] flex shrink-0 items-center justify-center rounded-[12px] size-[48px]">
                <img alt="" src={d.icon} className="size-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium font-helvetica-neue text-[#022887] text-[16px] leading-[22px]">
                  {d.title}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[13px] text-[#888981]">
                  <span className="rounded-full bg-[#f5f5f0] px-2 py-0.5">{d.type}</span>
                  <span>{d.size}</span>
                </div>
              </div>
              <DownloadIcon className="shrink-0 text-[#022887]" />
            </div>
          ))}
        </div>
        <button
          type="button"
          data-name="Button"
          className="kyg-events-cta mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#fec200] px-6 text-[15px] font-bold text-[#022887]"
        >
          Download All
          <DownloadIcon className="text-[#022887]" />
        </button>
      </section>

      {/* Spread Awareness Further */}
      <section className="bg-[#022887] px-5 py-14">
        <h2 className="font-bold font-helvetica text-white text-[28px] leading-[1.15] tracking-[-0.4px]">
          Spread Awareness Further
        </h2>
        <p className="mt-4 font-normal font-helvetica text-white text-[16px] leading-[26px]">
          If you&apos;re an educator, organizer, or volunteer, use these
          materials to host sessions and start conversations.
        </p>
        <Link
          href="/resources"
          data-name="Button"
          className="mt-6 inline-flex h-[52px] w-full items-center justify-center rounded-[8px] bg-[#fec200] px-6 text-[15px] font-bold text-[#022887]"
        >
          Access Toolkit
        </Link>

        <div className="mt-8 rounded-[16px] border border-white/20 bg-white/10 p-6">
          <h3 className="font-medium font-helvetica-neue text-white text-[20px] leading-[1.3]">
            Toolkit Includes:
          </h3>
          <ul className="mt-5 flex flex-col gap-3">
            {TOOLKIT_ITEMS.map((t) => (
              <li
                key={t}
                className="flex items-start gap-3 font-normal font-helvetica text-white text-[15px] leading-[22px]"
              >
                <StarIcon className="mt-0.5 shrink-0 text-[#fec200]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stay Updated */}
      <section className="bg-[#e0edfd] px-5 py-12 text-center">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px]">
          Stay Updated
        </h2>
        <p className="mt-4 font-normal font-helvetica text-[#888981] text-[16px] leading-[24px]">
          Get new resources, guides, and awareness updates delivered to your
          inbox.
        </p>
        <form action="#" className="mt-6 flex flex-col gap-3">
          <div
            data-name="Email Input"
            className="flex h-[48px] items-center rounded-[8px] bg-white px-4"
          >
            <input
              aria-label="Newsletter email"
              type="email"
              placeholder="Enter your email"
              className="kyg-newsletter-email w-full bg-transparent font-normal font-helvetica text-[#11120D] text-[15px] outline-none placeholder:text-[#888981]"
            />
          </div>
          <button
            type="submit"
            data-name="Button"
            className="inline-flex h-[48px] items-center justify-center rounded-[8px] bg-[#022887] px-6 text-[15px] font-bold text-white"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
