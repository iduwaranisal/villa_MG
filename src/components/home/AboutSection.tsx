'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Trees, Sparkles } from 'lucide-react';

const ABOUT_IMAGES = [
  {
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=95',
    title: 'Rainforest Architecture',
    subtitle: 'Elevated Ironwood Pavilions',
  },
  {
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=95',
    title: 'Botanical Wellness',
    subtitle: 'Ancient Forest Thermal Therapy',
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=95',
    title: 'Wild Dining',
    subtitle: 'Farm-to-Canopy Gastronomy',
  },
  {
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=95',
    title: 'Infinity Sanctuaries',
    subtitle: 'Geothermal Heated Plunge Pools',
  },
];

export const AboutSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Auto-cycle about imagery every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % ABOUT_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeItem = ABOUT_IMAGES[currentIdx];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 bg-[#ffffff] text-[#091711] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 items-center">
          {/* Left Column: Asymmetrical Auto-Changing Photography (Every 3s) */}
          <div className="lg:col-span-6 relative group">
            <div className="relative h-[360px] sm:h-[480px] lg:h-[540px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-stone-200 bg-stone-950">
              {ABOUT_IMAGES.map((item, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === currentIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                  style={{ transitionProperty: 'opacity, transform', transitionDuration: '800ms' }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              ))}

              {/* Dynamic Photo Caption */}
              <div className="absolute bottom-6 left-6 z-10 text-white space-y-0.5 animate-fadeIn">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">
                  ✦ {activeItem.title}
                </span>
                <p className="font-serif text-base sm:text-lg text-white font-normal">
                  {activeItem.subtitle}
                </p>
              </div>

              {/* Auto Slide Progress Dots */}
              <div className="absolute top-6 right-6 z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-md py-1 px-2.5 rounded-full border border-white/20">
                {ABOUT_IMAGES.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === currentIdx ? 'w-5 bg-[#52b788]' : 'w-1.5 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Glass Counter Badges */}
            <div className="absolute -bottom-5 -right-2 sm:right-6 bg-white/95 backdrop-blur-xl px-5 py-3.5 sm:px-7 sm:py-5 rounded-2xl sm:rounded-3xl shadow-2xl border border-emerald-100/80 flex items-center gap-3 sm:gap-4 group-hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#e8f5ed] flex items-center justify-center text-[#2d6a4f] shadow-inner">
                <Trees className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <span className="font-serif text-lg sm:text-xl font-bold text-[#091711] block">450+ Acres</span>
                <p className="text-[10px] sm:text-xs text-stone-500 font-light">Untouched Rainforest Canopy</p>
              </div>
            </div>

            <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/20 text-white text-[10px] sm:text-xs font-mono">
              ✦ Certified Carbon Neutral
            </div>
          </div>

          {/* Right Column: Editorial Story & Values */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 lg:pl-6">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef7f2] border border-[#52b788]/30 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#1b4332] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#2d6a4f]" />
                <span>Our Heritage & Philosophy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#091711] tracking-tight leading-[1.08]">
                Where Architecture <br />
                <span className="italic font-light text-[#2d6a4f]">Dissolves in Wilderness.</span>
              </h2>
            </div>

            <p className="text-stone-600 text-xs sm:text-sm lg:text-base leading-relaxed font-light">
              Conceived as a dialogue between modern minimalist design and ancient natural wisdom, Greenland is an ultra-exclusive sanctuary of 14 private villas secluded across 450 acres of virgin rainforest.
            </p>

            <p className="text-stone-600 text-xs sm:text-sm lg:text-base leading-relaxed font-light">
              Here, every suite opens into the misty canopy. Awaken to birdsong, swim in heated geothermal plunge pools, and surrender to restorative forest therapy.
            </p>

            {/* Editorial Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4">
              <div className="bg-[#f4f8f5] p-4 sm:p-5 rounded-2xl border border-stone-200/80">
                <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1b4332] block">100%</span>
                <p className="text-[11px] sm:text-xs text-stone-500 mt-1">Solar Powered</p>
              </div>
              <div className="bg-[#f4f8f5] p-4 sm:p-5 rounded-2xl border border-stone-200/80">
                <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1b4332] block">14</span>
                <p className="text-[11px] sm:text-xs text-stone-500 mt-1">Secluded Villas</p>
              </div>
              <div className="bg-[#f4f8f5] p-4 sm:p-5 rounded-2xl border border-stone-200/80 col-span-2 sm:col-span-1">
                <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1b4332] block">4.98</span>
                <p className="text-[11px] sm:text-xs text-stone-500 mt-1">Guest Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
