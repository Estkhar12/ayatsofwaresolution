'use client';

import React from 'react';
import Link from 'next/link';
import { Rocket, Building2, ShoppingBag, HeartPulse, Landmark, GraduationCap, ArrowRight } from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

export default function SolutionsPage() {
  const industries = [
    { id: 'startups', title: 'Startups', desc: 'Rapid MVP builds, lean prototyping, and scalable platforms to attract investors and first users.', icon: Rocket, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'enterprise', title: 'Enterprise', desc: 'Digital modernization, legacy system migration, enterprise ERP, and high-security workflows.', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'ecommerce', title: 'E-Commerce', desc: 'High-converting headless e-commerce stores, multi-vendor marketplaces, and automated payments.', icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'healthcare', title: 'Healthcare', desc: 'HIPAA-compliant telemedicine, EHR/EMR integrations, patient portals, and clinic management.', icon: HeartPulse, color: 'text-rose-600', bg: 'bg-rose-50' },
    { id: 'fintech', title: 'FinTech', desc: 'Secure wallets, payment gateways, algo-trading dashboards, and global remittance engines.', icon: Landmark, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'education', title: 'EdTech', desc: 'Interactive LMS, virtual classrooms, gamified quizzes, and student analytics dashboards.', icon: GraduationCap, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            INDUSTRY SOLUTIONS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Tailored Technology for <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Every Sector
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We combine deep domain knowledge with robust software architecture to build solutions that solve complex business challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                id={ind.id}
                key={ind.id}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${ind.bg} ${ind.color}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{ind.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {ind.desc}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <span>Request Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
