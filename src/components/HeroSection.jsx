import React, { useEffect, useState } from 'react';
import { Play, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SPOTLIGHTS } from '../data/tours';

export default function HeroSection({ onPlanTrip, onOpenReel, onExploreTour }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const active = HERO_SPOTLIGHTS[spotlightIndex];

  const handlePrev = () => {
    setSpotlightIndex((prev) => (prev - 1 + HERO_SPOTLIGHTS.length) % HERO_SPOTLIGHTS.length);
  };
  const handleNext = () => {
    setSpotlightIndex((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] sm:min-h-[760px] lg:min-h-[820px] xl:min-h-[860px] overflow-hidden bg-[#005aa9] flex flex-col justify-between"
    >
      {/* Full-Bleed Background Alpine Hero Photograph */}
      <img
        src="/images/hero-himalaya.jpg"
        alt="Alpine snowboarder carving fresh powder snow above snow-capped Himalayan peaks under a deep cerulean sky"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-center scale-[1.01]"
      />

      {/* Crisp Atmospheric Overlays matching reference color gradient */}
      <div className="hero-top-vignette pointer-events-none absolute inset-x-0 top-0 h-40" />
      <div className="hero-sky-overlay pointer-events-none absolute inset-0" />
      <div className="hero-bottom-mist pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-52 lg:h-60" />

      {/* Spacer for Fixed Header */}
      <div className="h-20 shrink-0" />

      {/* Main Left Editorial Headline + CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-6 pb-8 sm:px-8 lg:px-12 lg:pt-4 lg:pb-16">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.85rem,7.2vw,5.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,40,92,0.3)]">
            <span className="block">Journeys</span>
            <span className="block pl-8 sm:pl-16 lg:pl-24">Designed</span>
            <span className="block">For You</span>
          </h1>

          <p className="mt-5 max-w-md text-sm sm:text-base font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_12px_rgba(0,40,92,0.4)]">
            Handcrafted Himachal &amp; Uttarakhand escapes — from Spiti monasteries and Solang snow passes to Rishikesh rapids &amp; sacred Kedarnath.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onPlanTrip}
              className="glass-pill-cta rounded-full px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-[15px] font-semibold text-slate-950 transition-all duration-200"
            >
              Plan Your Trip
            </button>

            <a
              href="#tours"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20"
            >
              View Packages
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Play Trigger (Left) + Architectural Icy-Blue Card (Right) */}
      <div className="relative z-10 mt-auto w-full">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-0">
          {/* Bottom-Left: Limited Escapes Reel Trigger */}
          <button
            type="button"
            onClick={onOpenReel}
            className="group inline-flex w-fit items-center gap-4 text-left lg:mb-10"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-700/75 text-white shadow-lg ring-4 ring-white/40 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-alpine-600">
              <Play className="h-4 w-4 translate-x-0.5 fill-current" />
            </span>
            <span className="leading-snug">
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800">
                Limited Escapes
              </span>
              <span className="block text-sm font-semibold text-slate-900 group-hover:text-alpine-700 transition-colors">
                Your next Escape
              </span>
              <span className="block text-sm font-medium text-slate-700">
                Starts Here
              </span>
            </span>
          </button>

          {/* Bottom-Right: Signature Icy-Blue Feature Card echoing the reference */}
          <div className="w-full max-w-[560px] bg-[#eaf4fe]/95 backdrop-blur-md shadow-[0_-10px_40px_-20px_rgba(0,52,110,0.22)] ring-1 ring-white/80 rounded-2xl lg:rounded-none lg:rounded-tl-sm lg:-mr-6 xl:-mr-12">
            <div className="grid grid-cols-1 sm:grid-cols-[1.05fr_1fr] items-stretch gap-4 p-4 sm:p-5">
              {/* Inset Crisp Himalayan Photo */}
              <div className="relative h-40 sm:h-44 overflow-hidden rounded-lg sm:rounded-none bg-alpine-100">
                <img
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105 animate-fade-in"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-950/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {active.badge}
                </span>
              </div>

              {/* Card Text & Actions */}
              <div className="flex flex-col justify-between py-0.5 pr-1">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg sm:text-[19px] font-bold tracking-tight text-slate-950">
                      {active.title}
                    </h2>
                  </div>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                    {active.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-alpine-200/70 pt-3">
                  <button
                    type="button"
                    onClick={() => onExploreTour(active.id)}
                    className="group inline-flex items-center gap-2 border-b border-slate-900 pb-0.5 text-xs sm:text-[13px] font-semibold text-slate-950 transition-colors hover:border-alpine-600 hover:text-alpine-700"
                  >
                    Explore More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  {/* Subtle Spotlight Switcher */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous featured escape"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-slate-600 hover:bg-white hover:text-alpine-700 transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      0{spotlightIndex + 1}/0{HERO_SPOTLIGHTS.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next featured escape"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-slate-600 hover:bg-white hover:text-alpine-700 transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
