import React, { useEffect, useState } from 'react';
import {
  X,
  Star,
  Clock,
  Mountain,
  MapPin,
  Users,
  CalendarDays,
  Check,
  Minus,
  ChevronDown,
  Heart,
  ArrowRight,
} from 'lucide-react';
import { STAY_TIERS, formatINR } from '../data/tours';

export default function TourDetailModal({
  tour,
  isSaved,
  onToggleWishlist,
  onClose,
  onReserve,
}) {
  const [selectedTier, setSelectedTier] = useState('standard');
  const [openDay, setOpenDay] = useState(1);

  useEffect(() => {
    if (!tour) return;
    setSelectedTier('standard');
    setOpenDay(1);
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const tierObj = STAY_TIERS.find((t) => t.id === selectedTier) || STAY_TIERS[0];
  const adjustedPrice = Math.round(tour.price * tierObj.multiplier);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 lg:p-6">
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-white sm:h-auto sm:max-h-[92vh] sm:rounded-3xl shadow-2xl animate-scale-in">
        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Hero Banner */}
          <div className="relative h-64 sm:h-72 bg-alpine-900">
            <img
              src={tour.image}
              alt={tour.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041a33]/90 via-[#041a33]/35 to-transparent" />

            {/* Top Controls */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between">
              <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-alpine-800 shadow-sm">
                {tour.state} · {tour.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(tour.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
                    isSaved
                      ? 'bg-rose-500 text-white'
                      : 'bg-white/90 text-slate-800 hover:bg-white'
                  }`}
                >
                  <Heart className={`h-[18px] w-[18px] ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Bottom Title Overlay */}
            <div className="absolute inset-x-6 bottom-5 text-white">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white/90">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {tour.rating} ({tour.reviewsCount} reviews)
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {tour.location}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {tour.title}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Quick Trip Specs */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Clock, label: 'Duration', val: tour.duration },
                { icon: Mountain, label: 'Max Altitude', val: tour.altitude },
                { icon: CalendarDays, label: 'Best Season', val: tour.bestMonths },
                { icon: Users, label: 'Group Size', val: tour.groupSize },
              ].map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-2xl bg-[#f2f8ff] p-3.5 ring-1 ring-alpine-100"
                  >
                    <Icon className="h-4 w-4 text-alpine-600" />
                    <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {spec.label}
                    </p>
                    <p className="text-sm font-bold text-slate-950">{spec.val}</p>
                  </div>
                );
              })}
            </div>

            {/* Summary & Highlights */}
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Trip Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {tour.summary}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs sm:text-[13px] font-medium text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-alpine-600 text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Stay Tier Selector */}
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Select Stay Comfort
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {STAY_TIERS.map((tier) => {
                  const active = selectedTier === tier.id;
                  const price = Math.round(tour.price * tier.multiplier);
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`rounded-2xl p-4 text-left transition-all ring-2 ${
                        active
                          ? 'bg-[#eaf4fe] ring-alpine-600 shadow-sm'
                          : 'bg-white ring-slate-200 hover:ring-alpine-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-950">
                          {tier.label}
                        </span>
                        <span className="text-xs font-bold text-alpine-700">
                          {formatINR(price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{tier.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day-by-Day Itinerary Accordion */}
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Day-by-Day Itinerary
              </h3>
              <div className="mt-3 space-y-2.5">
                {tour.itinerary.map((step) => {
                  const isOpen = openDay === step.day;
                  return (
                    <div
                      key={step.day}
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isOpen
                          ? 'border-alpine-300 bg-[#f7fbff]'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : step.day)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              isOpen
                                ? 'bg-alpine-600 text-white'
                                : 'bg-alpine-100 text-alpine-800'
                            }`}
                          >
                            {step.day}
                          </span>
                          <span className="truncate text-sm font-bold text-slate-900">
                            {step.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180 text-alpine-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pl-14 text-sm leading-relaxed text-slate-600">
                          {step.desc}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50/70 p-5 ring-1 ring-emerald-100">
                <h4 className="text-sm font-bold text-emerald-900">
                  What&apos;s Included
                </h4>
                <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-emerald-950/85">
                  {tour.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/80">
                <h4 className="text-sm font-bold text-slate-900">
                  What&apos;s Not Included
                </h4>
                <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-slate-600">
                  {tour.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer Bar */}
        <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {tierObj.label} stay · Pickup: {tour.pickupHub}
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-slate-950">
                {formatINR(adjustedPrice)}
              </span>
              <span className="text-xs font-medium text-slate-500">per person (+5% GST)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onReserve(tour, selectedTier)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-alpine-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-alpine-700"
          >
            Reserve This Tour
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
