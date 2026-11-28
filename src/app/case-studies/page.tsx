'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

type CaseStudy = {
  id: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  stats?: { label: string; value: string }[];
  websiteUrl?: string;
  techStack: string[];
};

export default function CaseStudiesPage() {
  const cases: CaseStudy[] = [
    

    {
      id: 'navjot',
      title: 'Navjot Public School',
      client: 'Navjot Public School',
      category: 'Mobile Application (iOS & Android)',
      summary: 'Developed a cross-platform mobile app enabling seamless communication between parents, teachers, and students, enhancing engagement and academic performance.',
      challenge: ' Parents and teachers struggled with fragmented communication channels, leading to missed updates and reduced student engagement.',
      solution: 'Built a React Native mobile app with real-time notifications, class schedules, homework tracking, and secure messaging, fostering a connected school community.',
      websiteUrl: 'https://navjotpublicschoolp.netlify.app/',
      techStack: ['React Native', 'WebRTC', 'FastAPI', 'PostgreSQL', 'AWS HIPAA Cloud'],
    },
    {
      id: 'milkdairycrm',
      title: 'Dairy Management System (Milk Dairy CRM)',
      client: 'Milk Dairy CRM',
      category: 'Mobile Application (iOS & Android)',
      summary: 'Developed a comprehensive dairy management system enabling farmers to monitor herd health, track milk production, and manage farm operations efficiently.',
      challenge: ' Farmers faced challenges in tracking herd health and milk production, leading to inefficiencies and reduced profitability.',
      solution: 'Built a React Native mobile app with real-time monitoring, automated reporting, and seamless integration with existing farm management tools.',
      websiteUrl: 'https://milkdairycrm.netlify.app/dashboard',
      techStack: ['React Native', 'WebRTC', 'FastAPI', 'PostgreSQL', 'AWS HIPAA Cloud'],
    },
    {
      id: 'nepalfashionmall',
      title: 'Nepal Fashion Mall (E-commerce Platform)',
      client: 'Nepal Fashion Mall',
     category: 'E-commerce Platform (Web & Mobile)',
      summary: 'Developed a scalable e-commerce platform for Nepal Fashion Mall, enabling seamless online shopping experiences for customers and efficient inventory management for the business.',
      challenge: 'The client needed a robust online presence to reach a wider audience and manage their inventory effectively, while providing a smooth shopping experience.',
      solution: 'Built a responsive web application with React, integrated secure payment gateways, and implemented an efficient backend with FastAPI and PostgreSQL for inventory management.',  
      websiteUrl: 'https://nepalfashionmall.netlify.app/',
      techStack: ['React Native', 'WebRTC', 'FastAPI', 'PostgreSQL', 'AWS HIPAA Cloud'],
    },
    
  ];

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            CASE STUDIES &amp; SUCCESS STORIES
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Proven Results for <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Ambitious Brands
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore how our bespoke software engineering has driven measurable growth, efficiency, and scale for leading organizations.
          </p>
        </div>

        <div className="space-y-16 mb-24">
          {cases.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50/90 rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1 block">
                    {item.category} ? {item.client}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{item.title}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.techStack.map((t, ti) => (
                    <span key={ti} className="text-xs px-3 py-1 bg-white text-slate-700 font-semibold rounded-full border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-base text-slate-700 font-medium mb-8 leading-relaxed">
                {item.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">The Challenge</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.challenge}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100">
                  <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">Our Solution</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.solution}</p>
                </div>
              </div>
              {item.websiteUrl && (
                <div className="mb-6">
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-indigo-700"
                  >
                    Visit Website
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              )}
              {item.stats?.length && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                  {item.stats.map((stat, si) => (
                    <div key={si} className="bg-white/80 p-4 rounded-xl text-center border border-slate-100">
                      <div className="text-2xl sm:text-3xl font-black text-indigo-600 mb-1">{stat.value}</div>
                      <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
