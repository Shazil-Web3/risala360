import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import { Shield, Lock, FileText } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-sky-50/40 pb-20">
      <SEO
        title={`Privacy Policy | ${siteConfig.app.name}`}
        description={`Privacy Policy for ${siteConfig.app.name} operated by ${siteConfig.company.legalName}. Effective Date: ${siteConfig.privacyPolicy.effectiveDate}.`}
      />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                Privacy &amp; Data Protection
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Privacy <span className="text-sky-600">Policy</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Privacy Policy for {siteConfig.app.name} • Effective Date: {siteConfig.privacyPolicy.effectiveDate}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-sky-600" />
                {siteConfig.company.legalName}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-sky-600" />
                HTTPS Encrypted Photo Analysis
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-sky-600" />
                Effective: {siteConfig.privacyPolicy.effectiveDate}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Container className="pt-12">
        <div className="max-w-4xl mx-auto bg-white border border-sky-200 rounded-3xl p-6 sm:p-12 shadow-xs space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          <div className="space-y-3 border-b border-sky-100 pb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Privacy Policy for {siteConfig.app.name}
            </h2>
            <p className="text-xs font-bold text-sky-700 uppercase tracking-wider">
              Effective Date: {siteConfig.privacyPolicy.effectiveDate}
            </p>
            <p>{siteConfig.privacyPolicy.intro}</p>
          </div>

          <div className="space-y-6">
            {siteConfig.privacyPolicy.items.map((item, idx) => (
              <section key={item.title} className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-600 pl-10">{item.text}</p>
              </section>
            ))}
          </div>

          {/* Embedded Account Deletion Summary */}
          <div className="p-6 rounded-2xl bg-sky-50 border border-sky-200 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">
              Account &amp; Data Deletion
            </h3>
            <p className="text-sm text-slate-600">
              {siteConfig.accountDeletion.intro}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
              {siteConfig.accountDeletion.methods.map((m) => (
                <li key={m.title}>
                  <strong>{m.title}:</strong> {m.text}
                </li>
              ))}
            </ul>
            <div className="pt-1">
              <Link
                to="/account-deletion"
                className="text-xs font-bold text-sky-700 hover:underline"
              >
                View full Account &amp; Data Deletion page →
              </Link>
            </div>
          </div>

          {/* Operator Info */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-sky-100 text-xs sm:text-sm space-y-1">
            <div><strong>Developer / Operator:</strong> {siteConfig.company.legalName}</div>
            <div><strong>Address:</strong> {siteConfig.company.address.full}</div>
            <div><strong>License Number:</strong> {siteConfig.company.licenseNumber}</div>
            <div><strong>D-U-N-S Number:</strong> {siteConfig.company.dunsNumber}</div>
            <div>
              <strong>Support Email:</strong>{' '}
              <a href={`mailto:${siteConfig.company.email.support}`} className="text-sky-700 hover:underline">
                {siteConfig.company.email.support}
              </a>
            </div>
            <div>
              <strong>Phone:</strong>{' '}
              <a href={`tel:+${siteConfig.company.phoneRaw}`} className="text-sky-700 hover:underline">
                {siteConfig.company.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
