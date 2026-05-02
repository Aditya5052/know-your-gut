import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(164deg, #E0EDFD 0%, #E7F2F8 35%, #F2F7F6 65%, #FFFCEC 100%)",
          }}
        />
        <div className="mx-auto flex min-h-[calc(100vh-73px)] w-full max-w-[860px] flex-col items-center justify-center px-8 text-center">
          <div className="text-[clamp(120px,18vw,220px)] font-bold leading-none tracking-[-6px] text-[#022887]">
            404
          </div>
          <h1 className="mt-2 text-[clamp(28px,3.5vw,42px)] font-bold tracking-[-0.5px] text-[#022887]">
            We couldn't find that page.
          </h1>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.55] text-[#888981]">
            The link might be old, or the page may have moved. Either way, you have plenty of good places to land.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-[54px] items-center gap-2 rounded-[10px] bg-[#022887] px-7 text-[15px] font-bold text-white"
            >
              Back to Home
            </Link>
            <Link
              href="/resources"
              className="inline-flex h-[54px] items-center gap-2 rounded-[10px] border-2 border-[#022887] bg-white px-7 text-[15px] font-bold text-[#022887]"
            >
              Browse Resources
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
