import React, { useState } from 'react';
import { Trash2, Mail, ShieldCheck, CheckCircle2, Smartphone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useToast } from '../hooks/useToast';

export default function AccountDeletionPage() {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    addToast(
      `Deletion request logged for ${email}. You can also email support@risala360.com with subject "Delete My Account".`,
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-sky-50/40 pb-20">
      <SEO
        title={`Account & Data Deletion | ${siteConfig.app.name}`}
        description={`Instructions to permanently delete your ${siteConfig.app.name} account and all associated data from ${siteConfig.company.legalName}.`}
      />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                Data Safety &amp; User Rights
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Account &amp;{' '}
              <span className="text-sky-600">Data Deletion</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Account &amp; Data Deletion – {siteConfig.app.name}
            </p>
          </div>
        </Container>
      </section>

      <Container className="pt-12">
        <div className="max-w-3xl mx-auto bg-white border border-sky-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                <Trash2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                How to Permanently Delete Your Account
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {siteConfig.accountDeletion.intro}
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Smartphone className="w-4 h-4 text-sky-600" />
                <span>Option 1: In-App Deletion</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {siteConfig.accountDeletion.methods[0].text}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Mail className="w-4 h-4 text-sky-600" />
                <span>Option 2: Email Deletion Request</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {siteConfig.accountDeletion.methods[1].text}
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${siteConfig.company.email.support}?subject=Delete%20My%20Account`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#85CED1] hover:bg-[#6ec1c5] text-slate-950 text-xs font-bold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Email to {siteConfig.company.email.support}
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-sky-100 pt-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Data Deleted Upon Request
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Account profile, registered email address, language &amp; country preferences</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
                <span>Saved recipes, weight goals, budget diet plans, grocery lists, and water intake logs</span>
              </li>
            </ul>
          </div>

          <div className="border-t border-sky-100 pt-6">
            {submitted ? (
              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-sky-600 mx-auto" />
                <p className="font-bold text-slate-900 text-sm">
                  Request Noted for {email}
                </p>
                <p className="text-xs text-slate-600">
                  For verification, please also email{' '}
                  <a
                    href={`mailto:${siteConfig.company.email.support}?subject=Delete%20My%20Account`}
                    className="text-sky-700 font-semibold underline"
                  >
                    {siteConfig.company.email.support}
                  </a>{' '}
                  from your registered email address with the subject &quot;Delete My Account&quot;.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <label className="block text-xs font-bold text-slate-700">
                  Submit Registered Email for Account Deletion Assistance
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your-registered-email@example.com"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Button type="submit" variant="primary" size="md">
                    Request Account Deletion
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
