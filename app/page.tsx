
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

  const isDark = false;

  const slides = [
    // SLIDE 01 — ABOUT
    <section
      key="about"
      className="flex h-full items-center justify-center bg-[#EDEDE3] px-6 text-center"
    >
      <div className="max-w-3xl">
        <div className="relative mx-auto mb-8 h-32 w-32 sm:h-36 sm:w-36">
          <div className="absolute -inset-2 rounded-full border border-[#C8AE83]" />
          <img
            src="/images/profile.JPG"
            alt="Ahsaniyahsm profile"
            className="h-full w-full rounded-full object-cover shadow-lg"
          />
        </div>

        <p className="text-[10px] tracking-[0.35em] text-[#9A805B] sm:text-xs">
          PERSONAL BRAND & COLLABORATION PLATFORM
        </p>

        <h1 className="mt-6 font-serif text-5xl leading-tight tracking-wide sm:text-7xl">
          WOMEN IN
          <br />
          TECHNOLOGY
        </h1>

        <p className="mt-5 text-xs tracking-[0.3em]">
          BY AHSANIYAHSM
        </p>

        <div className="mx-auto my-6 h-px w-16 bg-[#C8AE83]" />

        <p className="mx-auto max-w-md text-sm leading-8 text-[#657265]">
          Building through process & consistency.
          Sharing growth, ideas, and real journey.
        </p>

        <button
          onClick={nextSlide}
          className="mt-9 bg-[#35483D] px-10 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#526A59]"
        >
          EXPLORE CAMPAIGNS ↓
        </button>
      </div>
    </section>,

    // SLIDE 02 — CAMPAIGNS
    <section
      key="campaigns"
      className="flex h-full items-center justify-center bg-[#DDE1D5] px-6 py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#9A805B]">
            CURATED WITH PURPOSE
          </p>

          <h2 className="mt-4 font-serif text-4xl text-[#35483D] sm:text-5xl">
            Featured Campaigns
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#657265]">
            Discover products and meaningful collaborations
            selected to share with our community.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {campaigns.map((campaign) => (
            <article
              key={campaign.slug}
              className="group overflow-hidden border border-[#C8AE83]/50 bg-[#405448] text-[#EDEDE3] shadow-lg transition duration-500 hover:-translate-y-1 hover:bg-[#35483D]"
            >
              <a
                href={`/campaigns/${campaign.slug}`}
                aria-label={`Explore ${campaign.title}`}
                className="relative flex h-36 items-center justify-center border-b border-[#C8AE83]/30 sm:h-40"
              >
                <span className="absolute left-5 top-5 text-[9px] tracking-[0.25em] text-[#D8C6A6]">
                  CAMPAIGN {campaign.number}
                </span>

                <span className="font-serif text-7xl text-[#C8AE83] transition duration-500 group-hover:scale-110">
                  {campaign.symbol}
                </span>

                <span className="absolute bottom-4 right-5 text-[9px] tracking-[0.2em] text-white/50">
                  WIT. EDITORIAL
                </span>
              </a>

              <div className="p-6 sm:p-8">
                <p className="text-[9px] tracking-[0.25em] text-[#D8C6A6]">
                  {campaign.category}
                </p>

                <h3 className="mt-3 font-serif text-2xl leading-snug">
                  {campaign.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-white/65">
                  {campaign.description}
                </p>

                <a
                  href={`/campaigns/${campaign.slug}`}
                  className="mt-6 inline-flex items-center gap-3 border-b border-[#C8AE83] pb-2 text-[9px] tracking-[0.2em] text-[#EDEDE3] transition hover:text-[#D8C6A6]"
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
      className="flex h-full items-center justify-center bg-[#35483D] px-6 text-center text-white"
    >
      <div className="w-full max-w-4xl border border-[#C8AE83]/50 px-7 py-14 sm:px-16 sm:py-20">
        <p className="text-[10px] tracking-[0.4em] text-[#D8C6A6]">
          OUR PHILOSOPHY
        </p>

        <div className="my-8 font-serif text-6xl text-[#C8AE83]">
          ✦
        </div>

        <h2 className="font-serif text-4xl leading-relaxed sm:text-6xl">
          Empowering Women.
          <br />
          Celebrating Ideas.
          <br />
          Creating Connections.
        </h2>

        <div className="mx-auto my-8 h-px w-16 bg-[#C8AE83]" />

        <p className="mx-auto max-w-lg text-sm leading-8 text-white/70">
          A personal space for growth, creativity,
          meaningful partnerships, and brand discovery.
        </p>

        <p className="mt-10 text-[10px] tracking-[0.3em] text-[#D8C6A6]">
          EMPOWER. COLLABORATE. GROW.
        </p>
      </div>
    </section>,

    // SLIDE 04 — CONTACT
    <section
      key="contact"
      className="flex h-full items-center justify-center bg-[#EDEDE3] px-6 text-center"
    >
      <div className="max-w-2xl">
        <p className="text-[10px] tracking-[0.4em] text-[#9A805B]">
          LET'S CREATE SOMETHING MEANINGFUL
        </p>

        <div className="my-10 font-serif text-7xl text-[#82917D]">
          ✧
        </div>

        <h2 className="font-serif text-5xl leading-tight text-[#35483D] sm:text-7xl">
          Let's
          <br />
          Collaborate.
        </h2>

        <div className="mx-auto my-8 h-px w-16 bg-[#C8AE83]" />

        <p className="mx-auto max-w-md text-sm leading-8 text-[#657265]">
          Open to meaningful partnerships, creative ideas,
          and brand collaborations.
        </p>

        <p className="mt-10 text-xs tracking-[0.3em] text-[#35483D]">
          BY AHSANIYAHSM
        </p>

        <a
          href="mailto:hello@ahsaniyahsm.com"
          className="mt-9 inline-block bg-[#35483D] px-10 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#526A59]"
        >
          GET IN TOUCH
        </a>

        <p className="mt-5 text-[10px] tracking-[0.2em] text-[#657265]">
          {String(active + 1).padStart(2, "0")} / 04
        </p>

        <p className="mt-8 text-[10px] tracking-[0.25em] text-[#82917D]">
          © 2026 AHSANIYAHSM. ALL RIGHTS RESERVED.
        </p>
      </div>
    </section>,
  ];

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#EDEDE3] text-[#35483D]">
      {/* HEADER */}
      <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 py-5">
        <button
          onClick={() => setActive(0)}
          className="font-serif text-2xl font-bold tracking-widest text-[#35483D]"
        >
          WIT.
        </button>

        <nav className="flex items-center gap-3 text-[9px] tracking-widest sm:gap-7 sm:text-[10px]">
          {[
            { label: "ABOUT", slide: 0 },
            { label: "CAMPAIGNS", slide: 1 },
            { label: "CONTACT", slide: 3 },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.slide)}
              className="text-[#35483D] transition hover:text-[#C8AE83]"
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
      <div className="absolute right-5 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-3">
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
      <footer className="absolute bottom-0 left-0 right-0 z-40 flex items-center px-6 py-5">
        <div className="w-1/3 flex justify-start">
          {active > 0 && (
            <button
              onClick={previousSlide}
              className="border border-[#C8AE83] bg-[#EDEDE3] px-7 py-3 text-[9px] tracking-[0.2em] text-[#35483D] transition hover:bg-[#DDE1D5]"
            >
              ↑ PREV
            </button>
          )}
        </div>

        <div className="ml-auto w-1/3 flex justify-end">
          {active > 0 && active < totalSlides - 1 && (
            <button
              onClick={nextSlide}
              className="border border-[#C8AE83] bg-[#EDEDE3] px-8 py-3 text-[9px] tracking-[0.2em] text-[#35483D] transition hover:bg-[#DDE1D5]"
            >
              NEXT ↓
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
