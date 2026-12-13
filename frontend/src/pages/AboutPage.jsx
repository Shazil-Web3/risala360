import React from 'react';
import {
  Building2,
  MapPin,
  ShieldCheck,
  Smartphone,
  Cpu,
  Database,
  CreditCard,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import CTASection from '../components/layout/CTASection';

export default function AboutPage() {
  const pillars = [
    {
      title: 'Mobile App Experience',
      description:
        'Built as an all-in-one kitchen, meal planner, workout, and hydration companion with 5-language and RTL support.',
      icon: Smartphone,
    },
    {
      title: 'AI Recipe & Photo Analysis',
      description:
        'Powered by Google Gemini API over HTTPS to turn fridge photos and pantry lists into local meal suggestions and calorie estimates.',
      icon: Cpu,
    },
    {
      title: 'Cloud Sync & Authentication',
      description:
        'Uses Supabase for secure user authentication and syncing of preferences, goals, grocery lists, and water intake logs.',
      icon: Database,
    },
    {
      title: 'Google Play Billing',
      description:
        'In-app purchases and subscriptions are handled via Google Play Billing and RevenueCat; Risala Global LLC never stores card numbers.',
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 bg-sky-50/30 min-h-screen">
      <SEO
        title={`About ${siteConfig.company.legalName} | ${siteConfig.app.name}`}
        description={`Learn about ${siteConfig.company.legalName}, based at Sharjah Media City (SHAMS), developer of ${siteConfig.app.name}.`}
      />

      {/* Page Hero */}
      <section className="pt-28 sm:pt-36 pb-12 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                Sharjah Media City (SHAMS) • UAE
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              About <span className="text-sky-600">{siteConfig.company.legalName}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {siteConfig.app.tagline}.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-sky-600" />
                License: {siteConfig.company.licenseNumber}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-600" />
                Sharjah Media City (SHAMS)
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                D-U-N-S: {siteConfig.company.dunsNumber}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Company Profile */}
      <Container>
        <div className="bg-white border border-sky-200 rounded-3xl p-8 sm:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <Badge variant="sky" size="sm">Developer Organization</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {siteConfig.app.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{siteConfig.company.legalName}</strong> is licensed at Sharjah Media City (SHAMS), Sharjah, United Arab Emirates (License No. {siteConfig.company.licenseNumber}, D-U-N-S {siteConfig.company.dunsNumber}).
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our flagship mobile application, <strong className="text-slate-900">{siteConfig.app.name}</strong>, brings together multi-language AI recipes, live serving &amp; macro scaling, pantry ingredient matching, photo calorie estimation, budget meal planning, cooking timers, workouts, and hydration tracking in a single experience.
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-50 to-white p-6 sm:p-8 rounded-2xl border border-sky-200 space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="/211.jpeg"
                  alt="RISALA360: Fitness Hub Logo"
                  className="w-12 h-12 rounded-2xl shadow-xs object-cover border border-sky-200 bg-white"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{siteConfig.company.legalName}</h3>
                  <p className="text-xs text-sky-700 font-semibold">{siteConfig.app.name}</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600 divide-y divide-sky-100">
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">Domain:</span>
                  <span className="font-bold text-slate-900">{siteConfig.company.domain}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">License Number:</span>
                  <span className="font-bold text-slate-900">{siteConfig.company.licenseNumber}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">D-U-N-S Number:</span>
                  <span className="font-bold text-slate-900">{siteConfig.company.dunsNumber}</span>
                </div>
                <div className="flex justify-between py-2 gap-4">
                  <span className="font-medium text-slate-500 shrink-0">Registered Address:</span>
                  <span className="font-semibold text-slate-900 text-right">{siteConfig.company.address.full}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">Support Email:</span>
                  <a href={`mailto:${siteConfig.company.email.support}`} className="text-sky-700 hover:underline font-semibold">
                    {siteConfig.company.email.support}
                  </a>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">Phone:</span>
                  <a href={`tel:+${siteConfig.company.phoneRaw}`} className="text-sky-700 hover:underline font-semibold">
                    {siteConfig.company.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Architecture & Infrastructure */}
      <Container>
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <Badge variant="sky" size="sm">App Infrastructure</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              How {siteConfig.app.name} Operates
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Built with trusted cloud, AI, and Google Play billing providers solely to run app features.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-6 rounded-2xl bg-white border border-sky-100 shadow-2xs space-y-3 hover:border-sky-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>

      <CTASection />
    </div>
  );
}
