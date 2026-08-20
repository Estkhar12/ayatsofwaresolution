'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '@/components/ServicesGrid';
import CtaBanner from '@/components/CtaBanner';

export default function ServicesPage() {
  const processSteps = [
    { step: '01', title: 'Discovery & Strategy', desc: 'We analyze your business needs, target audience, and technical feasibility.' },
    { step: '02', title: 'UI / UX Design', desc: 'Intuitive wireframes, interactive prototypes, and stunning design systems.' },
    { step: '03', title: 'Agile Development', desc: 'Clean, modular, automatically tested code built in two-week sprint cycles.' },
    { step: '04', title: 'QA & Security', desc: 'Rigorous functional, load, and penetration testing to guarantee flawless reliability.' },
    { step: '05', title: 'Deployment & Scale', desc: 'CI/CD automation, cloud orchestration, and 24/7 dedicated maintenance.' },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            OUR SERVICES
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            High-Impact Technology Services for <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Modern Enterprises
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            From full-stack web development and mobile apps to enterprise AI and multi-cloud infrastructure, we deliver state-of-the-art engineering.
          </p>
        </div>

        <div className="space-y-12 mb-24">
          {servicesData.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                id={svc.id}
                key={svc.id}
                className="bg-slate-50/90 rounded-3xl p-8 sm:p-10 border border-slate-200/80 scroll-mt-24"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-2xl">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border mb-6 ${svc.iconBg}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">{svc.title}</h2>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {svc.description} Our dedicated engineers build resilient, future-ready systems that scale seamlessly as your business grows.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-md"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm w-full lg:w-80">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3 inline-block">Key Deliverables</span>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Modern Architecture</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> High Performance &amp; SEO</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Full API Integration</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> On-going Maintenance</li>
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            HOW WE WORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Our 5-Step Delivery Framework
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {processSteps.map((s, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
              <span className="text-xl font-black text-indigo-600 block mb-2">{s.step}</span>
              <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
