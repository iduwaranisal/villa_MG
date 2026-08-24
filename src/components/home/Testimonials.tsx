'use client';

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';

export const Testimonials: React.FC = () => {
  const testimonials = useAppSelector((state) => state.testimonials.testimonials);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-cycles every 3 seconds
  useEffect(() => {
    if (!testimonials || testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    if (!testimonials.length) return;
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    if (!testimonials.length) return;
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentSafeIdx = testimonials.length > 0 ? currentIndex % testimonials.length : 0;
  const current = testimonials[currentSafeIdx] || {
    id: 't-1',
    name: 'Sophia Laurent',
    country: 'Geneva, Switzerland',
    rating: 5,
    quote: 'Greenland is truly beyond anything words can capture.',
    stayType: 'Emerald Canopy Pool Villa',
  };

  return (
    <section className="py-20 sm:py-28 bg-[#091811] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#52b788]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-emerald-300 font-semibold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Guest Chronicles (3s)</span>
        </div>

        <div className="min-h-[200px] flex flex-col justify-center animate-fadeIn" key={current.id}>
          <div className="flex justify-center gap-1.5 mb-6">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            ))}
          </div>

          <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl text-stone-100 font-normal leading-relaxed italic max-w-2xl mx-auto">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 space-y-0.5">
            <cite className="not-italic font-bold text-sm sm:text-base text-white tracking-wide block">
              {current.name}
            </cite>
            <span className="text-xs text-emerald-300/80 font-mono">
              {current.country} • {current.stayType}
            </span>
          </div>
        </div>

        {/* Carousel Indicators & Controls */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={prevTestimonial}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === currentSafeIdx ? 'w-8 bg-[#52b788]' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
