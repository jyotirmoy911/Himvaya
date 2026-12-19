import React, { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function Footer({ onQuickDestination }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned.includes('@')) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase
          .from('newsletter_subscribers')
          .insert({ email: cleaned });
        // Ignore unique violation (already subscribed)
        if (error && error.code !== '23505') throw error;
      }
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#041a33] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
          {/* Brand Column */}
          <div>
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Himachal-based tour curators crafting safe, memorable mountain journeys across Himachal Pradesh and Uttarakhand for Indian travelers.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Registered sample demo brand · Himachal Tourism Partner Format
            </p>
          </div>

          {/* Himachal Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-alpine-200">
              Himachal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {['Manali', 'Spiti', 'Shimla', 'Kasol', 'Dharamshala'].map((spot) => (
                <li key={spot}>
                  <button
                    type="button"
                    onClick={() => onQuickDestination(spot, 'Himachal Pradesh')}
                    className="hover:text-white transition-colors"
                  >
                    {spot}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Uttarakhand Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-alpine-200">
              Uttarakhand
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {['Kedarnath', 'Rishikesh', 'Auli', 'Nainital', 'Valley of Flowers'].map((spot) => (
                <li key={spot}>
                  <button
                    type="button"
                    onClick={() => onQuickDestination(spot, 'Uttarakhand')}
                    className="hover:text-white transition-colors"
                  >
                    {spot}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Seasonal Alerts Newsletter */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-alpine-200">
              Snow &amp; Season Alerts
            </h4>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Get early-bird Spiti permits, Kedarnath opening dates &amp; fresh snowfall deals straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                <Check className="h-4 w-4" />
                You&apos;re subscribed to seasonal drops!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full min-w-0 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 ring-1 ring-white/15 focus:bg-white/15 focus:outline-none focus:ring-alpine-400"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-alpine-500 text-white transition-colors hover:bg-alpine-400 disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errorMsg && (
                  <p className="mt-2 text-xs text-rose-300">{errorMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Himvaya Travel Co. All rights reserved. Sample data displayed for demonstration.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#discover" className="hover:text-white transition-colors">Discover</a>
            <a href="#tours" className="hover:text-white transition-colors">Packages</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
