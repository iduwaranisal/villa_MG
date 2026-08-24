'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Sparkles, PhoneCall } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[380px] sm:min-h-[440px] flex items-center border border-[#C5A880]/30">
          {/* Background Luxury Architectural Villa Image */}
          <Image
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1800&q=85"
            alt="Greenland Luxury Sanctuary Villa"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A12]/95 via-[#0A1A12]/80 to-transparent" />

          {/* Banner Content */}
          <div className="relative z-10 max-w-xl p-8 sm:p-14 text-white space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BESPOKE JUNGLE LUXURY</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Ready to Escape to <br />
              <span className="italic font-normal text-[#E5D4B8]">Greenland?</span>
            </h3>

            <p className="text-xs sm:text-sm text-stone-200/90 font-light leading-relaxed">
              Limited to only 14 private villas across 450 pristine rainforest acres. Secure your private sanctuary and let the healing wilderness embrace you.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="btn-gold px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-xl hover:shadow-2xl"
              >
                <span>Reserve Your Villa</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:+18005554733"
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm transition flex items-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Call VIP Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
