import Link from "next/link";

export default function Footer() {
  return (
    <footer className="portfolio-footer px-5 py-8 sm:px-8" data-reveal>
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="portfolio-brand" aria-label="Kaden Lee, home">
          KL<span>.</span>
        </Link>
        <p className="text-sm text-dark-4">
          Full-stack developer in training · Building with intention
        </p>
        <a
          href="mailto:kaden361@gmail.com"
          className="text-sm text-dark-4 transition-colors hover:text-purple-light"
        >
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
        <p className="text-xs text-dark-4">© 2026 Kaden Lee</p>
      </div>
    </footer>
  );
}
