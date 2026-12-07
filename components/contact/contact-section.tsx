import Image from "next/image";

interface ContactCardItem {
  id: string;
  title: string;
  value: string;
  href?: string;
  icon: "mail" | "phone" | "map-pin" | "clock";
}

const contactItems: ContactCardItem[] = [
  {
    id: "email",
    title: "Email",
    value: "info@clockworktrails.com",
    href: "mailto:info@clockworktrails.com",
    icon: "mail",
  },
  {
    id: "phone",
    title: "Phone",
    value: "+977 980-000-0000",
    href: "tel:+9779800000000",
    icon: "phone",
  },
  {
    id: "office",
    title: "Office",
    value: "Kathmandu, Nepal",
    icon: "map-pin",
  },
  {
    id: "hours",
    title: "Working Hours",
    value: "Sun – Fri: 9:00 AM – 6:00 PM",
    icon: "clock",
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="bg-background overflow-x-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="relative mx-auto mb-10 w-fit text-center sm:mb-14 md:mb-16">
          <h1 className="text-2xl font-semibold md:text-3xl lg:text-4xl tracking-tight text-primary-900">
            Contact Us
          </h1>
          <div className="mx-auto mt-2 h-0.5 w-full max-w-[80px] rounded-full bg-primary-500 transition-all" />
        </div>

        {/* Content Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left Column: Image */}
          <div className="relative w-full overflow-hidden rounded-2xl border border-primary-200 bg-primary-50 shadow-xs">
            <Image
              src="/images/about/sitiming-crew.jpg"
              alt="Clockwork Trails timing crew testing SPORTident checkpoint stations in Nepal"
              width={700}
              height={550}
              className="size-full max-lg:max-h-72 sm:max-lg:max-h-96 object-cover"
              priority
            />
          </div>

          {/* Right Column: Information & Cards */}
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl text-primary-900">
              Happy to help you time your race!
            </h2>

            <p className="mt-4 text-base font-medium leading-relaxed text-[#3b6572] sm:text-lg">
              Planning a trail run, MTB enduro, orienteering event, or
              multi-stage mountain race in Nepal? Reach out to our SPORTident
              &amp; SiTiming crew for chip rentals, checkpoint setup, and live
              race-day results.
            </p>

            {/* Contact Info Grid */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {contactItems.map((item) => (
                <ContactInfoCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoCard = ({ item }: { item: ContactCardItem }) => {
  const content = (
    <div className="flex items-start gap-4 rounded-xl border border-primary-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-primary-400">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
        <CardIcon type={item.icon} />
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-primary-900">{item.title}</h3>
        <p className="mt-1 text-sm text-[#3b6572] break-words">{item.value}</p>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <a href={item.href} className="block">
        {content}
      </a>
    );
  }

  return content;
};

const CardIcon = ({ type }: { type: ContactCardItem["icon"] }) => {
  switch (type) {
    case "mail":
      return (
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
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "phone":
      return (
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
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "map-pin":
      return (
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
          aria-hidden="true"
        >
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "clock":
      return (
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
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
};

export default ContactSection;
