import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Lock,
  FileText,
  Hash,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useToast } from '../hooks/useToast';

export default function ContactPage() {
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    topic: 'General App Support',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      addToast(
        `Your message has been received. Our support team at ${siteConfig.company.email.support} will reply shortly.`,
        'success'
      );
    }, 800);
  };

  return (
    <div className="space-y-16 sm:space-y-20 bg-sky-50/30 min-h-screen">
      <SEO
        title={`App Support & Contact | ${siteConfig.app.name}`}
        description={`Contact ${siteConfig.company.legalName} for ${siteConfig.app.name} app support, privacy questions, or account deletion requests.`}
      />

      {/* Page Hero */}
      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                App Support &amp; Privacy Desk
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              App <span className="text-sky-600">Support</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Questions about {siteConfig.app.name}, Google Play subscriptions, privacy, or account &amp; data deletion? Reach our support desk below.
            </p>
          </div>
        </Container>
      </section>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Developer Details</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Official publisher contact for {siteConfig.app.name}
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Registered Office</div>
                    <div className="text-slate-600 mt-0.5 leading-relaxed">
                      {siteConfig.company.address.full}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Support Email</div>
                    <a
                      href={`mailto:${siteConfig.company.email.support}`}
                      className="text-sky-700 hover:underline font-semibold block mt-0.5"
                    >
                      {siteConfig.company.email.support}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Phone</div>
                    <a
                      href={`tel:+${siteConfig.company.phoneRaw}`}
                      className="text-sky-700 hover:underline font-semibold block mt-0.5"
                    >
                      {siteConfig.company.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Company / License Number</div>
                    <div className="text-slate-600 mt-0.5">{siteConfig.company.licenseNumber}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Hash className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">D-U-N-S Number</div>
                    <div className="text-slate-600 mt-0.5">{siteConfig.company.dunsNumber}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Support Hours</div>
                    <div className="text-slate-600 mt-0.5">{siteConfig.company.workingHours}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>Account &amp; Privacy Support</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                  For account deletion requests, email {siteConfig.company.email.support} with the subject &quot;Delete My Account&quot;.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Support Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-10 shadow-xs">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Message Received</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting <strong className="text-slate-900">{siteConfig.company.legalName}</strong>. Our support team will respond to <strong className="text-slate-900">{formData.email}</strong>.
                  </p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-4">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-bold text-slate-900 text-xl">
                      Send a Support Inquiry
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Need help with {siteConfig.app.name}? Fill out the form below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Topic *</label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none bg-white transition"
                    >
                      <option value="General App Support">General App Support</option>
                      <option value="AI Recipes & Photo Check">AI Recipes &amp; Photo Check</option>
                      <option value="Google Play Subscription & Billing">Google Play Subscription &amp; Billing</option>
                      <option value="Privacy Question">Privacy Policy Question</option>
                      <option value="Delete My Account">Delete My Account</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can our support team assist you?"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-sky-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition resize-y"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full text-sm font-bold shadow-sm bg-sky-500 hover:bg-sky-600 text-white"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Support Message'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Handled privately by {siteConfig.company.legalName}.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
