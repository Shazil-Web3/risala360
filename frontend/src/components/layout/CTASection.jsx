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
    <section className="py-16 sm:py-20 bg-gradient-to-br from-sky-600 via-sky-500 to-blue-600 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-white/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white backdrop-blur-xs">
            <Smartphone className="w-4 h-4" />
            <span>{siteConfig.app.statusBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-sky-50 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              variant="white"
              size="lg"
              to={primaryCtaHref}
              className="w-full sm:w-auto font-bold text-sky-900 shadow-lg"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              to={secondaryCtaHref}
              className="w-full sm:w-auto bg-sky-700/40 border-white/30 text-white hover:bg-sky-700/70"
            >
              {secondaryCtaText}
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-sky-50">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-white" />
              5 Languages + RTL Support
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-white" />
              Google Play Billing
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-white" />
              Easy Account &amp; Data Deletion
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
