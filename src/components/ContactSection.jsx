import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Send, MessageCircle, Loader2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    region: 'Himachal Pradesh & Uttarakhand',
    travelers: '2 – 4 Travelers',
    month: 'Next 30 Days',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('inquiries').insert({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          region: form.region,
          travelers: form.travelers,
          travel_window: form.month,
          message: form.message.trim() || null,
          status: 'new',
        });
        if (error) throw error;
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err?.message || 'Could not submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[2rem] bg-[#eaf4fe] shadow-floating ring-1 ring-alpine-100">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr]">
            {/* Left Office & Support Panel */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0058a8] via-[#00488a] to-[#041e3c] p-8 sm:p-10 lg:p-12 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-alpine-200">
                Talk to Our Mountain Planners
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Planning a Custom Escape or Group Tour?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                Honeymoons, family Char Dham / Kedarnath yatras, college batches, or corporate offsites in Shimla &amp; Rishikesh — our local team responds within 2 working hours.
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Phone className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-alpine-200">
                      Call / WhatsApp Desk
                    </p>
                    <p className="mt-0.5 font-semibold">+91 98160 44210</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Mail className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-alpine-200">
                      Email
                    </p>
                    <p className="mt-0.5 font-semibold">hello@himvaya.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <MapPin className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-alpine-200">
                      Himachal Headquarters
                    </p>
                    <p className="mt-0.5 font-medium text-white/90">
                      The Mall Road, Shimla — 171001, Himachal Pradesh
                    </p>
                    <p className="mt-0.5 text-xs text-alpine-200">
                      Field Hubs: Old Manali (HP) &amp; Tapovan, Rishikesh (UK)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-white/10 p-4 backdrop-blur-sm ring-1 ring-white/15">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <MessageCircle className="h-4 w-4 text-alpine-200" />
                  Promo tip: Use code <strong className="rounded bg-white/20 px-1.5 py-0.5">HIMVAYA10</strong> during online booking for 10% instant savings.
                </p>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="bg-white p-8 sm:p-10 lg:p-12">
              {submitted ? (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center animate-scale-in">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-950">
                    Callback Request Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600 leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. A Himvaya mountain planner will reach out to <strong>{form.phone}</strong> with a tailored itinerary and INR quote for <strong>{form.region}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ ...form, name: '', phone: '', email: '', message: '' });
                    }}
                    className="mt-6 rounded-full bg-alpine-600 px-6 py-3 text-sm font-semibold text-white hover:bg-alpine-700"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-950">
                      Request a Free Custom Plan
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Share your preferred dates and vibe — we&apos;ll send a detailed day-wise plan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Preferred Destination
                      </label>
                      <select
                        value={form.region}
                        onChange={(e) => setForm({ ...form, region: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      >
                        <option>Himachal Pradesh &amp; Uttarakhand</option>
                        <option>Manali, Solang &amp; Kasol</option>
                        <option>Spiti Valley Expedition</option>
                        <option>Shimla, Kinnaur &amp; Dharamshala</option>
                        <option>Kedarnath / Char Dham Yatra</option>
                        <option>Rishikesh, Auli &amp; Valley of Flowers</option>
                        <option>Nainital &amp; Kumaon Lakes</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Group Size
                      </label>
                      <select
                        value={form.travelers}
                        onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      >
                        <option>Solo Traveler</option>
                        <option>2 – 4 Travelers</option>
                        <option>5 – 10 Family / Friends</option>
                        <option>10+ Corporate / Group</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Travel Window
                      </label>
                      <select
                        value={form.month}
                        onChange={(e) => setForm({ ...form, month: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                      >
                        <option>Next 30 Days</option>
                        <option>In 1 – 3 Months</option>
                        <option>Summer Holiday (Apr – Jun)</option>
                        <option>Monsoon / Bloom (Jul – Sep)</option>
                        <option>Winter Snow (Nov – Feb)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Notes or Preferences
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Departure city, hotel style, senior citizen pacing, snow or trekking interests..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-alpine-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-alpine-500/20"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-alpine-600 px-8 py-4 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-alpine-700 disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Custom Trip Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
