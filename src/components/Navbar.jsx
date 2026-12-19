import React, { useEffect, useState } from 'react';
import { Menu, X, Briefcase, Heart } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Discover', href: '#discover' },
  { label: 'About Us', href: '#about' },
  { label: 'Tours', href: '#tours' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  onPlanTrip,
  onOpenBookings,
  bookingsCount = 0,
  wishlistCount = 0,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const savedTotal = bookingsCount + wishlistCount;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_6px_30px_-14px_rgba(4,26,51,0.18)] border-b border-slate-200/70'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <BrandLogo variant={scrolled ? 'dark' : 'light'} />

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? 'text-slate-700 hover:text-alpine-600'
                    : 'text-white/95 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBookings}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                scrolled
                  ? 'text-slate-700 hover:bg-alpine-50 hover:text-alpine-700'
                  : 'text-white/95 hover:bg-white/15'
              }`}
              aria-label="Open saved trips and bookings"
            >
              <Briefcase className="h-4 w-4" />
              <span className="hidden lg:inline">My Trips</span>
              {savedTotal > 0 && (
                <span
                  className={`ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    scrolled
                      ? 'bg-alpine-600 text-white'
                      : 'bg-white text-alpine-700'
                  }`}
                >
                  {savedTotal}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onPlanTrip}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                scrolled
                  ? 'bg-alpine-600 text-white hover:bg-alpine-700 shadow-sm'
                  : 'bg-white text-slate-950 hover:bg-alpine-50 shadow-[0_10px_28px_-10px_rgba(0,30,68,0.45)]'
              }`}
            >
              Let&apos;s Go
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenBookings}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? 'bg-alpine-50 text-alpine-700'
                  : 'bg-white/15 text-white backdrop-blur-md'
              }`}
              aria-label="Open saved trips and bookings"
            >
              <Briefcase className="h-[18px] w-[18px]" />
              {savedTotal > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {savedTotal}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? 'text-slate-900 hover:bg-slate-100'
                  : 'bg-white/15 text-white backdrop-blur-md'
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <BrandLogo variant="dark" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-slate-800 hover:bg-alpine-50 hover:text-alpine-700 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookings();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:border-alpine-300 hover:bg-alpine-50/50"
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="h-4 w-4 text-alpine-600" />
                  My Bookings &amp; Saved
                </span>
                <span className="rounded-full bg-alpine-100 px-2 py-0.5 text-xs font-bold text-alpine-700">
                  {savedTotal}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanTrip();
                }}
                className="w-full rounded-full bg-alpine-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-alpine-700"
              >
                Let&apos;s Go — Plan Your Trip
              </button>
            </div>

            <div className="mt-auto pt-6 text-xs text-slate-500">
              <p className="font-semibold text-slate-700">Himvaya Travel Co.</p>
              <p className="mt-1">Mall Road, Shimla &amp; Old Manali, Himachal Pradesh</p>
              <p className="mt-1">+91 98160 44210 · hello@himvaya.in</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
