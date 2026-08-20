'use client';

import React from 'react';
import { DollarSign, TrendingUp, Users, CheckCircle2, MoreVertical, LayoutGrid, BarChart2, PieChart, Bell, Search } from 'lucide-react';

export default function HeroDashboard() {
  return (
    <div className="relative w-full max-w-2xl mx-auto select-none">
      {/* Ambient Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-400 rounded-3xl blur-xl opacity-25 -z-10" />

      {/* Main Glass Dashboard Canvas */}
      <div className="relative bg-[#0B1426] text-white rounded-3xl p-4 sm:p-6 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="text-xs font-bold text-slate-400 ml-2">Ayat Analytics Hub</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <span className="hidden sm:inline-flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-full text-slate-300">
              <Search className="w-3 h-3 text-slate-400" />
              Search metrics...
            </span>
            <Bell className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer" />
            <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
              A
            </div>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Left Mini-Sidebar */}
          <div className="hidden sm:flex sm:col-span-2 flex-col items-center gap-4 py-2 border-r border-slate-800/60 pr-2">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
              <PieChart className="w-4 h-4" />
            </div>
          </div>

          {/* Center / Right Content Panel */}
          <div className="sm:col-span-10 space-y-4">
            {/* Top Metric Cards Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-[#121E36] rounded-2xl p-3.5 border border-slate-700/50 flex flex-col justify-between">
                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <span>Total Revenue</span>
                  <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-1">$ 124,592</div>
                <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +18.4% this mo.
                </div>
              </div>

              <div className="bg-[#121E36] rounded-2xl p-3.5 border border-slate-700/50 flex flex-col justify-between">
                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <span>Active Projects</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-1">48 Live</div>
                <div className="text-[10px] font-bold text-cyan-400 mt-1">
                  12 in sprint 4
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-[#121E36] rounded-2xl p-3.5 border border-slate-700/50 flex flex-col justify-between">
                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <span>New Users</span>
                  <Users className="w-3.5 h-3.5 text-purple-400" />
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-1">+1,420</div>
                <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +9.2% weekly
                </div>
              </div>
            </div>

            {/* Main Interactive Chart Graphic */}
            <div className="bg-[#121E36] rounded-2xl p-4 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-xs font-bold text-white">Revenue Performance &amp; Cloud Growth</h4>
                  <span className="text-[10px] text-slate-400">Real-time telemetry feeds</span>
                </div>
                <span className="text-[10px] font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  Live Sync
                </span>
              </div>

              {/* Area SVG Chart */}
              <div className="h-28 sm:h-32 w-full">
                <svg viewBox="0 0 400 120" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#5538EE" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="30" x2="400" y2="30" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="70" x2="400" y2="70" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="110" x2="400" y2="110" stroke="#334155" strokeWidth="0.5" />
                  <path
                    d="M 0 90 Q 50 60 100 75 T 200 40 T 300 55 T 400 20 L 400 120 L 0 120 Z"
                    fill="url(#chartGrad)"
                  />
                  <path
                    d="M 0 90 Q 50 60 100 75 T 200 40 T 300 55 T 400 20"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="3"
                  />
                  <circle cx="200" cy="40" r="4" fill="#5538EE" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="400" cy="20" r="4" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>
            </div>

            {/* Bottom Progress Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#121E36] p-3 rounded-xl border border-slate-700/50">
                <div className="flex justify-between text-slate-300 font-medium mb-1.5 text-[11px]">
                  <span>AI Model Inference Speed</span>
                  <span className="text-cyan-400 font-bold">99.4%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full" style={{ width: '94%' }} />
                </div>
              </div>

              <div className="bg-[#121E36] p-3 rounded-xl border border-slate-700/50">
                <div className="flex justify-between text-slate-300 font-medium mb-1.5 text-[11px]">
                  <span>Cloud API Uptime SLA</span>
                  <span className="text-emerald-400 font-bold">99.99%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" style={{ width: '99%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
