'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function TestimonialsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: '"Ayat Software Solution transformed our idea into a powerful platform. Their team is highly professional and responsive."',
      author: 'Rohit Sharma',
      role: 'CEO, FinServe',
      // avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      id: 2,
      quote: '"Great experience working with Ayat team. They delivered our project on time with excellent quality and support."',
      author: 'Anita Verma',
      role: 'Product Manager, HealthPlus',
      // avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      id: 3,
      quote: '"Their attention to detail and technical expertise exceeded our expectations. Highly recommended!"',
      author: 'Vikram Singh',
      role: 'CTO, FitWave',
      // avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EBF6FC] rounded-3xl p-8 sm:p-10 lg:p-14 border border-sky-100">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-white px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3 shadow-xs">
              WHAT OUR CLIENTS SAY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trusted by Businesses Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  {t.quote}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="w-10 h-10 rounded-full object-cover border-2 border-indigo-100"
                    />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{t.author}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2, 3].map((dot) => (
              <button
                key={dot}
                onClick={() => setActiveSlide(dot)}
                className={`transition-all duration-300 rounded-full ${
                  activeSlide === dot
                    ? 'w-6 h-2 bg-[#0B1426]'
                    : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Slide ${dot + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
