import React from 'react';
import { Check, Sparkles, Clock } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import Badge from './Badge';

export default function PricingCard({
  plan,
  category = '',
}) {
  const isPopular = plan.popular;

  return (
    <Card
      className={`flex flex-col h-full p-8 sm:p-10 relative rounded-3xl overflow-visible ${
        isPopular
          ? 'border-2 border-emerald-600 shadow-xl shadow-emerald-600/10 bg-white ring-4 ring-emerald-50/80'
          : 'bg-white border border-slate-200/90 shadow-sm hover:shadow-lg transition-all'
      }`}
    >
      {/* Floating Most Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3.5 right-8 z-20">
          <span className="inline-flex items-center gap-1.5 bg-teal-700 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md tracking-wide border border-white/40">
            <Sparkles className="w-3.5 h-3.5 text-teal-100" />
            Featured Pack
          </span>
        </div>
      )}

      {/* Title & Description */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{plan.name}</h3>
          {category && !isPopular && <Badge variant="green" size="md">{category}</Badge>}
        </div>
        <p className="text-sm sm:text-base text-slate-600 mt-3 min-h-[44px] leading-relaxed">
          {plan.description}
        </p>
      </div>

      {/* Price */}
      <div className="my-6 pb-6 border-b border-slate-100">
        <div className="flex items-baseline gap-1.5">
          <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {plan.price}
          </span>
          <span className="text-base font-semibold text-slate-500">
            {plan.cadence || plan.period}
          </span>
        </div>
        {plan.timeline && (
          <div className="text-xs text-emerald-800 font-semibold mt-2.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{plan.timeline}</span>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="space-y-3.5 flex-1 mb-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Included Digital Features:
        </p>
        <ul className="space-y-3">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="font-medium">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="mt-auto">
        <Button
          to={`/contact?plan=${encodeURIComponent(plan.name)}`}
          variant={isPopular ? 'primary' : 'outline'}
          size="lg"
          className={`w-full font-bold shadow-xs ${
            isPopular
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 border-none'
              : 'border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-emerald-300'
          }`}
          withArrow
        >
          {plan.cta || plan.ctaText || 'Buy Now'}
        </Button>
      </div>
    </Card>
  );
}
