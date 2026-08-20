'use client';

import React from 'react';
import { Award, Zap, ShieldCheck, Clock } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      id: 1,
      title: 'Experienced Team',
      desc: 'Top-tier developers, designers, and cloud architects with deep domain expertise across global industries.',
      icon: Award,
      color: 'from-blue-500 to-indigo-600',
      bg: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      id: 2,
      title: 'Agile Approach',
      desc: 'Rapid iteration, transparent sprint reviews, and flexible methodologies that keep you in complete control.',
      icon: Zap,
      color: 'from-purple-500 to-pink-600',
      bg: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      id: 3,
      title: 'Quality & Security',
      desc: 'Enterprise-grade security standards, automated CI/CD testing pipelines, and best-in-class coding practices.',
      icon: ShieldCheck,
      color: 'from-emerald-400 to-teal-600',
      bg: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      id: 4,
      title: 'On-Time Delivery',
      desc: 'Reliable timelines and milestones guaranteed with our structured project management frameworks.',
      icon: Clock,
      color: 'from-amber-400 to-orange-500',
      bg: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            WHY CHOOSE US
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Businesses Choose Ayat
          </h2>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col group"
              >
                <div className={`w-12 h-12 rounded-xl ${pillar.bg} ${pillar.textColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
