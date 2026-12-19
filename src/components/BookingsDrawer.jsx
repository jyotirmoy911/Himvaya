import React, { useEffect, useState } from 'react';
import { X, Briefcase, Heart, Trash2, Calendar, ArrowRight } from 'lucide-react';
import { TOURS as FALLBACK_TOURS, formatINR } from '../data/tours';

export default function BookingsDrawer({
  tours = FALLBACK_TOURS,
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  wishlistIds,
  onToggleWishlist,
  onViewTour,
  onReserveTour,
}) {
  const [tab, setTab] = useState('bookings');

  useEffect(() => {
    if (!isOpen) return;
    if (bookings.length === 0 && wishlistIds.length > 0) {
      setTab('saved');
    } else {
      setTab('bookings');
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, bookings.length, wishlistIds.length, onClose]);

  if (!isOpen) return null;

  const savedTours = tours.filter((t) => wishlistIds.includes(t.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <h2 className="font-display text-xl font-bold text-slate-950">My Trips</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 px-6 pt-4 pb-2">
          <button
            type="button"
            onClick={() => setTab('bookings')}
            className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold transition-colors ${
              tab === 'bookings'
                ? 'bg-alpine-600 text-white'
                : 'bg-[#f2f8ff] text-slate-700 hover:bg-alpine-100'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Bookings ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold transition-colors ${
              tab === 'saved'
                ? 'bg-alpine-600 text-white'
                : 'bg-[#f2f8ff] text-slate-700 hover:bg-alpine-100'
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            Saved ({savedTours.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {tab === 'bookings' ? (
            bookings.length === 0 ? (
              <div className="mt-12 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4fe] text-alpine-600">
                  <Briefcase className="h-6 w-6" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-slate-900">
                  No reservations yet
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Pick any Himachal or Uttarakhand tour package to lock your seat with a 20% deposit.
                </p>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.refId}
                  className="overflow-hidden rounded-2xl bg-[#f7fbff] p-4 ring-1 ring-alpine-100"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={b.tourImage}
                      alt={b.tourTitle}
                      className="h-16 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-alpine-700">
                          {b.refId}
                        </span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          {b.status}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate text-sm font-bold text-slate-950">
                        {b.tourTitle}
                      </h3>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-600">
                        <Calendar className="h-3 w-3" />
                        {b.travelDate} · {b.adults}A{b.children > 0 ? ` ${b.children}C` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-alpine-200/60 pt-3">
                    <div className="text-xs">
                      <span className="text-slate-500">Total: </span>
                      <strong className="text-slate-950">{formatINR(b.grandTotal)}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.refId)}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                  </div>
                </div>
              ))
            )
          ) : savedTours.length === 0 ? (
            <div className="mt-12 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <Heart className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-lg font-bold text-slate-900">
                Your shortlist is empty
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Tap the heart icon on any tour package to compare your favorites here.
              </p>
            </div>
          ) : (
            savedTours.map((tour) => (
              <div
                key={tour.id}
                className="overflow-hidden rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover cursor-pointer"
                    onClick={() => {
                      onClose();
                      onViewTour(tour);
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-alpine-600">{tour.duration}</p>
                    <h3 className="truncate text-sm font-bold text-slate-950">{tour.title}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-800">
                      {formatINR(tour.price)}{' '}
                      <span className="font-normal text-slate-500">/ person</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(tour.id)}
                    aria-label="Remove saved trip"
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-full"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                  </button>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewTour(tour);
                    }}
                    className="flex-1 rounded-full py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                  >
                    Itinerary
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onReserveTour(tour);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-alpine-600 py-2 text-xs font-semibold text-white hover:bg-alpine-700"
                  >
                    Reserve
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
