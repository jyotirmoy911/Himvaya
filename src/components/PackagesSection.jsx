import React, { useMemo } from 'react';
import {
  Star,
  Clock,
  MapPin,
  Heart,
  SlidersHorizontal,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { CATEGORIES, TOURS as FALLBACK_TOURS, formatINR } from '../data/tours';

export default function PackagesSection({
  tours = FALLBACK_TOURS,
  filters,
  onChangeFilter,
  onResetFilters,
  wishlistIds,
  onToggleWishlist,
  onViewTour,
  onReserveTour,
}) {
  const filteredTours = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    let result = tours.filter((tour) => {
      if (filters.state !== 'All' && tour.state !== filters.state) return false;
      if (filters.category !== 'All' && tour.category !== filters.category) return false;
      if (filters.duration === 'short' && tour.days > 4) return false;
      if (filters.duration === 'medium' && (tour.days < 5 || tour.days > 6)) return false;
      if (filters.duration === 'long' && tour.days < 7) return false;
      if (q) {
        const hay = `${tour.title} ${tour.location} ${tour.state} ${tour.category} ${tour.destinationId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case 'duration':
        result = [...result].sort((a, b) => a.days - b.days);
        break;
      default:
        break;
    }

    return result;
  }, [tours, filters]);

  const hasActiveFilters =
    filters.state !== 'All' ||
    filters.category !== 'All' ||
    filters.duration !== 'all' ||
    filters.query.trim() !== '';

  return (
    <section id="tours" className="bg-[#f2f8ff] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading & Sort Control */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-alpine-600">
              Handcrafted Tour Packages
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-950 leading-[1.08]">
              Ready-to-Book Himalayan Escapes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Reserve online with just 20% deposit. Transparent INR pricing with flexible date changes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm shadow-sm ring-1 ring-alpine-100">
              <SlidersHorizontal className="h-4 w-4 text-alpine-600" />
              <label htmlFor="sort-tours" className="text-xs font-semibold text-slate-500">
                Sort:
              </label>
              <select
                id="sort-tours"
                value={filters.sort}
                onChange={(e) => onChangeFilter('sort', e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="duration">Shortest First</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-alpine-700 ring-1 ring-alpine-200 transition-colors hover:bg-alpine-600 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Category Scroll Strip + State Quick Filter */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((category) => {
              const active = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onChangeFilter('category', category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-alpine-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 ring-1 ring-alpine-100 hover:bg-alpine-50 hover:text-alpine-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-slate-500 shrink-0">
            Showing <span className="text-slate-900">{filteredTours.length}</span> of {tours.length} packages
          </p>
        </div>

        {/* Package Cards Grid */}
        {filteredTours.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center shadow-card ring-1 ring-alpine-100">
            <p className="font-display text-xl font-bold text-slate-900">
              No tours match that filter combination yet
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search or choosing another region across Himachal &amp; Uttarakhand.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 rounded-full bg-alpine-600 px-6 py-3 text-sm font-semibold text-white hover:bg-alpine-700"
            >
              Show All 10 Packages
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTours.map((tour) => {
              const isSaved = wishlistIds.includes(tour.id);
              const discountPct = Math.round(
                ((tour.originalPrice - tour.price) / tour.originalPrice) * 100
              );

              return (
                <article
                  key={tour.id}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  {/* Image Header */}
                  <div
                    className="relative h-56 overflow-hidden bg-alpine-100 cursor-pointer"
                    onClick={() => onViewTour(tour)}
                  >
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/15" />

                    {/* Top Left Badge */}
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-alpine-800 shadow-sm">
                        {tour.badge}
                      </span>
                      <span className="rounded-full bg-alpine-600/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                        {discountPct}% OFF
                      </span>
                    </div>

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(tour.id);
                      }}
                      aria-label={isSaved ? 'Remove from saved trips' : 'Save trip'}
                      className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
                        isSaved
                          ? 'bg-rose-500 text-white shadow-md scale-105'
                          : 'bg-white/85 text-slate-700 hover:bg-white hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>

                    {/* Bottom Image Metadata */}
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/55 px-2.5 py-1 backdrop-blur-sm">
                        <Clock className="h-3.5 w-3.5" />
                        {tour.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/55 px-2.5 py-1 backdrop-blur-sm">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {tour.rating} ({tour.reviewsCount})
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-alpine-600">
                      <span>{tour.state === 'Himachal Pradesh' ? 'Himachal' : 'Uttarakhand'}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500">{tour.category}</span>
                    </div>

                    <h3
                      onClick={() => onViewTour(tour)}
                      className="mt-2 font-display text-xl font-bold tracking-tight text-slate-950 leading-snug cursor-pointer group-hover:text-alpine-700 transition-colors"
                    >
                      {tour.title}
                    </h3>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-alpine-500" />
                      <span className="truncate">{tour.location}</span>
                    </p>

                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                      {tour.summary}
                    </p>

                    {/* Pickup Tag */}
                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
                      <span className="rounded-lg bg-[#eaf4fe] px-2.5 py-1 text-alpine-800">
                        Pickup: {tour.pickupHub}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1">
                        Best: {tour.bestMonths}
                      </span>
                    </div>

                    {/* Price & Actions Footer */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-end justify-between border-t border-slate-100 pt-4">
                        <div>
                          <span className="block text-[11px] font-medium text-slate-400 line-through">
                            {formatINR(tour.originalPrice)}
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="font-display text-2xl font-bold text-slate-950">
                              {formatINR(tour.price)}
                            </span>
                            <span className="text-xs font-medium text-slate-500">/ person</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewTour(tour)}
                            className="rounded-full px-3.5 py-2.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-100"
                          >
                            Itinerary
                          </button>
                          <button
                            type="button"
                            onClick={() => onReserveTour(tour)}
                            className="inline-flex items-center gap-1 rounded-full bg-alpine-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-alpine-700"
                          >
                            Reserve
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
