'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export default function Logo({ className = '', variant = 'light' }: LogoProps) {
  const isDark = variant === 'dark';

  return (
    <Link href="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* 3D Folded Origami Prism "A" Symbol */}
      <div className="relative w-10 h-10 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="facetTopLeft" x1="50%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8A2BE2" />
              <stop offset="100%" stopColor="#4A0E8F" />
            </linearGradient>

            <linearGradient id="facetTopRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C28D9" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>

            <linearGradient id="facetBottomLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>

            <linearGradient id="facetBottomRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#0E7490" />
            </linearGradient>

            <linearGradient id="facetCenter" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#0891B2" />
            </linearGradient>
          </defs>

          {/* Left Arch Facet */}
          <path
            d="M 50 12 L 20 85 L 38 85 L 50 56 Z"
            fill="url(#facetTopLeft)"
          />

          {/* Right Arch Facet */}
          <path
            d="M 50 12 L 50 56 L 62 85 L 80 85 Z"
            fill="url(#facetTopRight)"
          />

          {/* Inner Fold Triangular Diamond */}
          <path
            d="M 50 28 L 36 68 L 64 68 Z"
            fill="url(#facetCenter)"
            opacity="0.9"
          />

          {/* Horizontal Bridge Band Fold */}
          <polygon
            points="31,64 69,64 62,76 38,76"
            fill="url(#facetBottomRight)"
          />

          {/* Left Foot Refraction Highlight */}
          <polygon
            points="20,85 38,85 34,76 25,76"
            fill="url(#facetBottomLeft)"
          />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <span
          className={`text-xl sm:text-2xl font-black tracking-tight font-sans leading-none ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Ayat
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-bold tracking-[0.24em] uppercase leading-tight mt-0.5 ${
            isDark ? 'text-cyan-400' : 'text-slate-500'
          }`}
        >
          SOFTWARE SOLUTION
        </span>
      </div>
    </Link>
  );
}
