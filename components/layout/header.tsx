"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clockworkLogo from "@/images/Clockwork_Trails.png";

interface ServiceItem {
  id: string;
  slug: string;
  title: string;
}

const services: ServiceItem[] = [];

const NavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors hover:text-primary-700 ${
        isActive ? "text-primary-500 font-semibold" : "text-[#3b6572]"
      }`}
    >
      {children}
    </Link>
  );
};

const StaticNavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link
    href={href}
    className="text-sm font-medium transition-colors hover:text-primary-700 text-[#3b6572]"
  >
    {children}
  </Link>
);

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
      }
    };

    if (isServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isServicesOpen]);

  return (
    <header className="absolute md:fixed inset-x-0 top-2 sm:top-4 z-50 flex justify-between items-center px-3 sm:px-4 transition-all duration-300">
      {/* Desktop Header */}
      <div className="hidden lg:flex container mx-auto w-full bg-white/95 backdrop-blur-md rounded-full shadow-xs border border-primary-100 px-4 md:px-8 h-16 xl:h-20 items-center justify-between relative">
        {/* Logo - Left aligned */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer z-20">
          <Image
            src={clockworkLogo}
            alt="Clockwork Trails Logo"
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav - Centered */}
        <nav className="hidden lg:flex items-center gap-8">
          <div className="relative group flex items-center gap-1 cursor-pointer h-full py-6">
            <Suspense fallback={<StaticNavLink href="/">Home</StaticNavLink>}>
              <NavLink href="/">Home</NavLink>
            </Suspense>
          </div>

          <Suspense fallback={<StaticNavLink href="/results">Results</StaticNavLink>}>
            <NavLink href="/results">Results</NavLink>
          </Suspense>

          <Suspense fallback={<StaticNavLink href="/about-us">About us</StaticNavLink>}>
            <NavLink href="/about-us">About us</NavLink>
          </Suspense>
        </nav>

        {/* Contact Button - Right aligned */}
        <div className="hidden lg:block z-20">
          <Link
            href="/contact"
            className="pl-6 pr-2 py-1.5 rounded-full bg-white border border-primary-200 text-primary-900 hover:border-primary-400 hover:shadow-md transition-all flex items-center gap-3 group"
          >
            <span className="font-semibold text-sm">Contact Us</span>
            <div className="w-9 h-9 rounded-full bg-primary-500 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <ArrowUpRightIcon size={16} strokeWidth={2.5} />
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 cursor-pointer lg:hidden"
      >
        <Image
          src={clockworkLogo}
          alt="Clockwork Trails Logo"
          className="h-14 w-auto"
          priority
        />
      </Link>

      {/* Mobile Menu Toggle - only hamburger on mobile */}
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="lg:hidden ml-auto p-1.5 sm:p-2 rounded-full bg-white/90 shadow-xs border border-primary-100 text-primary-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* Mobile Nav - Fullscreen overlay on mobile */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-[#f6fbfc] border-b border-primary-100 px-4 pt-16 sm:pt-20 pb-5 sm:pb-6 flex flex-col gap-3 sm:gap-4 shadow-xl overflow-y-auto z-40">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute top-4 right-4 p-1.5 sm:p-2 rounded-full bg-white/90 shadow-xs border border-primary-100 text-primary-800"
            onClick={() => setIsOpen(false)}
          >
            <CloseIcon />
          </button>
          <Link
            href="/"
            className="text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 border-b border-primary-100 flex justify-between items-center"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/results"
            className="text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 border-b border-primary-100"
            onClick={() => setIsOpen(false)}
          >
            Results
          </Link>
          <Link
            href="/about-us"
            className="text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 border-b border-primary-100"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          {/* Mobile Services with Dropdown */}
          <div className="border-b border-primary-100">
            <button
              type="button"
              className="w-full text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 flex items-center justify-between"
              onClick={() => setIsServicesOpen(!isServicesOpen)}
            >
              Services
              <ChevronDownIcon
                size={20}
                className={`transition-transform duration-300 ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {services.length > 0 && (
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isServicesOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pl-4 pb-2 space-y-1">
                    {services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="block py-2 text-sm text-gray-600 hover:text-primary-700 transition-colors duration-200"
                        onClick={() => {
                          setIsServicesOpen(false);
                          setIsOpen(false);
                        }}
                      >
                        {service.title}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className="block py-2 text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors duration-200"
                      onClick={() => {
                        setIsServicesOpen(false);
                        setIsOpen(false);
                      }}
                    >
                      View All Services
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link
            href="/blog"
            className="text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 border-b border-primary-100"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/pricing"
            className="text-base sm:text-lg font-medium text-primary-900 py-2.5 sm:py-3 border-b border-primary-100"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </Link>
          <div className="mt-4">
            <Link
              href="/contact"
              className="w-full text-center py-3 sm:py-4 rounded-full bg-primary-500 text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2"
              onClick={() => setIsOpen(false)}
            >
              Contact Us <ArrowUpRightIcon size={20} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ChevronDownIcon = ({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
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

const ArrowUpRightIcon = ({
  size = 16,
  strokeWidth = 2,
}: {
  size?: number;
  strokeWidth?: number;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export default Header;
