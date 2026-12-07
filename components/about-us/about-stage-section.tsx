"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import trailHeroImage from "@/images/hero.png";

// Slots on a 1312 x 640 stage, as percentages so it scales gracefully; speed = parallax amount
const SLOTS = [
  { left: 0, top: 10, w: 17, ratio: 4 / 5, speed: 50 },
  { left: 21, top: 0, w: 10, ratio: 3 / 4, speed: 90 },
  { left: 8, top: 68, w: 12, ratio: 1, speed: 30 },
  { left: 66, top: 10, w: 9, ratio: 1, speed: 85 },
  { left: 79, top: 0, w: 21, ratio: 4 / 5, speed: 45 },
  { left: 72, top: 70, w: 13, ratio: 4 / 3, speed: 70 },
] as const;

interface StagePhoto {
  id: string;
  src: string | StaticImageData;
  alt: string;
}

const STAGE_PHOTOS: StagePhoto[] = [
  {
    id: "checkpoint-punch",
    src: "/images/about/sitiming-checkpoint.jpg",
    alt: "Trail runner punching an electronic SPORTident checkpoint station with an SI-Card chip in a misty Nepali forest",
  },
  {
    id: "finish-timing",
    src: "/images/about/sitiming-finish.jpg",
    alt: "Trail runners crossing timing mats beneath a Himalayan ridge finish arch with SiTiming stations",
  },
  {
    id: "mtb-enduro-station",
    src: "/images/about/sitiming-enduro.jpg",
    alt: "Mountain bike enduro rider speeding past a trailside electronic timing control station in the Himalayas",
  },
  {
    id: "trail-hero",
    src: trailHeroImage,
    alt: "Clockwork Trails race timing and outdoor endurance event in Nepal",
  },
  {
    id: "ridge-cyclists",
    src: "/images/hero-trail.jpg",
    alt: "Cyclists riding along a sunlit forest ridge singletrack trail",
  },
  {
    id: "field-crew",
    src: "/images/about/sitiming-crew.jpg",
    alt: "Clockwork Trails timing crew testing SPORTident checkpoint stations and SiTiming laptops in Nepal",
  },
];

const AboutStageSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReduced(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el || media.matches) return;
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const raw = total > 0 ? (window.innerHeight - rect.top) / total : 0.5;
      const clamped = Math.max(0, Math.min(1, raw));
      el.style.setProperty("--scroll-p", clamped.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      media.removeEventListener("change", updateMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-[#f6fbfc] pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Desktop: scattered parallax stage */}
        <div className="relative mx-auto hidden aspect-[1312/640] w-full max-w-[1312px] md:block">
          {STAGE_PHOTOS.map((img, i) => {
            const slot = SLOTS[i];
            return (
              <div
                key={img.id}
                className="absolute overflow-hidden rounded-xl bg-primary-100 shadow-sm shadow-primary-900/10 transition-opacity duration-700"
                style={{
                  left: `${slot.left}%`,
                  top: `${slot.top}%`,
                  width: `${slot.w}%`,
                  aspectRatio: slot.ratio,
                  transform: prefersReduced
                    ? "translate3d(0, 0, 0)"
                    : `translate3d(0, calc(var(--scroll-p, 0.5) * -2 * ${slot.speed}px + ${slot.speed}px), 0)`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                  width={600}
                  height={800}
                  priority={i < 2}
                />
              </div>
            );
          })}

          {/* Centered copy */}
          <div className="pointer-events-auto absolute left-1/2 top-1/2 z-20 w-[44%] max-w-[480px] -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="flex flex-col items-center animate-[fade-in-up_0.8s_ease-out_both]">
              <h1 className="text-center text-3xl font-normal leading-[1.1] tracking-tight text-primary-900 sm:text-4xl md:text-5xl lg:text-[clamp(36px,3.8vw,56px)]">
                Timing Every Trail Like Clockwork
              </h1>

              <p className="mx-auto mt-5 max-w-[42ch] text-center text-sm leading-relaxed text-[#3b6572] sm:text-base md:text-[16px]">
                Based in Nepal, Clockwork Trails pairs SPORTident hardware with
                SiTiming software to deliver millisecond-accurate results for
                trail runs, MTB enduros, and Himalayan expeditions.
              </p>

              <div className="relative z-30 mt-7 flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-primary-200 bg-white px-5 py-2.5 h-10 text-sm font-medium text-primary-600 transition-all duration-200 shadow-xs hover:bg-primary-50 hover:border-primary-300"
                >
                  <span>Book Timing for Your Race</span>
                  <ChevronRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: centered copy stacked above a horizontal photo strip */}
        <div className="block md:hidden">
          <div className="text-center animate-[fade-in-up_0.7s_ease-out_both]">
            <h1 className="text-center text-3xl font-normal leading-[1.15] tracking-tight text-primary-900 sm:text-4xl">
              Timing Every Trail Like Clockwork
            </h1>

            <p className="mx-auto mt-4 max-w-[42ch] text-center text-sm leading-relaxed text-[#3b6572] sm:text-base">
              Based in Nepal, Clockwork Trails pairs SPORTident hardware with
              SiTiming software to deliver millisecond-accurate results for
              trail runs, MTB enduros, and Himalayan expeditions.
            </p>

            <div className="relative z-30 mt-6 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex h-auto items-center justify-center gap-1.5 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-medium text-primary-600 transition-all duration-200 shadow-xs hover:bg-primary-50 hover:border-primary-300"
              >
                <span>Book Timing for Your Race</span>
                <ChevronRightIcon />
              </Link>
            </div>
          </div>

          {/* Smooth touch-scrollable photo strip */}
          <div className="-mx-4 sm:-mx-6 mt-10 flex gap-3.5 overflow-x-auto px-4 sm:px-6 pb-4 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {STAGE_PHOTOS.map((img) => (
              <div
                key={img.id}
                className="aspect-4/5 w-[46vw] sm:w-[38vw] shrink-0 overflow-hidden rounded-xl bg-primary-100 shadow-xs"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                  width={450}
                  height={560}
                />
              </div>
            ))}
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
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default AboutStageSection;
