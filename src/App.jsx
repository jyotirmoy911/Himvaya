import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import QuickTripBar from './components/QuickTripBar';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TourDetailModal from './components/TourDetailModal';
import BookingModal from './components/BookingModal';
import BookingsDrawer from './components/BookingsDrawer';
import HeroReelModal from './components/HeroReelModal';
import { DESTINATIONS as FALLBACK_DESTINATIONS, TOURS as FALLBACK_TOURS } from './data/tours';
import {
  supabase,
  isSupabaseConfigured,
  mapDestinationRow,
  mapTourRow,
} from './lib/supabase';

const STORAGE_BOOKINGS = 'himvaya_bookings_v1';
const STORAGE_WISHLIST = 'himvaya_wishlist_v1';

const DEFAULT_FILTERS = {
  query: '',
  state: 'All',
  category: 'All',
  duration: 'all',
  sort: 'recommended',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [destinations, setDestinations] = useState(FALLBACK_DESTINATIONS);
  const [tours, setTours] = useState(FALLBACK_TOURS);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [wishlistIds, setWishlistIds] = useState(() => readStorage(STORAGE_WISHLIST, []));
  const [bookings, setBookings] = useState(() => readStorage(STORAGE_BOOKINGS, []));

  const [detailTour, setDetailTour] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingConfig, setBookingConfig] = useState({ tourId: FALLBACK_TOURS[0].id, tier: 'standard' });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let active = true;

    async function loadCatalog() {
      const [destRes, toursRes] = await Promise.all([
        supabase.from('destinations').select('*').order('sort_order', { ascending: true }),
        supabase.from('tours').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      ]);

      if (!active) return;

      if (!destRes.error && Array.isArray(destRes.data) && destRes.data.length > 0) {
        setDestinations(destRes.data.map(mapDestinationRow));
      }
      if (!toursRes.error && Array.isArray(toursRes.data) && toursRes.data.length > 0) {
        setTours(toursRes.data.map(mapTourRow));
      }
    }

    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__himvayaToast);
    window.__himvayaToast = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const scrollToTours = () => {
    const el = document.getElementById('tours');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChangeFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleSelectDestination = (dest) => {
    setFilters({
      ...DEFAULT_FILTERS,
      state: dest.state,
      query: dest.id === 'valley-of-flowers' ? 'Valley of Flowers' : dest.id === 'triund' ? 'Triund' : dest.id,
    });
    scrollToTours();
  };

  const handleQuickDestination = (query, state = 'All') => {
    setFilters({ ...DEFAULT_FILTERS, query, state });
    scrollToTours();
  };

  const handleToggleWishlist = (tourId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(tourId);
      const next = exists ? prev.filter((id) => id !== tourId) : [...prev, tourId];
      showToast(exists ? 'Removed from saved trips' : 'Saved to My Trips shortlist');
      return next;
    });
  };

  const handleExploreTourById = (tourId) => {
    const found = tours.find((t) => t.id === tourId);
    if (found) setDetailTour(found);
  };

  const handleOpenBooking = (tour, tier = 'standard') => {
    setDetailTour(null);
    setBookingConfig({
      tourId: tour ? tour.id : tours[0].id,
      tier,
    });
    setBookingOpen(true);
  };

  const handleBookingConfirmed = (record) => {
    setBookings((prev) => [record, ...prev]);
    showToast(`Reservation ${record.refId} saved in My Trips!`);
  };

  const handleCancelBooking = (refId) => {
    setBookings((prev) => prev.filter((b) => b.refId !== refId));
    showToast(`Reservation ${refId} cancelled`);
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar
        onPlanTrip={() => handleOpenBooking(tours[0], 'standard')}
        onOpenBookings={() => setDrawerOpen(true)}
        bookingsCount={bookings.length}
        wishlistCount={wishlistIds.length}
      />

      <main>
        <HeroSection
          onPlanTrip={() => handleOpenBooking(tours[0], 'standard')}
          onOpenReel={() => setReelOpen(true)}
          onExploreTour={handleExploreTourById}
        />

        <QuickTripBar
          filters={filters}
          onChangeFilter={handleChangeFilter}
          onSearchJump={scrollToTours}
        />

        <DestinationsSection
          destinations={destinations}
          onSelectDestination={handleSelectDestination}
        />

        <PackagesSection
          tours={tours}
          filters={filters}
          onChangeFilter={handleChangeFilter}
          onResetFilters={handleResetFilters}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onViewTour={(tour) => setDetailTour(tour)}
          onReserveTour={(tour) => handleOpenBooking(tour, 'standard')}
        />

        <AboutSection onPlanTrip={() => handleOpenBooking(tours[0], 'standard')} />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer onQuickDestination={handleQuickDestination} />

      {/* Modals & Drawers */}
      <TourDetailModal
        tour={detailTour}
        isSaved={detailTour ? wishlistIds.includes(detailTour.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setDetailTour(null)}
        onReserve={(tour, tier) => handleOpenBooking(tour, tier)}
      />

      <BookingModal
        tours={tours}
        isOpen={bookingOpen}
        initialTourId={bookingConfig.tourId}
        initialTier={bookingConfig.tier}
        onClose={() => setBookingOpen(false)}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <BookingsDrawer
        tours={tours}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onViewTour={(tour) => setDetailTour(tour)}
        onReserveTour={(tour) => handleOpenBooking(tour, 'standard')}
      />

      <HeroReelModal
        isOpen={reelOpen}
        onClose={() => setReelOpen(false)}
        onExploreTour={handleExploreTourById}
      />

      {/* Lightweight Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#041a33] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xl ring-1 ring-white/15 animate-fade-in-up"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
