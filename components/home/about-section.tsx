const stats = [
  {
    value: "3+ Years",
    label: "TIMING EXPERIENCE",
  },
  {
    value: "15+ Events",
    label: "RACES TIMED IN NEPAL",
  },
];

const features = [
  "Powered by SPORTident hardware & SiTiming for trail, MTB enduro, and multi-stage races",
  "Contactless AIR+ and SI-Card checkpoint punching built for remote Himalayan terrain",
  "Instant finish-line chip download, stage splits, and live verified leaderboards",
  "End-to-end event setup and on-site timing crew across Nepal",
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="bg-white py-16 sm:py-24 lg:py-32 border-t border-primary-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left - Visual */}
          <div className="space-y-6 sm:space-y-8 animate-[fade-in-up_0.6s_ease-out_both]">
            <div className="space-y-3 sm:space-y-4">
              <div className="h-px w-20 sm:w-32 bg-gradient-to-r from-primary-500 to-primary-300" />

              <h2 className="text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl">
                Precision Chip Timing
              </h2>
              <div className="block text-xl font-normal text-primary-500 sm:text-2xl">
                Powered by SiTiming &amp; SPORTident
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <div className="text-2xl font-bold text-primary-900 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="text-xs tracking-wider text-[#4d7683] sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 sm:space-y-8 animate-[fade-in-right_0.7s_ease-out_0.15s_both]">
            <div className="space-y-4 sm:space-y-6">
              <p className="text-base leading-relaxed text-[#3b6572] sm:text-lg">
                Clockwork Trails is a Nepal-based sports timing company powered
                by SPORTident and SiTiming. Built for trail running, MTB
                enduro, orienteering, and multi-stage mountain events, our
                electronic timing stations and SI-Cards capture every stage,
                checkpoint, and finish with millisecond precision.
              </p>

              <div className="space-y-3 sm:space-y-4">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center space-x-3 sm:space-x-4"
                  >
                    <div className="h-2 w-2 bg-primary-500 shrink-0" />
                    <p className="text-sm text-[#184b59] sm:text-base">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
