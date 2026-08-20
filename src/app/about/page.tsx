'use client';

import React from 'react';
import { Target, Eye, Shield, Smile, CheckCircle2 } from 'lucide-react';
import AboutBanner from '@/components/AboutBanner';
import WhyChooseUs from '@/components/WhyChooseUs';
import TeamSection from '@/components/TeamSection';
import CtaBanner from '@/components/CtaBanner';

export default function AboutPage() {
  const values = [
    { title: 'Innovation First', desc: 'We leap ahead with cutting-edge technologies, modern frameworks, and intelligent systems.', icon: Target },
    { title: 'Uncompromised Quality', desc: 'Every line of code and pixel of design is refined for maximum performance and security.', icon: Shield },
    { title: 'Client-Centric Focus', desc: 'Your business goals drive our architecture. We treat your project as our own.', icon: Smile },
    { title: 'Agile & Transparent', desc: 'Clear communication, weekly demos, and flexible sprints that keep you in complete control.', icon: CheckCircle2 },
  ];

  return (
    <div className="py-12 bg-white">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            ABOUT AYAT SOFTWARE SOLUTION
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Building Smart Technology for <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Global Impact
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Ayat Software Solution is a premier digital engineering and software development company. We empower startups and enterprises worldwide with bespoke web, mobile, AI, and cloud solutions.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-6 shadow-md">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To accelerate digital transformation for businesses by crafting high-performance, scalable, and user-centric software solutions using the most advanced technologies available.
            </p>
          </div>

          <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-white flex items-center justify-center mb-6 shadow-md">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To become the most trusted global technology partner, renowned for engineering excellence, creative problem-solving, and unwavering client success.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Banner */}
      <AboutBanner />

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            OUR CORE VALUES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Principles That Guide Everything We Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <div key={i} className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meet Our Team Section */}
      <TeamSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Call to Action Rocket Banner */}
      <CtaBanner />
    </div>
  );
}
