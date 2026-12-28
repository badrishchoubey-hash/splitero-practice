"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import Image from "next/image";
import MegaMenu from "@/components/layout/MegaMenu";

type NavigationLink = {
  name: string;
  href: string;
};

type NavigationDropdown = {
  name: string;
  children: {
    name: string;
    href: string;
    description: string;
  }[];
};

type NavigationItem = NavigationLink | NavigationDropdown;

const navigation: NavigationItem[] = [
  {
    name: "Access your equity",
    children: [
      {
        name: "How it works",
        href: "/how-it-works",
        description:
          "Get cash for a share of your home's future value in 4 simple steps.",
      },
      {
        name: "Eligibility",
        href: "/eligibility",
        description: "See if Splitero is a good fit for you.",
      },
      {
        name: "Pricing",
        href: "/pricing",
        description:
          "Explore how pricing and repurchasing scenarios are calculated.",
      },
      {
        name: "FAQs",
        href: "/faqs",
        description: "Find answers to common questions.",
      },
    ],
  },
  {
    name: "Why Splitero",
    children: [
      {
        name: "Testimonials",
        href: "/how-it-works",
        description:
          "Read stories from happy homeowners who achieved their goals.",
      },
      {
        name: "Our story",
        href: "/eligibility",
        description:
          "Learn how Splitero was born to help more homeowners access their home equity.",
      },
      {
        name: "Growth of home equity",
        href: "/pricing",
        description:
          "Access your built-up home equity without strict qualifications.",
      },
    ],
  },
  {
    name: "Sell your home",
    children: [
      {
        name: "Splitero Homes",
        href: "/how-it-works",
        description:
          "Our brokerage can help maximize your home’s value when you’re ready to sell.",
      },
    ],
  },
  {
    name: "Connect",
    children: [
      {
        name: "About us",
        href: "/how-it-works",
        description:
          "We’re on a mission to help homeowners better access their home equity.",
      },
      {
        name: "Contact us",
        href: "/eligibility",
        description: "Reach out with any questions. We’re happy to help.",
      },
    ],
  },
  {
    name: "Blog",
    children: [
      {
        name: "Featured",
        href: "/how-it-works",
        description:
          "What Is a Home Equity Investment? Understanding the Basics",
      },
      {
        name: "Featured Wealth",
        href: "/eligibility",
        description: "How to Use Home Equity to Build Wealth",
      },
      {
        name: "Read all articles",
        href: "/eligibility",
        description: "Discover personal finance and homeowner tips, real estate insights, and more.",
      },
    ],
  },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="relative z-50">
      <div className="mx-auto flex h-16 max-w-10xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="theme-primary-text block shrink-0 transition hover:opacity-75"
          aria-label="Home"
        >
          <Image
            src="/images/logo.png"
            alt="Splitero Logo"
            width={120}
            height={40}
            className="h-10 w-auto mt-3"
            loading="eager"
          />
        </Link>

        <div className="flex flex-1 items-center justify-between">
          {/* Desktop Navigation */}
          <nav aria-label="Global" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">
              {navigation.map((item) => (
                <li key={item.name}>
                  {"children" in item ? (
                    <MegaMenu
                      title={item.name}
                      items={item.children}
                      isOpen={activeDropdown === item.name}
                      onOpen={() => setActiveDropdown(item.name)}
                      onToggle={() =>
                        setActiveDropdown((current) =>
                          current === item.name ? null : item.name,
                        )
                      }
                      onClose={() => setActiveDropdown(null)}
                    />
                  ) : "href" in item ? (
                    <Link
                      href={item.href}
                      className="theme-text transition-colors hover:opacity-70"
                    >
                      {item.name}
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <div className="flex gap-4">
              <Link
                href="/login"
                className="theme-primary block rounded-md px-5 py-2.5 text-sm font-medium transition"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="theme-secondary hidden rounded-md px-5 py-2.5 text-sm font-medium transition sm:block"
              >
                Register
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="theme-surface theme-surface-hover block rounded-sm border p-2.5 transition md:hidden"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="theme-surface border-t p-4 shadow-sm md:hidden"
        >
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.name}>
                {"children" in item ? (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown((current) =>
                          current === item.name ? null : item.name,
                        )
                      }
                      className="theme-text flex w-full items-center justify-between py-3"
                    >
                      {item.name}

                      <span>{activeDropdown === item.name ? "−" : "+"}</span>
                    </button>

                    {activeDropdown === item.name && (
                      <ul className="space-y-2 pl-4 pb-3">
                        {item.children.map((child) => (
                          <li key={child.name}>
                            <Link
                              href={child.href}
                              onClick={closeMobileMenu}
                              className="theme-text block py-2"
                            >
                              <span className="font-medium">{child.name}</span>
                              <p className="text-sm opacity-70">
                                {child.description}
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="theme-text block py-3"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
