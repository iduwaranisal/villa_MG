'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsStrip } from '@/components/home/StatsStrip';
import { RoomSelection } from '@/components/home/RoomSelection';
import { FacilitiesSection } from '@/components/home/FacilitiesSection';
import { AboutSection } from '@/components/home/AboutSection';
import { Testimonials } from '@/components/home/Testimonials';
import { BookingModal } from '@/components/ui/BookingModal';
import { RoomItem, MOCK_ROOMS } from '@/data/mockData';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(MOCK_ROOMS[0]);

  const handleOpenBooking = (room?: RoomItem) => {
    if (room) {
      setSelectedRoom(room);
    } else if (!selectedRoom) {
      setSelectedRoom(MOCK_ROOMS[0]);
    }
    setIsBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#091711] selection:bg-[#52b788] selection:text-white">
      {/* Ultra-Modern Glass Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Iconic Hero with Live Auto-Cycling Slideshow & Timecode Ticker */}
      <HeroSection onOpenBooking={() => handleOpenBooking()} />

      {/* Architectural Metrics & Eco Credentials Strip */}
      <StatsStrip />

      {/* Signature Sanctuaries (Interactive Image Gallery & Dynamic Rates) */}
      <RoomSelection onSelectRoom={(room) => handleOpenBooking(room)} />

      {/* The Art of Living (Dynamic Interactive Facilities Showcase) */}
      <FacilitiesSection />

      {/* Heritage & Rainforest Philosophy */}
      <AboutSection />

      {/* Verified Guest Impressions (Auto-Cycling Testimonials) */}
      <Testimonials />

      {/* Iconic Modern Luxury Footer */}
      <Footer />

      {/* Instant Reservation Engine with Interactive Visual Calendar */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoom={selectedRoom}
      />
    </main>
  );
}
