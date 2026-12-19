import React from 'react';
import { ShieldCheck, Compass, Headphones, BadgeIndianRupee } from 'lucide-react';

const STATS = [
  { value: '14,800+', label: 'Indian Travelers Hosted' },
  { value: '32+', label: 'Himachal & UK Circuits' },
  { value: '4.9 / 5', label: 'Verified Guest Rating' },
  { value: '100%', label: 'Local Mountain Captains' },
];

const PILLARS = [
  {
    icon: Compass,
    title: 'Born in Himachal',
    desc: 'Operating out of Shimla & Old Manali with first-hand knowledge of mountain weather, hidden homestays & safe hill routes.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent INR Pricing',
    desc: 'Book with a 20% refundable seat hold, clear GST breakdown, zero surprise highway surcharges, and promo savings.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Acclimatization First',
    desc: 'Experienced hill drivers, emergency oxygen on Spiti & Kedarnath routes, verified stays & live route monitoring.',
  },
  {
    icon: Headphones,
    title: '24×7 WhatsApp Concierge',
    desc: 'Direct coordination from your flight or Volvo arrival in Delhi, Chandigarh, or Dehradun until your safe return home.',
  },
];

export default function AboutSection({ onPlanTrip }) {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Split Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          {/* Layered Image Composition */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-floating aspect-[4/3] bg-alpine-100">
              <img
                src="/images/vof_alt.jpg"
                alt="Sunlit alpine meadows and dramatic Himalayan peaks in Uttarakhand"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Overlapping Icy-Blue Accent Card echoing hero motif */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-4 lg:-right-8 w-full sm:w-72 rounded-2xl bg-[#eaf4fe] p-5 shadow-floating ring-1 ring-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-alpine-700">
                Direct Local Operations
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-slate-950">
                Shimla · Manali · Rishikesh
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Real mountain teams on the ground across both states — never resold through distant call centers.
              </p>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:pl-6 sm:pt-8 lg:pt-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-alpine-600">
              About Himvaya
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Crafted in the Mountains, Tailored for Indian Travelers
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              Whether you are planning your first Manali snow escape from Mumbai, a serene Kedarnath pilgrimage with parents from Delhi, a solo Spiti road trip from Bengaluru, or a monsoon bloom trek in Valley of Flowers — we handle every permit, stay, mountain SUV, and local experience seamlessly.
            </p>

            {/* 4 Pillars Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#f7fbff] p-4 ring-1 ring-alpine-100/90 transition-colors hover:bg-[#eaf4fe]/70"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alpine-600 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onPlanTrip}
                className="rounded-full bg-alpine-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-alpine-700"
              >
                Build a Custom Itinerary
              </button>
            </div>
          </div>
        </div>

        {/* Clean Alpine Blue Stats Strip */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 gap-6 rounded-3xl bg-gradient-to-r from-[#004f99] via-[#0062b8] to-[#0a79d1] px-6 py-10 text-white shadow-floating sm:px-12 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-alpine-100">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
