'use client';

import React from 'react';
import { Waves, Sparkles, UtensilsCrossed, ShieldCheck, SunMedium } from 'lucide-react';

export const FeatureStrip: React.FC = () => {
  const features = [
    {
      icon: <Waves className="w-5 h-5 text-[#966B2F]" />,
      title: 'Heated Canopy Plunge Pools',
      subtitle: 'In Every Private Villa',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#966B2F]" />,
      title: 'Botanical Forest Spa',
      subtitle: 'Holistic Ancient Healing',
    },
    {
      icon: <UtensilsCrossed className="w-5 h-5 text-[#966B2F]" />,
      title: 'Michelin-Caliber Gastronomy',
      subtitle: 'Organic Wild Forest Harvest',
    },
    {
      icon: <SunMedium className="w-5 h-5 text-[#966B2F]" />,
      title: '100% Regenerative Solar',
      subtitle: 'Zero Carbon Footprint',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#966B2F]" />,
      title: '24/7 Private Butler',
      subtitle: 'Bespoke Personalized Stay',
    },
  ];

  return (
    <div className="bg-[#EFECE4] border-y border-[#C5A880]/30 py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-stone-200/60 shadow-sm hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-full bg-[#C5A880]/20 flex items-center justify-center flex-shrink-0">
                {feat.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0F291E]">{feat.title}</h4>
                <p className="text-[11px] text-stone-500">{feat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
