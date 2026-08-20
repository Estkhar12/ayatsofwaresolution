'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#070C1E] text-slate-400 pt-16 pb-12 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Logo variant="dark" />
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
                We design and build innovative software solutions that empower businesses to grow and succeed in the digital era.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {[ Facebook, Linkedin, Twitter, Instagram, Youtube ].map((Icon, i) => (
                <a
                  key={i}
                  href="https://www.linkedin.com/company/ayat-software-solution/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-indigo-600 transition-all"
                  aria-label="Social Link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors text-indigo-400 font-medium">Careers</Link></li>
              <li><Link href="/about#team" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services#web-development" className="hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="/services#mobile-app-development" className="hover:text-white transition-colors">Mobile App Dev</Link></li>
              <li><Link href="/services#software-development" className="hover:text-white transition-colors">Software Dev</Link></li>
              <li><Link href="/services#ai-ml-solutions" className="hover:text-white transition-colors">AI / ML Solutions</Link></li>
              <li><Link href="/services#cloud-solutions" className="hover:text-white transition-colors">Cloud Solutions</Link></li>
              <li><Link href="/services#ui-ux-design" className="hover:text-white transition-colors">UI/UX Design</Link></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/solutions#startups" className="hover:text-white transition-colors">Startups</Link></li>
              <li><Link href="/solutions#enterprise" className="hover:text-white transition-colors">Enterprise</Link></li>
              <li><Link href="/solutions#ecommerce" className="hover:text-white transition-colors">E-Commerce</Link></li>
              <li><Link href="/solutions#education" className="hover:text-white transition-colors">Education</Link></li>
              <li><Link href="/solutions#healthcare" className="hover:text-white transition-colors">Healthcare</Link></li>
              <li><Link href="/solutions#fintech" className="hover:text-white transition-colors">FinTech</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span className="truncate">contact@ayatsoftware.com</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>+91 62027 60547</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>Plot 695 &amp; 696, Udyog Vihar Phase V Rd, Sector 19, Gurugram, Haryana 122016</span>
              </li>
            </ul>

            <div>
              <div className="text-xs font-semibold text-white mb-2">Subscribe to newsletter</div>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                  className="w-full bg-slate-900/90 border border-slate-700/80 rounded-full px-4 py-2 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 w-8 h-8 rounded-full bg-[#5538EE] hover:bg-[#472cdb] flex items-center justify-center text-white transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 mt-1.5">Thanks for subscribing!</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Ayat Software Solution. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-slate-400">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
