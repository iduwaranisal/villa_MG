'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Users, Maximize2, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';
import { RoomItem } from '@/data/mockData';

interface RoomSelectionProps {
  onSelectRoom: (room: RoomItem) => void;
}

export const RoomSelection: React.FC<RoomSelectionProps> = ({ onSelectRoom }) => {
  const rooms = useAppSelector((state) => state.rooms.rooms);
  const settings = useAppSelector((state) => state.settings.settings);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});

  const categories = [
    { label: 'All Sanctuaries', value: 'all' },
    { label: 'Canopy Villas', value: 'villa' },
    { label: 'Bamboo Suites', value: 'suite' },
    { label: 'River Pavilions', value: 'pavilion' },
    { label: 'Presidential Treehouses', value: 'treehouse' },
  ];

  const displayedRooms =
    activeCategory === 'all' ? rooms : rooms.filter((r) => r.category === activeCategory);

  // Auto-cycle through room images every 3 seconds
  useEffect(() => {
    if (!rooms || rooms.length === 0) return;
    const interval = setInterval(() => {
      setImageIndices((prev) => {
        const next: Record<string, number> = {};
        rooms.forEach((room) => {
          const count = room.images && room.images.length > 0 ? room.images.length : 1;
          const currentIdx = prev[room.id] || 0;
          next[room.id] = (currentIdx + 1) % count;
        });
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [rooms]);

  return (
    <section id="rooms" className="py-16 sm:py-24 lg:py-28 bg-[#ffffff] text-[#091711] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4 sm:gap-6 pb-6 border-b border-stone-200">
          <div className="space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef7f2] border border-[#52b788]/30 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#1b4332] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#2d6a4f]" />
              <span>Auto-Changing Gallery (3s)</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#091711] tracking-tight">
              Signature Sanctuaries.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-sm">
            <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
              Living spaces seamlessly cantilevered into ancient rainforest canopy with geothermal heated plunge pools.
            </p>
            <span className="text-xs font-mono text-[#1b4332] font-semibold block mt-1">
              Adults: Rs. {settings.adultRatePerNight} • Children: Rs. {settings.childRatePerNight} / day
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 sm:mb-14 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 transform active:scale-95 cursor-pointer whitespace-nowrap ${
                activeCategory === cat.value
                  ? 'bg-[#1b4332] text-white shadow-lg'
                  : 'bg-[#f4f8f5] text-stone-600 hover:bg-[#e4efe8] hover:text-[#1b4332]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Room Cards Grid (Strictly responsive grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {displayedRooms.map((room, idx) => {
            const gallery = room.images && room.images.length > 0 ? room.images : [room.coverImage];
            const currentImgIndex = (imageIndices[room.id] || 0) % gallery.length;

            return (
              <div
                key={room.id}
                className="iconic-card rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-stone-900">
                    {gallery.map((img, i) => (
                      <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          i === currentImgIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                        }`}
                        style={{ transitionProperty: 'opacity, transform', transitionDuration: '800ms' }}
                      >
                        <Image
                          src={img}
                          alt={room.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}

                    {/* Top Index & Price Tag */}
                    <div className="absolute top-3 left-3 z-10 bg-black/40 backdrop-blur-md text-white font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/20">
                      0{idx + 1} // {room.category}
                    </div>

                    <div className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-md text-[#1b4332] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-emerald-100">
                      Rs. {settings.adultRatePerNight} <span className="text-[10px] text-stone-500 font-normal">/ adult</span>
                    </div>

                    {/* Progress Dots */}
                    <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-center gap-1.5 bg-black/30 backdrop-blur-md py-1.5 px-3 rounded-full">
                      {gallery.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            i === currentImgIndex
                              ? 'w-6 bg-[#52b788]'
                              : 'w-1.5 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
                      <span className="flex items-center gap-1 text-stone-700">
                        <Users className="w-3.5 h-3.5 text-[#2d6a4f]" />
                        Up to {room.capacity.adults + room.capacity.children} Guests
                      </span>
                      <span className="flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-[#2d6a4f]" />
                        {room.sizeSqFt} sq ft
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-normal text-[#091711] group-hover:text-[#2d6a4f] transition-colors leading-snug">
                      {room.name}
                    </h3>

                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed font-light">
                      {room.description}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-stone-100">
                      {room.amenities.slice(0, 2).map((amenity, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-stone-600">
                          <Check className="w-3.5 h-3.5 text-[#52b788] flex-shrink-0" />
                          <span className="truncate">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reserve Button */}
                <div className="p-5 sm:p-6 pt-0">
                  <button
                    onClick={() => onSelectRoom(room)}
                    className="w-full btn-iconic py-3.5 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 group/btn cursor-pointer hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>Book Sanctuary</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
