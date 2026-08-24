'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MOCK_SERVICES } from '@/data/mockData';

export const ServicesGrid: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#FAF8F5] text-[#1A2621] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#966B2F] font-bold">
            Unrivaled Hospitality
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F291E] tracking-tight">
            Your Stay, Our Service
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light">
            Every moment at Greenland is choreographed to awaken your senses—from early morning yoga overlooking misty valleys to starlit forest dining.
          </p>
        </div>

        {/* 3 Large Service Cards (matches reference layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="group relative h-[440px] rounded-3xl overflow-hidden shadow-xl border border-stone-200/80 transform hover:-translate-y-2 transition-all duration-500 bg-black"
            >
              <Image
                src={srv.image}
                alt={srv.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-700 opacity-85 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-[#0A1A12]/30 to-transparent" />

              {srv.badge && (
                <div className="absolute top-4 right-4 bg-[#C5A880] text-[#0A1A12] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                  {srv.badge}
                </div>
              )}

              {/* Bottom Content Area */}
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white space-y-2">
                <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {srv.subtitle}
                </span>
                <h3 className="font-serif text-2xl font-bold">{srv.title}</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-light line-clamp-3">
                  {srv.description}
                </p>

                <div className="pt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] group-hover:text-white transition">
                    <span>Discover Sanctuary Perks</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#rooms"
            className="inline-flex items-center gap-2 btn-dark px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            <span>Explore All Sanctuary Amenities</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </a>
        </div>
      </div>
    </section>
  );
};
