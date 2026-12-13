import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, FileText, Hash } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';

export default function Footer() {
  return (
    <footer className="bg-[#113436] text-[#d8f1f2] pt-16 pb-12 border-t-4 border-[#85CED1]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-sky-900/80">
          {/* Company Brand & Official Console Verification Details */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 select-none">
              <img
                src="/risala.png"
                alt="RISALA360: Fitness Hub Logo"
                className="w-10 h-10 rounded-xl object-cover border border-sky-700 shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-lg tracking-tight">
                  {siteConfig.company.legalName}
                </span>
                <span className="text-[11px] font-bold text-[#85CED1] tracking-wider uppercase">
                  {siteConfig.app.name}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-sky-200/80 leading-relaxed max-w-sm">
              {siteConfig.app.tagline}.
            </p>

            <div className="pt-2 space-y-2 text-xs text-sky-200/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#85CED1] shrink-0 mt-0.5" />
                <span>{siteConfig.company.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#85CED1] shrink-0" />
                <a href={`mailto:${siteConfig.company.email.support}`} className="hover:text-white transition-colors">
                  Support Email: {siteConfig.company.email.support}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#85CED1] shrink-0" />
                <a href={`tel:+${siteConfig.company.phoneRaw}`} className="hover:text-white transition-colors">
                  {siteConfig.company.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#85CED1] shrink-0" />
                <span>License No: {siteConfig.company.licenseNumber}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Hash className="w-4 h-4 text-[#85CED1] shrink-0" />
                <span>D-U-N-S Number: {siteConfig.company.dunsNumber}</span>
              </div>
            </div>
          </div>

          {/* Core App Features */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              App Features
            </h4>
            <ul className="space-y-2 text-xs text-sky-200/80">
              {siteConfig.appFeatures.map((feature) => (
                <li key={feature.id}>
                  <Link to={`/services#${feature.id}`} className="hover:text-white transition-colors">
                    {feature.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* App & Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Information
            </h4>
            <ul className="space-y-2 text-xs text-sky-200/80">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About {siteConfig.company.legalName}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  App Overview &amp; Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Google Play &amp; Subscriptions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Google Play Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Policies &amp; Safety
            </h4>
            <ul className="space-y-2 text-xs text-sky-200/80">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/account-deletion" className="hover:text-white transition-colors">
                  Account &amp; Data Deletion
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Health Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition-colors">
                  Google Play Billing Policy
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#85CED1]/15 text-[10px] font-semibold text-[#85CED1] border border-[#85CED1]/40">
                <ShieldCheck className="w-3.5 h-3.5 text-[#85CED1]" />
                SHAMS License {siteConfig.company.licenseNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-300/80">
          <div>
            © {siteConfig.company.copyrightYear} {siteConfig.company.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span>Sharjah Media City (SHAMS), UAE</span>
            <span>D-U-N-S: {siteConfig.company.dunsNumber}</span>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/account-deletion" className="hover:text-white">Account Deletion</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
