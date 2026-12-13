import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CookieBanner from '../ui/CookieBanner';
import ScrollToTop from '../ui/ScrollToTop';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-sky-50/40 text-slate-900 selection:bg-sky-500 selection:text-white">
      <ScrollToTop />
      <Navbar />
      
      <main className="flex-1 pt-[68px] sm:pt-[76px]">
        <Outlet />
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
}
