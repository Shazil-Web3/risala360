import React from 'react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import { Scale, Shield, FileCheck, AlertTriangle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-sky-50/40 pb-20">
      <SEO
        title={`Terms of Service & Health Disclaimer | ${siteConfig.app.name}`}
        description={`Terms of Service and Health, Nutrition & AI Disclaimer for ${siteConfig.app.name} operated by ${siteConfig.company.legalName}.`}
      />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                App Terms &amp; AI Disclaimer
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Terms of <span className="text-sky-600">Service</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Terms governing the use of {siteConfig.app.name}.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-sky-600" />
                Effective: {siteConfig.app.effectiveDate}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-sky-600" />
                Sharjah Media City (SHAMS), UAE
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-sky-600" />
                License: {siteConfig.company.licenseNumber}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="pt-12">
        <div className="max-w-4xl mx-auto bg-white border border-sky-200 rounded-3xl p-6 sm:p-12 shadow-xs space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
          {/* Health & AI Disclaimer Box */}
          <div className="p-6 rounded-2xl bg-sky-50 border-2 border-sky-200 space-y-2">
            <div className="flex items-center gap-2 font-extrabold text-slate-900">
              <AlertTriangle className="w-5 h-5 text-sky-600 shrink-0" />
              <span>Health, Nutrition &amp; AI Disclaimer – {siteConfig.app.name}</span>
            </div>
            <p className="text-sm text-slate-700">{siteConfig.healthDisclaimer}</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">01. Operator Information</h2>
            <p>
              {siteConfig.app.name} and the website {siteConfig.company.domain} are operated by{' '}
              <strong className="text-slate-900">{siteConfig.company.legalName}</strong>, registered at{' '}
              {siteConfig.company.address.full} (License No. {siteConfig.company.licenseNumber}, D-U-N-S {siteConfig.company.dunsNumber}).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">02. Eligibility &amp; Acceptable Use</h2>
            <p>
              {siteConfig.app.name} is not intended for children under 13. Users agree to use the application for personal, non-commercial meal planning, fitness, and hydration tracking purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">03. Subscriptions &amp; Google Play Billing</h2>
            <p>
              All subscriptions and in-app purchases are processed securely through Google Play Billing. We do not collect or store your credit card or banking information. Subscription renewals and cancellations are managed directly through your Google Play account settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">04. Account Termination &amp; Data Deletion</h2>
            <p>
              You may delete your account at any time inside the app (Settings / Profile → Delete Account) or by emailing{' '}
              <a href={`mailto:${siteConfig.company.email.support}`} className="text-sky-700 hover:underline">
                {siteConfig.company.email.support}
              </a>{' '}
              with the subject &quot;Delete My Account&quot;.
            </p>
          </section>

          <div className="p-6 rounded-2xl bg-slate-50 border border-sky-100 text-xs sm:text-sm space-y-1">
            <div><strong>Company:</strong> {siteConfig.company.legalName}</div>
            <div><strong>Address:</strong> {siteConfig.company.address.full}</div>
            <div><strong>Support Email:</strong> {siteConfig.company.email.support}</div>
            <div><strong>Phone:</strong> {siteConfig.company.phone}</div>
          </div>
        </div>
      </Container>
    </div>
  );
}
