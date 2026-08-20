'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Users, CheckCircle, ThumbsUp, Award } from 'lucide-react';

export default function AboutBanner() {
  const stats = [
    { label: 'Happy Clients', value: '150+', icon: Users, color: 'from-blue-500 to-cyan-400' },
    { label: 'Projects Delivered', value: '250+', icon: CheckCircle, color: 'from-purple-500 to-indigo-400' },
    { label: 'Client Satisfaction', value: '98%', icon: ThumbsUp, color: 'from-emerald-400 to-teal-500' },
    { label: 'Years Experience', value: '5+', icon: Award, color: 'from-amber-400 to-orange-500' },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#091122] text-white p-8 sm:p-12 lg:p-14 overflow-hidden border border-slate-800 shadow-2xl">
          {/* Subtle Background Glows */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-3.5 py-1.5 rounded-full border border-cyan-800/60 inline-block mb-4">
                ABOUT US
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Your Partner in Digital Innovation
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                We are a full-service software development agency dedicated to transforming businesses through modern technology. From startups to enterprises, we deliver solutions that drive measurable growth.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-lg shadow-indigo-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Metric Stats Grid (4 Cards) */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full lg:w-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-[#111C33]/90 rounded-2xl p-5 sm:p-6 border border-slate-700/60 flex flex-col items-center justify-center text-center shadow-lg hover:border-slate-600 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
