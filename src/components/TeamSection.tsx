'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Linkedin, Twitter, Github, Mail, ArrowRight, Sparkles } from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Engineering' | 'Design' | 'Cloud & QA';
  image: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 'estkhar-ansari',
    name: 'Estkhar Ansari',
    role: 'Founder & CEO / Chief Architect',
    department: 'Leadership',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8w1DIOw88Bj9x1kNLWC_GJRnM8wb4Fn2jXeRPVHMF4A&s=10',
    socials: {
      linkedin: 'https://linkedin.com/estkhar-ansari',
      github: 'https://github.com/estkhar12',
      twitter: 'https://twitter.com',
      email: 'mailto:estkhar@ayatsoft.com',
    },
  },
  {
    id: 'ayesha-rahman',
    name: 'Ayesha Rahman',
    role: 'Chief Technology Officer (CTO)',
    department: 'Leadership',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      email: 'mailto:ayesha@ayatsoft.com',
    },
  },
  {
    id: 'zaid-khan',
    name: 'Zaid Khan',
    role: 'Head of Product & UI/UX Design',
    department: 'Design',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      github: 'https://github.com',
      email: 'mailto:zaid@ayatsoft.com',
    },
  },
  {
    id: 'neha-sharma',
    name: 'Neha Sharma',
    role: 'Lead Full-Stack & Mobile Engineer',
    department: 'Engineering',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      email: 'mailto:neha@ayatsoft.com',
    },
  },
  {
    id: 'farhan-ali',
    name: 'Farhan Ali',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & QA',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      email: 'mailto:farhan@ayatsoft.com',
    },
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel',
    role: 'Lead Security & QA Automation',
    department: 'Cloud & QA',
    image: 'https://images.unsplash.com/photo-1534751516642-a171edd2521d?w=400&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      email: 'mailto:priya@ayatsoft.com',
    },
  },
];

export default function TeamSection() {
  const [activeDepartment, setActiveDepartment] = useState<string>('All');
  const departments = ['All', 'Leadership', 'Engineering', 'Design', 'Cloud & QA'];

  const filteredMembers = activeDepartment === 'All'
    ? teamMembers
    : teamMembers.filter((m) => m.department === activeDepartment);

  return (
    <section id="team" className="py-20 bg-slate-50/70 border-y border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 inline-block mb-3">
            MEET OUR TEAM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            The Minds Behind Ayat Software Solution
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            A passionate group of software architects, designers, AI researchers, and cloud engineers dedicated to transforming complex challenges into elegant digital solutions.
          </p>
        </div>

        {/* Department Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveDepartment(dept)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeDepartment === dept
                  ? 'bg-[#5538EE] text-white shadow-md shadow-indigo-500/20 scale-105'
                  : 'bg-white text-slate-600 hover:text-indigo-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Standard Professional Team Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col items-center text-center group relative overflow-hidden"
            >
              {/* Subtle top brand gradient bar on hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#7c3aed] via-[#5538EE] to-[#06b6d4] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Medium Size Avatar with Ring & Live Status Dot */}
              <div className="relative mb-4">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden ring-4 ring-indigo-50/80 shadow-md group-hover:scale-105 transition-transform duration-300 bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center" title="Active">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                </span>
              </div>

              {/* Department Badge */}
              <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 mb-3 inline-block">
                {member.department}
              </span>

              {/* Name */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-1">
                {member.name}
              </h3>

              {/* Designation / Role */}
              <p className="text-xs sm:text-sm font-medium text-slate-500 mb-5">
                {member.role}
              </p>

              {/* Social Media Connect Icons */}
              <div className="flex items-center justify-center gap-2 pt-4 border-t border-slate-100 w-full mt-auto">
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#5538EE] text-slate-500 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.socials.github && (
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#5538EE] text-slate-500 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                    aria-label={`${member.name} GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.socials.twitter && (
                  <a
                    href={member.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#5538EE] text-slate-500 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                    aria-label={`${member.name} Twitter`}
                  >
                    <Twitter className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.socials.email && (
                  <a
                    href={member.socials.email}
                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#5538EE] text-slate-500 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Join Our Team Callout Card */}
        <div className="bg-gradient-to-r from-[#0F172A] to-[#1E1B4B] rounded-3xl p-8 sm:p-10 border border-slate-800 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 border border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>We Are Hiring</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Want to Build the Future with Us?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We are constantly seeking brilliant software engineers, AI researchers, and UI/UX designers to join our remote-first, high-performance team.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-lg transition-all transform hover:scale-105 flex-shrink-0"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
