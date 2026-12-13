import React from 'react';
import { Smartphone, ShieldCheck, CheckCircle2, CreditCard } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import FAQAccordion from '../components/ui/FAQAccordion';
import CTASection from '../components/layout/CTASection';

export default function PricingPage() {
  return (
    <div className="space-y-16 sm:space-y-20 bg-sky-50/30 min-h-screen">
      <SEO
        title={`Google Play & Subscriptions | ${siteConfig.app.name}`}
        description={`Information about ${siteConfig.app.name} availability and secure Google Play Billing subscriptions.`}
      />

      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                {siteConfig.app.statusBadge}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              App Access &amp;{' '}
              <span className="text-sky-600">Google Play Billing</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {siteConfig.app.name} is distributed on Android via Google Play. All optional subscriptions and in-app purchases are handled directly through Google Play Billing.
            </p>
          </div>
        </Container>
      </section>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-center">
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            <Card className="p-8 bg-white border border-[#85CED1]/60 rounded-3xl space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#85CED1]/25 border border-[#85CED1] flex items-center justify-center text-[#1c575a]">
                <Smartphone className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Google Play Release</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Access {siteConfig.app.name} on Android through Google Play.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>Multi-language recipe &amp; RTL display support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>Dynamic serving &amp; macro calculator</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>Daily hydration, workout &amp; timer tools</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 bg-white border border-[#85CED1]/60 rounded-3xl space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#85CED1]/25 border border-[#85CED1] flex items-center justify-center text-[#1c575a]">
                <CreditCard className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Secure Play Billing</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Subscriptions and in-app purchases are processed exclusively through Google Play Billing and managed via RevenueCat.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>No credit card or banking data stored by {siteConfig.company.legalName}</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>Manage or cancel anytime in Google Play Store</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#246f73] shrink-0" />
                  <span>Transparent regional pricing displayed inside Google Play</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#85CED1]/70 shadow-md bg-white max-w-xs mx-auto">
              <img
                src="/7.jpeg"
                alt="RISALA360: Fitness Hub Profile and Google Play Billing via RevenueCat"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </Container>

      <Container>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <Badge variant="sky" size="sm">FAQ</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={siteConfig.faqs} />
        </div>
      </Container>

      <CTASection />
    </div>
  );
}
