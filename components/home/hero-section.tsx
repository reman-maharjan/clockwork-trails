"use client";
import Link from "next/link";
import Image from "next/image";
import HeroImage from "../../images/hero.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f6fbfc]">
      {/* Background Pattern */}
      <div className="absolute inset-0 text-primary-500 opacity-[0.07] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, currentColor 50px, currentColor 51px),
                           repeating-linear-gradient(90deg, transparent, transparent 50px, currentColor 50px, currentColor 51px)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-10 pt-28 pb-16 md:pt-36 md:pb-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-[fade-in-up_0.6s_ease-out_both]">
            <div className="flex flex-wrap items-center gap-3 mb-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary-200 w-fit">
              <div className="flex items-center gap-2">
                <MicrochipIcon className="w-5 h-5 text-primary-500 shrink-0" />
                <span className="text-xs font-medium text-primary-900 whitespace-nowrap">
                  Chip Timing
                </span>
              </div>
    

            </div>

            <h1 className="text-4xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 text-primary-900">
              Precision Race{" "}
              <span className="text-primary-500">Chip Timing</span> <br />
              Across Nepal&apos;s Trails
            </h1>

            <p className="text-lg md:text-xl text-[#3b6572] mb-8 max-w-xl">
              Powered by SPORTident and SiTiming for trail runs, MTB enduros,
              and multi-stage mountain races. From start line to live split
              results — built like clockwork.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium px-7 py-3.5 transition-all text-base shadow-xs"
              >
                Contact Us <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center justify-center rounded-lg border border-primary-200 bg-white text-primary-900 hover:bg-primary-50 font-medium px-7 py-3.5 transition-all text-base"
              >
                Learn More About Us
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#184b59]">
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-primary-500 shrink-0" />
                3+ Years in Race Timing
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-primary-500 shrink-0" />
                15+ Events Organized
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-primary-500 shrink-0" />
                SPORTident &amp; SiTiming
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block animate-[fade-in-right_0.8s_ease-out_0.2s_both]">
            <Image
              src={HeroImage}
              width={1264}
              height={848}
              alt="Clockwork Trails SPORTident and SiTiming race timing in Nepal"
              className="w-full h-auto rounded-2xl shadow-lg shadow-primary-900/10"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ArrowRightIcon = ({ className = "" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const CheckCircleIcon = ({ className = "" }: { className?: string }) => (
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
    className={className}
    aria-hidden="true"
  >
    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
    <path d="m9 11 3 3L22 4" />
  </svg>
);


const MicrochipIcon = ({ className = "" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="14" height="14" x="5" y="5" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="0.75" />
    <path d="M8.5 2v3M12 2v3M15.5 2v3" />
    <path d="M8.5 19v3M12 19v3M15.5 19v3" />
    <path d="M2 8.5h3M2 12h3M2 15.5h3" />
    <path d="M19 8.5h3M19 12h3M19 15.5h3" />
  </svg>
);

export default HeroSection;
