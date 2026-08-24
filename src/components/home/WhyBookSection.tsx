'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles, Globe, Award } from 'lucide-react';

export const WhyBookSection: React.FC = () => {
  const perks = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />,
      title: 'Guaranteed Best Sanctuary Rates',
      desc: 'Direct reservations include complimentary VIP airport transfer and $150 spa credit.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[#D4AF37]" />,
      title: 'Bespoke Private Itineraries',
      desc: 'Personalized jungle expeditions, private chef banquets, and customized botanical wellness regimes.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#D4AF37]" />,
      title: '100% Secluded Sanctuary Privacy',
      desc: 'Each cantilevered villa is spaced at least 80 meters apart, hidden behind dense tropical foliage.',
    },
    {
      icon: <Globe className="w-5 h-5 text-[#D4AF37]" />,
      title: 'Zero-Carbon Certified Footprint',
      desc: 'Your stay directly funds 10 hectares of rainforest wildlife habitat conservation.',
    },
  ];

  return (
    <section className="py-24 bg-[#0A1A12] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#1B4332]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            Unrivaled Hospitality
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Why Book With Us
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 font-light">
            We transcend conventional luxury hospitality by placing raw, pristine wilderness and uncompromising personalized service at the core of everything we do.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Illuminated Night Villa Architectural Shot */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border border-[#C5A880]/30 group">
              <Image
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85"
                alt="Greenland Luxury Villa Night Architecture"
                fill
                className="object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-transparent to-transparent" />
              
              {/* Floating Quality Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0E241A]/90 backdrop-blur-md p-4 rounded-2xl border border-[#C5A880]/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-bold text-white">Five Star Diamond Award</h5>
                    <p className="text-[11px] text-stone-400">Global Luxury Eco-Retreat Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: World Map Graphic + 4 Key Benefits Grid */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((p, idx) => (
                <div
                  key={idx}
                  className="bg-[#122A1F]/70 border border-[#C5A880]/20 rounded-2xl p-6 hover:border-[#C5A880]/50 transition duration-300 space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#09150F] flex items-center justify-center">
                    {p.icon}
                  </div>
                  <h4 className="font-serif text-base font-bold text-white">{p.title}</h4>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Bottom Global Stats Strip */}
            <div className="bg-[#122A1F] border border-stone-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-6">
              <div>
                <span className="font-serif text-2xl font-bold text-[#D4AF37]">99.8%</span>
                <p className="text-[11px] uppercase tracking-wider text-stone-400">Guest Satisfaction</p>
              </div>
              <div className="w-[1px] h-8 bg-stone-700 hidden sm:block" />
              <div>
                <span className="font-serif text-2xl font-bold text-[#D4AF37]">12,000+</span>
                <p className="text-[11px] uppercase tracking-wider text-stone-400">Trees Protected</p>
              </div>
              <div className="w-[1px] h-8 bg-stone-700 hidden sm:block" />
              <div>
                <span className="font-serif text-2xl font-bold text-[#D4AF37]">24/7</span>
                <p className="text-[11px] uppercase tracking-wider text-stone-400">Private Concierge</p>
              </div>
              <div>
                <a
                  href="#rooms"
                  className="btn-gold px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
