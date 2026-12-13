import React from 'react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import { ShieldCheck, CreditCard } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-sky-50/40 pb-20">
      <SEO
        title={`Google Play Billing & Refund Policy | ${siteConfig.app.name}`}
        description={`Subscription management, Google Play Billing, and refund policy for ${siteConfig.app.name} by ${siteConfig.company.legalName}.`}
      />

      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                Google Play Billing
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Billing &amp; <span className="text-sky-600">Refund Policy</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              How subscriptions, in-app purchases, cancellations, and refunds are handled for {siteConfig.app.name}.
            </p>
          </div>
        </Container>
      </section>

      <Container className="pt-12">
        <div className="max-w-4xl mx-auto bg-white border border-sky-200 rounded-3xl p-6 sm:p-12 shadow-xs space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xl">
              <CreditCard className="w-5 h-5 text-sky-600" />
              <h2>01. Google Play Billing Processing</h2>
            </div>
            <p>
              All subscriptions and in-app purchases in <strong className="text-slate-900">{siteConfig.app.name}</strong> are processed securely through <strong>Google Play Billing</strong> (using RevenueCat / Google Play for subscription status). {siteConfig.company.legalName} does not collect or store your credit card or banking information.
            </p>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xl">
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <h2>02. Managing Subscriptions &amp; Refunds</h2>
            </div>
            <p>
              You can cancel or manage your subscription at any time through your Google Play Store account under <em>Payments &amp; subscriptions</em>. Refund requests for Google Play Billing purchases follow Google Play&apos;s refund policies and can also be assisted by contacting{' '}
              <a href={`mailto:${siteConfig.company.email.support}`} className="text-sky-700 hover:underline">
                {siteConfig.company.email.support}
              </a>.
            </p>
          </section>

          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs sm:text-sm space-y-1">
            <div><strong>Developer:</strong> {siteConfig.company.legalName}</div>
            <div><strong>Address:</strong> {siteConfig.company.address.full}</div>
            <div><strong>Support Email:</strong> {siteConfig.company.email.support}</div>
            <div><strong>Phone:</strong> {siteConfig.company.phone}</div>
          </div>
        </div>
      </Container>
    </div>
  );
}
