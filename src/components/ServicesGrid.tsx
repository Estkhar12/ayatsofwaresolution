'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Smartphone, Code2, Cpu, Cloud, Palette, ArrowRight } from 'lucide-react';

export const servicesData = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Custom modern websites and complex web applications built with Next.js, React, and performant backend architectures.',
    icon: Globe,
    iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description: 'High-performance native and cross-platform mobile apps for iOS & Android built with React Native and Flutter.',
    icon: Smartphone,
    iconBg: 'bg-purple-50 text-purple-600 border-purple-100',
  },
  {
    id: 'software-development',
    title: 'Software Development',
    description: 'Bespoke enterprise software systems, automated CRM/ERP suites, and scalable microservices tailored to your workflow.',
    icon: Code2,
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
  // {
  //   id: 'ai-ml-solutions',
  //   title: 'AI / ML Solutions',
  //   description: 'Cutting-edge artificial intelligence, custom LLM fine-tuning, automated chatbots, and predictive business intelligence.',
  //   icon: Cpu,
  //   iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  // },
  // {
  //   id: 'cloud-solutions',
  //   title: 'Cloud Solutions',
  //   description: 'Robust cloud infrastructure orchestration, AWS/Azure DevOps automation, serverless setups, and CI/CD pipelines.',
  //   icon: Cloud,
  //   iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  // },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Human-centered user interfaces, comprehensive design systems, interactive Figma prototypes, and seamless user experiences.',
    icon: Palette,
    iconBg: 'bg-rose-50 text-rose-600 border-rose-100',
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            WHAT WE DO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Services We Provide
          </h2>
          <p className="text-base text-slate-600">
            Comprehensive end-to-end digital solutions designed to elevate your company to new heights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border transition-transform duration-300 group-hover:scale-110 ${service.iconBg}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider pt-4 border-t border-slate-100"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
