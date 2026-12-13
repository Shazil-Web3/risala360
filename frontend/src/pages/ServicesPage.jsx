import React from 'react';
import {
  Languages,
  Calculator,
  UtensilsCrossed,
  Camera,
  Wallet,
  Timer,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import CTASection from '../components/layout/CTASection';

const featureIconMap = {
  Languages,
  Calculator,
  UtensilsCrossed,
  Camera,
  Wallet,
  Timer,
};

const featureImageMap = {
  'multi-language-recipes': '/3.jpeg',
  'portion-calorie-calculator': '/3.jpeg',
  'ingredient-finder': '/4.jpeg',
  'ai-photo-check': '/5.jpeg',
  'country-budget-diet': '/6.jpeg',
  'timers-workouts-water': '/7.jpeg',
};

export default function ServicesPage() {
  return (
    <div className="space-y-16 sm:space-y-20 pt-24 sm:pt-32 bg-sky-50/30 min-h-screen">
      <SEO
        title={`App Features | ${siteConfig.app.name}`}
        description={`Explore the 6 core features of ${siteConfig.app.name}: multi-language AI recipes, portion & calorie calculator, kitchen ingredient finder, AI Photo Check, budget diet plans, timers, workouts, and water reminders.`}
      />

      <section>
        <Container>
          <SectionHeading
            badge="RISALA360: Fitness Hub"
            badgeVariant="sky"
            title="Core Application Features"
            subtitle={siteConfig.app.tagline}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {siteConfig.appFeatures.map((feature) => {
              const IconComponent = featureIconMap[feature.icon] || Languages;
              const previewImg = featureImageMap[feature.id];
              return (
                <Card
                  key={feature.id}
                  id={feature.id}
                  className="bg-white border border-[#85CED1]/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#85CED1] transition-all flex flex-col justify-between"
                >
                  {previewImg && (
                    <div className="h-52 overflow-hidden bg-[#eef9f9] border-b border-[#85CED1]/40">
                      <img
                        src={previewImg}
                        alt={feature.title}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#85CED1]/25 border border-[#85CED1] flex items-center justify-center text-[#1c575a]">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">{feature.title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-sky-50">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-[#246f73] shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section>
        <Container size="narrow">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#85CED1]/20 border-2 border-[#85CED1] space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#85CED1] text-slate-950 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Health, Nutrition &amp; AI Disclaimer
              </h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {siteConfig.healthDisclaimer}
            </p>
          </div>
        </Container>
      </section>

      <CTASection />
    </div>
  );
}
