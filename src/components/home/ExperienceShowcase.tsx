'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Star, Compass, MapPin } from 'lucide-react';

export const ExperienceShowcase: React.FC = () => {
  const experiences = [
    {
      title: 'Secret Waterfall & Canyon Trek',
      duration: '4 Hours • Private Naturalist Guide',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80',
      badge: 'Popular',
    },
    {
      title: 'Canopy Sunrise Hot Springs & Tea Ceremony',
      duration: '3 Hours • Organic Highlands Tea',
      image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80',
      badge: 'Signature',
    },
    {
      title: 'Stargazing & Forest Night Sounds Expedition',
      duration: '2.5 Hours • High-Power Telescopes',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      badge: 'Evening',
    },
  ];

  return (
    <section id="experiences" className="py-24 bg-[#FAF8F5] text-[#1A2621] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#966B2F] font-bold">
              <Compass className="w-4 h-4 text-[#2D7659]" />
              <span>Wild Adventures & Serenity</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#0F291E] leading-tight">
              Enjoy and value <br />
              <span className="italic font-normal text-[#966B2F]">your time.</span>
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Step beyond ordinary excursions. Our resident botanists, master yogis, and indigenous guides lead you through uncharted waterfalls, ancient canopies, and sacred forest temples.
            </p>

            <div className="pt-2">
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 btn-gold px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                <span>Explore All Activities</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Highlight Image with floating review badge (matches reference) */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                alt="Forest Gastronomy and Dining"
                fill
                className="object-cover hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating Review Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-stone-200 flex items-center gap-4">
                <div className="text-center pr-3 border-r border-stone-200">
                  <div className="flex items-center text-[#D4AF37] gap-0.5 justify-center">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-stone-900 text-sm">4.98</span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium">Guest Rating</span>
                </div>
                <div>
                  <h5 className="font-serif text-xs font-bold text-stone-900">Bespoke Expeditions</h5>
                  <p className="text-[11px] text-stone-500">100% Curated by Naturalists</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Activity Cards (matches reference layout below the main split) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-stone-200/80 transition duration-300 flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0A1A12]/80 backdrop-blur-md text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {exp.badge}
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                  <MapPin className="w-3.5 h-3.5 text-[#2D7659]" />
                  <span>{exp.duration}</span>
                </div>
                <h4 className="font-serif text-base font-bold text-[#0F291E] group-hover:text-[#966B2F] transition">
                  {exp.title}
                </h4>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#966B2F] group-hover:text-[#0F291E] transition">
                    <span>Reserve Experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
