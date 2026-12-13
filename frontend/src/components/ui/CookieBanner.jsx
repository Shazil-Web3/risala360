import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Sliders, X } from 'lucide-react';
import Button from './Button';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);

  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    functional: true,
    marketing: false,
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('risala360_cookie_consent');
    if (!savedConsent) {
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allApproved = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
      timestamp: new Date().toISOString(),
      action: 'accept_all',
    };
    localStorage.setItem('risala360_cookie_consent', JSON.stringify(allApproved));
    setShowBanner(false);
  };

  const handleRejectNonEssential = () => {
    const essentialOnly = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      action: 'reject_optional',
    };
    localStorage.setItem('risala360_cookie_consent', JSON.stringify(essentialOnly));
    setShowBanner(false);
  };

  const handleSaveCustom = () => {
    const custom = {
      ...preferences,
      essential: true,
      timestamp: new Date().toISOString(),
      action: 'custom',
    };
    localStorage.setItem('risala360_cookie_consent', JSON.stringify(custom));
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent management"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-2xl border border-sky-200/90 p-5 sm:p-7 pointer-events-auto transition-all">
        {!showCustomize ? (
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600">
                  <Cookie className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  Cookie &amp; Privacy Notice
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We use essential cookies and browser storage to keep this website secure and remember your preferences.{' '}
                <Link to="/cookie-policy" className="text-sky-700 hover:text-sky-900 underline font-medium">
                  Cookie Policy
                </Link>
                {' & '}
                <Link to="/privacy-policy" className="text-sky-700 hover:text-sky-900 underline font-medium">
                  Privacy Policy
                </Link>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
              <button
                onClick={() => setShowCustomize(true)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors cursor-pointer"
              >
                Customize
              </button>
              <button
                onClick={handleRejectNonEssential}
                className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Reject Optional
              </button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleAcceptAll}
                className="text-xs shadow-xs bg-sky-500 hover:bg-sky-600 text-white"
              >
                Accept All
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-sky-600" />
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                  Manage Cookie Preferences
                </h4>
              </div>
              <button
                onClick={() => setShowCustomize(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label="Close preferences"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl border border-sky-200 bg-sky-50/50 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <span>Essential Cookies</span>
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-1.5 py-0.5 rounded">Always Active</span>
                  </div>
                  <p className="text-slate-500 leading-normal text-[11px]">
                    Required for core website security and page navigation.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={true}
                  disabled
                  className="rounded text-sky-600 mt-1 cursor-not-allowed"
                />
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Performance &amp; Analytics</div>
                  <p className="text-slate-500 leading-normal text-[11px]">
                    Helps us understand how visitors browse RISALA360: Fitness Hub pages.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences((p) => ({ ...p, analytics: e.target.checked }))}
                  className="rounded text-sky-600 focus:ring-sky-500 mt-1 cursor-pointer w-4 h-4"
                />
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Functional Preferences</div>
                  <p className="text-slate-500 leading-normal text-[11px]">
                    Stores your UI display settings and support form draft state.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={(e) => setPreferences((p) => ({ ...p, functional: e.target.checked }))}
                  className="rounded text-sky-600 focus:ring-sky-500 mt-1 cursor-pointer w-4 h-4"
                />
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Optional Updates</div>
                  <p className="text-slate-500 leading-normal text-[11px]">
                    Remembers Google Play launch notification preferences.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences((p) => ({ ...p, marketing: e.target.checked }))}
                  className="rounded text-sky-600 focus:ring-sky-500 mt-1 cursor-pointer w-4 h-4"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowCustomize(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Back
              </button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveCustom}
                className="text-xs bg-sky-500 hover:bg-sky-600 text-white"
              >
                Save Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
