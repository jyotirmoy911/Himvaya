import React from 'react';

export default function BrandLogo({ variant = 'light', className = '' }) {
  const isLight = variant === 'light';
  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-2.5 select-none group ${className}`}
      aria-label="Himvaya Home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white text-alpine-700 shadow-sm'
            : 'bg-alpine-600 text-white shadow-sm'
        }`}
      >
        {/* Simple crisp dual-peak mountain emblem inspired by the reference mark */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 18.5L9.2 7.5L13.4 14.3L15.8 10.6L21 18.5H3Z"
            fill="currentColor"
          />
          <circle cx="17.5" cy="6.2" r="1.9" fill="currentColor" opacity="0.82" />
        </svg>
      </span>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          isLight ? 'text-white' : 'text-slate-950'
        }`}
      >
        Himvaya
      </span>
    </a>
  );
}
