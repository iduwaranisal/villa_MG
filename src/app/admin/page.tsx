'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Compass,
  LayoutDashboard,
  BedDouble,
  CalendarCheck,
  Image as ImageIcon,
  Sparkles,
  MessageSquare,
  Settings,
  ArrowUpRight,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Users,
  DollarSign,
  Search,
  Save,
  RotateCcw,
  X,
  Lock,
  LogOut,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { addRoom, updateRoom, deleteRoom, resetRooms } from '@/redux/slices/roomsSlice';
import {
  updateBookingStatus,
  deleteBooking,
  resetBookings,
} from '@/redux/slices/bookingsSlice';
import { updateSlide, addSlide, deleteSlide, resetHero } from '@/redux/slices/heroSlice';
import { updateFacility, addFacility, deleteFacility, resetFacilities } from '@/redux/slices/facilitiesSlice';
import { updateSettings, resetSettings } from '@/redux/slices/settingsSlice';
import { RoomItem } from '@/data/mockData';
import { ImageUploadInput, MultiImageUploadInput } from '@/components/ui/ImageUploadInput';

export default function AdminPage() {
  const dispatch = useAppDispatch();
  const rooms = useAppSelector((state) => state.rooms.rooms);
  const bookings = useAppSelector((state) => state.bookings.bookings);
  const heroSlides = useAppSelector((state) => state.hero.slides);
  const facilities = useAppSelector((state) => state.facilities.facilities);
  const testimonials = useAppSelector((state) => state.testimonials.testimonials);
  const settings = useAppSelector((state) => state.settings.settings);

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'rooms' | 'bookings' | 'hero' | 'facilities' | 'testimonials' | 'settings'
  >('dashboard');

  // Room modal state
  const [editingRoom, setEditingRoom] = useState<RoomItem | null>(null);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);

  // Hero slide modal state
  const [editingSlide, setEditingSlide] = useState<{
    id: number;
    title: string;
    subtitle: string;
    location: string;
    category: string;
    description: string;
    image: string;
  } | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);

  // Facility edit modal
  const [editingFacility, setEditingFacility] = useState<{
    id: string;
    index: string;
    title: string;
    tag: string;
    desc: string;
    details: string;
    image: string;
  } | null>(null);
  const [isFacilityModalOpen, setIsFacilityModalOpen] = useState(false);

  // Search filter for bookings
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('all');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState('');
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  // Check login session on mount
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('greenland_admin_authenticated');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
    }
    setAuthChecking(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const expectedUser = process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin';
    const expectedPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin';

    if (loginUser === expectedUser && loginPass === expectedPass) {
      sessionStorage.setItem('greenland_admin_authenticated', 'true');
      setIsAuthenticated(true);
      showToast('Welcome back, Sanctuary Administrator.');
    } else {
      setLoginError('Invalid username or password. Please check your credentials.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('greenland_admin_authenticated');
    setIsAuthenticated(false);
    setLoginUser('');
    setLoginPass('');
    showToast('Signed out of Admin Suite.');
  };

  // Calculations
  const totalRevenue = bookings.reduce(
    (sum, b) => (b.status !== 'cancelled' ? sum + b.totalPrice : sum),
    0
  );
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed').length;

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.guestName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.roomName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.id.toLowerCase().includes(bookingSearch.toLowerCase());
    const matchesStatus = bookingStatusFilter === 'all' || b.status === bookingStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;

    const isExisting = rooms.some((r) => r.id === editingRoom.id);
    if (isExisting) {
      dispatch(updateRoom(editingRoom));
      showToast(`Saving "${editingRoom.name}" to database...`);
      try {
        await fetch('/api/rooms', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingRoom),
        });
        showToast(`Updated "${editingRoom.name}" in database!`);
      } catch (err) {
        console.warn('API error:', err);
      }
    } else {
      dispatch(addRoom(editingRoom));
      showToast(`Creating "${editingRoom.name}" in database...`);
      try {
        const res = await fetch('/api/rooms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingRoom),
        });
        const data = await res.json();
        if (data && data.data && data.data._id) {
          dispatch(updateRoom({ ...editingRoom, id: data.data._id }));
        }
        showToast(`Added new sanctuary "${editingRoom.name}"!`);
      } catch (err) {
        console.warn('API error:', err);
      }
    }
    setIsRoomModalOpen(false);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    const isExisting = heroSlides.some((s) => s.id === editingSlide.id);
    if (isExisting) {
      dispatch(updateSlide(editingSlide));
      try {
        await fetch('/api/hero', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingSlide),
        });
      } catch (err) {
        console.warn('API error:', err);
      }
      showToast('Hero slide updated in database!');
    } else {
      dispatch(addSlide(editingSlide));
      try {
        await fetch('/api/hero', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingSlide),
        });
      } catch (err) {
        console.warn('API error:', err);
      }
      showToast('New hero slide added to database!');
    }
    setIsSlideModalOpen(false);
  };

  const handleSaveFacility = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFacility) return;

    const isExisting = facilities.some((f) => f.id === editingFacility.id);
    if (isExisting) {
      dispatch(updateFacility(editingFacility));
      try {
        await fetch('/api/facilities', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingFacility),
        });
      } catch (err) {
        console.warn('API error:', err);
      }
      showToast('Facility updated in database!');
    } else {
      dispatch(addFacility(editingFacility));
      try {
        await fetch('/api/facilities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingFacility),
        });
      } catch (err) {
        console.warn('API error:', err);
      }
      showToast('New facility added to database!');
    }
    setIsFacilityModalOpen(false);
  };

  const handleSaveSettings = async () => {
    showToast('Saving rates and sanctuary settings...');
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      showToast('Settings saved and synchronized with live database!');
    } catch (err) {
      showToast('Settings saved to session');
    }
  };

  const handleResetAll = async () => {
    if (confirm('Are you sure you want to reset and re-seed all database data to defaults?')) {
      showToast('Seeding MongoDB database...');
      try {
        await fetch('/api/seed');
        // Re-fetch all
        const [roomsRes, bookingsRes, heroRes, facRes, testRes, setRes] = await Promise.all([
          fetch('/api/rooms').then((r) => r.json()),
          fetch('/api/bookings').then((r) => r.json()),
          fetch('/api/hero').then((r) => r.json()),
          fetch('/api/facilities').then((r) => r.json()),
          fetch('/api/testimonials').then((r) => r.json()),
          fetch('/api/settings').then((r) => r.json()),
        ]);
        if (roomsRes?.data) dispatch(resetRooms());
        if (bookingsRes?.data) dispatch(resetBookings());
        if (heroRes?.data) dispatch(resetHero());
        if (facRes?.data) dispatch(resetFacilities());
        if (setRes?.data) dispatch(resetSettings());
        showToast('All database collections re-seeded successfully!');
      } catch (err) {
        dispatch(resetRooms());
        dispatch(resetBookings());
        dispatch(resetHero());
        dispatch(resetFacilities());
        dispatch(resetSettings());
        showToast('All data reset to initial defaults.');
      }
    }
  };

  if (authChecking) {
    return <div className="min-h-screen bg-[#07130d]" />;
  }

  // LOGIN GATE SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07130d] text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-md bg-[#0d2319]/90 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl border border-white/15 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#52b788] mx-auto mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-normal tracking-wide">
              GREENLAND
            </h1>
            <p className="text-xs font-mono text-emerald-300 uppercase tracking-widest">
              Sanctuary Admin Suite Login
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs text-center animate-fadeIn">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-stone-300 font-semibold mb-1">Username</label>
              <input
                type="text"
                required
                placeholder="Enter admin username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-stone-400 focus:outline-none focus:border-[#52b788]"
              />
            </div>

            <div>
              <label className="block text-stone-300 font-semibold mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter admin password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white placeholder-stone-400 focus:outline-none focus:border-[#52b788]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full btn-iconic-white text-[#1b4332] py-3.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg cursor-pointer"
              >
                Sign In to Admin Portal
              </button>
            </div>
          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <Link
              href="/"
              className="text-[11px] text-stone-400 hover:text-emerald-300 transition flex items-center justify-center gap-1"
            >
              <span>← Back to Public Sanctuary Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-[#07130d] text-stone-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-6 right-6 z-50 bg-[#1b4332] text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-400/50 flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-semibold">{toastMsg}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-[#0b1e15] border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-700">
              <Compass className="w-4 h-4 text-[#74c69d]" />
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg font-normal tracking-[0.12em] text-white uppercase block">
                GREENLAND
              </span>
              <span className="text-[8px] font-mono tracking-[0.2em] text-emerald-300 uppercase opacity-80 block">
                Admin Suite
              </span>
            </div>
          </Link>
          <div className="hidden sm:block w-[1px] h-5 bg-white/15" />
          <span className="hidden sm:inline-block text-[11px] font-mono text-stone-400">
            Localhost Sandbox • Device Image Upload Ready
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleResetAll}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-stone-300 flex items-center gap-1.5 transition cursor-pointer"
            title="Reset to default mock data"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <Link
            href="/"
            target="_blank"
            className="btn-iconic-white text-[#1b4332] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg"
          >
            <span>Live Site</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>

          <button
            onClick={handleLogout}
            className="p-1.5 rounded-full bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-200 transition cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Layout (Sidebar + Content) */}
      <div className="flex-grow flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-[#091811] border-r border-white/10 p-3 sm:p-4 space-y-1.5 flex-shrink-0">
          <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400/80 px-3 py-1.5 font-bold">
            Sanctuary Controls
          </div>

          {[
            { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'rooms', label: 'Villas & Suites', count: rooms.length, icon: <BedDouble className="w-4 h-4" /> },
            { id: 'bookings', label: 'Reservations', count: bookings.length, icon: <CalendarCheck className="w-4 h-4" /> },
            { id: 'hero', label: 'Hero Slideshow', count: heroSlides.length, icon: <ImageIcon className="w-4 h-4" /> },
            { id: 'facilities', label: 'Facilities & Spa', count: facilities.length, icon: <Sparkles className="w-4 h-4" /> },
            { id: 'testimonials', label: 'Guest Reviews', count: testimonials.length, icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'settings', label: 'Rates & Settings', icon: <Settings className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1b4332] text-white shadow-md border border-emerald-400/30'
                  : 'text-stone-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={activeTab === tab.id ? 'text-emerald-300' : 'text-stone-400'}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </div>
              {tab.count !== undefined && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-stone-300">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Dynamic Content Panel */}
        <main className="flex-grow p-4 sm:p-8 overflow-y-auto bg-[#07130d] space-y-8">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  Sanctuary Overview
                </h2>
                <p className="text-xs text-stone-400 font-light mt-1">
                  Live operational metrics and reservation performance for Greenland Villa.
                </p>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>Total Revenue</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl text-white font-normal block">
                    Rs. {totalRevenue.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-300 font-mono">
                    ✦ {bookings.length} Total Bookings
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>Active Sanctuaries</span>
                    <BedDouble className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl text-white font-normal block">
                    {rooms.length} Villas
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">100% Eco-Solar</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>Confirmed Stays</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl text-white font-normal block">
                    {confirmedBookings}
                  </span>
                  <span className="text-[10px] text-emerald-300 font-mono">Upcoming Arrivals</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>Base Rates</span>
                    <Users className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="font-serif text-xl sm:text-2xl text-white font-normal block">
                    Rs. {settings.adultRatePerNight} / adult
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Rs. {settings.childRatePerNight} / child
                  </span>
                </div>
              </div>

              {/* Recent Bookings Table */}
              <div className="p-5 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-normal text-white">Recent Reservations</h3>
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs text-emerald-300 hover:text-white transition flex items-center gap-1"
                  >
                    <span>View All</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 text-stone-400 font-mono text-[10px] uppercase">
                        <th className="pb-3">Guest</th>
                        <th className="pb-3">Sanctuary</th>
                        <th className="pb-3">Dates</th>
                        <th className="pb-3">Total</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {bookings.slice(0, 5).map((b) => (
                        <tr key={b.id} className="hover:bg-white/[0.02]">
                          <td className="py-3">
                            <div className="font-semibold text-white">{b.guestName}</div>
                            <div className="text-[10px] text-stone-400">{b.guestEmail}</div>
                          </td>
                          <td className="py-3 text-stone-300">{b.roomName}</td>
                          <td className="py-3 font-mono text-[11px] text-stone-300">
                            {b.isSingleDay ? `1-Day (${b.checkIn})` : `${b.checkIn} → ${b.checkOut}`}
                          </td>
                          <td className="py-3 font-semibold text-emerald-300 font-mono">
                            Rs. {b.totalPrice.toLocaleString()}
                          </td>
                          <td className="py-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-mono font-bold ${
                                b.status === 'confirmed'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                  : b.status === 'checked-in'
                                  ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                  : 'bg-rose-950 text-rose-300 border border-rose-800'
                              }`}
                            >
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ROOMS & SANCTUARIES */}
          {activeTab === 'rooms' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    Sanctuary Residences
                  </h2>
                  <p className="text-xs text-stone-400 font-light mt-1">
                    Upload photos directly from your device, edit descriptions, and manage capacities.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingRoom({
                      id: `room-${Date.now()}`,
                      name: 'New Rainforest Villa',
                      slug: 'new-rainforest-villa',
                      tagline: 'Secluded luxury in the trees',
                      description: 'Architectural cantilevered villa over pristine mountain cascades.',
                      category: 'villa',
                      pricePerNight: 500,
                      capacity: { adults: 2, children: 1 },
                      sizeSqFt: 1400,
                      bedType: '1 King Master Suite',
                      view: 'Canopy & Mountain Horizon',
                      coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
                      images: [
                        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
                      ],
                      amenities: ['Private Heated Plunge Pool', 'Highland Mist Lounges'],
                      featured: true,
                      rating: 4.98,
                      reviewCount: 12,
                    });
                    setIsRoomModalOpen(true);
                  }}
                  className="btn-iconic-white text-[#1b4332] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Sanctuary</span>
                </button>
              </div>

              {/* Room Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="relative h-48 rounded-2xl overflow-hidden bg-black">
                        <Image src={room.coverImage} alt={room.name} fill className="object-cover" />
                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-emerald-300 uppercase">
                          {room.category}
                        </div>
                      </div>

                      <h3 className="font-serif text-xl font-normal text-white">{room.name}</h3>
                      <p className="text-xs text-stone-400 line-clamp-2 font-light">{room.description}</p>
                      <div className="text-xs font-mono text-emerald-300">
                        {room.images?.length || 1} Photos in Gallery • {room.sizeSqFt} sq ft
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <button
                        onClick={() => {
                          setEditingRoom(room);
                          setIsRoomModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Edit & Photos</span>
                      </button>

                      <button
                        onClick={async () => {
                          if (confirm(`Delete "${room.name}" from database?`)) {
                            dispatch(deleteRoom(room.id));
                            try {
                              await fetch(`/api/rooms?id=${room.id}`, { method: 'DELETE' });
                            } catch (err) {
                              console.warn('Delete room error:', err);
                            }
                            showToast(`Deleted "${room.name}"`);
                          }
                        }}
                        className="p-2 rounded-full hover:bg-rose-950 text-stone-400 hover:text-rose-300 transition cursor-pointer"
                        title="Delete Sanctuary"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: RESERVATIONS */}
          {activeTab === 'bookings' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    Guest Reservations
                  </h2>
                  <p className="text-xs text-stone-400 font-light mt-1">
                    Manage guest reservations, time slots, confirmation statuses, and cancellations.
                  </p>
                </div>
              </div>

              {/* Filter & Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by guest name, villa, or reservation ID..."
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#52b788]"
                  />
                </div>

                <select
                  value={bookingStatusFilter}
                  onChange={(e) => setBookingStatusFilter(e.target.value)}
                  className="px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                >
                  <option value="all" className="bg-[#0b1e15]">All Statuses</option>
                  <option value="confirmed" className="bg-[#0b1e15]">Confirmed</option>
                  <option value="checked-in" className="bg-[#0b1e15]">Checked In</option>
                  <option value="completed" className="bg-[#0b1e15]">Completed</option>
                  <option value="cancelled" className="bg-[#0b1e15]">Cancelled</option>
                </select>
              </div>

              {/* Bookings Table */}
              <div className="p-4 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[650px]">
                  <thead>
                    <tr className="border-b border-white/10 text-stone-400 font-mono text-[10px] uppercase">
                      <th className="pb-3">ID</th>
                      <th className="pb-3">Guest Info</th>
                      <th className="pb-3">Sanctuary</th>
                      <th className="pb-3">Stay Dates</th>
                      <th className="pb-3">Guests</th>
                      <th className="pb-3">Rate</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 font-mono text-[10px] text-stone-400">{b.id}</td>
                        <td className="py-3">
                          <div className="font-semibold text-white">{b.guestName}</div>
                          <div className="text-[10px] text-stone-400">{b.guestEmail}</div>
                          <div className="text-[10px] text-stone-500 font-mono">{b.guestPhone}</div>
                        </td>
                        <td className="py-3 text-stone-300 font-medium">{b.roomName}</td>
                        <td className="py-3 font-mono text-[11px] text-stone-300">
                          {b.isSingleDay ? `1-Day (${b.checkIn})` : `${b.checkIn} → ${b.checkOut}`}
                          <span className="block text-[9px] text-stone-500">{b.totalNights} Night(s)</span>
                        </td>
                        <td className="py-3 text-stone-300">
                          {b.adults}A {b.children > 0 && `+ ${b.children}C`}
                        </td>
                        <td className="py-3 font-semibold text-emerald-300 font-mono">
                          Rs. {b.totalPrice.toLocaleString()}
                        </td>
                        <td className="py-3">
                          <select
                            value={b.status}
                            onChange={async (e) => {
                              const newStatus = e.target.value as any;
                              dispatch(
                                updateBookingStatus({
                                  id: b.id,
                                  status: newStatus,
                                })
                              );
                              try {
                                await fetch('/api/bookings', {
                                  method: 'PATCH',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ id: b.id, status: newStatus }),
                                });
                              } catch (err) {
                                console.warn('Update booking status error:', err);
                              }
                              showToast(`Updated reservation ${b.id} to ${newStatus}`);
                            }}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase bg-white/10 border border-white/15 text-white focus:outline-none"
                          >
                            <option value="confirmed" className="bg-[#0b1e15]">Confirmed</option>
                            <option value="checked-in" className="bg-[#0b1e15]">Checked In</option>
                            <option value="completed" className="bg-[#0b1e15]">Completed</option>
                            <option value="cancelled" className="bg-[#0b1e15]">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3">
                          <button
                            onClick={async () => {
                              if (confirm(`Cancel reservation ${b.id}?`)) {
                                dispatch(deleteBooking(b.id));
                                try {
                                  await fetch(`/api/bookings?id=${b.id}`, { method: 'DELETE' });
                                } catch (err) {
                                  console.warn('Delete booking error:', err);
                                }
                                showToast(`Deleted reservation ${b.id}`);
                              }
                            }}
                            className="p-1.5 hover:bg-rose-950 text-stone-400 hover:text-rose-300 rounded-lg transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: HERO SLIDES */}
          {activeTab === 'hero' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    Homepage Hero Slides
                  </h2>
                  <p className="text-xs text-stone-400 font-light mt-1">
                    Upload new background photos directly from your device and edit headlines.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingSlide({
                      id: Date.now(),
                      title: 'New Vista,',
                      subtitle: 'Pure Sanctuary.',
                      location: 'Secret Waterfalls',
                      category: 'Master Sanctuary',
                      description: 'Direct private trail to pristine cascades and ancient trees.',
                      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=95',
                    });
                    setIsSlideModalOpen(true);
                  }}
                  className="btn-iconic-white text-[#1b4332] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Hero Slide</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="relative h-56 rounded-2xl overflow-hidden bg-black">
                        <Image src={slide.image} alt={slide.title} fill className="object-cover" />
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-emerald-300">
                          Slide 0{idx + 1}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-emerald-300 uppercase">
                          {slide.location} • {slide.category}
                        </span>
                        <h3 className="font-serif text-xl font-normal text-white">
                          {slide.title} <span className="italic">{slide.subtitle}</span>
                        </h3>
                        <p className="text-xs text-stone-400 font-light mt-1">{slide.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <button
                        onClick={() => {
                          setEditingSlide(slide);
                          setIsSlideModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Edit Slide & Photo</span>
                      </button>

                      {heroSlides.length > 1 && (
                        <button
                          onClick={async () => {
                            if (confirm('Delete this slide from database?')) {
                              dispatch(deleteSlide(slide.id));
                              try {
                                await fetch(`/api/hero?id=${slide.id}`, { method: 'DELETE' });
                              } catch (err) {
                                console.warn('Delete hero error:', err);
                              }
                              showToast('Deleted hero slide.');
                            }
                          }}
                          className="p-2 rounded-full hover:bg-rose-950 text-stone-400 hover:text-rose-300 transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: FACILITIES */}
          {activeTab === 'facilities' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    Sanctuary Facilities & Spa
                  </h2>
                  <p className="text-xs text-stone-400 font-light mt-1">
                    Upload facility photos from your device and edit wellness descriptions.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {facilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="relative h-48 rounded-2xl overflow-hidden bg-black">
                        <Image src={fac.image} alt={fac.title} fill className="object-cover" />
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-emerald-300">
                          {fac.index} // {fac.tag}
                        </div>
                      </div>

                      <h3 className="font-serif text-xl font-normal text-white">{fac.title}</h3>
                      <p className="text-xs text-stone-400 font-light leading-relaxed">{fac.desc}</p>
                      <div className="text-[11px] font-mono text-emerald-300">✦ {fac.details}</div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <button
                        onClick={() => {
                          setEditingFacility(fac);
                          setIsFacilityModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Edit Photo & Info</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  Guest Chronicles
                </h2>
                <p className="text-xs text-stone-400 font-light mt-1">
                  Manage traveler testimonials and verified reviews.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-white">{t.name}</div>
                      <div className="text-[10px] text-emerald-300 font-mono">{t.country}</div>
                      <blockquote className="text-xs text-stone-300 italic leading-relaxed pt-2">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>
                    <div className="text-[10px] text-stone-500 font-mono pt-3 border-t border-white/10">
                      {t.stayType}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: GLOBAL RATES & SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fadeIn max-w-2xl">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  Sanctuary Rates & Info
                </h2>
                <p className="text-xs text-stone-400 font-light mt-1">
                  Changes made here dynamically reflect on the live homepage and booking modal.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Adult Rate Per Day (Rs.)
                    </label>
                    <input
                      type="number"
                      value={settings.adultRatePerNight}
                      onChange={(e) =>
                        dispatch(updateSettings({ adultRatePerNight: Number(e.target.value) }))
                      }
                      className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Child Rate Per Day (Rs.)
                    </label>
                    <input
                      type="number"
                      value={settings.childRatePerNight}
                      onChange={(e) =>
                        dispatch(updateSettings({ childRatePerNight: Number(e.target.value) }))
                      }
                      className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Weather & Sanctuary Ticker
                  </label>
                  <input
                    type="text"
                    value={settings.weatherTicker}
                    onChange={(e) => dispatch(updateSettings({ weatherTicker: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Concierge Phone
                    </label>
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) => dispatch(updateSettings({ phone: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Concierge Email
                    </label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => dispatch(updateSettings({ email: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-[#52b788]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleSaveSettings}
                    className="btn-iconic-white text-[#1b4332] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Settings</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: EDIT / ADD ROOM (With Local Device Image Upload) */}
      {isRoomModalOpen && editingRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#0d2319] text-white rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4 my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-serif text-xl font-normal text-white">
                {editingRoom.name ? `Edit "${editingRoom.name}"` : 'New Sanctuary'}
              </h3>
              <button
                onClick={() => setIsRoomModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRoom} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Villa Name</label>
                  <input
                    type="text"
                    required
                    value={editingRoom.name}
                    onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })}
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Category</label>
                  <select
                    value={editingRoom.category}
                    onChange={(e) =>
                      setEditingRoom({ ...editingRoom, category: e.target.value as any })
                    }
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  >
                    <option value="villa" className="bg-[#0b1e15]">Canopy Villa</option>
                    <option value="suite" className="bg-[#0b1e15]">Bamboo Suite</option>
                    <option value="pavilion" className="bg-[#0b1e15]">River Pavilion</option>
                    <option value="treehouse" className="bg-[#0b1e15]">Presidential Treehouse</option>
                  </select>
                </div>
              </div>

              {/* Local File Upload for Cover Image */}
              <ImageUploadInput
                label="Cover Image (Upload from device)"
                value={editingRoom.coverImage}
                onChange={(base64) => setEditingRoom({ ...editingRoom, coverImage: base64 })}
              />

              {/* Local File Upload for Gallery Images */}
              <MultiImageUploadInput
                label="Multi-Angle Photo Gallery (Upload from device)"
                images={editingRoom.images || []}
                onChange={(newImages) => setEditingRoom({ ...editingRoom, images: newImages })}
              />

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editingRoom.description}
                  onChange={(e) => setEditingRoom({ ...editingRoom, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Size (sq ft)</label>
                  <input
                    type="number"
                    value={editingRoom.sizeSqFt}
                    onChange={(e) =>
                      setEditingRoom({ ...editingRoom, sizeSqFt: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Max Adults</label>
                  <input
                    type="number"
                    value={editingRoom.capacity.adults}
                    onChange={(e) =>
                      setEditingRoom({
                        ...editingRoom,
                        capacity: { ...editingRoom.capacity, adults: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsRoomModalOpen(false)}
                  className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-iconic-white text-[#1b4332] px-6 py-2 rounded-full font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Sanctuary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT HERO SLIDE (With Local Device Upload) */}
      {isSlideModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#0d2319] text-white rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4 my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-serif text-xl font-normal text-white">Edit Hero Slide</h3>
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Title (Part 1)</label>
                  <input
                    type="text"
                    required
                    value={editingSlide.title}
                    onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-semibold">Subtitle (Part 2)</label>
                  <input
                    type="text"
                    required
                    value={editingSlide.subtitle}
                    onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                    className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Location / Category Tag</label>
                <input
                  type="text"
                  required
                  value={editingSlide.location}
                  onChange={(e) => setEditingSlide({ ...editingSlide, location: e.target.value })}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              {/* Local File Upload for Slide Image */}
              <ImageUploadInput
                label="Background Photo (Upload from device)"
                value={editingSlide.image}
                onChange={(base64) => setEditingSlide({ ...editingSlide, image: base64 })}
              />

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Description</label>
                <textarea
                  rows={2}
                  required
                  value={editingSlide.description}
                  onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsSlideModalOpen(false)}
                  className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-iconic-white text-[#1b4332] px-6 py-2 rounded-full font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT FACILITY (With Local Device Upload) */}
      {isFacilityModalOpen && editingFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#0d2319] text-white rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4 my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-serif text-xl font-normal text-white">Edit Facility</h3>
              <button
                onClick={() => setIsFacilityModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFacility} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Title</label>
                <input
                  type="text"
                  required
                  value={editingFacility.title}
                  onChange={(e) =>
                    setEditingFacility({ ...editingFacility, title: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Tagline</label>
                <input
                  type="text"
                  required
                  value={editingFacility.tag}
                  onChange={(e) => setEditingFacility({ ...editingFacility, tag: e.target.value })}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              {/* Local File Upload for Facility Image */}
              <ImageUploadInput
                label="Facility Photo (Upload from device)"
                value={editingFacility.image}
                onChange={(base64) => setEditingFacility({ ...editingFacility, image: base64 })}
              />

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editingFacility.desc}
                  onChange={(e) => setEditingFacility({ ...editingFacility, desc: e.target.value })}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-semibold">Key Highlights</label>
                <input
                  type="text"
                  required
                  value={editingFacility.details}
                  onChange={(e) =>
                    setEditingFacility({ ...editingFacility, details: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#52b788]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsFacilityModalOpen(false)}
                  className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-iconic-white text-[#1b4332] px-6 py-2 rounded-full font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Facility
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
