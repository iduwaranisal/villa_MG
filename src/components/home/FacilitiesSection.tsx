'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Waves, Sparkles, Utensils, Compass } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';

export const FacilitiesSection: React.FC = () => {
  const facilities = useAppSelector((state) => state.facilities.facilities);
  const [activeTab, setActiveTab] = useState(0);

  // Auto-cycles every 3 seconds
  useEffect(() => {
    if (!facilities || facilities.length === 0) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % facilities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [facilities.length]);

  const activeSafeIdx = facilities.length > 0 ? activeTab % facilities.length : 0;
  const activeFac = facilities[activeSafeIdx] || {
    id: 'f-1',
    index: '01',
    title: 'Canopy Infinity Pools',
    tag: 'Thermal Mineral Waters',
    desc: 'Suspended 30 meters above the rainforest floor.',
    details: 'Organic mineral filtration • Heated mountain water',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=95',
  };

  return (
    <section
      id="facilities"
      className="py-16 sm:py-24 lg:py-28 bg-[#f4f8f5] text-[#091711] border-y border-emerald-100 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4 sm:gap-6 pb-6 border-b border-stone-200">
          <div className="space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#52b788]/30 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#1b4332] font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#2d6a4f]" />
              <span>Holistic Living</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#091711] tracking-tight">
              The Art of Living.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-500 font-light max-w-sm">
            Curated experiences tuned to restore equilibrium to your mind, body, and spirit.
          </p>
        </div>

        {/* Dynamic Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Auto-Switching Facility Tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {facilities.map((fac, idx) => (
              <button
                key={fac.id}
                onClick={() => setActiveTab(idx)}
                className={`w-full p-4 sm:p-5 rounded-2xl sm:rounded-3xl text-left transition-all duration-500 flex items-start gap-3.5 sm:gap-4 border cursor-pointer ${
                  activeSafeIdx === idx
                    ? 'bg-white border-[#2d6a4f] shadow-lg sm:-translate-x-1'
                    : 'bg-white/60 border-stone-200/80 hover:bg-white hover:border-emerald-200'
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold transition-colors ${
                    activeSafeIdx === idx
                      ? 'bg-[#1b4332] text-white shadow-md'
                      : 'bg-[#e8f5ed] text-[#2d6a4f]'
                  }`}
                >
                  {fac.index}
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#2d6a4f] font-bold">
                      {fac.tag}
                    </span>
                    {activeSafeIdx === idx && (
                      <span className="w-2 h-2 rounded-full bg-[#52b788] animate-ping" />
                    )}
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-normal text-[#091711]">{fac.title}</h3>
                  <p className="text-xs text-stone-500 line-clamp-1 font-light">{fac.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Dynamic Feature Display */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-stone-200 bg-black flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            {facilities.map((fac, index) => (
              <div
                key={fac.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === activeSafeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
                style={{ transitionProperty: 'opacity, transform', transitionDuration: '800ms' }}
              >
                <Image
                  src={fac.image}
                  alt={fac.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              </div>
            ))}

            <div className="relative z-10 text-white space-y-2 sm:space-y-3.5 animate-fadeIn">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[10px] sm:text-xs font-mono font-semibold text-emerald-200 uppercase tracking-widest">
                {activeFac.tag}
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                {activeFac.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-light max-w-xl">
                {activeFac.desc}
              </p>
              <div className="pt-1 sm:pt-2 text-[10px] sm:text-xs font-mono text-emerald-300">
                ✦ {activeFac.details}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
