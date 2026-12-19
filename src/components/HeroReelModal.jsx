import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { REEL_SLIDES } from '../data/tours';

export default function HeroReelModal({ isOpen, onClose, onExploreTour }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setIndex(0);
    document.body.style.overflow = 'hidden';
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 4500);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const slide = REEL_SLIDES[index];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#041a33]/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-slate-950 shadow-2xl ring-1 ring-white/15 animate-scale-in">
        {/* Progress Bars */}
        <div className="absolute inset-x-4 top-4 z-20 flex gap-1.5">
          {REEL_SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View ${s.title}`}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <span
                className={`block h-full bg-white transition-all duration-500 ${
                  i <= index ? 'w-full' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reel"
          className="absolute right-4 top-8 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/50 text-white backdrop-blur-md hover:bg-slate-950/80"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Visual Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />

          {/* Prev / Next Arrows */}
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + REEL_SLIDES.length) % REEL_SLIDES.length)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/35"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % REEL_SLIDES.length)}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/35"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Bottom Caption & CTA */}
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-alpine-200">
                Himvaya Season Highlights · 0{index + 1} / 0{REEL_SLIDES.length}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                {slide.title}
              </h3>
              <p className="mt-1 text-sm text-white/85">{slide.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreTour(slide.tourId);
              }}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg hover:bg-alpine-50"
            >
              View Package
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
