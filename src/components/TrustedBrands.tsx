'use client';

import React from 'react';

export default function TrustedBrands() {
  const brands = [
    { name: 'Google', symbol: 'G', color: 'text-[#4285F4]' },
    { name: 'Microsoft', symbol: 'MSFT', color: 'text-[#00A4EF]' },
    // { name: 'AWS', symbol: 'AWS', color: 'text-[#FF9900]' },
    // { name: 'Adobe', symbol: 'Adobe', color: 'text-[#FF0000]' },
    // { name: 'TATA', symbol: 'TATA', color: 'text-[#00529C]' },
    // { name: 'Airtel', symbol: 'airtel', color: 'text-[#E40000]' },
    // { name: 'Infosys', symbol: 'Infosys', color: 'text-[#007CC3]' },
    { name: 'Deloitte.', symbol: 'Deloitte.', color: 'text-[#86BC25]' },
  ];

  return (
    <section className="py-10 border-y border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
          TRUSTED BY INNOVATIVE COMPANIES WORLDWIDE
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          {brands.map((brand, i) => (
            <div key={i} className="flex items-center gap-1.5 font-bold text-lg sm:text-xl text-slate-700 tracking-tight select-none">
              <span className={brand.color}>{brand.symbol}</span>
              {brand.name !== brand.symbol && <span>{brand.name}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
