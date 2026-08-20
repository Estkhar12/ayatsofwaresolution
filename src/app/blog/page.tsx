'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Web Development', 'AI & Machine Learning', 'Cloud & DevOps', 'UI/UX Design'];

  const articles = [
    {
      id: 'nextjs-performance',
      title: 'Building High-Performance Next.js Web Applications at Scale',
      excerpt: 'Discover the architectural secrets of Server Components, Streaming SSR, and optimized caching that deliver sub-100ms load times.',
      category: 'Web Development',
      author: 'Ayat Tech Team',
      date: 'Aug 14, 2026',
      readTime: '6 min read',
      tagColor: 'bg-blue-50 text-blue-700',
    },
    {
      id: 'generative-ai-workflows',
      title: 'The Future of Generative AI in Enterprise Customer Workflows',
      excerpt: 'How multi-agent systems and Retrieval-Augmented Generation (RAG) are reshaping customer retention and automating complex queries.',
      category: 'AI & Machine Learning',
      author: 'AI Research Lab',
      date: 'Aug 08, 2026',
      readTime: '8 min read',
      tagColor: 'bg-emerald-50 text-emerald-700',
    },
    {
      id: 'multi-cloud-architecture',
      title: 'Multi-Cloud Architecture: Avoiding Vendor Lock-In Across AWS & Azure',
      excerpt: 'Strategies for deploying portable containerized workloads using Kubernetes, Terraform, and open cloud protocols.',
      category: 'Cloud & DevOps',
      author: 'DevOps Lead',
      date: 'Jul 29, 2026',
      readTime: '5 min read',
      tagColor: 'bg-cyan-50 text-cyan-700',
    },
    {
      id: 'telehealth-ux-design',
      title: 'Designing Intuitive Healthcare & Telemedicine Apps (HIPAA & UX)',
      excerpt: 'Balancing stringent regulatory security requirements with frictionless patient onboarding and clinician dashboards.',
      category: 'UI/UX Design',
      author: 'Design Studio',
      date: 'Jul 21, 2026',
      readTime: '7 min read',
      tagColor: 'bg-purple-50 text-purple-700',
    },
    {
      id: 'microservices-guide',
      title: 'Microservices vs Modular Monoliths: A Practical Guide for 2026',
      excerpt: 'When to decompose your systems and when a well-architected modular monolith saves millions in operational complexity.',
      category: 'Web Development',
      author: 'Chief Architect',
      date: 'Jul 15, 2026',
      readTime: '9 min read',
      tagColor: 'bg-blue-50 text-blue-700',
    },
    {
      id: 'securing-fintech-apis',
      title: 'Securing REST & GraphQL APIs in Financial Dashboards',
      excerpt: 'Zero-trust token verification, granular rate limiting, and automated anomaly detection for enterprise FinTech portals.',
      category: 'Cloud & DevOps',
      author: 'Security Team',
      date: 'Jul 02, 2026',
      readTime: '6 min read',
      tagColor: 'bg-amber-50 text-amber-700',
    },
  ];

  const filtered = articles.filter((art) => {
    const matchesCat = activeCategory === 'All' || art.category === activeCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            TECH INSIGHTS &amp; BLOG
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Insights on Engineering, <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              AI &amp; Digital Innovation
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Deep technical deep dives, industry trends, and architectural guides published by our engineering team.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#5538EE] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filtered.map((art) => (
            <div
              key={art.id}
              className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 ${art.tagColor}`}>
                  {art.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-3 hover:text-indigo-600 transition-colors">
                  {art.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {art.excerpt}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{art.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{art.readTime}</span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
