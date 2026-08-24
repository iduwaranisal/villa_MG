'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, X, Volume2, Sparkles } from 'lucide-react';

export const VideoShowcase: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative h-[480px] sm:h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Immersive Panoramic Jungle Background */}
      <Image
        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=85"
        alt="Greenland Jungle Sanctuary Panoramic View"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60" />

      {/* Floating Center Play Button & Title */}
      <div className="relative z-10 text-center text-white px-4 max-w-2xl space-y-5">
        <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-white/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CINEMATIC SANCTUARY TOUR</span>
        </div>

        <h3 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          Awaken in the Heart of the Jungle
        </h3>

        <p className="text-xs sm:text-sm text-stone-200/90 font-light max-w-lg mx-auto">
          Experience the tranquil rhythm of mist rising across emerald ridges, songbirds in high canopies, and absolute quietude.
        </p>

        {/* Circular Pulsing Play Button */}
        <div className="pt-3">
          <button
            onClick={() => setIsPlaying(true)}
            aria-label="Play sanctuary video"
            className="group relative w-20 h-20 rounded-full bg-[#C5A880]/90 text-[#0F291E] flex items-center justify-center mx-auto shadow-2xl hover:scale-110 transition duration-300 ring-8 ring-white/20 hover:ring-white/40"
          >
            <Play className="w-8 h-8 fill-current ml-1 group-hover:scale-110 transition" />
            <span className="absolute -inset-1 rounded-full border border-white/40 animate-ping" />
          </button>
        </div>
      </div>

      {/* Video Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-[#C5A880]/40">
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/60 text-white rounded-full hover:bg-white/20 transition"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-[#0C1F17] text-white">
              <Volume2 className="w-12 h-12 text-[#D4AF37] mb-4 animate-bounce" />
              <h4 className="font-serif text-2xl mb-2">Cinematic Sanctuary Audio-Visual Tour</h4>
              <p className="text-xs text-stone-400 max-w-md mb-6">
                Streaming ultra-high-definition 4K rainforest drone cinematography and binaural nature soundscapes directly from Greenland reserve.
              </p>
              <button
                onClick={() => setIsPlaying(false)}
                className="btn-gold px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
