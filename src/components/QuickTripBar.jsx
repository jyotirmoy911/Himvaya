import React from 'react';
import { MapPin, Compass, Search, Calendar } from 'lucide-react';
import { CATEGORIES } from '../data/tours';

export default function QuickTripBar({
  filters,
  onChangeFilter,
  onSearchJump,
}) {
  return (
    <section className="relative z-20 bg-[#f2f8ff] pt-6 pb-10 sm:pt-8 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl bg-white p-3 sm:p-4 shadow-[0_20px_50px_-24px_rgba(0,64,128,0.22)] ring-1 ring-alpine-100">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.9fr_auto] lg:items-center">
            {/* Search Input */}
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 focus-within:ring-2 focus-within:ring-alpine-500/30 transition-all">
              <Search className="h-[18px] w-[18px] shrink-0 text-alpine-600" />
              <div className="w-full min-w-0">
                <label htmlFor="quick-search" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Where to?
                </label>
                <input
                  id="quick-search"
                  type="text"
                  value={filters.query}
                  onChange={(e) => onChangeFilter('query', e.target.value)}
                  placeholder="Manali, Spiti, Kedarnath..."
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* State Selector */}
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
              <MapPin className="h-[18px] w-[18px] shrink-0 text-alpine-600" />
              <div className="w-full min-w-0">
                <label htmlFor="quick-state" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Region
                </label>
                <select
                  id="quick-state"
                  value={filters.state}
                  onChange={(e) => onChangeFilter('state', e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="All">Himachal &amp; Uttarakhand</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                </select>
              </div>
            </div>

            {/* Travel Style */}
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
              <Compass className="h-[18px] w-[18px] shrink-0 text-alpine-600" />
              <div className="w-full min-w-0">
                <label htmlFor="quick-category" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Trip Style
                </label>
                <select
                  id="quick-category"
                  value={filters.category}
                  onChange={(e) => onChangeFilter('category', e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'Any Experience' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
              <Calendar className="h-[18px] w-[18px] shrink-0 text-alpine-600" />
              <div className="w-full min-w-0">
                <label htmlFor="quick-duration" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Duration
                </label>
                <select
                  id="quick-duration"
                  value={filters.duration}
                  onChange={(e) => onChangeFilter('duration', e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="all">Any Length</option>
                  <option value="short">3 – 4 Days</option>
                  <option value="medium">5 – 6 Days</option>
                  <option value="long">7+ Days</option>
                </select>
              </div>
            </div>

            {/* Submit Search Button */}
            <button
              type="button"
              onClick={onSearchJump}
              className="w-full lg:w-auto rounded-2xl bg-alpine-600 px-7 py-4 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-alpine-700 hover:shadow-lg sm:col-span-2 lg:col-span-1"
            >
              Find Tours
            </button>
          </div>
        </div>

        {/* Popular Indian Route Quick Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="font-semibold text-slate-500 mr-1">Trending right now:</span>
          {['Manali', 'Spiti', 'Kedarnath', 'Rishikesh', 'Auli', 'Kasol'].map((spot) => (
            <button
              key={spot}
              type="button"
              onClick={() => {
                onChangeFilter('query', spot);
                onSearchJump();
              }}
              className="rounded-full bg-white px-3.5 py-1.5 font-medium text-slate-700 ring-1 ring-alpine-100 transition-colors hover:bg-alpine-600 hover:text-white hover:ring-alpine-600"
            >
              {spot}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
