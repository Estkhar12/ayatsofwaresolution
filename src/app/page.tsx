'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import HeroDashboard from '@/components/HeroDashboard';
import TrustedBrands from '@/components/TrustedBrands';
import ServicesGrid from '@/components/ServicesGrid';
import AboutBanner from '@/components/AboutBanner';
import WhyChooseUs from '@/components/WhyChooseUs';
import PortfolioSection from '@/components/PortfolioSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CtaBanner from '@/components/CtaBanner';

export default function HomePage() {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-purple-50/40 via-white to-white">
        <div className="absolute top-12 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6">
                <span>INNOVATE</span>
                <span className="text-indigo-300">?</span>
                <span>BUILD</span>
                <span className="text-indigo-300">?</span>
                <span>GROW</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.12] mb-6">
                We Build Smart Software Solutions for a{' '}
                <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
                  Better Tomorrow
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                We help businesses transform ideas into powerful digital solutions with modern technologies and exceptional design.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Let&apos;s Build Together</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 transition-all transform hover:-translate-y-0.5 shadow-xs"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Social Proof Avatars */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2.5 overflow-hidden">
                  {avatars.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="Client Avatar"
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover shadow-sm"
                    />
                  ))}
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900">
                    Trusted by 150+ Clients Worldwide
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-800">4.9/5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Graphic: High-Fidelity Dashboard */}
            <div className="lg:col-span-6 w-full flex justify-center">
              <HeroDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted Brand Logos Bar */}
      <TrustedBrands />

      {/* 3. Services Grid */}
      <ServicesGrid />

      {/* 4. About Us Dark Stats Banner */}
      <AboutBanner />

      {/* 5. Why Choose Us 4 Pillars */}
      <WhyChooseUs />

      {/* 6. Filterable Portfolio */}
      <PortfolioSection />

      {/* 7. Client Reviews Testimonials */}
      <TestimonialsSection />

      {/* 8. Call to Action Banner */}
      <CtaBanner />
    </div>
  );
}
