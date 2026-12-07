import Link from "next/link";

const CtaSection = () => {
  return (
    <section className="mx-auto max-w-7xl overflow-x-hidden px-4 pb-8 sm:px-6 sm:pb-16 md:px-8 md:pb-24">
      <div className="border-primary-200 bg-white grid min-w-0 grid-cols-1 items-center gap-4 rounded-2xl border p-4 shadow-xs sm:gap-6 sm:p-8 md:grid-cols-12 md:p-16">
        <div className="min-w-0 md:col-span-8">
          <h2 className="text-lg leading-tight font-bold break-words text-primary-900 sm:text-xl md:text-2xl lg:text-3xl">
            Ready to Time Your Next Trail Event?
          </h2>
          <p className="mt-2 text-sm break-words text-[#3b6572] sm:mt-3 sm:text-base">
            Partner with Clockwork Trails for reliable SPORTident &amp; SiTiming
            chip timing, live stage splits, and dedicated race-day support
            anywhere in Nepal.
          </p>
        </div>

        <div className="w-full min-w-0 md:col-span-4 md:text-right">
          <div className="relative z-30 block w-full md:inline-block md:w-auto">
            <Link
              href="/contact"
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full bg-primary-500 hover:bg-primary-600 px-5 text-sm font-medium text-white transition-all active:scale-95 sm:h-auto sm:px-8 sm:py-3.5 sm:text-base md:w-auto md:text-lg"
            >
              <span>Book Timing Crew</span>
              <ChevronRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="ml-2 h-4 w-4 shrink-0"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default CtaSection;
