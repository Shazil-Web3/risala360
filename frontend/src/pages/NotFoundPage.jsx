import React from 'react';
import SEO from '../components/ui/SEO';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { Home, Smartphone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 bg-sky-50/40">
      <SEO
        title={`404 - Page Not Found | ${siteConfig.app.name}`}
        description={`The requested page does not exist on ${siteConfig.company.domain}.`}
      />
      <Container size="sm">
        <div className="text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-sky-200 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mx-auto">
            <Smartphone className="w-8 h-8" />
          </div>
          <h1 className="text-6xl font-black text-sky-600">404</h1>
          <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
          <p className="text-slate-600 text-sm max-w-sm mx-auto">
            The page you are looking for may have been moved or is unavailable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button variant="primary" to="/" size="md" className="w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Return Home
            </Button>
            <Button variant="outline" to="/services" size="md" className="w-full sm:w-auto">
              View App Features
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
