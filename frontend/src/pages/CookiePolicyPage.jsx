import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useToast } from '../hooks/useToast';

export default function CookiePolicyPage() {
  const { addToast } = useToast();
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    functional: true,
    marketing: false,
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('risala360_cookie_consent');
    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);
        setPreferences({
          essential: true,
          analytics: !!parsed.analytics,
          functional: parsed.functional !== undefined ? !!parsed.functional : true,
          marketing: !!parsed.marketing,
        });
      } catch (e) {
        // default
      }
    }
  }, []);

  const handleSave = () => {
    const updated = {
      ...preferences,
      essential: true,
      timestamp: new Date().toISOString(),
      action: 'policy_update',
    };
    localStorage.setItem('risala360_cookie_consent', JSON.stringify(updated));
    addToast('Cookie preferences successfully updated.', 'success');
  };

  const handleReset = () => {
    const reset = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      action: 'reset_essential',
    };
    setPreferences(reset);
    localStorage.setItem('risala360_cookie_consent', JSON.stringify(reset));
    addToast('Preferences reset to Essential Only.', 'info');
  };

  return (
    <div className="min-h-screen bg-sky-50/40 pb-20">
      <SEO
        title={`Cookie Policy | ${siteConfig.app.name}`}
        description={`Cookie and browser storage disclosure for ${siteConfig.company.domain} operated by ${siteConfig.company.legalName}.`}
      />

      <section className="pt-28 sm:pt-36 pb-10 bg-gradient-to-b from-sky-100/80 via-sky-50/40 to-white border-b border-sky-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex justify-center">
              <Badge variant="sky" size="md">
                Browser Storage &amp; Privacy
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Cookie <span className="text-sky-600">Policy</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              How {siteConfig.company.legalName} uses cookies and browser storage on {siteConfig.company.domain}.
            </p>
          </div>
        </Container>
      </section>

      <Container className="pt-12">
        <div className="max-w-4xl mx-auto bg-white border border-sky-200 rounded-3xl p-6 sm:p-12 shadow-xs space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              01. What Are Cookies &amp; Local Storage?
            </h2>
            <p>
              Cookies and browser local storage are small text files stored on your device when visiting {siteConfig.company.domain}. They help keep navigation reliable and remember your cookie consent preferences.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              02. Manage Your Cookie Settings
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl border border-sky-200 bg-sky-50/50 flex items-start justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <span>Strictly Necessary</span>
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-1.5 py-0.5 rounded">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Core website security and routing functionality.
                  </p>
                </div>
                <input type="checkbox" checked disabled className="rounded text-sky-600 mt-1" />
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-start justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Performance &amp; Analytics</div>
                  <p className="text-xs text-slate-500 mt-1">
                    Aggregated site telemetry to monitor page stability.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences((p) => ({ ...p, analytics: e.target.checked }))}
                  className="rounded text-sky-600 w-4 h-4 mt-1 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-start justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Functional Preferences</div>
                  <p className="text-xs text-slate-500 mt-1">
                    Remembers UI state and support form preferences.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={(e) => setPreferences((p) => ({ ...p, functional: e.target.checked }))}
                  className="rounded text-sky-600 w-4 h-4 mt-1 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-start justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">Optional Updates</div>
                  <p className="text-xs text-slate-500 mt-1">
                    Launch notification and feature update preferences.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences((p) => ({ ...p, marketing: e.target.checked }))}
                  className="rounded text-sky-600 w-4 h-4 mt-1 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Button variant="primary" size="sm" onClick={handleSave} className="text-xs">
                Save Cookie Settings
              </Button>
              <Button variant="outline" size="sm" onClick={handleReset} className="text-xs">
                Reset to Essential Only
              </Button>
            </div>
          </section>

          <section className="space-y-2 pt-4 border-t border-sky-100">
            <h3 className="font-bold text-slate-900 text-lg">Contact Regarding Cookies</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              For privacy or cookie inquiries, contact{' '}
              <strong className="text-slate-900">{siteConfig.company.legalName}</strong> at{' '}
              <a href={`mailto:${siteConfig.company.email.support}`} className="text-sky-700 hover:underline">
                {siteConfig.company.email.support}
              </a>.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
