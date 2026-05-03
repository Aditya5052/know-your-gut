import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  imgCommunity,
  imgPeopleSmiling,
  iconCheckSymptomsA,
  iconCheckSymptomsB,
  iconScreeningA,
  iconScreeningB,
  iconScreeningC,
  iconEventA,
  iconEventB,
  iconInvolvedA,
  iconInvolvedB,
  iconInvolvedC,
  iconInvolvedD,
  iconProblem,
  iconApproach,
  iconImpact,
  iconSigns,
  iconScreeningOptions,
  iconWhenTested,
  iconBullet,
  iconStar,
  iconHeartHand,
  iconMegaphone,
  iconCalendar,
  iconBell,
} from "@/lib/figmaAssets";

type CardLink = {
  href?: string;
  title: string;
  description: string;
  Icon: React.ReactNode;
};

const QUICK_ACTIONS: CardLink[] = [
  {
    href: "/colon-cancer-screening",
    title: "Check Symptoms",
    description: "Not sure what to look for? Start here.",
    Icon: (
      <div className="relative h-12 w-12">
        <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]">
          <img alt="" className="block size-full max-w-none" src={iconCheckSymptomsA} />
        </div>
        <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]">
          <img alt="" className="block size-full max-w-none" src={iconCheckSymptomsB} />
        </div>
      </div>
    ),
  },
  {
    href: "/colon-cancer-screening",
    title: "Learn About Screening",
    description: "Understand your options and when to get tested.",
    Icon: (
      <div className="relative h-12 w-12">
        <div className="absolute inset-[8.33%_39.58%]">
          <div className="absolute inset-[-5%_-20%]">
            <img alt="" className="block size-full max-w-none" src={iconScreeningA} />
          </div>
        </div>
        <div className="absolute inset-[8.33%_35.42%_91.67%_35.42%]">
          <div className="absolute inset-[-2px_-14.29%]">
            <img alt="" className="block size-full max-w-none" src={iconScreeningB} />
          </div>
        </div>
        <div className="absolute inset-[66.67%_39.58%_33.33%_39.58%]">
          <div className="absolute inset-[-2px_-20%]">
            <img alt="" className="block size-full max-w-none" src={iconScreeningC} />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Find an Event",
    description: "Join a session near you and learn in person.",
    Icon: (
      <div className="relative h-12 w-12">
        <div className="absolute inset-[8.33%_16.67%]">
          <img alt="" className="block size-full max-w-none" src={iconEventA} />
        </div>
        <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]">
          <img alt="" className="block size-full max-w-none" src={iconEventB} />
        </div>
      </div>
    ),
  },
  {
    title: "Get Involved",
    description: "Be a part of the awareness movement.",
    Icon: (
      <div className="relative h-12 w-12">
        <div className="absolute inset-[62.5%_33.33%_12.5%_8.33%]">
          <img alt="" className="block size-full max-w-none" src={iconInvolvedA} />
        </div>
        <div className="absolute inset-[12.5%_45.83%_54.17%_20.83%]">
          <img alt="" className="block size-full max-w-none" src={iconInvolvedB} />
        </div>
        <div className="absolute inset-[63.04%_8.33%_12.5%_79.17%]">
          <img alt="" className="block size-full max-w-none" src={iconInvolvedC} />
        </div>
        <div className="absolute inset-[13.04%_20.8%_54.67%_66.67%]">
          <img alt="" className="block size-full max-w-none" src={iconInvolvedD} />
        </div>
      </div>
    ),
  },
];

const DIFFERENCE_PILLARS = [
  {
    icon: iconProblem,
    title: "The Problem",
    body: "Many people ignore early signs of colon cancer or feel uncomfortable talking about gut health. This leads to late diagnoses, when treatment becomes more difficult.",
  },
  {
    icon: iconApproach,
    title: "Our Approach",
    body: "We simplify complex information, create engaging awareness experiences, and encourage people to listen to their bodies. Through campaigns, events, and accessible resources, we make gut health easier to understand and act on.",
  },
  {
    icon: iconImpact,
    title: "The Impact",
    body: "More conversations.\nEarlier screenings.\nBetter outcomes.",
  },
];

const EDUCATED_CARDS = [
  {
    icon: iconSigns,
    title: "Signs & Symptoms",
    description: "Pay attention to changes that don't feel normal.",
    items: [
      { kind: "bullet", text: "Blood in stool" },
      { kind: "bullet", text: "Persistent abdominal pain or discomfort" },
      { kind: "bullet", text: "Unexplained weight loss" },
    ],
    cta: "View All Symptoms",
  },
  {
    icon: iconScreeningOptions,
    title: "Screening Options",
    description: "Screening helps detect issues before they become serious.",
    items: [
      { kind: "bullet", text: "Colonoscopy" },
      { kind: "bullet", text: "Stool-based tests" },
      { kind: "bullet", text: "Doctor consultations" },
    ],
    cta: "Explore Screening Methods",
  },
  {
    icon: iconWhenTested,
    title: "When to Get Tested",
    description: "Knowing when to act can make all the difference.",
    items: [
      { kind: "star", text: "Age 45+ (or earlier if at risk)" },
      { kind: "star", text: "Family history of colon cancer" },
      { kind: "star", text: "Ongoing digestive issues" },
    ],
    cta: "Check Your Risk Level",
  },
] as const;

const EXPERIENCE_BULLETS = [
  "Awareness drives in public spaces",
  "Interactive educational setups",
  "Expert-led talks and discussions",
  "Community engagement activities",
];

const CHANGE_ACTIONS = [
  { icon: iconHeartHand, label: "Volunteer With Us" },
  { icon: iconMegaphone, label: "Become an Ambassador" },
  { icon: iconCalendar, label: "Host an Event" },
  { icon: iconBell, label: "Stay Updated" },
];

const FOOTER_LINKS = [
  { label: "About the Campaign" },
  { href: "/colon-cancer-screening", label: "Colon Cancer & Screening" },
  { href: "/resources", label: "Resources" },
  { label: "Get Involved" },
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

export default function HomeMobile() {
  return (
    <div className="bg-white" data-name="HomeMobile">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[260px] w-full">
          <img
            alt=""
            src={imgPeopleSmiling}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>
        <div className="px-5 pt-6 pb-10">
          <h1 className="font-bold font-helvetica text-[#022887] text-[36px] leading-[1.1] tracking-[-0.72px]">
            Know Your Gut. It Might Save Your Life.
          </h1>
          <p className="mt-4 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px]">
            Colon cancer often begins quietly. The signs are easy to miss—but early
            action can make all the difference.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/colon-cancer-screening"
              data-name="Button"
              className="kyg-symptoms-cta inline-flex h-[56px] items-center justify-center gap-2 rounded-[8px] bg-[#022887] px-5 text-center text-[15px] font-bold text-white"
            >
              Think you are having symptoms?
              <ArrowIcon className="text-white" />
            </Link>
            <button
              type="button"
              data-name="Button"
              className="kyg-events-cta inline-flex h-[56px] items-center justify-center gap-2 rounded-[8px] bg-[#fec200] px-5 text-center text-[15px] font-bold text-[#022887]"
            >
              Explore Know Your Gut Events
              <ArrowIcon className="text-[#022887]" />
            </button>
          </div>
          <p className="mt-3 font-normal font-helvetica text-[#888981] text-[13px]">
            Takes less than 2 minutes to check.
          </p>
        </div>
      </section>

      {/* Quick action cards */}
      <section className="bg-[#e0edfd] px-5 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {QUICK_ACTIONS.map((card) => {
            const className = "bg-white rounded-[16px] border border-transparent px-6 py-7 flex flex-col items-center text-center gap-3 transition active:scale-[0.99]";
            const content = (
              <>
                {card.Icon}
                <h3 className="mt-1 font-medium font-helvetica-neue text-[#022887] text-[20px] leading-[1.3]">
                  {card.title}
                </h3>
                <p className="font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
                  {card.description}
                </p>
              </>
            );

            return card.href ? (
              <Link key={card.title} href={card.href} data-name="Container" className={className}>
                {content}
              </Link>
            ) : (
              <div key={card.title} data-name="Container" className={className}>
                {content}
              </div>
            );
          })}
        </div>
      </section>

      {/* What is Colon Cancer? */}
      <section className="px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          What is Colon Cancer?
        </h2>
        <p className="mt-5 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px] text-center">
          Colon cancer develops in the large intestine and often shows little to no
          symptoms in its early stages. That&apos;s why awareness and regular screening
          are so important. When detected early, it is one of the most treatable
          forms of cancer.
        </p>
        <div
          data-name="Container"
          className="kyg-awareness-callout mt-8 rounded-[8px] border border-[#022887] bg-[#fec200] px-5 py-4 text-center"
        >
          <p className="font-bold font-helvetica text-[#022887] text-[15px] leading-[22px]">
            Early detection isn&apos;t complicated. It starts with awareness.
          </p>
        </div>
      </section>

      {/* How We Are Making a Difference */}
      <section
        className="px-5 py-12"
        style={{
          backgroundImage:
            "linear-gradient(155.343deg, rgb(224, 237, 253) 0%, rgb(228, 240, 252) 14%, rgb(235, 243, 250) 36%, rgb(244, 249, 248) 64%, rgb(253, 254, 246) 93%, rgb(255, 255, 245) 100%)",
        }}
      >
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          How We Are Making a Difference
        </h2>
        <div className="mt-10 flex flex-col gap-10">
          {DIFFERENCE_PILLARS.map((p) => (
            <div key={p.title} className="flex flex-col items-center text-center">
              <div className="bg-[#e0edfd] flex items-center justify-center rounded-[16px] size-[72px]">
                <img alt="" src={p.icon} className="size-9" />
              </div>
              <h3 className="mt-5 font-bold font-helvetica text-[#022887] text-[22px] leading-[1.3]">
                {p.title}
              </h3>
              <p className="mt-3 font-normal font-helvetica text-[#11120d] text-[15px] leading-[24px] whitespace-pre-line">
                {p.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 font-bold font-helvetica text-[#022887] text-[16px] leading-[24px] text-center">
          Because awareness leads to action—and action saves lives.
        </p>
      </section>

      {/* Get Educated. Take Control. */}
      <section className="bg-[#e0edfd] px-5 py-12">
        <h2 className="font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Get Educated. Take Control.
        </h2>
        <p className="mt-3 font-normal font-helvetica text-[rgba(2,40,135,0.8)] text-[16px] leading-[24px] text-center">
          Understanding your body is the first step towards protecting it.
        </p>
        <div className="mt-8 flex flex-col gap-4">
          {EDUCATED_CARDS.map((card) => (
            <div
              key={card.title}
              data-name="Container"
              className="bg-white rounded-[16px] border border-transparent px-6 py-7"
            >
              <div className="bg-[#e0edfd] flex items-center justify-center rounded-[16px] size-[56px]">
                <img alt="" src={card.icon} className="size-7" />
              </div>
              <h3 className="mt-5 font-bold font-helvetica text-[#022887] text-[22px] leading-[1.3]">
                {card.title}
              </h3>
              <p className="mt-2 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
                {card.description}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {card.items.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]"
                  >
                    {item.kind === "star" ? (
                      <img alt="" src={iconStar} className="mt-1 size-4 shrink-0" />
                    ) : (
                      <img alt="" src={iconBullet} className="mt-1 h-4 w-1 shrink-0" />
                    )}
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 inline-flex items-center gap-1 font-bold font-helvetica text-[#022887] text-[15px]">
                {card.cta}
                <ArrowIcon className="text-[#022887]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience the Campaign */}
      <section className="px-5 py-12">
        <div className="overflow-hidden rounded-[16px]">
          <img
            alt=""
            src={imgCommunity}
            className="block h-[260px] w-full object-cover"
          />
        </div>
        <h2 className="mt-8 font-bold font-helvetica text-[#022887] text-[28px] leading-[1.15] tracking-[-0.4px]">
          Experience the Campaign
        </h2>
        <p className="mt-4 font-normal font-helvetica text-[#888981] text-[16px] leading-[26px]">
          Know Your Gut is more than information—it&apos;s an experience. Through
          interactive events, installations, and community sessions, we create
          spaces where people can learn, ask questions, and engage openly.
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {EXPERIENCE_BULLETS.map((b) => (
            <li
              key={b}
              className="flex items-start gap-3 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]"
            >
              <img alt="" src={iconStar} className="mt-1 size-5 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          data-name="Button"
          className="kyg-events-cta mt-7 inline-flex h-[52px] items-center justify-center gap-2 rounded-[8px] bg-[#022887] px-6 text-[15px] font-bold text-white"
        >
          See Upcoming Events
          <ArrowIcon className="text-white" />
        </button>
      </section>

      {/* Be Part of the Change */}
      <section className="bg-[#022887] px-5 py-14 text-white">
        <h2 className="font-bold font-helvetica text-white text-[28px] leading-[1.15] tracking-[-0.4px] text-center">
          Be Part of the Change
        </h2>
        <p className="mt-4 font-normal font-helvetica text-white text-[16px] leading-[26px] text-center">
          Awareness grows when people come together. Whether you want to volunteer,
          spread the message, or host an event—there&apos;s a place for you in this
          movement.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {CHANGE_ACTIONS.map((a) => (
            <button
              key={a.label}
              type="button"
              data-name="Button"
              className="bg-[#fec200] flex flex-col items-center justify-center gap-2 rounded-[12px] px-3 py-5 min-h-[120px]"
            >
              <img alt="" src={a.icon} className="size-9" />
              <span className="text-center font-medium font-helvetica-neue text-[#022887] text-[14px] leading-[20px]">
                {a.label}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-8 font-normal font-helvetica text-white text-[15px] leading-[24px] text-center">
          You don&apos;t need to be a doctor to make a difference. You just need to
          start the conversation.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-white px-5 pt-12 pb-8">
        <div>
          <h3 className="font-bold font-helvetica text-[#022887] text-[20px] leading-[1.3]">
            Quick Links
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {FOOTER_LINKS.map((l) => (
              <li
                key={l.label}
                data-name="List Item"
                className="kyg-footer-link inline-block w-fit"
              >
                {l.href ? (
                  <Link
                    href={l.href}
                    className="text-[15px] text-[#888981] transition-colors"
                  >
                    <span className="relative inline-block">{l.label}</span>
                  </Link>
                ) : (
                  <span className="relative inline-block text-[15px] text-[#888981]">
                    {l.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="font-bold font-helvetica text-[#022887] text-[20px] leading-[1.3]">
            Contact
          </h3>
          <p className="mt-4 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
            Have questions or want to collaborate?
          </p>
          <p className="mt-3 font-normal font-helvetica text-[#022887] text-[15px]">
            hello@knowyourgut.org
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-bold font-helvetica text-[#022887] text-[20px] leading-[1.3]">
            Newsletter
          </h3>
          <p className="mt-3 font-normal font-helvetica text-[#888981] text-[15px] leading-[22px]">
            Stay informed. Stay aware.
          </p>
          <form
            className="mt-4 flex flex-col gap-3"
            action="#"
          >
            <div
              data-name="Email Input"
              className="flex h-[48px] items-center rounded-[8px] border-[0.5px] border-[#888981] bg-white px-4"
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
        </div>

        <div className="mt-10 border-t border-[rgba(2,40,135,0.1)] pt-6 text-center">
          <p className="font-normal font-helvetica text-[#888981] text-[14px] leading-[22px]">
            © Know Your Gut Campaign. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
