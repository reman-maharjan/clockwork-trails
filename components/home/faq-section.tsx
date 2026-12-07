"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "sitiming-how-it-works",
    question: "How does Clockwork Trails' SPORTident & SiTiming system work?",
    answer:
      "Each participant carries an electronic SPORTident chip (SI-Card) or contactless AIR+ card. Whenever they pass or punch at a start, checkpoint, or finish station, the timestamp is stored on the chip and downloaded instantly into SiTiming at the finish line for verified stage and overall results.",
  },
  {
    id: "event-types",
    question: "What types of events do you time in Nepal?",
    answer:
      "With 3+ years in the field and 15+ events under our belt, we time trail running races, mountain and fell runs, MTB gravity and lapped enduro, orienteering, and multi-stage endurance events across Nepal.",
  },
  {
    id: "remote-terrain",
    question:
      "Does your chip timing work in remote Himalayan trails and bad weather?",
    answer:
      "Yes. SPORTident control stations are compact, weatherproof, and battery-powered, allowing reliable split and finish timing across high-altitude passes, forested singletracks, and remote valleys without needing grid power or constant internet.",
  },
  {
    id: "live-results",
    question: "How fast are race results and split times available?",
    answer:
      "Results are calculated immediately when a rider or runner downloads their SI-Card at the finish station. SiTiming verifies all required checkpoints, computes stage and split times, and pushes live standings straight away.",
  },
  {
    id: "equipment-and-crew",
    question: "Do you provide timing chips, stations, and an on-site crew?",
    answer:
      "Yes. Clockwork Trails provides SI-Cards, control stations, start/finish setups, participant category configuration in SiTiming, and a dedicated technical timing team on the ground for your event.",
  },
  {
    id: "booking-timeline",
    question: "How early should event organizers book Clockwork Trails?",
    answer:
      "We recommend contacting us at least 3 to 4 weeks ahead of race day so we can coordinate course checkpoints, prepare the required number of SI-Cards, and finalize your timing plan.",
  },
];

const FaqSection = () => {
  const [openId, setOpenId] = useState<string>(faqs[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="bg-background overflow-x-hidden py-12 sm:py-16 md:py-24 border-t border-primary-100"
    >
      <div className="container mx-auto max-w-7xl min-w-0 px-4 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column - Heading & Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="h-px w-20 bg-gradient-to-r from-primary-500 to-primary-300" />
              <h2 className="text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-[#3b6572] leading-relaxed">
                Everything race organizers and athletes need to know about our
                SPORTident and SiTiming chip timing services in Nepal.
              </p>
            </div>

            <div className="rounded-2xl border border-primary-200 bg-white p-6 shadow-xs space-y-4">
              <h3 className="text-lg font-semibold text-primary-900">
                Still have questions?
              </h3>
              <p className="text-sm text-[#3b6572] leading-relaxed">
                Planning a trail run, MTB enduro, or multi-stage race? Reach out
                to discuss checkpoints, SI-Card rentals, and live results.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium px-5 py-2.5 text-sm transition-colors shadow-xs"
              >
                Contact Us <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column - FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors duration-200 bg-white ${
                    isOpen
                      ? "border-primary-400 shadow-xs"
                      : "border-primary-200 hover:border-primary-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                  >
                    <span className="text-sm sm:text-base font-semibold text-primary-900">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? "border-primary-500 bg-primary-500 text-white rotate-180"
                          : "border-primary-200 bg-primary-50 text-primary-600"
                      }`}
                    >
                      <ChevronDownIcon className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 sm:px-6 text-sm sm:text-base text-[#3b6572] leading-relaxed border-t border-primary-50 pt-3">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const ChevronDownIcon = ({ className = "" }: { className?: string }) => (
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
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ArrowRightIcon = ({ className = "" }: { className?: string }) => (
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
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default FaqSection;
