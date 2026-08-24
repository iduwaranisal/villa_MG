'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Phone, Mail, MapPin, ArrowRight, Check } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';

export const Footer: React.FC = () => {
  const settings = useAppSelector((state) => state.settings.settings);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="contact" className="bg-[#081710] text-white pt-24 pb-12 border-t border-emerald-900/60 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* Top Newsletter & VIP Invitations Bar */}
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 sm:p-12 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#52b788] font-semibold">
                Sanctuary Gazette
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-white font-normal">
                Receive private villa releases & seasonal retreat invitations.
              </h3>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-[#1b4332] text-white px-6 py-4 rounded-full text-xs font-mono border border-[#52b788]">
                  <Check className="w-4 h-4 text-[#52b788]" />
                  <span>Welcome to the Greenland Sanctuary Circle.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-6 py-4 bg-white/10 border border-white/15 rounded-full text-xs font-mono text-white placeholder-stone-400 focus:outline-none focus:border-[#52b788]"
                  />
                  <button
                    type="submit"
                    className="btn-iconic-white text-[#1b4332] px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <Compass className="w-4 h-4 text-[#52b788]" />
              </div>
              <span className="font-serif text-2xl font-normal tracking-[0.15em] text-white uppercase">
                {settings.hotelName}
              </span>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              An architectural eco-sanctuary hidden deep within pristine rainforests. Dedicated to regenerative luxury, biophilic wellness, and peaceful wilderness escapes.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-300">
              Sanctuary
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li><a href="#" className="hover:text-white transition">Home Experience</a></li>
              <li><a href="#rooms" className="hover:text-white transition">Villas & Suites</a></li>
              <li><a href="#facilities" className="hover:text-white transition">Forest Spa & Waters</a></li>
              <li><a href="#about" className="hover:text-white transition">Our Heritage</a></li>
              <li><Link href="/admin" className="text-emerald-300 hover:text-white transition font-medium">Admin Suite ↗</Link></li>
            </ul>
          </div>

          {/* Col 3: Residences */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-300">
              Residences
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li><a href="#rooms" className="hover:text-white transition">Canopy Pool Villa</a></li>
              <li><a href="#rooms" className="hover:text-white transition">Bamboo Forest Suite</a></li>
              <li><a href="#rooms" className="hover:text-white transition">Riverfront Pavilion</a></li>
              <li><a href="#rooms" className="hover:text-white transition">Presidential Treehouse</a></li>
            </ul>
          </div>

          {/* Col 4: Concierge & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-300">
              Concierge
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#52b788]" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#52b788]" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#52b788] mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Large Watermark Typography & Copyright */}
        <div className="space-y-8">
          <div className="font-serif text-5xl sm:text-7xl lg:text-9xl text-center text-white/[0.03] uppercase tracking-[0.2em] select-none pointer-events-none font-bold">
            {settings.hotelName}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-stone-500 gap-4 pt-4 border-t border-white/5">
            <p>© {new Date().getFullYear()} {settings.hotelName} Jungle Sanctuary. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/admin" className="hover:text-emerald-300 transition">Admin Portal</Link>
              <a href="#" className="hover:text-stone-300 transition">Privacy Charter</a>
              <a href="#" className="hover:text-stone-300 transition">Terms of Stay</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
