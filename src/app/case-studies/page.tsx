'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

export default function CaseStudiesPage() {
  const cases = [
    {
      id: 'findash',
      title: 'FinDash ? Next-Gen Financial Dashboard',
      client: 'FinServe Global Inc.',
      category: 'Web Application & FinTech',
      summary: 'Engineered a real-time portfolio management platform handling over $980M in daily transaction volume with sub-millisecond data sync.',
      challenge: 'The client needed to replace legacy desktop banking software with a secure, real-time web portal that could render complex candlestick charts and multi-asset reconciliations without browser lag.',
      solution: 'We designed a reactive Next.js architecture integrated with high-speed WebSockets and WebAssembly-powered financial calculation kernels.',
      stats: [
        { label: 'Latency Reduction', value: '78%' },
        { label: 'Daily Active Volume', value: '$980M+' },
        { label: 'User Satisfaction', value: '99.2%' },
      ],
      button: 'Website',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Node.js', 'Redis'],
    },

    {
      id: 'healthplus',
      title: 'HealthPlus ? Telehealth Mobile Application',
      client: 'HealthPlus Care Network',
      category: 'Mobile Application (iOS & Android)',
      summary: 'Developed a HIPAA-compliant cross-platform mobile ecosystem facilitating 50,000+ monthly digital consultations.',
      challenge: 'Patients faced long clinic waiting times and doctors lacked unified access to real-time vital metrics during remote consultations.',
      solution: 'Built an intuitive React Native mobile app with end-to-end encrypted WebRTC video calls, IoT Bluetooth vital monitoring, and one-tap pharmacy orders.',
      stats: [
        { label: 'Consultations Completed', value: '250K+' },
        { label: 'App Store Rating', value: '4.9 ?' },
        { label: 'Waiting Time Drop', value: '65%' },
      ],
      techStack: ['React Native', 'WebRTC', 'FastAPI', 'PostgreSQL', 'AWS HIPAA Cloud'],
    },
    {
      id: 'ai-assistant',
      title: 'NeuralAI ? Enterprise Support Automation',
      client: 'Apex Global Logistics',
      category: 'AI / ML & NLP',
      summary: 'Deployed an autonomous conversational AI agent resolving 84% of tier-1 customer inquiries without human intervention.',
      challenge: 'Support queues were overwhelmed with repetitive freight tracking inquiries during peak holiday shipping cycles.',
      solution: 'Constructed custom retrieval-augmented generation (RAG) vector search pipelines over internal ERP APIs and knowledge docs.',
      stats: [
        { label: 'Auto-Resolution Rate', value: '84%' },
        { label: 'Support Cost Savings', value: '42%' },
        { label: 'Response Time', value: '< 1.2s' },
      ],
      techStack: ['Python', 'LangChain', 'OpenAI / Gemini', 'Pinecone', 'Next.js API'],
    },
    {
      id: 'cloud-migration',
      title: 'Enterprise Multi-Cloud Infrastructure Migration',
      client: 'Vanguard Media Group',
      category: 'DevOps & Cloud Architecture',
      summary: 'Migrated 450+ microservices from on-premise servers to AWS & Azure with zero unscheduled downtime.',
      challenge: 'High on-prem server maintenance costs and frequent outage risks during sudden breaking news traffic spikes.',
      solution: 'Orchestrated Kubernetes clusters with auto-scaling groups, CDN caching, and automated Terraform infrastructure-as-code deployments.',
      stats: [
        { label: 'Cloud Infrastructure Uptime', value: '99.99%' },
        { label: 'Hosting Cost Reduction', value: '38%' },
        { label: 'Deployment Speed', value: '10x Faster' },
      ],
      techStack: ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions'],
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
              { item.button && (
                 <div className="flex-shrink-0">
              <Link
                href="https://schoolyst.in/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#3B82F6] hover:bg-blue-800 shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <span>{item.button}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
           )} 
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                {item.stats.map((stat, si) => (
                  <div key={si} className="bg-white/80 p-4 rounded-xl text-center border border-slate-100">
                    <div className="text-2xl sm:text-3xl font-black text-indigo-600 mb-1">{stat.value}</div>
                    <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
