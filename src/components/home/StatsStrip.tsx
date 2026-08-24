'use client';

import React from 'react';
import { Trees, Sun, Waves, Utensils, ShieldCheck } from 'lucide-react';

export const StatsStrip: React.FC = () => {
  const metrics = [
    {
      icon: <Trees className="w-4 h-4 text-[#52b788]" />,
      value: '450+ Acres',
      label: 'Protected Forest Sanctuary',
    },
    {
      icon: <Sun className="w-4 h-4 text-[#52b788]" />,
      value: '100% Solar',
      label: 'Zero Carbon Footprint',
    },
    {
      icon: <Waves className="w-4 h-4 text-[#52b788]" />,
      value: 'Heated Pools',
      label: 'Every Canopy Villa',
    },
    {
      icon: <Utensils className="w-4 h-4 text-[#52b788]" />,
      value: 'Wild Dining',
      label: 'Farm-to-Forest Cuisine',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#52b788]" />,
      value: '24/7 Butler',
      label: 'Naturalist Concierge',
    },
  ];

  return (
    <div className="bg-[#0b1c14] border-y border-white/10 py-5 sm:py-7 text-white relative overflow-hidden">
      {/* Background soft emerald ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-32 bg-[#52b788]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 items-center">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-md hover:border-emerald-400/40 hover:bg-white/[0.08] transition-all duration-300 group ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/[0.08] flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                {item.icon}
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="font-serif text-xs sm:text-sm lg:text-base font-bold text-white tracking-tight block group-hover:text-emerald-300 transition-colors truncate">
                  {item.value}
                </span>
                <p className="text-[9px] sm:text-[10px] text-stone-400 uppercase tracking-wider font-light truncate">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
