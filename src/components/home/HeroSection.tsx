'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Sparkles, MapPin, ArrowUpRight } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const slides = useAppSelector((state) => state.hero.slides);
  const settings = useAppSelector((state) => state.settings.settings);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-cycles every 3 seconds
  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    if (!slides.length) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  const prevSlide = () => {
    if (!slides.length) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSafeIdx = slides.length > 0 ? currentSlide % slides.length : 0;
  const slide = slides[currentSafeIdx] || {
    id: 1,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2400&q=95',
    title: 'Exhale Now,',
    subtitle: 'Check In.',
    location: 'Emerald Water Pavilion',
    category: 'Master Sanctuary 01',
    description: 'Suspended seamlessly over turquoise mountain waters and lush wild canopies.',
  };

  return (
    <section className="relative min-h-[100vh] min-h-[640px] md:min-h-[700px] lg:h-screen lg:max-h-[960px] xl:max-h-[1080px] flex flex-col justify-between overflow-hidden bg-[#07130d] w-full">
      {/* Background Image Slideshow with Smooth Crossfade */}
      {slides.map((s, index) => (
        <div
          key={s.id}
          className={`absolute inset-0 z-0 transition-all duration-700 ease-in-out ${
            index === currentSafeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transitionDuration: '800ms' }}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            priority={index === 0}
            className="object-cover object-center"
          />
          {/* Refined Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/40" />
        </div>
      ))}

      {/* Top Floating Tags Bar (Compact, fits below fixed navbar) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24 lg:pt-28 flex items-center justify-between flex-wrap gap-2.5 flex-shrink-0">
        <div className="inline-flex items-center gap-2 bg-black/45 backdrop-blur-xl px-3 sm:px-4 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-mono text-white shadow-xl animate-fadeIn">
          <MapPin className="w-3.5 h-3.5 text-[#52b788] flex-shrink-0" />
          <span>{slide.location}</span>
          <span className="text-white/40">•</span>
          <span className="text-emerald-300 font-semibold uppercase">{slide.category}</span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-3.5 py-1.5 rounded-full border border-white/20 text-[11px] sm:text-xs font-mono text-white">
          <Sparkles className="w-3.5 h-3.5 text-emerald-300 flex-shrink-0" />
          <span>
            Rates: Rs. {settings.adultRatePerNight}/adult • Rs. {settings.childRatePerNight}/child
          </span>
        </div>
      </div>

      {/* Main Centered Typography (Comfortably proportioned to never overflow vertically) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center my-auto py-3 sm:py-6 space-y-3 sm:space-y-4">
        <div key={slide.id} className="animate-fadeIn space-y-2">
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-[1.08] drop-shadow-[0_8px_30px_rgba(0,0,0,0.7)]">
            {slide.title} <br className="hidden xs:inline" />
            <span className="font-serif italic font-light text-emerald-100">{slide.subtitle}</span>
          </h1>
          <p className="text-xs sm:text-sm font-light text-stone-200/90 max-w-md sm:max-w-lg mx-auto drop-shadow-md px-2 line-clamp-2 sm:line-clamp-none">
            {slide.description}
          </p>
        </div>

        {/* Floating Call to Action */}
        <div className="pt-1 sm:pt-2">
          <button
            onClick={onOpenBooking}
            className="btn-iconic-white text-[#1b4332] font-semibold text-xs sm:text-sm uppercase tracking-widest px-8 py-3.5 rounded-full shadow-2xl flex items-center justify-center gap-2 mx-auto group cursor-pointer hover:scale-105 active:scale-95 transition-all"
          >
            <span>Book your stay</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Slide Controller Bar (Always stays visible inside the viewport) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-5 sm:pb-7 flex-shrink-0">
        <div className="flex items-center justify-between gap-3 bg-black/45 backdrop-blur-2xl px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/20 shadow-2xl">
          {/* Slide Indicator Dots & Numbers */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-[11px] sm:text-xs font-mono font-bold text-white tracking-widest">
              0{currentSafeIdx + 1}
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === currentSafeIdx
                      ? 'w-7 sm:w-10 bg-[#52b788]'
                      : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-white/50">
              / 0{slides.length}
            </span>
          </div>

          {/* Center Location Ticker */}
          <div className="text-[11px] sm:text-xs font-mono text-white/90 uppercase tracking-widest hidden md:block truncate max-w-xs">
            {slide.location} <span className="text-emerald-300">✦ Dynamic Sanctuary</span>
          </div>

          {/* Manual Arrow Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={prevSlide}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/30 text-white transition flex items-center justify-center active:scale-90 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/30 text-white transition flex items-center justify-center active:scale-90 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
