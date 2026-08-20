'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0170A8] via-[#3B49B8] to-[#7B2CBF] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-2 inline-block">
                LET&apos;S BUILD THE FUTURE TOGETHER
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
                Have a Project in Mind?
              </h2>
              <p className="text-sm sm:text-base text-slate-200">
                Let&apos;s turn your ideas into powerful digital solutions.
              </p>
            </div>

            <div className="flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative w-36 h-36 lg:w-44 lg:h-44 flex-shrink-0">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                <ellipse cx="60" cy="160" rx="30" ry="12" fill="white" opacity="0.6" />
                <circle cx="50" cy="140" r="15" fill="white" opacity="0.7" />
                <circle cx="75" cy="145" r="12" fill="white" opacity="0.8" />
                <path d="M75 130 Q65 155 70 170 Q85 145 85 130 Z" fill="#F97316" />
                <path d="M78 132 Q72 148 75 160 Q83 145 83 132 Z" fill="#FBBF24" />
                <path d="M 60 115 L 45 135 L 70 128 Z" fill="#3B82F6" />
                <path d="M 120 70 L 145 85 L 115 95 Z" fill="#3B82F6" />
                <path d="M 65 125 C 60 95 105 45 145 35 C 135 75 85 120 65 125 Z" fill="white" stroke="#E2E8F0" strokeWidth="2" />
                <path d="M 125 50 C 135 42 145 35 145 35 C 145 35 138 45 130 55 Z" fill="#EF4444" />
                <circle cx="108" cy="72" r="12" fill="#06B6D4" stroke="#CBD5E1" strokeWidth="2" />
                <circle cx="106" cy="70" r="9" fill="#0EA5E9" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
