'use client';

import React, { useState } from 'react';
import { Calendar, Users, Home, Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (params: {
    checkIn: string;
    checkOut: string;
    guests: number;
    category: string;
  }) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [checkIn, setCheckIn] = useState('2026-09-10');
  const [checkOut, setCheckOut] = useState('2026-09-15');
  const [guests, setGuests] = useState(2);
  const [category, setCategory] = useState('all');

  const handleSearchClick = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ checkIn, checkOut, guests, category });

    const roomSection = document.getElementById('rooms');
    if (roomSection) {
      roomSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <form
      onSubmit={handleSearchClick}
      className="w-full bg-white/95 backdrop-blur-md rounded-2xl md:rounded-full shadow-xl p-3 md:p-3 border border-emerald-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-center"
    >
      {/* Check In */}
      <div className="flex items-center gap-3 px-4 py-2 rounded-xl md:rounded-full bg-[#f8faf8] sm:bg-transparent">
        <Calendar className="w-4 h-4 text-[#2d6a4f]" />
        <div className="flex flex-col text-left">
          <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Check In</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="hidden lg:block w-[1px] h-7 bg-stone-200 mx-auto" />

      {/* Check Out */}
      <div className="flex items-center gap-3 px-4 py-2 rounded-xl md:rounded-full bg-[#f8faf8] sm:bg-transparent">
        <Calendar className="w-4 h-4 text-[#2d6a4f]" />
        <div className="flex flex-col text-left">
          <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Check Out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      {/* Guests */}
      <div className="flex items-center gap-3 px-4 py-2 rounded-xl md:rounded-full bg-[#f8faf8] sm:bg-transparent">
        <Users className="w-4 h-4 text-[#2d6a4f]" />
        <div className="flex flex-col text-left">
          <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4 Guests</option>
            <option value={6}>5+ Guests</option>
          </select>
        </div>
      </div>

      {/* Villa Type */}
      <div className="flex items-center gap-3 px-4 py-2 rounded-xl md:rounded-full bg-[#f8faf8] sm:bg-transparent">
        <Home className="w-4 h-4 text-[#2d6a4f]" />
        <div className="flex flex-col text-left">
          <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Villa Style</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-medium text-stone-800 focus:outline-none cursor-pointer"
          >
            <option value="all">All Rooms</option>
            <option value="villa">Canopy Pool Villa</option>
            <option value="suite">Bamboo Suite</option>
            <option value="pavilion">River Pavilion</option>
            <option value="treehouse">Presidential Treehouse</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <div className="sm:col-span-2 lg:col-span-1">
        <button
          type="submit"
          className="w-full bg-[#1b4332] hover:bg-[#2d6a4f] text-white py-3 px-6 rounded-xl md:rounded-full flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition shadow-md"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
};
