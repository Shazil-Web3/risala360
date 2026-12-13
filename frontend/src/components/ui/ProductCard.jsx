import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  LayoutGrid,
  PenTool,
  HeartPulse,
  FileText,
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import Card from './Card';

const iconMap = {
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  LayoutGrid,
  PenTool,
  HeartPulse,
};

const themeMap = {
  teal: {
    coverBg: 'from-teal-50 via-cyan-50/70 to-slate-100',
    iconBox: 'bg-teal-700 text-white shadow-teal-700/20',
    pill: 'bg-white/90 text-teal-900 border-teal-200',
    tag: 'bg-teal-800 text-white',
    check: 'text-teal-600',
  },
  sky: {
    coverBg: 'from-sky-50 via-blue-50/70 to-slate-100',
    iconBox: 'bg-sky-700 text-white shadow-sky-700/20',
    pill: 'bg-white/90 text-sky-900 border-sky-200',
    tag: 'bg-sky-800 text-white',
    check: 'text-sky-600',
  },
  emerald: {
    coverBg: 'from-emerald-50 via-teal-50/70 to-slate-100',
    iconBox: 'bg-emerald-700 text-white shadow-emerald-700/20',
    pill: 'bg-white/90 text-emerald-900 border-emerald-200',
    tag: 'bg-emerald-800 text-white',
    check: 'text-emerald-600',
  },
  indigo: {
    coverBg: 'from-indigo-50 via-slate-50 to-slate-100',
    iconBox: 'bg-indigo-700 text-white shadow-indigo-700/20',
    pill: 'bg-white/90 text-indigo-900 border-indigo-200',
    tag: 'bg-indigo-800 text-white',
    check: 'text-indigo-600',
  },
  amber: {
    coverBg: 'from-amber-50 via-orange-50/60 to-slate-100',
    iconBox: 'bg-amber-700 text-white shadow-amber-700/20',
    pill: 'bg-white/90 text-amber-900 border-amber-200',
    tag: 'bg-amber-800 text-white',
    check: 'text-amber-600',
  },
  rose: {
    coverBg: 'from-rose-50 via-pink-50/60 to-slate-100',
    iconBox: 'bg-rose-700 text-white shadow-rose-700/20',
    pill: 'bg-white/90 text-rose-900 border-rose-200',
    tag: 'bg-rose-800 text-white',
    check: 'text-rose-600',
  },
};

export default function ProductCard({ product, showAllFeatures = false }) {
  const IconComponent = iconMap[product.icon] || BookOpen;
  const theme = themeMap[product.accent] || themeMap.teal;
  const visibleFeatures = showAllFeatures ? product.features : product.features.slice(0, 3);

  return (
    <Card
      id={product.id}
      className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-lg hover:border-teal-300/80 transition-all duration-200"
    >
      <div>
        {/* Product Cover / Visual Preview Header */}
        <div
          className={`relative h-44 bg-gradient-to-br ${theme.coverBg} border-b border-slate-200/70 p-4 flex flex-col justify-between overflow-hidden`}
        >
          {/* Subtle Notebook Grid Texture */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Top Row Badges */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-2xs ${theme.pill}`}
            >
              {product.category}
            </span>
            {product.previewTag && (
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-2xs ${theme.tag}`}
              >
                {product.previewTag}
              </span>
            )}
          </div>

          {/* Center Stylized Digital Product Preview */}
          <div className="relative z-10 flex items-center justify-center my-auto pt-1">
            <div className="bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-xl px-5 py-3.5 shadow-sm flex items-center gap-3.5 group-hover:-translate-y-0.5 transition-transform duration-200">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md shrink-0 ${theme.iconBox}`}
              >
                <IconComponent className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 min-w-[96px]">
                <div className="h-2 w-24 rounded-full bg-slate-200" />
                <div className="h-2 w-16 rounded-full bg-slate-100" />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide pt-0.5">
                  Digital File
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Body */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-teal-800 transition-colors">
              {product.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{product.format}</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {product.shortDescription}
          </p>

          <ul className="space-y-1.5 pt-1">
            {visibleFeatures.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.check}`} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* E-Commerce Price & Buy Now Footer */}
      <div className="px-6 pb-6 pt-4 mt-2 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
            One-time price
          </span>
          <span className="text-2xl font-black text-slate-900 tracking-tight">
            £{product.price.toFixed(2)}
          </span>
        </div>

        <Link
          to={`/contact?product=${encodeURIComponent(product.id)}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold shadow-xs transition-all active:scale-95"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Buy Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Card>
  );
}
