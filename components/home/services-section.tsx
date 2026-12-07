interface TimingService {
  id: string;
  title: string;
  description: string;
}

const services: TimingService[] = [
  {
    id: "sportident-sitiming",
    title: "SPORTident & SiTiming Chip Timing",
    description:
      "Millisecond-accurate electronic timing using SI-Cards, contactless AIR+ stations, and SiTiming software for trail runs, marathons, and cycling events.",
  },
  {
    id: "mtb-enduro-stages",
    title: "MTB Enduro & Multi-Stage Races",
    description:
      "Dedicated stage timing for gravity enduro, lapped enduro, and multi-day races with automatic stage totals and category standings.",
  },
  {
    id: "checkpoint-splits",
    title: "Remote Checkpoint & Split Tracking",
    description:
      "Weatherproof, battery-powered SPORTident stations deployed at high-altitude passes and trail junctions to record verified intermediate splits.",
  },
  {
    id: "live-results",
    title: "Instant Downloads & Live Leaderboards",
    description:
      "Immediate finish-line SI-Card downloads, printed split receipts, missed-control checks, and real-time online results via SiTiming.",
  },
  {
    id: "entry-category-setup",
    title: "Participant Sync & Category Setup",
    description:
      "Pre-race registration import, SI-Card pairing, age/gender divisions, team relays, and custom scoring configurations ready before start gun.",
  },
  {
    id: "onsite-crew-nepal",
    title: "On-Site Timing Crew Across Nepal",
    description:
      "Experienced Clockwork Trails technicians managing equipment transport, course station setup, and race-day timing support nationwide.",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="overflow-x-hidden bg-white border-t border-primary-100"
    >
      <div className="mx-auto max-w-7xl min-w-0 px-4 py-12 sm:px-10 sm:py-16 md:py-24">
        <div className="space-y-2 sm:space-y-3">
          <span className="block text-xs font-medium tracking-[0.15em] uppercase text-primary-500 sm:tracking-[0.2em]">
            Our Services
          </span>
          <h2 className="text-2xl font-bold leading-[1.1] break-words text-primary-900 sm:text-3xl md:text-4xl lg:text-5xl">
            Timing Solutions Built for Nepal&apos;s Trails
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 md:mt-12">
          {services.map((service) => (
            <li
              key={service.id}
              className="group border-t border-primary-200 pt-6 transition-colors hover:border-primary-500"
            >
              <h3 className="text-lg font-semibold text-primary-900 group-hover:text-primary-600 transition-colors">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3b6572] sm:text-base">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
