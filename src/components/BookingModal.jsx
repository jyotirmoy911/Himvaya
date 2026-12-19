import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  ShieldCheck,
  Tag,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Loader2,
} from 'lucide-react';
import {
  TOURS as FALLBACK_TOURS,
  STAY_TIERS,
  ADD_ONS,
  DEPARTURE_HUBS,
  formatINR,
} from '../data/tours';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().split('T')[0];
}

export default function BookingModal({
  tours = FALLBACK_TOURS,
  isOpen,
  initialTourId,
  initialTier = 'standard',
  onClose,
  onBookingConfirmed,
}) {
  const [step, setStep] = useState(1);
  const [tourId, setTourId] = useState(initialTourId || tours[0].id);
  const [travelDate, setTravelDate] = useState(getDefaultDate());
  const [hub, setHub] = useState(DEPARTURE_HUBS[0]);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [stayTier, setStayTier] = useState(initialTier || 'standard');
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [paymentMode, setPaymentMode] = useState('deposit'); // 'deposit' | 'full'
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [guest, setGuest] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    notes: '',
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setConfirmedBooking(null);
    setSubmitError('');
    setSubmitting(false);
    setTourId(initialTourId || tours[0].id);
    setStayTier(initialTier || 'standard');
    setPromoApplied(false);
    setPromoError('');
    setPromoInput('');
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, initialTourId, initialTier, tours, onClose]);

  const tour = useMemo(
    () => tours.find((t) => t.id === tourId) || tours[0],
    [tours, tourId]
  );

  const pricing = useMemo(() => {
    const tierObj = STAY_TIERS.find((t) => t.id === stayTier) || STAY_TIERS[0];
    const perAdult = Math.round(tour.price * tierObj.multiplier);
    const perChild = Math.round(perAdult * 0.65);
    const baseSubtotal = perAdult * adults + perChild * childrenCount;
    const addOnsTotal = selectedAddOns.reduce((sum, id) => {
      const found = ADD_ONS.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    const rawTotal = baseSubtotal + addOnsTotal;
    const promoDiscount = promoApplied ? Math.round(rawTotal * 0.1) : 0;
    const fullPayDiscount =
      paymentMode === 'full' ? Math.round((rawTotal - promoDiscount) * 0.05) : 0;
    const taxable = rawTotal - promoDiscount - fullPayDiscount;
    const gst = Math.round(taxable * 0.05);
    const grandTotal = taxable + gst;
    const payableNow =
      paymentMode === 'deposit' ? Math.round(grandTotal * 0.2) : grandTotal;
    const remainingLater = grandTotal - payableNow;

    return {
      tierObj,
      perAdult,
      perChild,
      baseSubtotal,
      addOnsTotal,
      promoDiscount,
      fullPayDiscount,
      gst,
      grandTotal,
      payableNow,
      remainingLater,
    };
  }, [tour, stayTier, adults, childrenCount, selectedAddOns, promoApplied, paymentMode]);

  if (!isOpen) return null;

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'HIMVAYA10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try code HIMVAYA10 for 10% off.');
    }
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!guest.fullName.trim() || !guest.phone.trim() || !guest.email.trim()) return;
    setSubmitting(true);
    setSubmitError('');

    const refId = `HMV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const status = paymentMode === 'full' ? 'Confirmed (Paid)' : 'Reserved (20% Hold)';

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('bookings').insert({
          ref_id: refId,
          tour_id: tour.id,
          tour_title: tour.title,
          tour_image: tour.image,
          state: tour.state,
          duration: tour.duration,
          travel_date: travelDate,
          pickup_hub: hub,
          adults,
          children: childrenCount,
          stay_tier: pricing.tierObj.label,
          add_ons: selectedAddOns,
          payment_mode: paymentMode,
          promo_code: promoApplied ? 'HIMVAYA10' : null,
          guest_name: guest.fullName.trim(),
          guest_phone: guest.phone.trim(),
          guest_email: guest.email.trim(),
          guest_city: guest.city.trim() || null,
          notes: guest.notes.trim() || null,
          grand_total: pricing.grandTotal,
          payable_now: pricing.payableNow,
          remaining_later: pricing.remainingLater,
          status,
        });
        if (error) throw error;
      }

      const record = {
        refId,
        createdAt: new Date().toISOString(),
        tourId: tour.id,
        tourTitle: tour.title,
        tourImage: tour.image,
        state: tour.state,
        duration: tour.duration,
        travelDate,
        hub,
        adults,
        children: childrenCount,
        stayTier: pricing.tierObj.label,
        paymentMode,
        guestName: guest.fullName.trim(),
        guestPhone: guest.phone.trim(),
        guestEmail: guest.email.trim(),
        guestCity: guest.city.trim(),
        grandTotal: pricing.grandTotal,
        payableNow: pricing.payableNow,
        remainingLater: pricing.remainingLater,
        status,
        savedToSupabase: Boolean(isSupabaseConfigured && supabase),
      };

      onBookingConfirmed(record);
      setConfirmedBooking(record);
      setStep(3);
    } catch (err) {
      setSubmitError(err?.message || 'Could not save reservation. Please verify details and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 lg:p-6">
      <div
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-white sm:h-auto sm:max-h-[92vh] sm:rounded-3xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-[#f5faff]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-alpine-600">
              {step === 3 ? 'Booking Confirmed' : `Step ${step} of 2 · Reserve Your Escape`}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950">
              {step === 1
                ? 'Customize Your Himalayan Trip'
                : step === 2
                ? 'Traveler Details & Payment Option'
                : 'Your Mountain Seats Are Locked!'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {step === 3 && confirmedBooking ? (
            <div className="mx-auto max-w-lg text-center py-4 animate-scale-in">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </span>
              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Namaste, {confirmedBooking.guestName.split(' ')[0]}!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {confirmedBooking.savedToSupabase
                  ? 'Your reservation has been saved securely to Supabase Postgres and added to '
                  : 'Your reservation receipt is saved locally in '}
                <strong>My Trips</strong>.
              </p>

              <div className="mt-6 rounded-3xl bg-[#f2f8ff] p-6 text-left ring-1 ring-alpine-100">
                <div className="flex items-center justify-between border-b border-alpine-200/60 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Booking Reference
                    </p>
                    <p className="font-display text-xl font-bold text-alpine-700">
                      {confirmedBooking.refId}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    {confirmedBooking.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Package</span>
                    <span className="font-semibold text-slate-900 text-right">
                      {confirmedBooking.tourTitle}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Travel Date</span>
                    <span className="font-semibold text-slate-900">
                      {confirmedBooking.travelDate} ({confirmedBooking.duration})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Pickup Hub</span>
                    <span className="font-semibold text-slate-900">
                      {confirmedBooking.hub}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Travelers</span>
                    <span className="font-semibold text-slate-900">
                      {confirmedBooking.adults} Adult{confirmedBooking.adults > 1 ? 's' : ''}
                      {confirmedBooking.children > 0 ? `, ${confirmedBooking.children} Child` : ''} · {confirmedBooking.stayTier}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-alpine-200/60 pt-3">
                    <span className="text-slate-600 font-medium">Total Package (incl. GST)</span>
                    <span className="font-bold text-slate-950">
                      {formatINR(confirmedBooking.grandTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-alpine-700 font-semibold">Amount Due Now</span>
                    <span className="font-display text-lg font-bold text-alpine-700">
                      {formatINR(confirmedBooking.payableNow)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-alpine-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-alpine-700"
                >
                  Done — Back to Exploring
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.85fr]">
              {/* Left Form Column */}
              <div>
                {step === 1 ? (
                  <div className="space-y-6">
                    {/* Package Picker */}
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Selected Tour Package
                      </label>
                      <select
                        value={tourId}
                        onChange={(e) => setTourId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                      >
                        {tours.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.title} ({t.duration} · {formatINR(t.price)})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date & Pickup Hub */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                          <Calendar className="h-3.5 w-3.5 text-alpine-600" />
                          Start Date
                        </label>
                        <input
                          type="date"
                          value={travelDate}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setTravelDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-alpine-600" />
                          Departure Hub
                        </label>
                        <select
                          value={hub}
                          onChange={(e) => setHub(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        >
                          {DEPARTURE_HUBS.map((h) => (
                            <option key={h} value={h}>
                              {h}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Travelers Counters */}
                    <div>
                      <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Users className="h-3.5 w-3.5 text-alpine-600" />
                        Travelers
                      </label>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                          <div>
                            <p className="text-sm font-bold text-slate-900">Adults</p>
                            <p className="text-xs text-slate-500">12+ years</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setAdults((n) => Math.max(1, n - 1))}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-alpine-100"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold tabular-nums">
                              {adults}
                            </span>
                            <button
                              type="button"
                              onClick={() => setAdults((n) => Math.min(16, n + 1))}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-alpine-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                          <div>
                            <p className="text-sm font-bold text-slate-900">Children</p>
                            <p className="text-xs text-slate-500">5 – 11 yrs (35% off)</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setChildrenCount((n) => Math.max(0, n - 1))}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-alpine-100"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold tabular-nums">
                              {childrenCount}
                            </span>
                            <button
                              type="button"
                              onClick={() => setChildrenCount((n) => Math.min(8, n + 1))}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-alpine-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stay Tier */}
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Stay Tier
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {STAY_TIERS.map((tier) => {
                          const active = stayTier === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setStayTier(tier.id)}
                              className={`rounded-xl px-3 py-3 text-center transition-all ring-2 ${
                                active
                                  ? 'bg-[#eaf4fe] text-alpine-800 ring-alpine-600'
                                  : 'bg-white text-slate-700 ring-slate-200 hover:ring-alpine-300'
                              }`}
                            >
                              <span className="block text-xs sm:text-sm font-bold">
                                {tier.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                                {formatINR(Math.round(tour.price * tier.multiplier))}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Add-Ons */}
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Optional Add-Ons
                      </p>
                      <div className="space-y-2">
                        {ADD_ONS.map((addon) => {
                          const checked = selectedAddOns.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddOn(addon.id)}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-all ring-1 ${
                                checked
                                  ? 'bg-[#eaf4fe] ring-alpine-500'
                                  : 'bg-white ring-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <div>
                                <p className="text-sm font-semibold text-slate-900">
                                  {addon.name}
                                </p>
                                <p className="text-xs text-slate-500">{addon.desc}</p>
                              </div>
                              <span className="shrink-0 text-xs font-bold text-alpine-700">
                                +{formatINR(addon.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <form id="booking-guest-form" onSubmit={handleConfirmBooking} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Lead Traveler Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guest.fullName}
                          onChange={(e) => setGuest({ ...guest, fullName: e.target.value })}
                          placeholder="e.g. Rohan Kulkarni"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Mobile / WhatsApp (+91) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={guest.phone}
                          onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={guest.email}
                          onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                          placeholder="rohan@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Your Home City
                        </label>
                        <input
                          type="text"
                          value={guest.city}
                          onChange={(e) => setGuest({ ...guest, city: e.target.value })}
                          placeholder="Mumbai, Delhi, Bengaluru..."
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Payment Option */}
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Choose Booking Option
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMode('deposit')}
                          className={`rounded-2xl p-4 text-left ring-2 transition-all ${
                            paymentMode === 'deposit'
                              ? 'bg-[#eaf4fe] ring-alpine-600'
                              : 'bg-white ring-slate-200'
                          }`}
                        >
                          <p className="text-sm font-bold text-slate-950">
                            Reserve with 20% Deposit
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            Lock seats now, pay the remaining 80% 7 days prior to departure.
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMode('full')}
                          className={`rounded-2xl p-4 text-left ring-2 transition-all ${
                            paymentMode === 'full'
                              ? 'bg-[#eaf4fe] ring-alpine-600'
                              : 'bg-white ring-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-bold text-slate-950">
                              Pay Full Amount
                            </p>
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              Save 5%
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            Instant confirmation with an extra 5% full-payment discount.
                          </p>
                        </button>
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Tag className="h-3.5 w-3.5 text-alpine-600" />
                        Promo Code
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Try HIMVAYA10"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm uppercase text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={applyPromo}
                          className="shrink-0 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          Apply
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="mt-1.5 text-xs font-semibold text-emerald-600">
                          HIMVAYA10 applied — 10% instant savings added!
                        </p>
                      )}
                      {promoError && (
                        <p className="mt-1.5 text-xs font-medium text-amber-600">
                          {promoError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Special Requests (optional)
                      </label>
                      <textarea
                        rows={2}
                        value={guest.notes}
                        onChange={(e) => setGuest({ ...guest, notes: e.target.value })}
                        placeholder="Jain meals, senior pacing, honeymoon decor, flight arrival time..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </form>
                )}
              </div>

              {/* Right Live Fare Summary Card */}
              <div className="h-fit rounded-3xl bg-[#f2f8ff] p-5 ring-1 ring-alpine-100">
                <div className="flex items-center gap-3.5 border-b border-alpine-200/70 pb-4">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-alpine-600">
                      {tour.duration} · {tour.state === 'Himachal Pradesh' ? 'Himachal' : 'Uttarakhand'}
                    </p>
                    <p className="truncate font-display text-sm font-bold text-slate-950">
                      {tour.title}
                    </p>
                    <p className="text-xs text-slate-600">{travelDate} · {hub}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 text-xs sm:text-[13px]">
                  <div className="flex justify-between text-slate-700">
                    <span>
                      {adults} Adult{adults > 1 ? 's' : ''} × {formatINR(pricing.perAdult)}
                    </span>
                    <span className="font-semibold">
                      {formatINR(adults * pricing.perAdult)}
                    </span>
                  </div>
                  {childrenCount > 0 && (
                    <div className="flex justify-between text-slate-700">
                      <span>
                        {childrenCount} Child × {formatINR(pricing.perChild)}
                      </span>
                      <span className="font-semibold">
                        {formatINR(childrenCount * pricing.perChild)}
                      </span>
                    </div>
                  )}
                  {pricing.addOnsTotal > 0 && (
                    <div className="flex justify-between text-slate-700">
                      <span>Selected Add-Ons ({selectedAddOns.length})</span>
                      <span className="font-semibold">{formatINR(pricing.addOnsTotal)}</span>
                    </div>
                  )}
                  {pricing.promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Promo (HIMVAYA10)</span>
                      <span>−{formatINR(pricing.promoDiscount)}</span>
                    </div>
                  )}
                  {pricing.fullPayDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Full Payment Bonus (5%)</span>
                      <span>−{formatINR(pricing.fullPayDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>GST (5%)</span>
                    <span>{formatINR(pricing.gst)}</span>
                  </div>

                  <div className="border-t border-alpine-200/70 pt-3 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-950">Total Cost</span>
                    <span className="font-display text-2xl font-bold text-slate-950">
                      {formatINR(pricing.grandTotal)}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white p-3 ring-1 ring-alpine-100 mt-2">
                    <div className="flex justify-between text-xs font-bold text-alpine-700">
                      <span>Payable Now ({paymentMode === 'deposit' ? '20%' : '100%'})</span>
                      <span>{formatINR(pricing.payableNow)}</span>
                    </div>
                    {pricing.remainingLater > 0 && (
                      <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                        <span>Remaining before departure</span>
                        <span>{formatINR(pricing.remainingLater)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {isSupabaseConfigured
                    ? 'Reservations are saved directly to your Supabase database (demo payment — no card charged).'
                    : 'Demo booking mode — no real payment is charged. Your reservation saves locally in My Trips.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Step Controls */}
        {step !== 3 && (
          <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            ) : (
              <span className="text-xs font-semibold text-slate-500">
                Free date reschedule up to 7 days prior
              </span>
            )}

            {step === 1 ? (
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-alpine-600 px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-alpine-700"
              >
                Continue to Details
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex flex-col items-end gap-1.5">
                {submitError && (
                  <span className="text-[11px] font-semibold text-rose-600">
                    {submitError}
                  </span>
                )}
                <button
                  type="submit"
                  form="booking-guest-form"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-alpine-600 px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-alpine-700 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>Confirm Reservation · {formatINR(pricing.payableNow)}</>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
