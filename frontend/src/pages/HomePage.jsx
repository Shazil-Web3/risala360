import React from 'react';
import { Link } from 'react-router-dom';
import {
  Languages,
  Calculator,
  UtensilsCrossed,
  Camera,
  Wallet,
  Timer,
  AlertTriangle,
  ShieldCheck,
  Trash2,
  ArrowRight,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import FAQAccordion from '../components/ui/FAQAccordion';
import CTASection from '../components/layout/CTASection';

const featureIconMap = {
  Languages,
  Calculator,
  UtensilsCrossed,
  Camera,
  Wallet,
  Timer,
};

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-24">
      <SEO
        title={siteConfig.app.name}
        description={siteConfig.app.tagline}
      />

      {/* 1. Top Header (Hero Section) */}
      <section className="relative pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden bg-slate-950 border-b border-[#85CED1]/50">
        {/* Background Food Image (clear visibility with light dark scrim for text contrast) */}
        <img
          src="/3.jpeg"
          alt="RISALA360: Fitness Hub — Cook in your own language"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65 pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] drop-shadow-sm">
              RISALA360:{' '}
              <span className="text-[#85CED1]">
                Fitness Hub
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-100 leading-relaxed max-w-2xl mx-auto font-medium drop-shadow-xs">
              {siteConfig.app.tagline}
            </p>

            {/* Quick Capability Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 border border-[#85CED1]/70 text-xs font-semibold text-slate-900 shadow-xs">
                <Languages className="w-3.5 h-3.5 text-[#246f73]" />
                5 Languages + RTL
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 border border-[#85CED1]/70 text-xs font-semibold text-slate-900 shadow-xs">
                <Calculator className="w-3.5 h-3.5 text-[#246f73]" />
                1–20+ Serving Macros
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 border border-[#85CED1]/70 text-xs font-semibold text-slate-900 shadow-xs">
                <Camera className="w-3.5 h-3.5 text-[#246f73]" />
                AI Photo Check
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 border border-[#85CED1]/70 text-xs font-semibold text-slate-900 shadow-xs">
                <Timer className="w-3.5 h-3.5 text-[#246f73]" />
                Workouts &amp; Hydration
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#85CED1] hover:bg-[#6ec1c5] text-slate-950 text-sm font-bold shadow-md transition-all"
              >
                <span>Explore App Features</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/95 border border-[#85CED1] hover:bg-white text-slate-900 text-sm font-bold shadow-xs transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#246f73]" />
                <span>Privacy Policy</span>
              </a>
              <a
                href="#account-deletion"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/95 border border-[#85CED1] hover:bg-white text-slate-900 text-sm font-bold shadow-xs transition-colors"
              >
                <Trash2 className="w-4 h-4 text-[#246f73]" />
                <span>Account Deletion</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Core App Features (6 Short Bullet Points) */}
      <section id="features" className="py-4 sm:py-8">
        <Container>
          <SectionHeading
            badge="Core App Features"
            badgeVariant="sky"
            title="Built for Everyday Kitchen & Fitness"
            subtitle="Everything inside RISALA360: Fitness Hub is organized to support daily cooking, nutrition tracking, workouts, and hydration."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {siteConfig.appFeatures.map((feature) => {
              const IconComponent = featureIconMap[feature.icon] || Languages;
              return (
                <Card
                  key={feature.id}
                  className="p-6 sm:p-7 bg-white border border-[#85CED1]/50 rounded-2xl shadow-xs hover:shadow-md hover:border-[#85CED1] transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#85CED1]/25 border border-[#85CED1] flex items-center justify-center text-[#1c575a]">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-sky-50">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* App Screenshots Preview Strip */}
      <section className="py-4">
        <Container>
          <SectionHeading
            badge="App Preview"
            badgeVariant="sky"
            title="Inside RISALA360: Fitness Hub"
            subtitle="Real screens from the mobile app: multi-language recipes, pantry ingredient matching, AI Photo Check, 7-day budget plans, and saved profiles."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {[
              { src: '/3.jpeg', label: 'Cook in Your Language' },
              { src: '/4.jpeg', label: 'My Kitchen Finder' },
              { src: '/5.jpeg', label: 'AI Photo Check' },
              { src: '/6.jpeg', label: '7-Day Budget Plans' },
              { src: '/7.jpeg', label: 'Saved Recipes & Profile' },
            ].map((shot) => (
              <div
                key={shot.src}
                className="group bg-white border border-[#85CED1]/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#85CED1] transition-all"
              >
                <div className="aspect-[9/18] overflow-hidden bg-slate-100">
                  <img
                    src={shot.src}
                    alt={shot.label}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 text-center bg-[#eef9f9] border-t border-[#85CED1]/40">
                  <span className="text-xs font-bold text-slate-900">{shot.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Health & AI Disclaimer Box */}
      <section id="disclaimer">
        <Container size="narrow">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#85CED1]/20 border-2 border-[#85CED1] shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#85CED1] text-slate-950 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Health, Nutrition &amp; AI Disclaimer
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {siteConfig.healthDisclaimer}
            </p>
          </div>
        </Container>
      </section>

      {/* 4. Privacy Policy & Account Deletion Sections (Directly Scannable on Homepage) */}
      <section id="privacy-policy" className="py-12 bg-[#85CED1]/15 border-y border-[#85CED1]/40">
        <Container>
          <div className="max-w-4xl mx-auto space-y-10">
            {/* Privacy Policy Card */}
            <Card className="p-6 sm:p-10 bg-white border border-sky-200 rounded-3xl shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      Privacy Policy for RISALA360: Fitness Hub
                    </h2>
                    <p className="text-xs font-semibold text-sky-700">
                      Effective Date: {siteConfig.privacyPolicy.effectiveDate}
                    </p>
                  </div>
                </div>
                <Link
                  to="/privacy-policy"
                  className="text-xs font-bold text-sky-600 hover:text-sky-800 hover:underline shrink-0"
                >
                  Open Full Page →
                </Link>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {siteConfig.privacyPolicy.intro}
              </p>

              <ul className="space-y-3 text-sm text-slate-700">
                {siteConfig.privacyPolicy.items.map((item) => (
                  <li key={item.title} className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100">
                    <strong className="text-slate-900 block mb-1">{item.title}</strong>
                    <span className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Account & Data Deletion Policy Card */}
            <Card
              id="account-deletion"
              className="p-6 sm:p-10 bg-white border border-sky-200 rounded-3xl shadow-xs space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      Account &amp; Data Deletion – RISALA360: Fitness Hub
                    </h2>
                  </div>
                </div>
                <Link
                  to="/account-deletion"
                  className="text-xs font-bold text-sky-600 hover:text-sky-800 hover:underline shrink-0"
                >
                  Open Deletion Page →
                </Link>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {siteConfig.accountDeletion.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {siteConfig.accountDeletion.methods.map((method) => (
                  <div
                    key={method.title}
                    className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2"
                  >
                    <h3 className="font-bold text-slate-900 text-sm">{method.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {method.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${siteConfig.company.email.support}?subject=Delete%20My%20Account`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#85CED1] hover:bg-[#6ec1c5] text-slate-950 text-xs font-bold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Deletion Request ({siteConfig.company.email.support})
                </a>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-8">
        <Container size="narrow">
          <SectionHeading
            badge="FAQ"
            badgeVariant="sky"
            title="Common Questions"
            subtitle="Answers regarding RISALA360: Fitness Hub features, data privacy, and account management."
          />

          <FAQAccordion items={siteConfig.faqs} />
        </Container>
      </section>

      <CTASection />
    </div>
  );
}
