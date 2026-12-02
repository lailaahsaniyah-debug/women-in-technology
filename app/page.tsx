
"use client";

import { useEffect, useState } from "react";

const campaigns = [
  {
    slug: "discover-something-beautiful",
    category: "FEATURED CAMPAIGN",
    title: "Discover Something Beautiful",
    description:
      "Explore products, stories, and meaningful brand collaborations.",
    symbol: "✦",
    number: "01",
  },
  {
    slug: "stories-behind-every-brand",
    category: "BRAND COLLABORATION",
    title: "Stories Behind Every Brand",
    description:
      "A space to discover brands and products worth sharing.",
    symbol: "✧",
    number: "02",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const totalSlides = 4;

  const nextSlide = () =>
    setActive((current) => Math.min(current + 1, totalSlides - 1));

  const previousSlide = () =>
    setActive((current) => Math.max(current - 1, 0));

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        setActive((current) => Math.min(current + 1, totalSlides - 1));
      }

      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        setActive((current) => Math.max(current - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const slides = [
    // SLIDE 01 — ABOUT
    <section
      key="about"
      className="flex h-full items-center justify-center overflow-y-auto bg-[#EDEDE3] px-5 pb-24 pt-24 text-center sm:px-6 sm:py-20"
    >
      <div className="my-auto w-full max-w-3xl">
        <div className="relative mx-auto mb-6 h-20 w-20 sm:mb-8 sm:h-36 sm:w-36">
          <div className="absolute -inset-2 rounded-full border border-[#C8AE83]" />
          <img
            src="/images/profile.JPG"
            alt="Ahsaniyahsm profile"
            className="h-full w-full rounded-full object-cover shadow-lg"
          />
        </div>

        <p className="text-[8px] leading-relaxed tracking-[0.22em] text-[#9A805B] sm:text-xs sm:tracking-[0.35em]">
          PERSONAL BRAND & COLLABORATION PLATFORM
        </p>

        <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-wide sm:mt-6 sm:text-7xl sm:leading-tight">
          WOMEN IN
          <br />
          TECHNOLOGY
        </h1>

        <p className="mt-4 text-[10px] tracking-[0.25em] sm:mt-5 sm:text-xs sm:tracking-[0.3em]">
          BY AHSANIYAHSM
        </p>

        <div className="mx-auto my-5 h-px w-16 bg-[#C8AE83] sm:my-6" />

        <p className="mx-auto max-w-md text-xs leading-6 text-[#657265] sm:text-sm sm:leading-8">
          Building through process & consistency.
          Sharing growth, ideas, and real journey.
        </p>

        <button
          onClick={nextSlide}
          className="mt-6 bg-[#35483D] px-7 py-3 text-[9px] tracking-[0.18em] text-white transition hover:bg-[#526A59] sm:mt-9 sm:px-10 sm:py-4 sm:text-[10px] sm:tracking-[0.2em]"
        >
          EXPLORE CAMPAIGNS ↓
        </button>
      </div>
    </section>,

    // SLIDE 02 — CAMPAIGNS
    <section
      key="campaigns"
      className="flex h-full items-start justify-center overflow-y-auto bg-[#DDE1D5] px-5 pb-24 pt-24 sm:items-center sm:px-6 sm:py-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="mb-6 text-center sm:mb-10">
          <p className="text-[9px] tracking-[0.3em] text-[#9A805B] sm:text-[10px] sm:tracking-[0.35em]">
            CURATED WITH PURPOSE
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#35483D] sm:mt-4 sm:text-5xl">
            Featured Campaigns
          </h2>

          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-[#657265] sm:mt-4 sm:text-sm sm:leading-7">
            Discover products and meaningful collaborations
            selected to share with our community.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {campaigns.map((campaign) => (
            <article
              key={campaign.slug}
              className="group overflow-hidden border border-[#C8AE83]/50 bg-[#405448] text-[#EDEDE3] shadow-lg transition duration-500 hover:-translate-y-1 hover:bg-[#35483D]"
            >
              <a
                href={`/campaigns/${campaign.slug}`}
                aria-label={`Explore ${campaign.title}`}
                className="relative flex h-24 items-center justify-center border-b border-[#C8AE83]/30 sm:h-40"
              >
                <span className="absolute left-4 top-4 text-[8px] tracking-[0.2em] text-[#D8C6A6] sm:left-5 sm:top-5 sm:text-[9px] sm:tracking-[0.25em]">
                  CAMPAIGN {campaign.number}
                </span>

                <span className="font-serif text-5xl text-[#C8AE83] transition duration-500 group-hover:scale-110 sm:text-7xl">
                  {campaign.symbol}
                </span>

                <span className="absolute bottom-3 right-4 text-[8px] tracking-[0.15em] text-white/50 sm:bottom-4 sm:right-5 sm:text-[9px] sm:tracking-[0.2em]">
                  WIT. EDITORIAL
                </span>
              </a>

              <div className="p-4 sm:p-8">
                <p className="text-[8px] tracking-[0.2em] text-[#D8C6A6] sm:text-[9px] sm:tracking-[0.25em]">
                  {campaign.category}
                </p>

                <h3 className="mt-2 font-serif text-xl leading-snug sm:mt-3 sm:text-2xl">
                  {campaign.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-white/65 sm:mt-3 sm:text-xs sm:leading-6">
                  {campaign.description}
                </p>

                <a
                  href={`/campaigns/${campaign.slug}`}
                  className="mt-4 inline-flex items-center gap-3 border-b border-[#C8AE83] pb-2 text-[8px] tracking-[0.18em] text-[#EDEDE3] transition hover:text-[#D8C6A6] sm:mt-6 sm:text-[9px] sm:tracking-[0.2em]"
                >
                  DISCOVER MORE <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>,

    // SLIDE 03 — PHILOSOPHY
    <section
      key="philosophy"
      className="flex h-full items-center justify-center overflow-y-auto bg-[#35483D] px-5 pb-24 pt-24 text-center text-white sm:px-6 sm:py-20"
    >
      <div className="my-auto w-full max-w-4xl border border-[#C8AE83]/50 px-5 py-9 sm:px-16 sm:py-20">
        <p className="text-[9px] tracking-[0.3em] text-[#D8C6A6] sm:text-[10px] sm:tracking-[0.4em]">
          OUR PHILOSOPHY
        </p>

        <div className="my-5 font-serif text-5xl text-[#C8AE83] sm:my-8 sm:text-6xl">
          ✦
        </div>

        <h2 className="font-serif text-3xl leading-relaxed sm:text-6xl">
          Empowering Women.
          <br />
          Celebrating Ideas.
          <br />
          Creating Connections.
        </h2>

        <div className="mx-auto my-6 h-px w-16 bg-[#C8AE83] sm:my-8" />

        <p className="mx-auto max-w-lg text-xs leading-7 text-white/70 sm:text-sm sm:leading-8">
          A personal space for growth, creativity,
          meaningful partnerships, and brand discovery.
        </p>

        <p className="mt-7 text-[9px] tracking-[0.25em] text-[#D8C6A6] sm:mt-10 sm:text-[10px] sm:tracking-[0.3em]">
          EMPOWER. COLLABORATE. GROW.
        </p>
      </div>
    </section>,

    // SLIDE 04 — CONTACT
    <section
      key="contact"
      className="flex h-full items-center justify-center overflow-y-auto bg-[#EDEDE3] px-5 pb-24 pt-24 text-center sm:px-6 sm:py-20"
    >
      <div className="my-auto w-full max-w-2xl">
        <p className="text-[9px] tracking-[0.3em] text-[#9A805B] sm:text-[10px] sm:tracking-[0.4em]">
          LET'S CREATE SOMETHING MEANINGFUL
        </p>

        <div className="my-6 font-serif text-6xl text-[#82917D] sm:my-10 sm:text-7xl">
          ✧
        </div>

        <h2 className="font-serif text-4xl leading-tight text-[#35483D] sm:text-7xl">
          Let's
          <br />
          Collaborate.
        </h2>

        <div className="mx-auto my-6 h-px w-16 bg-[#C8AE83] sm:my-8" />

        <p className="mx-auto max-w-md text-xs leading-7 text-[#657265] sm:text-sm sm:leading-8">
          Open to meaningful partnerships, creative ideas,
          and brand collaborations.
        </p>

        <p className="mt-7 text-[10px] tracking-[0.25em] text-[#35483D] sm:mt-10 sm:text-xs sm:tracking-[0.3em]">
          BY AHSANIYAHSM
        </p>

        <a
          href="mailto:hello@ahsaniyahsm.com"
          className="mt-6 inline-block bg-[#35483D] px-8 py-3 text-[9px] tracking-[0.18em] text-white transition hover:bg-[#526A59] sm:mt-9 sm:px-10 sm:py-4 sm:text-[10px] sm:tracking-[0.2em]"
        >
          GET IN TOUCH
        </a>

        <p className="mt-4 text-[9px] tracking-[0.2em] text-[#657265] sm:mt-5 sm:text-[10px]">
          {String(active + 1).padStart(2, "0")} / 04
        </p>

        <p className="mt-5 text-[9px] tracking-[0.2em] text-[#82917D] sm:mt-8 sm:text-[10px] sm:tracking-[0.25em]">
          © 2026 AHSANIYAHSM. ALL RIGHTS RESERVED.
        </p>
      </div>
    </section>,
  ];

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#EDEDE3] text-[#35483D]">
      {/* HEADER */}
      <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-5">
        <button
          onClick={() => setActive(0)}
          className="shrink-0 font-serif text-xl font-bold tracking-widest text-[#35483D] sm:text-2xl"
        >
          WIT.
        </button>

        <nav className="flex items-center gap-2 text-[8px] tracking-wider sm:gap-7 sm:text-[10px] sm:tracking-widest">
          {[
            { label: "ABOUT", slide: 0 },
            { label: "CAMPAIGNS", slide: 1 },
            { label: "CONTACT", slide: 3 },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.slide)}
              className="whitespace-nowrap text-[#35483D] transition hover:text-[#C8AE83]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* VERTICAL SLIDES */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateY(-${active * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="h-[100svh] w-full">
            {slide}
          </div>
        ))}
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-3 sm:right-5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2 rounded-full transition-all duration-300 ${
              active === index
                ? "h-8 bg-[#C8AE83]"
                : "h-2 bg-[#82917D]/60"
            }`}
          />
        ))}
      </div>

      {/* BOTTOM NAVIGATION */}
      <footer className="pointer-events-none absolute bottom-0 left-0 right-0 z-40 flex items-center px-4 py-3 sm:px-6 sm:py-5">
        <div className="pointer-events-auto w-1/2 flex justify-start">
          {active > 0 && (
            <button
              onClick={previousSlide}
              className="border border-[#C8AE83] bg-[#EDEDE3] px-5 py-3 text-[8px] tracking-[0.15em] text-[#35483D] transition hover:bg-[#DDE1D5] sm:px-7 sm:text-[9px] sm:tracking-[0.2em]"
            >
              ↑ PREV
            </button>
          )}
        </div>

        <div className="pointer-events-auto w-1/2 flex justify-end">
          {active > 0 && active < totalSlides - 1 && (
            <button
              onClick={nextSlide}
              className="border border-[#C8AE83] bg-[#EDEDE3] px-5 py-3 text-[8px] tracking-[0.15em] text-[#35483D] transition hover:bg-[#DDE1D5] sm:px-8 sm:text-[9px] sm:tracking-[0.2em]"
            >
              NEXT ↓
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
