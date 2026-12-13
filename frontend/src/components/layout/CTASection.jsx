import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Smartphone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function CTASection({
  title = 'Explore RISALA360: Fitness Hub',
  description = 'Your All-in-One AI Kitchen, Budget Meal Planner, Workout & Hydration Companion — built for everyday nutrition, cooking, and fitness organization.',
  primaryCtaText = 'Contact App Support',
  primaryCtaHref = '/contact',
  secondaryCtaText = 'Privacy & Data Deletion',
  secondaryCtaHref = '/privacy-policy',
}) {
  return (
    <section className="py-16 sm:py-20 bg-slate-950 text-white relative overflow-hidden border-t border-[#85CED1]/50">
      {/* Pre-Footer Background Image (clear visibility with dark scrim for readable text) */}
      <img
        src="/6.jpeg"
        alt="Seven-day budget meal plans in RISALA360: Fitness Hub"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/65 pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#85CED1] text-xs font-bold text-slate-900 shadow-xs">
            <Smartphone className="w-4 h-4 text-[#246f73]" />
            <span>{siteConfig.app.statusBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-sm">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              to={primaryCtaHref}
              className="w-full sm:w-auto font-bold shadow-lg"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
            <Button
              variant="white"
              size="lg"
              to={secondaryCtaHref}
              className="w-full sm:w-auto font-bold"
            >
              {secondaryCtaText}
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-100 font-semibold">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#85CED1]" />
              5 Languages + RTL Support
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#85CED1]" />
              Google Play Billing
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#85CED1]" />
              Easy Account &amp; Data Deletion
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
