import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  iconRiskAge,
  iconRiskFamily,
  iconRiskSedentary,
  iconRiskDiet,
  iconRiskSubstances,
  iconLifeFiber,
  iconLifeActive,
  iconLifeSmoking,
  iconLifeWeight,
  iconColonoscopy,
  iconStool,
  iconDoctor,
} from "@/lib/figmaAssets";

const RISK_FACTORS = [
  { icon: iconRiskAge, label: "Age above 45" },
  { icon: iconRiskFamily, label: "Family history of colon cancer" },
  { icon: iconRiskSedentary, label: "Sedentary lifestyle" },
  { icon: iconRiskDiet, label: "Diet low in fiber, high in processed foods" },
  { icon: iconRiskSubstances, label: "Smoking and alcohol use" },
];

const LIFESTYLE = [
  { icon: iconLifeFiber, label: "Eat a balanced, fiber-rich diet" },
  { icon: iconLifeActive, label: "Stay physically active" },
  { icon: iconLifeSmoking, label: "Avoid smoking and limit alcohol" },
  { icon: iconLifeWeight, label: "Maintain a healthy weight" },
];

const SCREENING_METHODS = [
  {
    icon: iconColonoscopy,
    title: "Colonoscopy",
    description:
      "A detailed examination of the colon that helps detect and remove abnormal growths.",
  },
  {
    icon: iconStool,
    title: "Stool-Based Tests",
    description: "Non-invasive tests that check for hidden blood or DNA changes.",
  },
  {
    icon: iconDoctor,
    title: "Doctor Consultation",
    description:
      "A professional evaluation based on your symptoms and risk factors.",
  },
];

const FAQS = [
  "Is colon cancer preventable?",
  "Is screening painful?",
  "Do I need screening if I feel fine?",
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

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function ColonCancerMobile() {
  return (
    <div className="bg-white" data-name="ColonCancerMobile">
      <SiteNav />

      {/* Hero */}
      <section
        className="px-5 py-14"
        style={{
          backgroundImage:
            "linear-gradient(164.321deg, rgb(224, 237, 253) 0%, rgb(228, 240, 252) 14%, rgb(235, 243, 250) 36%, rgb(244, 249, 248) 64%, rgb(253, 254, 246) 93%, rgb(255, 255, 245) 100%)",
        }}
      >
        <h1 className="font-bold font-helvetica text-[#022887] text-[36px] leading-[1.1] tracking-[-0.72px] text-center">
          Understand Colon Cancer. Act Early.
        </h1>
        <p className="mt-5 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px] text-center">
          The more you know, the easier it becomes to take control. Learn about
          risks, prevention, and the importance of timely screening.
        </p>
      </section>

      {/* What You Need to Know */}
      <section className="bg-white px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          What You Need to Know
        </h2>
        <p className="mt-5 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px] text-center">
          Colon cancer begins in the large intestine and often develops slowly
          over time. In its early stages, it may not cause noticeable
          symptoms—which is why awareness and regular screening are essential.
        </p>
        <div
          data-name="Container"
          className="kyg-awareness-callout mt-7 rounded-[12px] bg-[#fec200] px-5 py-4 text-center"
        >
          <p className="font-bold font-helvetica text-[#022887] text-[15px] leading-[22px]">
            Early detection can significantly improve treatment outcomes.
          </p>
        </div>
      </section>

      {/* Are You at Risk? */}
      <section className="bg-[#e0edfd] px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Are You at Risk?
        </h2>
        <p className="mt-3 font-normal font-helvetica text-[#888981] text-[16px] leading-[24px] text-center">
          Anyone can develop colon cancer, but some factors increase the
          likelihood.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {RISK_FACTORS.map((r) => (
            <div
              key={r.label}
              data-name="Container"
              className="bg-white rounded-[16px] border border-transparent flex items-center gap-4 px-5 py-5"
            >
              <div className="bg-[#e0edfd] flex shrink-0 items-center justify-center rounded-[16px] size-[56px]">
                <img alt="" src={r.icon} className="size-7" />
              </div>
              <p className="font-normal font-helvetica text-[#022887] text-[17px] leading-[24px]">
                {r.label}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/resources"
          data-name="Button"
          className="mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#022887] px-6 text-[15px] font-bold text-white"
        >
          Check Your Risk Level
          <ArrowIcon className="text-white" />
        </Link>
      </section>

      {/* Small Changes. Big Difference. */}
      <section className="bg-white px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Small Changes. Big Difference.
        </h2>
        <p className="mt-3 font-normal font-helvetica text-[#888981] text-[16px] leading-[24px] text-center">
          While not all cases can be prevented, healthy habits can reduce your
          risk.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {LIFESTYLE.map((l) => (
            <div
              key={l.label}
              data-name="Container"
              className="bg-white border border-[#888981] rounded-[16px] flex flex-col items-center text-center gap-3 px-3 py-5 min-h-[170px] justify-center"
            >
              <div className="bg-[#e0edfd] flex shrink-0 items-center justify-center rounded-[16px] size-[64px]">
                <img alt="" src={l.icon} className="size-8" />
              </div>
              <p className="font-medium font-helvetica-neue text-[#022887] text-[15px] leading-[20px]">
                {l.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-7 font-normal font-helvetica text-[#022887] text-[15px] leading-[22px] text-center">
          Your daily habits shape your long-term health.
        </p>
      </section>

      {/* Screening Saves Lives */}
      <section className="bg-[#e0edfd] px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Screening Saves Lives
        </h2>
        <p className="mt-3 font-normal font-helvetica text-[#888981] text-[16px] leading-[24px] text-center">
          Screening helps detect colon cancer early—even before symptoms appear.
        </p>
        <div className="mt-8 flex flex-col gap-4">
          {SCREENING_METHODS.map((m) => (
            <div
              key={m.title}
              data-name="Container"
              className="bg-white rounded-[16px] border border-transparent px-6 py-6"
            >
              <div className="bg-[#e0edfd] flex items-center justify-center rounded-[16px] size-[64px]">
                <img alt="" src={m.icon} className="size-8" />
              </div>
              <h3 className="mt-4 font-medium font-helvetica-neue text-[#022887] text-[20px] leading-[1.3]">
                {m.title}
              </h3>
              <p className="mt-2 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
                {m.description}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/colon-cancer-screening"
          data-name="Button"
          className="mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#fec200] px-6 text-[15px] font-bold text-[#022887]"
        >
          Find the Right Screening for You
          <ArrowIcon className="text-[#022887]" />
        </Link>
      </section>

      {/* Common Questions */}
      <section className="bg-white px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Common Questions
        </h2>
        <div className="mt-8 flex flex-col gap-3">
          {FAQS.map((q) => (
            <div
              key={q}
              data-name="Container"
              className="bg-white border border-[#888981] rounded-[12px] px-5 py-4 flex items-center justify-between gap-3"
            >
              <p className="font-medium font-helvetica-neue text-[#022887] text-[15px] leading-[22px]">
                {q}
              </p>
              <ChevronDown className="shrink-0 text-[#022887]" />
            </div>
          ))}
        </div>
      </section>

      {/* Ready to Take the Next Step? */}
      <section className="bg-[#022887] px-5 py-14 text-center">
        <h2 className="font-bold font-helvetica text-white text-[28px] leading-[1.15] tracking-[-0.4px]">
          Ready to Take the Next Step?
        </h2>
        <p className="mt-4 font-normal font-helvetica text-white text-[16px] leading-[26px]">
          Don&apos;t wait for symptoms. Early screening can save your life.
        </p>
        <Link
          href="/colon-cancer-screening"
          data-name="Button"
          className="mt-7 inline-flex h-[56px] w-full items-center justify-center rounded-[8px] bg-[#fec200] px-6 text-[16px] font-bold text-[#022887]"
        >
          Check Your Symptoms Now
        </Link>
      </section>
    </div>
  );
}
