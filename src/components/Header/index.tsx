"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
];

export default function Header() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setStickyMenu(window.scrollY >= 32);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`portfolio-header fixed inset-x-0 top-0 z-50 ${
        stickyMenu ? "portfolio-header--scrolled" : ""
      }`}
      data-reveal
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="portfolio-brand"
          aria-label="Kaden Lee, home"
          onClick={() => setNavigationOpen(false)}
        >
          KL<span>.</span>
        </Link>

        <button
          type="button"
          className="portfolio-menu-toggle sm:hidden"
          aria-label={navigationOpen ? "Close menu" : "Open menu"}
          aria-expanded={navigationOpen}
          aria-controls="portfolio-navigation"
          onClick={() => setNavigationOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          id="portfolio-navigation"
          className={`portfolio-nav ${
            navigationOpen ? "portfolio-nav--open" : ""
          }`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              onClick={() => setNavigationOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="portfolio-nav__contact"
            onClick={() => setNavigationOpen(false)}
          >
            Contact <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
