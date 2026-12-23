"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollRevealProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const root = document.documentElement;

    root.classList.add("scroll-reveal-ready");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return () => root.classList.remove("scroll-reveal-ready");
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -64px 0px", threshold: 0.12 },
    );

    revealElements.forEach((element) => {
      element.classList.remove("is-visible");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      root.classList.remove("scroll-reveal-ready");
    };
  }, [pathname]);

  return children;
}
