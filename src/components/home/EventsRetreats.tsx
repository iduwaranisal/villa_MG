'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, HeartHandshake, Sparkles, Calendar } from 'lucide-react';

interface EventsRetreatsProps {
  onOpenBooking: () => void;
}

export const EventsRetreats: React.FC<EventsRetreatsProps> = ({ onOpenBooking }) => {
  return (
    <section id="events" className="py-24 bg-[#EFECE4] text-[#1A2621] relative overflow-hidden border-y border-[#C5A880]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#966B2F] font-bold">
            Intimate Celebrations
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F291E] tracking-tight">
            Rainforest Weddings & Private Retreats
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light">
            From whispering vows surrounded by mist-crowned jungle canopies to private executive wellness summits, Greenland crafts transcendent memories.
          </p>
        </div>

        {/* 3D Stacked Gallery Card Layout (matches reference image central showcase) */}
        <div className="relative max-w-5xl mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Flanking Image */}
            <div className="hidden md:block md:col-span-3 transform -rotate-2 hover:rotate-0 transition duration-500">
              <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                  alt="Rainforest Wedding Setup"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-stone-800">
                  Botanical Altar
                </div>
              </div>
            </div>

            {/* Center Dominant Image */}
            <div className="md:col-span-6 z-10">
              <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
                  alt="Canopy Wedding Pavilion at Greenland"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-[#C5A880] text-[#0F291E] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    <span>Exclusive Buyout Available</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold">The Grand Canopy Pavilion</h3>
                  <p className="text-xs text-stone-200 font-light">
                    Accommodates up to 120 guests with 360-degree jungle vistas, organic catering by master chefs, and live acoustic acoustics.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Flanking Image */}
            <div className="hidden md:block md:col-span-3 transform rotate-2 hover:rotate-0 transition duration-500">
              <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"
                  alt="Forest Evening Banquets"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-stone-800">
                  Candlelit Banquets
                </div>
              </div>
            </div>
          </div>

          {/* Event Inquiry Call to Action Bar */}
          <div className="mt-12 max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-xl border border-stone-200 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-stone-800 font-serif text-lg font-bold">
              <HeartHandshake className="w-5 h-5 text-[#966B2F]" />
              <span>Plan Your Dream Jungle Event</span>
            </div>
            <p className="text-xs text-stone-500">
              Our dedicated master event planners will curate bespoke decor, entertainment, and customized culinary journeys.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onOpenBooking}
                className="btn-gold px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Inquire For Event Date</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
