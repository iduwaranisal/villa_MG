'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Compass, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const settings = useAppSelector((state) => state.settings.settings);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Villas', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 bg-[#0d2319]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl text-white'
          : 'py-5 bg-gradient-to-b from-black/60 via-black/20 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Editorial Title */}
          <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
            <Link href="/" className="group flex items-center gap-2.5 sm:gap-3 text-left">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-700 flex-shrink-0">
                <Compass className="w-4 h-4 text-[#74c69d]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-2xl font-normal tracking-[0.12em] text-white uppercase leading-tight whitespace-nowrap">
                  {settings.hotelName}
                </span>
                <span className="hidden sm:block text-[8px] font-mono tracking-[0.25em] text-emerald-300 uppercase opacity-80 whitespace-nowrap">
                  {settings.tagline}
                </span>
              </div>
            </Link>

            {/* Vertical Separator */}
            <div className="hidden lg:block w-[1px] h-5 bg-white/20 flex-shrink-0" />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.14em] font-medium transition-colors relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#52b788] hover:after:w-full after:transition-all after:duration-300 ${
                    link.href === '/admin'
                      ? 'text-emerald-300 hover:text-white flex items-center gap-1 font-semibold'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.href === '/admin' && <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                  <span>{link.name}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Right Section: Live Weather Ticker, Phone, & Book Button */}
          <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
            {/* Live Ticker Capsule */}
            <div className="hidden 2xl:flex items-center gap-2 text-[11px] font-mono text-emerald-200/90 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#52b788] animate-ping" />
              <span>{settings.weatherTicker}</span>
            </div>

            {/* Phone Number */}
            <a
              href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
              className="hidden xl:flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-white/90 hover:text-white transition whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#52b788]" />
              <span>{settings.phone}</span>
            </a>

            {/* Book Stay CTA Button */}
            <button
              onClick={onOpenBooking}
              className="btn-iconic-white text-[#1b4332] text-xs uppercase tracking-widest font-bold px-4 py-2 sm:px-6 sm:py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 shadow-xl whitespace-nowrap hover:scale-105 active:scale-95 transition-all"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5 hidden sm:inline" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-white/80 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d2319] border-b border-white/15 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-sm uppercase tracking-widest font-medium py-2.5 border-b border-white/5 ${
                  link.href === '/admin' ? 'text-emerald-300 font-bold' : 'text-white/90 hover:text-[#52b788]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-white/80 border-b border-white/10 pb-3">
            <span className="font-mono">Direct Concierge</span>
            <a
              href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1.5 text-emerald-300 font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{settings.phone}</span>
            </a>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full btn-iconic-white text-[#1b4332] py-3 rounded-full text-xs uppercase tracking-widest font-bold text-center cursor-pointer"
          >
            Book Your Stay Now
          </button>
        </div>
      )}
    </header>
  );
};
