import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kaden Lee | Full-Stack Developer",
  description:
    "Kaden Lee is studying full-stack development and building thoughtful, useful software.",
};

const experience = [
  {
    period: "May 2024 — Present",
    role: "Talent Acquisition Specialist",
    organization: "United States Army",
    location: "St. Augustine, FL & Fort Bragg, NC",
    description:
      "Manage full-cycle recruiting for 300+ applicants, build trusted relationships, and make data-informed hiring recommendations.",
    detail:
      "Created an AI-assisted recruiting solution to improve screening efficiency, data accuracy, and administrative workflows.",
  },
  {
    period: "August 2019 — May 2024",
    role: "Operations Supervisor · Combat Medic Specialist",
    organization: "United States Army",
    location: "Fort Bragg, NC & Europe",
    description:
      "Led, coached, and trained teams of 8–15 in high-pressure environments while coordinating people, equipment, and daily operations.",
    detail:
      "Built practical training programs and maintained a 100% team certification rate.",
  },
];

const technologies = ["HTML", "CSS", "JavaScript", "SQL", "React"];

export default function Home() {
  return (
    <main className="portfolio-page">
      <section
        id="home"
        className="portfolio-hero relative flex min-h-[92svh] items-center px-5 pb-20 pt-32 sm:px-8"
      >
        <div className="portfolio-hero__glow" aria-hidden="true" />
        <div className="portfolio-hero__grid mx-auto grid w-full max-w-6xl items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="max-w-3xl">
            <p className="portfolio-eyebrow mb-7" data-reveal>
              Full-stack developer in training{" "}
              <span aria-hidden="true">/</span> 4 months into my studies
            </p>
            <h1 className="portfolio-display mb-7 text-6xl leading-[0.88] text-white sm:text-8xl lg:text-[8.5rem]">
              <span className="block" data-reveal>
                Kaden
              </span>
              <span className="portfolio-display__accent block" data-reveal>
                Lee<span className="text-purple">.</span>
              </span>
            </h1>
            <p
              className="max-w-xl text-base leading-8 text-dark-3 sm:text-lg"
              data-reveal
            >
              I build useful digital experiences with thoughtful engineering,
              an eye for detail, and a steady, people-first approach.
            </p>
            <div className="mt-9 flex flex-wrap gap-4" data-reveal>
              <Link href="#work" className="portfolio-button">
                Explore my work <span aria-hidden="true">↘</span>
              </Link>
              <Link href="#contact" className="portfolio-button portfolio-button--quiet">
                Get in touch
              </Link>
            </div>
          </div>

          <aside className="portfolio-mark hidden lg:block" data-reveal>
            <span className="portfolio-mark__index">01 / 04</span>
            <span className="portfolio-mark__monogram" aria-hidden="true">
              K<span>L</span>
            </span>
            <p className="portfolio-mark__caption">
              Building at the intersection of code, craft, and care.
            </p>
          </aside>
        </div>
        <a
          href="#about"
          className="portfolio-scroll-cue"
          aria-label="Scroll to about"
          data-reveal
        >
          <span>Scroll to discover</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="about" className="portfolio-section px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="portfolio-eyebrow mb-5" data-reveal>
              01 — The person behind the pixels
            </p>
            <h2 className="portfolio-heading max-w-sm text-4xl leading-tight text-white sm:text-5xl" data-reveal>
              Curious by nature. <span>Grounded by experience.</span>
            </h2>
          </div>
          <div className="space-y-6 text-base leading-8 text-dark-3 sm:text-lg">
            <p data-reveal>
              I’m currently studying full-stack development and am four months
              into that journey. I’m building the skills to turn ideas into
              clear, reliable web experiences, and I care about how things work
              behind the scenes just as much as how they feel to use.
            </p>
            <p data-reveal>
              My background in Army recruiting and operations shaped the way I
              build: listen closely, keep the details organized, and make
              complex workflows easier for people. I’ve also developed an
              AI-assisted recruiting solution to support faster, more accurate
              applicant screening.
            </p>
            <div className="portfolio-stat-row grid grid-cols-2 gap-6 pt-5 sm:grid-cols-3">
              <div data-reveal>
                <span className="portfolio-stat">04</span>
                <span className="portfolio-stat-label">Months studying</span>
              </div>
              <div data-reveal>
                <span className="portfolio-stat">300+</span>
                <span className="portfolio-stat-label">Applicants supported</span>
              </div>
              <div data-reveal>
                <span className="portfolio-stat">8–15</span>
                <span className="portfolio-stat-label">People led</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="portfolio-section portfolio-section--raised px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p className="portfolio-eyebrow mb-5" data-reveal>
                02 — Selected work
              </p>
              <h2 className="portfolio-heading text-4xl text-white sm:text-6xl" data-reveal>
                Thoughtful work, <span>real impact.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-dark-3" data-reveal>
              A glimpse into a workflow improvement shaped by real recruiting
              needs.
            </p>
          </div>

          <article className="portfolio-project" data-reveal>
            <div className="portfolio-project__topline">
              <span>Case study · Recruiting workflow</span>
              <span>01 / 01</span>
            </div>
            <div className="grid gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16 lg:py-16">
              <div>
                <p className="portfolio-project__label mb-4">AI-assisted tool</p>
                <h3 className="portfolio-heading text-4xl text-white sm:text-5xl">
                  A more considered way to screen applicants.
                </h3>
              </div>
              <div>
                <p className="mb-8 max-w-2xl leading-8 text-dark-3" data-reveal>
                  Developed an AI-assisted recruiting solution to help improve
                  applicant screening efficiency and data accuracy while
                  reducing administrative workload.
                </p>
                <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <div data-reveal>
                    <p className="portfolio-project__label mb-2">The focus</p>
                    <p className="leading-7 text-white">
                      Clearer screening and less repetitive admin.
                    </p>
                  </div>
                  <div data-reveal>
                    <p className="portfolio-project__label mb-2">The outcome</p>
                    <p className="leading-7 text-white">
                      A more accurate, efficient recruiting workflow.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="portfolio-project__bottomline">
              <span>People-first problem solving</span>
              <span>Thoughtful use of AI</span>
              <span>Workflow improvement</span>
            </div>
          </article>
        </div>
      </section>

      <section
        id="experience"
        className="portfolio-section px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <p className="portfolio-eyebrow mb-5" data-reveal>
            03 — Experience
          </p>
          <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
            <h2 className="portfolio-heading max-w-2xl text-4xl text-white sm:text-6xl" data-reveal>
              A career built on <span>craft and service.</span>
            </h2>
            <p className="max-w-sm leading-7 text-dark-3" data-reveal>
              Software is my craft; years of leading people and operations
              inform how I bring it to the work.
            </p>
          </div>
          <div className="portfolio-timeline">
            {experience.map((item) => (
              <article
                className="portfolio-timeline__item grid gap-5 py-8 sm:grid-cols-[0.7fr_1.3fr] sm:gap-12 sm:py-10"
                key={item.role}
                data-reveal
              >
                <div>
                  <p className="portfolio-eyebrow mb-3">{item.period}</p>
                  <p className="text-sm text-dark-4">{item.location}</p>
                </div>
                <div>
                  <p className="mb-2 text-sm text-purple">{item.organization}</p>
                  <h3 className="portfolio-heading mb-4 text-2xl text-white sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="max-w-3xl leading-7 text-dark-3">
                    {item.description}
                  </p>
                  <p className="mt-3 max-w-3xl leading-7 text-dark-3">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="portfolio-section portfolio-section--raised px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="portfolio-eyebrow mb-5" data-reveal>
              04 — Tools & approach
            </p>
            <h2 className="portfolio-heading text-4xl text-white sm:text-5xl" data-reveal>
              Make it work. <span>Make it matter.</span>
            </h2>
          </div>
          <div>
            <p className="mb-7 max-w-2xl leading-8 text-dark-3" data-reveal>
              I bring a full-stack perspective to the products I build, paired
              with the communication, accountability, and process discipline
              developed through years of team leadership.
            </p>
            <ul className="portfolio-skill-list" aria-label="Development skills">
              {technologies.map((technology, index) => (
                <li key={technology} data-reveal>
                  <span className="portfolio-skill-list__number">
                    0{index + 1}
                  </span>
                  <span>{technology}</span>
                  <span aria-hidden="true">↗</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-7 text-dark-4" data-reveal>
              Resume credentials include HTML & CSS certification, with
              JavaScript, SQL, and React certifications listed as expected or
              in progress.
            </p>
            <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
              <div data-reveal>
                <p className="portfolio-project__label mb-3">Education</p>
                <h3 className="portfolio-heading mb-2 text-2xl text-white">
                  B.S. Organizational Management
                </h3>
                <p className="text-sm leading-7 text-dark-4">
                  University of Phoenix · October 2026 · GPA 3.8
                </p>
              </div>
              <div data-reveal>
                <p className="portfolio-project__label mb-3">
                  Additional credentials
                </p>
                <p className="leading-7 text-dark-3">
                  NREMT · ACLS · BLS · Airborne Qualified
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="portfolio-contact px-5 py-28 sm:px-8 lg:py-36">
        <div className="portfolio-contact__inner mx-auto max-w-6xl">
          <p className="portfolio-eyebrow mb-6" data-reveal>
            Say hello
          </p>
          <h2 className="portfolio-heading max-w-4xl text-5xl leading-tight text-white sm:text-7xl" data-reveal>
            Let’s build something <span>worth remembering.</span>
          </h2>
          <p className="mt-6 max-w-xl leading-8 text-dark-3" data-reveal>
            Have an idea, a role, or a good problem to solve? I’d love to hear
            from you.
          </p>
          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
            <a className="portfolio-button" href="mailto:kaden361@gmail.com" data-reveal>
              Email Kaden <span aria-hidden="true">↗</span>
            </a>
            <a className="portfolio-contact__detail" href="tel:+19107104408" data-reveal>
              +1 (910) 710-4408
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
