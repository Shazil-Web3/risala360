import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Mail } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const navItems = [
    { name: 'Features', href: '/services' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Account Deletion', href: '/account-deletion' },
    { name: 'About', href: '/about' },
    { name: 'Support', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200 pointer-events-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-auto">
        <nav
          className={`transition-all duration-200 rounded-2xl border px-4 sm:px-6 py-3 flex items-center justify-between shadow-xs ${
            isScrolled
              ? 'bg-white/95 border-sky-200 shadow-md backdrop-blur-md'
              : 'bg-white/90 border-sky-100 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group select-none focus-visible:outline-none"
            aria-label={`${siteConfig.app.name} Home`}
          >
            <img
              src="/211.jpeg"
              alt="RISALA360: Fitness Hub Logo"
              className="w-10 h-10 rounded-xl shadow-xs object-cover border border-sky-200 group-hover:scale-105 transition-transform shrink-0 bg-white"
            />

            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-none group-hover:text-sky-600 transition-colors">
                {siteConfig.app.name}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold text-sky-600 tracking-wide mt-0.5">
                AI Kitchen, Meal &amp; Fitness Companion
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-[#85CED1]/15 p-1 rounded-xl border border-[#85CED1]/50">
            <Link
              to="/"
              className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
                location.pathname === '/'
                  ? 'bg-[#85CED1] text-slate-950 shadow-xs font-bold'
                  : 'text-slate-700 font-semibold hover:text-slate-950 hover:bg-white/70'
              }`}
            >
              Home
            </Link>
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
                    isActive
                      ? 'bg-[#85CED1] text-slate-950 shadow-xs font-bold'
                      : 'text-slate-700 font-semibold hover:text-slate-950 hover:bg-white/70'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`mailto:${siteConfig.company.email.support}`}
              className="hidden xl:flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-sky-700 px-3 py-2 rounded-xl hover:bg-sky-50 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-sky-500" />
              <span>{siteConfig.company.email.support}</span>
            </a>

            <Link
              to="/contact"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#85CED1] text-slate-950 hover:bg-[#6ec1c5] shadow-xs transition-all active:scale-95"
            >
              <span>App Support</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-sky-50 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-sky-950/50 backdrop-blur-sm pointer-events-auto">
          <div className="fixed top-20 left-4 right-4 bg-white rounded-3xl p-6 shadow-2xl border border-sky-200 space-y-5">
            <div className="space-y-1">
              <Link
                to="/"
                onClick={closeMenu}
                className="block px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:bg-sky-50"
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:bg-sky-50"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-sky-100 space-y-3">
              <a
                href={`mailto:${siteConfig.company.email.support}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-sky-200 text-xs font-bold text-slate-800"
              >
                <Mail className="w-4 h-4 text-sky-600" />
                <span>{siteConfig.company.email.support}</span>
              </a>
              <Link
                to="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#85CED1] text-slate-950 text-xs font-bold shadow-xs"
              >
                <span>Contact App Support</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
