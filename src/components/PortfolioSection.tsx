'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const portfolioProjects = [
  // {
  //   id: 'findash',
  //   title: 'FinDash ? Financial Dashboard',
  //   category: 'Web Development',
  //   categoryTag: 'Web Application',
  //   tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  //   renderPreview: () => (
  //     <div className="w-full h-44 bg-[#0B1426] rounded-xl p-4 flex flex-col justify-between border border-slate-700/60 shadow-inner">
  //       <div className="flex items-center justify-between text-xs text-slate-400">
  //         <span className="font-bold text-white flex items-center gap-1.5">
  //           <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
  //           FinDash Pro
  //         </span>
  //         <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">Live Sync</span>
  //       </div>
  //       <div className="my-1">
  //         <span className="text-[10px] text-slate-400">Total Portfolio Value</span>
  //         <div className="text-xl font-extrabold text-white tracking-tight">$ 981,300.00</div>
  //       </div>
  //       <div className="h-12 w-full flex items-end gap-1.5 pt-1">
  //         {[40, 65, 45, 80, 55, 90, 70, 95, 85].map((h, i) => (
  //           <div key={i} className="flex-1 bg-gradient-to-t from-cyan-500 to-indigo-500 rounded-t-sm opacity-80" style={{ height: `${h}%` }} />
  //         ))}
  //       </div>
  //     </div>
  //   )
  // },

  {
    id: 'healthplus',
    title: 'Educational Platform',
    category: 'Mobile Apps',
    categoryTag: 'Mobile Application',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    renderPreview: () => (
      <div className="w-full h-44 rounded-xl overflow-hidden">
        <a href="/case-studies" aria-label="View HealthPlus case study">
          <img
            src="/images/team/rankyst.png"
            alt="Healthcare professional using a mobile application"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    )
  },
  {
    id: 'healthplus',
    title: 'E-commerce Platform',
    category: 'Mobile Apps',
    categoryTag: 'Mobile Application',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    renderPreview: () => (
      <div className="w-full h-44 rounded-xl overflow-hidden">
        <a href="/case-studies" aria-label="View HealthPlus case study">
          <img
            src="/images/team/nepal.png"
            alt="Healthcare professional using a mobile application"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    )
  },


  {
    id: 'healthplus',
    title: 'Dairy Management CRM',
    category: 'Mobile Apps',
    categoryTag: 'Mobile Application',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    renderPreview: () => (
      <div className="w-full h-44 rounded-xl overflow-hidden">
        <a href="/case-studies" aria-label="View HealthPlus case study">
          <img
            src="/images/team/milkDairy.png"
            alt="Healthcare professional using a mobile application"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    )
  },
  {
    id: 'healthplus',
    title: 'School Management Platform',
    category: 'Mobile Apps',
    categoryTag: 'Mobile Application',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    renderPreview: () => (
      <div className="w-full h-44 rounded-xl overflow-hidden">
        <a href="/case-studies" aria-label="View HealthPlus case study">
          <img
            src="/images/team/schoolyst.png"
            alt="Healthcare professional using a mobile application"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    )
  },


  {
    id: 'ai-assistant',
    title: 'AI Chat Assistant',
    category: 'AI / ML',
    categoryTag: 'AI / ML Solution',
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    renderPreview: () => (
      <div className="w-full h-44 bg-[#08201A] rounded-xl p-3.5 flex flex-col justify-between border border-emerald-800/50 shadow-inner">
        <div className="flex items-center justify-between text-xs text-emerald-400 border-b border-emerald-800/40 pb-1.5">
          <span className="font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            AI Assistant 4.0
          </span>
          <span className="text-[9px] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700 text-emerald-300">Online</span>
        </div>
        <div className="space-y-1.5 text-[9px] my-auto">
          <div className="bg-emerald-900/60 text-emerald-100 p-2 rounded-lg max-w-[85%] border border-emerald-700/40">
            Analyzing business data streams...
          </div>
          <div className="bg-emerald-500/20 text-emerald-300 p-2 rounded-lg max-w-[90%] ml-auto border border-emerald-500/30">
            ? 99.4% precision match achieved.
          </div>
        </div>
        <div className="flex items-center gap-2 text-[8px] text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded-lg border border-emerald-800">
          <span>Query input ready...</span>
        </div>
      </div>
    )
  },
  {
    id: 'cloud-migration',
    title: 'Enterprise Cloud Migration',
    category: 'Cloud',
    categoryTag: 'Cloud Solution',
    tagColor: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    renderPreview: () => (
      <div className="w-full h-44 bg-[#0F172A] rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden border border-slate-700">
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-extrabold text-xs shadow-lg mb-3">
          CLOUD
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-[11px] font-bold text-white">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">AWS</span>
          <span className="text-slate-500">?</span>
          <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">Azure</span>
          <span className="text-slate-500">?</span>
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">GCP</span>
        </div>
      </div>
    )
  }
];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Web Development', 'Mobile Apps', 'AI / ML', 'Cloud'];

  const filteredProjects = activeTab === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeTab);

  return (
    <section className="py-20 bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            OUR WORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Solutions That Drive Success
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-[#5538EE] text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white text-slate-600 hover:text-indigo-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl">
                  {project.renderPreview()}
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                  {project.title}
                </h3>
              </div>
              <div className="mt-3 flex items-center justify-between pt-3 border-t border-slate-100">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${project.tagColor}`}>
                  {project.categoryTag}
                </span>
                <Link
                  href="/case-studies"
                  className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold flex items-center gap-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
