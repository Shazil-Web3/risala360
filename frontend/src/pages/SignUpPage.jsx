import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { useToast } from '../hooks/useToast';
import { User, Mail, ArrowRight, CheckCircle2, Smartphone } from 'lucide-react';

export default function SignUpPage() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    language: 'English',
    agreeTerms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      addToast('Please confirm agreement with the Terms of Service and Privacy Policy.', 'error');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      addToast(`Early access notification registered for ${siteConfig.app.name}.`, 'success');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-sky-50/40 py-24 sm:py-32 flex items-center">
      <SEO
        title={`App Updates | ${siteConfig.app.name}`}
        description={`Sign up for feature updates for ${siteConfig.app.name}.`}
      />

      <Container size="sm">
        <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mx-auto">
              <Smartphone className="w-6 h-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              App Updates &amp; Newsletter
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {siteConfig.app.name} ({siteConfig.app.statusBadge})
            </p>
          </div>

          {isSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">You&apos;re on the List</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                We will send app updates for {siteConfig.app.name} to <strong>{formData.email}</strong>.
              </p>
              <Button variant="primary" to="/" className="mt-2 text-xs">
                Return Home
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Preferred Recipe Language</label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none bg-white transition"
                >
                  <option value="English">English</option>
                  <option value="Urdu">Urdu (RTL)</option>
                  <option value="Arabic">Arabic (RTL)</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Spanish">Spanish</option>
                </select>
              </div>

              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  id="agreeTerms"
                  required
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="rounded text-sky-600 focus:ring-sky-500 mt-1 cursor-pointer w-4 h-4"
                />
                <label htmlFor="agreeTerms" className="text-xs text-slate-600 leading-normal cursor-pointer">
                  I agree to the{' '}
                  <Link to="/terms" className="text-sky-700 hover:underline font-semibold">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy-policy" className="text-sky-700 hover:underline font-semibold">
                    Privacy Policy
                  </Link>.
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                className="w-full text-xs sm:text-sm font-bold shadow-xs mt-2"
              >
                {isSubmitting ? 'Submitting...' : 'Subscribe to Updates'}
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
}
