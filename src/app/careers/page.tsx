'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Laptop, 
  Heart, 
  GraduationCap, 
  DollarSign, 
  Send, 
  Zap, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import CtaBanner from '@/components/CtaBanner';

interface JobPosition {
  id: string;
  title: string;
  department: 'Engineering' | 'AI / ML' | 'Design' | 'Cloud & DevOps';
  type: string;
  location: string;
  experience: string;
  overview: string;
  requirements: string[];
}

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedJob, setSelectedJob] = useState<string>('fullstack-lead');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Senior Full-Stack Next.js Engineer',
    portfolio: '',
    experience: '3 - 5 Years',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const departments = ['All', 'Engineering', 'AI / ML', 'Design', 'Cloud & DevOps'];

  const perks = [
    {
      icon: Laptop,
      title: '100% Remote Flexibility',
      desc: 'Work from anywhere in the world with flexible hours that suit your most productive rhythm.',
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      icon: DollarSign,
      title: 'Competitive Compensation',
      desc: 'Top-of-market base salary, performance bonuses, and annual equity appreciation grants.',
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      icon: GraduationCap,
      title: 'Learning & Certifications',
      desc: 'Annual stipend for cloud certifications (AWS/Azure/GCP), online courses, and global tech conferences.',
      color: 'text-purple-600 bg-purple-50',
    },
    {
      icon: Heart,
      title: 'Comprehensive Health Cover',
      desc: 'Complete medical, dental, and wellness insurance coverage for you and your dependents.',
      color: 'text-rose-600 bg-rose-50',
    },
    {
      icon: Zap,
      title: 'Modern Tech & Tools',
      desc: 'Latest Apple MacBook Pro hardware stipend plus best-in-class software tool subscriptions.',
      color: 'text-cyan-600 bg-cyan-50',
    },
    {
      icon: ShieldCheck,
      title: 'Paid Time Off & Sabbaticals',
      desc: 'Generous vacation policy, company holidays, paid parental leave, and recharge breaks.',
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  const jobs: JobPosition[] = [
    {
      id: 'fullstack-lead',
      title: 'Senior Full-Stack Next.js / TypeScript Engineer',
      department: 'Engineering',
      type: 'Full-Time',
      location: 'Remote / India',
      experience: '4 - 7 Years',
      overview: 'We are seeking a senior full-stack engineer to lead core application architecture using Next.js 14, TypeScript, Tailwind CSS, Node.js, and high-performance serverless backends.',
      requirements: [
        'Expert proficiency with Next.js (App Router), React, and TypeScript',
        'Strong backend experience with Node.js, REST/GraphQL APIs, and PostgreSQL/Redis',
        'Proven record of building responsive, accessible, and fast web applications',
        'Experience with CI/CD automation and automated testing (Jest/Playwright)',
      ],
    },
    {
      id: 'ai-ml-engineer',
      title: 'Lead AI / ML & LLM Systems Engineer',
      department: 'AI / ML',
      type: 'Full-Time',
      location: 'Remote / Global',
      experience: '3 - 6 Years',
      overview: 'Design and deploy production-grade generative AI pipelines, vector retrieval-augmented generation (RAG) models, and multi-agent workflows for enterprise clients.',
      requirements: [
        'Strong experience with Python, PyTorch, LangChain, LlamaIndex, and OpenAI/Gemini APIs',
        'Hands-on expertise with Vector Databases (Pinecone, Weaviate, pgvector)',
        'Understanding of model fine-tuning, quantization, and evaluation benchmarks',
        'Ability to integrate AI pipelines into modern web backends with low latency',
      ],
    },
    {
      id: 'product-designer',
      title: 'Senior UI/UX Product Designer',
      department: 'Design',
      type: 'Full-Time',
      location: 'Remote / India',
      experience: '3 - 6 Years',
      overview: 'Craft elegant, human-centered digital experiences for SaaS web applications, mobile platforms, and interactive client dashboards.',
      requirements: [
        'Outstanding Figma portfolio showcasing end-to-end design systems and micro-interactions',
        'Strong grasp of UX research, wireframing, rapid prototyping, and user journey mapping',
        'Deep understanding of frontend implementation constraints (Tailwind, HTML/CSS)',
        'Experience designing complex dashboards, data visualizations, and mobile apps',
      ],
    },
    {
      id: 'devops-architect',
      title: 'DevOps & Kubernetes Cloud Architect',
      department: 'Cloud & DevOps',
      type: 'Full-Time',
      location: 'Remote / India',
      experience: '4 - 8 Years',
      overview: 'Own multi-cloud infrastructure orchestration, zero-downtime automated deployment pipelines, and enterprise security compliance across AWS, Azure, and GCP.',
      requirements: [
        'Deep experience managing Kubernetes (EKS/AKS), Helm charts, and Docker containers',
        'Infrastructure as Code (IaC) mastery using Terraform and Ansible',
        'Hands-on expertise in CI/CD pipeline automation (GitHub Actions, GitLab CI)',
        'Knowledge of SOC-2 Type II and HIPAA cloud security best practices',
      ],
    },
    {
      id: 'mobile-lead',
      title: 'Senior Mobile Engineer (React Native / Flutter)',
      department: 'Engineering',
      type: 'Full-Time',
      location: 'Remote / India',
      experience: '3 - 6 Years',
      overview: 'Build high-performance native and cross-platform mobile apps published on Apple App Store and Google Play Store.',
      requirements: [
        'Strong portfolio of published iOS and Android applications',
        'Deep expertise in React Native (TypeScript) or Flutter (Dart)',
        'Experience integrating native device modules, WebRTC, Bluetooth, and offline sync',
        'Proficiency with App Store / Google Play submission, signing, and OTA updates',
      ],
    },
    {
      id: 'qa-engineer',
      title: 'Senior QA Automation & Security Engineer',
      department: 'Cloud & DevOps',
      type: 'Full-Time',
      location: 'Remote / India',
      experience: '3 - 5 Years',
      overview: 'Ensure bulletproof code quality and security by authoring end-to-end automated test suites, regression testing, and penetration security scans.',
      requirements: [
        'Extensive experience with Cypress, Playwright, Selenium, and API testing (Postman)',
        'Solid background in performance, load (k6/JMeter), and vulnerability testing',
        'Experience integrating automated test gates into GitHub Actions CI pipelines',
        'Strong problem-solving skills and eye for edge cases',
      ],
    },
  ];

  const filteredJobs = selectedDept === 'All'
    ? jobs
    : jobs.filter((j) => j.department === selectedDept);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Careers Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JOIN OUR FAST-GROWING TEAM</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            Build the Future of Software at <br />
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
              Ayat Software Solution
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            We are looking for extraordinary developers, designers, and cloud specialists who care deeply about craft, autonomy, and creating digital products that matter.
          </p>
        </div>

        {/* 4 Quick Metric Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {[
            { label: 'Remote-First Culture', value: '100%' },
            { label: 'Employee Retention', value: '96%' },
            { label: 'Learning & Dev Stipend', value: '?1,00,000+' },
            { label: 'Global Projects Delivered', value: '250+' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200/80 text-center">
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm font-medium text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* 2. Perks & Benefits */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
              LIFE AT AYAT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Why You&apos;ll Love Working Here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {perks.map((perk, pIdx) => {
              const Icon = perk.icon;
              return (
                <div
                  key={pIdx}
                  className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col"
                >
                  <div className={`w-12 h-12 rounded-2xl ${perk.color} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{perk.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Open Positions Job Board */}
        <div id="open-roles" className="mb-24 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
              OPEN POSITIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
              Find Your Next Career Move
            </h2>
            <p className="text-sm text-slate-600">
              Explore our current vacancies across engineering, product design, and AI.
            </p>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedDept === dept
                    ? 'bg-[#5538EE] text-white shadow-md shadow-indigo-500/20 scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Jobs List */}
          <div className="space-y-6">
            {filteredJobs.map((job) => {
              const isSelected = selectedJob === job.id;
              return (
                <div
                  key={job.id}
                  className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all duration-300 shadow-sm ${
                    isSelected
                      ? 'border-indigo-500 ring-2 ring-indigo-500/10 shadow-lg'
                      : 'border-slate-200/80 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">
                          {job.department}
                        </span>
                        <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {job.type}
                        </span>
                        <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                        <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          {job.experience}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                        {job.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {job.overview}
                      </p>

                      {/* Requirements */}
                      <div className="space-y-1.5 pt-2">
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-2">Key Requirements:</span>
                        {job.requirements.map((req, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex flex-col gap-3 lg:items-end flex-shrink-0">
                      <a
                        href="#apply-form"
                        onClick={() => {
                          setSelectedJob(job.id);
                          setFormData({ ...formData, role: job.title });
                        }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-md shadow-indigo-500/20 transition-all transform hover:scale-105"
                      >
                        <span>Apply for Role</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Hiring Process (4 Steps) */}
        <div className="mb-24 bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-white px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3 shadow-xs">
              SIMPLE &amp; TRANSPARENT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our 4-Step Hiring Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Application Review', desc: 'Our engineering coordinators review your portfolio, GitHub, or resume within 48 hours.' },
              { step: '02', title: 'Introductory Call', desc: 'A casual 30-minute chat to discuss your background, values, and career goals.' },
              { step: '03', title: 'Technical Screen', desc: 'A practical, real-world architectural discussion or live coding challenge.' },
              { step: '04', title: 'Formal Offer', desc: 'Competitive offer letter, onboarding schedule, and welcoming you to the Ayat team.' },
            ].map((step, sIdx) => (
              <div key={sIdx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col">
                <span className="text-2xl font-black text-indigo-600 mb-2">{step.step}</span>
                <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Quick Application Form */}
        <div id="apply-form" className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl mb-20 scroll-mt-24">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
              FAST-TRACK APPLICATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              Submit Your Job Application
            </h2>
            <p className="text-sm text-slate-600">
              Apply in less than 2 minutes. We review every application personally.
            </p>
          </div>

          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Application Received!</h3>
              <p className="text-sm text-slate-600 max-w-md mb-6 leading-relaxed">
                Thank you for applying to Ayat Software Solution! Our talent team has received your details and will get in touch with you at <span className="font-bold text-slate-900">{formData.email}</span> within 2 business days.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-[#5538EE] hover:bg-[#472cdb]"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Position Applying For *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white"
                  >
                    {jobs.map((j) => (
                      <option key={j.id} value={j.title}>{j.title}</option>
                    ))}
                    <option value="General Open Application">Other / General Open Application</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Portfolio / LinkedIn / GitHub URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.portfolio}
                    onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                    placeholder="https://github.com/yourhandle"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Total Experience *
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white"
                  >
                    <option>1 - 3 Years</option>
                    <option>3 - 5 Years</option>
                    <option>5 - 8 Years</option>
                    <option>8+ Years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Tell Us About Yourself &amp; Why Ayat *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a brief overview of your key projects, technical passions, and what excites you about Ayat Software Solution..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-white bg-[#5538EE] hover:bg-[#472cdb] shadow-lg shadow-indigo-500/25 transition-all transform hover:scale-[1.02]"
              >
                <span>Submit Job Application</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* 6. CTA Rocket Banner */}
        <CtaBanner />
      </div>
    </div>
  );
}
