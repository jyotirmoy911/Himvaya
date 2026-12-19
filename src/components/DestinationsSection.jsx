import React, { useState } from 'react';
import { ArrowUpRight, Mountain, CalendarDays } from 'lucide-react';
import { DESTINATIONS as FALLBACK_DESTINATIONS, formatINR } from '../data/tours';

const STATE_TABS = ['All', 'Himachal Pradesh', 'Uttarakhand'];

export default function DestinationsSection({ destinations = FALLBACK_DESTINATIONS, onSelectDestination }) {
  const [region, setRegion] = useState('All');

  const visible =
    region === 'All'
      ? destinations
      : destinations.filter((d) => d.state === region);

  return (
    <section id="discover" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-alpine-600">
              Discover Two Himalayan States
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-950 leading-[1.08]">
              Iconic Valleys, Passes &amp; Sacred Peaks
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pick a destination across Himachal Pradesh or Uttarakhand to explore curated itineraries, verified stays, and seamless pickup options from Delhi, Chandigarh &amp; Dehradun.
            </p>
          </div>

          {/* State Switcher Tabs */}
          <div className="inline-flex w-fit rounded-full bg-[#eaf4fe] p-1.5 ring-1 ring-alpine-100">
            {STATE_TABS.map((tab) => {
              const active = region === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRegion(tab)}
                  className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'bg-alpine-600 text-white shadow-sm'
                      : 'text-slate-700 hover:text-alpine-700'
                  }`}
                >
                  {tab === 'All' ? 'All (10)' : tab === 'Himachal Pradesh' ? 'Himachal (5)' : 'Uttarakhand (5)'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
            region === 'All' ? 'lg:grid-cols-4 auto-rows-[260px]' : 'lg:grid-cols-3 auto-rows-[290px]'
          }`}
        >
          {visible.map((dest, idx) => {
            const bentoClass =
              region === 'All'
                ? dest.span
                : idx === 0
                ? 'sm:col-span-2 lg:col-span-2'
                : '';

            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className={`group relative overflow-hidden rounded-2xl bg-alpine-900 text-left shadow-card transition-all duration-500 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-alpine-500 ${bentoClass} min-h-[260px]`}
              >
                <img
                  src={dest.image}
                  alt={`${dest.name} in ${dest.state}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Smooth alpine gradient overlay for crisp text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#041a33]/90 via-[#041a33]/25 to-transparent transition-opacity duration-300 group-hover:from-[#041a33]/95" />

                {/* Top Badges */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-alpine-800 shadow-sm backdrop-blur-md">
                    {dest.state === 'Himachal Pradesh' ? 'Himachal' : 'Uttarakhand'}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-alpine-700 group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-5 bottom-5 flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Mountain className="h-3.5 w-3.5" />
                      {dest.elevation}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {dest.bestSeason}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {dest.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs sm:text-[13px] text-white/85">
                    {dest.tagline}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5">
                    <span className="text-xs font-medium text-alpine-200">
                      From{' '}
                      <strong className="text-sm font-bold text-white">
                        {formatINR(dest.startingPrice)}
                      </strong>
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                      Explore Packages →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
