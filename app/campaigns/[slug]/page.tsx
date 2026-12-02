
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";

const campaigns: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    symbol: string;
    number: string;
    brand: string;
    product: string;
  }
> = {
  "discover-something-beautiful": {
    title: "Discover Something Beautiful",
    category: "FEATURED CAMPAIGN",
    description:
      "Discover thoughtful products, beautiful details, and stories that inspire everyday living.",
    symbol: "✦",
    number: "01",
    brand: "YOUR BRAND NAME",
    product: "Your Featured Product",
  },
  "stories-behind-every-brand": {
    title: "Stories Behind Every Brand",
    category: "BRAND COLLABORATION",
    description:
      "Every brand has a story. Discover the people, ideas, and creativity behind meaningful products.",
    symbol: "✧",
    number: "02",
    brand: "YOUR BRAND NAME",
    product: "Featured Brand Collection",
  },
};

function CampaignContent() {
  const params = useParams<{ slug: string }>();
  const campaign = campaigns[params.slug];
  const [active, setActive] = useState(0);

  const totalSlides = 4;

  const nextSlide = () => {
    setActive((current) =>
      Math.min(current + 1, totalSlides - 1)
    );
  };

  const previousSlide = () => {
    setActive((current) => Math.max(current - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowRight"
      ) {
        setActive((current) =>
          Math.min(current + 1, totalSlides - 1)
        );
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "ArrowLeft"
      ) {
        setActive((current) =>
          Math.max(current - 1, 0)
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!campaign) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EDEDE3] text-[#35483D]">
        <div className="text-center">
          <h1 className="font-serif text-4xl">
            Campaign not found
          </h1>
          <a href="/" className="mt-6 inline-block underline">
            Back to homepage
          </a>
        </div>
      </main>
    );
  }

  const slides = [
    <div
      key="cover"
      className="flex h-full items-center justify-center bg-[#EDEDE3] px-7 text-center"
    >
      <div className="max-w-3xl -translate-y-10">
        <p className="text-[10px] tracking-[0.4em] text-[#9A805B] sm:text-xs">
          WOMEN IN TECHNOLOGY PRESENTS
        </p>

        <div className="my-10 font-serif text-6xl text-[#82917D] sm:text-8xl">
          {campaign.symbol}
        </div>

        <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">
          {campaign.category}
        </p>

        <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-7xl">
          {campaign.title}
        </h1>

        <div className="mx-auto my-7 h-px w-16 bg-[#C8AE83]" />

        <p className="mx-auto max-w-lg text-sm leading-8 text-[#657265]">
          {campaign.description}
        </p>

        <p className="mt-10 text-[10px] tracking-[0.3em] text-[#657265]">
          BY AHSANIYAHSM
        </p>

        <button
          onClick={nextSlide}
          className="mt-12 bg-[#35483D] px-9 py-4 text-[10px] tracking-[0.2em] text-white transition duration-300 hover:bg-[#526A59]"
        >
          EXPLORE CAMPAIGN ↓
        </button>
      </div>
    </div>,


    <div
      key="product"
      className="min-h-full overflow-y-auto bg-[#DDE1D5] px-7 pb-28 pt-24 md:flex md:h-full md:items-center md:overflow-hidden md:py-0"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-7 md:grid-cols-2 md:gap-10">
        <div className="mx-auto flex aspect-square w-full max-w-[min(58vw,28svh)] items-center justify-center bg-[#EDEDE3] md:max-w-none">
          <div className="text-center">
            <span className="font-serif text-7xl text-[#82917D] sm:text-9xl">
              {campaign.symbol}
            </span>
            <p className="mt-4 text-[9px] tracking-[0.3em] text-[#657265] sm:text-[10px]">
              PRODUCT PHOTOGRAPHY
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">
            01 / PRODUCT SHOWCASE
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-tight sm:mt-6 sm:text-5xl">
            {campaign.product}
          </h2>

          <div className="my-5 h-px w-16 bg-[#C8AE83] sm:my-7" />

          <p className="text-sm leading-7 text-[#657265]">
            A closer look at a product selected to inspire,
            connect, and bring something beautiful into
            everyday life.
          </p>

          <p className="mt-6 text-[10px] tracking-[0.2em] text-[#657265] sm:mt-8 sm:text-xs">
            FEATURED IN WIT. CAMPAIGN
          </p>
        </div>
      </div>
    </div>,

        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">
            01 / PRODUCT SHOWCASE
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
            {campaign.product}
          </h2>

          <div className="my-7 h-px w-16 bg-[#C8AE83]" />

          <p className="text-sm leading-8 text-[#657265]">
            A closer look at a product selected to inspire,
            connect, and bring something beautiful into
            everyday life.
          </p>

          <p className="mt-8 text-xs tracking-[0.2em] text-[#657265]">
            FEATURED IN WIT. CAMPAIGN
          </p>
        </div>
      </div>
    </div>,

    <div
      key="story"
      className="flex h-full items-center justify-center bg-[#EDEDE3] px-7 text-center"
    >
      <div className="max-w-2xl">
        <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">
          02 / THE BRAND STORY
        </p>

        <h2 className="mt-8 font-serif text-4xl sm:text-6xl">
          Every Brand Has a Story.
        </h2>

        <div className="mx-auto my-8 h-px w-16 bg-[#C8AE83]" />

        <h3 className="font-serif text-2xl text-[#82917D]">
          {campaign.brand}
        </h3>

        <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#657265]">
          Behind every product is an idea, a vision, and
          a story worth sharing. This space celebrates
          creativity and meaningful brand connections.
        </p>

        <div className="mt-12 grid grid-cols-3 gap-3 text-[9px] tracking-[0.15em] text-[#657265] sm:gap-8 sm:text-xs">
          <div className="border-t border-[#C8AE83] pt-4">
            CREATIVITY
          </div>
          <div className="border-t border-[#C8AE83] pt-4">
            PURPOSE
          </div>
          <div className="border-t border-[#C8AE83] pt-4">
            CONNECTION
          </div>
        </div>
      </div>
    </div>,

    <div
      key="final"
      className="flex h-full items-center justify-center bg-[#35483D] px-7 text-center text-white"
    >
      <div className="max-w-2xl">
        <p className="text-[10px] tracking-[0.4em] text-[#D8C6A6]">
          DISCOVER SOMETHING MORE
        </p>

        <div className="my-10 font-serif text-7xl text-[#C8AE83]">
          ✦
        </div>

        <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
          Beautiful Stories.
          <br />
          Meaningful Connections.
        </h2>

        <p className="mx-auto mt-7 max-w-md text-sm leading-8 text-white/65">
          Empower. Collaborate. Grow.
          Thank you for discovering this campaign with WIT.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="/#campaigns"
            className="border border-[#C8AE83] px-8 py-4 text-[10px] tracking-[0.2em] text-[#D8C6A6] transition hover:bg-[#C8AE83] hover:text-[#35483D]"
          >
            ALL CAMPAIGNS
          </a>

          <a
            href="/"
            className="bg-[#EDEDE3] px-8 py-4 text-[10px] tracking-[0.2em] text-[#35483D] transition hover:bg-white"
          >
            BACK TO HOME
          </a>
        </div>

        <p className="mt-16 text-[10px] tracking-[0.3em] text-white/40">
          © 2026 AHSANIYAHSM
        </p>
      </div>
    </div>,
  ];

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#EDEDE3] text-[#35483D]">
      <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 py-5">
        <a
          href="/"
          className={`font-serif text-2xl font-bold tracking-widest ${
            active === 3 ? "text-white" : "text-[#35483D]"
          }`}
        >
          WIT.
        </a>

        <span
          className={`text-[9px] tracking-[0.2em] sm:text-[10px] ${
            active === 3 ? "text-white/70" : "text-[#657265]"
          }`}
        >
          CAMPAIGN {campaign.number}
        </span>
      </header>

      <div
        className="absolute inset-0 transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateY(-${active * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <section
            key={index}
            className="h-[100svh] w-full"
          >
            {slide}
          </section>
        ))}
      </div>

      <div className="absolute right-5 top-[38%] z-20 flex -translate-y-1/2 flex-col items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              active === index
                ? "h-8 bg-[#C8AE83]"
                : active === 3
                  ? "bg-white/40"
                  : "bg-[#82917D]/50"
            }`}
          />
        ))}
      </div>

      <footer className="absolute bottom-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5">
        {active > 0 ? (
          <button
            onClick={previousSlide}
            className={`relative z-50 rounded-sm bg-[#EDEDE3]/80 px-4 py-3 text-[10px] tracking-[0.2em] transition hover:bg-[#C8AE83] ${
              active === 3
                ? "bg-white/10 text-white hover:bg-white/20"
                : "text-[#35483D]"
            }`}
          >
            ↑ PREV
          </button>
        ) : (
          <span />
        )}

        <span
          className={`absolute left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] ${
            active === 3 ? "text-white/70" : "text-[#657265]"
          }`}
        >
          {String(active + 1).padStart(2, "0")} / 04
        </span>

        <span className="w-16" />
      </footer>
    </main>
  );
}

export default function CampaignPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#EDEDE3] text-[#35483D]">
          Loading campaign...
        </main>
      }
    >
      <CampaignContent />
    </Suspense>
  );
}
