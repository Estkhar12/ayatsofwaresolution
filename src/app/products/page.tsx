'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, Activity, Sparkles, Cloud, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

export default function ProductsPage() {
  const products = [
    {
      id: 'findash-pro',
      name: 'FinDash Pro',
      category: 'FinTech Platform',
      tagline: 'Next-Generation Financial Analytics & Portfolio Engine',
      description: 'An all-in-one financial dashboard platform equipped with multi-currency reconciliation, automated invoice processing, and real-time liquidity forecasts.',
      icon: Layers,
      iconBg: 'bg-emerald-500 text-white',
      badge: 'v3.2 Live',
      features: ['Live WebSocket Market Feeds', 'Multi-tenant Banking Security', 'Custom PDF & CSV Export Suite', 'Role-based Access Controls'],
    },
    {
      id: 'healthsync-core',
      name: 'HealthSync Core',
      category: 'HealthTech Platform',
      tagline: 'Telemedicine & Clinical Workflow Automation',
      description: 'Complete patient management suite connecting hospitals, independent doctors, and patients with instant video consultations, digital prescriptions, and EHR sync.',
      icon: Activity,
      iconBg: 'bg-purple-600 text-white',
      badge: 'HIPAA Certified',
      features: ['Encrypted HD Video Consultations', 'Automated SMS / WhatsApp Reminders', 'Digital Rx with Pharmacy API', 'Insurance Claim Processing'],
    },
    {
      id: 'neuralai-assist',
      name: 'NeuralAI Assistant',
      category: 'AI / ML SaaS',
      tagline: 'Intelligent Autonomous Enterprise Support Agent',
      description: 'Generative AI bot powered by proprietary RAG pipelines that indexes internal knowledge bases to deliver 99.4% accurate instant support.',
      icon: Sparkles,
      iconBg: 'bg-cyan-500 text-white',
      badge: 'Enterprise AI',
      features: ['RAG Vector Embeddings', '90+ Language Support', 'Human-in-the-loop Escalation', 'Zero Training Latency'],
    },
    {
      id: 'cloudscale-x',
      name: 'CloudScale Orchestrator',
      category: 'DevOps & Cloud',
      tagline: 'Zero-Downtime Multi-Cloud Migration Toolkit',
      description: 'Automated infrastructure migration and cost governor that optimizes AWS, Azure, and Google Cloud workloads effortlessly.',
      icon: Cloud,
      iconBg: 'bg-blue-600 text-white',
      badge: 'Multi-Cloud',
      features: ['One-Click Container Migration', 'Real-Time Cost Anomaly Alerts', 'Terraform & Helm Support', 'SOC-2 Type II Compliance'],
    },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            PROPRIETARY PRODUCTS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Ready-to-Deploy <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Enterprise Software Accelerators
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Battle-tested software platforms engineered by Ayat Software Solution to drastically shorten your time-to-market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {products.map((prod) => {
            const Icon = prod.icon;
            return (
              <div
                key={prod.id}
                className="bg-slate-50/80 rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${prod.iconBg}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-white text-indigo-600 border border-indigo-100 rounded-full shadow-xs">
                      {prod.badge}
                    </span>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1 block">{prod.category}</span>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">{prod.name}</h3>
                  <p className="text-xs font-bold text-indigo-600 mb-3">{prod.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{prod.description}</p>
                  
                  <div className="space-y-2 mb-8 bg-white p-4 rounded-2xl border border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block mb-2">Core Capabilities:</span>
                    {prod.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-md transition-all"
                  >
                    <span>Request Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/case-studies"
                    className="text-xs font-semibold text-slate-600 hover:text-indigo-600 flex items-center gap-1"
                  >
                    <span>Case Study</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
