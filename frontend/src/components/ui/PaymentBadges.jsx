import React from 'react';

export default function PaymentBadges({ className = '', dark = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {/* Visa */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center font-black text-xs tracking-wider ${
          dark
            ? 'bg-slate-800/90 border-slate-700 text-blue-400'
            : 'bg-white border-slate-200 text-blue-700 shadow-2xs'
        }`}
        title="Visa"
      >
        <span className="italic font-serif text-xs font-black">VISA</span>
      </div>

      {/* Mastercard */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center gap-0.5 text-xs font-bold ${
          dark
            ? 'bg-slate-800/90 border-slate-700'
            : 'bg-white border-slate-200 shadow-2xs'
        }`}
        title="Mastercard"
      >
        <div className="flex -space-x-1.5 items-center">
          <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block opacity-90" />
          <span className="w-3.5 h-3.5 rounded-full bg-amber-400 inline-block opacity-90" />
        </div>
        <span className={`text-[10px] font-bold ml-1 ${dark ? 'text-slate-200' : 'text-slate-800'}`}>Mastercard</span>
      </div>

      {/* American Express */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center font-bold text-[10px] tracking-tight ${
          dark
            ? 'bg-slate-800/90 border-slate-700 text-sky-400'
            : 'bg-blue-50 border-blue-200 text-blue-800 shadow-2xs'
        }`}
        title="American Express"
      >
        AMEX
      </div>

      {/* Apple Pay */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center font-semibold text-[10px] ${
          dark
            ? 'bg-slate-800/90 border-slate-700 text-slate-200'
            : 'bg-white border-slate-200 text-slate-800 shadow-2xs'
        }`}
        title="Apple Pay"
      >
        Apple Pay
      </div>

      {/* Google Pay */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center font-semibold text-[10px] ${
          dark
            ? 'bg-slate-800/90 border-slate-700 text-slate-200'
            : 'bg-white border-slate-200 text-slate-800 shadow-2xs'
        }`}
        title="Google Pay"
      >
        Google Pay
      </div>

      {/* BACS Bank Transfer */}
      <div
        className={`px-2.5 py-1 rounded-md border flex items-center justify-center font-semibold text-[10px] ${
          dark
            ? 'bg-slate-800/90 border-slate-700 text-slate-300'
            : 'bg-white border-slate-200 text-slate-700 shadow-2xs'
        }`}
        title="BACS Direct Bank Transfer"
      >
        BACS Direct Transfer
      </div>
    </div>
  );
}
