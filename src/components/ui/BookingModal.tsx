'use client';

import React, { useState, useMemo } from 'react';
import { X, CheckCircle2, ShieldCheck, Plus, Minus } from 'lucide-react';
import { format, differenceInDays, isSameDay, startOfToday, addDays } from 'date-fns';
import { RoomItem } from '@/data/mockData';
import { CustomBookingCalendar } from './CustomBookingCalendar';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { addBooking } from '@/redux/slices/bookingsSlice';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: RoomItem | null;
  initialDates?: { checkIn: string; checkOut: string };
  initialGuests?: { adults: number; children: number };
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedRoom,
  initialDates,
  initialGuests,
}) => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings.settings);
  const bookings = useAppSelector((state) => state.bookings.bookings);

  const adultRate = settings.adultRatePerNight || 2500;
  const childRate = settings.childRatePerNight || 1000;
  const today = startOfToday();

  const [checkInDate, setCheckInDate] = useState<Date>(() =>
    initialDates?.checkIn ? new Date(initialDates.checkIn) : today
  );
  const [checkOutDate, setCheckOutDate] = useState<Date>(() =>
    initialDates?.checkOut ? new Date(initialDates.checkOut) : today
  );

  // Dynamically calculate already booked days for this specific room
  const bookedDates = useMemo(() => {
    if (!selectedRoom || !bookings || bookings.length === 0) return [];

    const roomBookings = bookings.filter(
      (b) =>
        (b.roomId === selectedRoom.id ||
          b.roomName === selectedRoom.name ||
          (selectedRoom.slug && b.roomId === selectedRoom.slug)) &&
        b.status !== 'cancelled'
    );

    const datesSet = new Set<string>();
    roomBookings.forEach((b) => {
      try {
        const start = new Date(b.checkIn);
        const end = new Date(b.checkOut);
        if (b.isSingleDay || isSameDay(start, end)) {
          datesSet.add(format(start, 'yyyy-MM-dd'));
        } else {
          let cur = start;
          while (cur <= end) {
            datesSet.add(format(cur, 'yyyy-MM-dd'));
            cur = addDays(cur, 1);
          }
        }
      } catch {
        // ignore invalid dates
      }
    });

    return Array.from(datesSet);
  }, [bookings, selectedRoom]);

  // Guest counts
  const [adults, setAdults] = useState<number>(initialGuests?.adults || 2);
  const [children, setChildren] = useState<number>(initialGuests?.children || 0);

  // Contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !selectedRoom) return null;

  // Calculate days / nights: Single-day is 1 day, multi-day is difference in days
  const isOneDayStay = isSameDay(checkInDate, checkOutDate);
  const durationCount = isOneDayStay
    ? 1
    : Math.max(1, differenceInDays(checkOutDate, checkInDate));

  // Dynamic pricing calculation from Redux settings
  const adultSubtotal = adults * adultRate * durationCount;
  const childSubtotal = children * childRate * durationCount;
  const totalPrice = adultSubtotal + childSubtotal;

  const handleDateRangeChange = (start: Date, end: Date) => {
    setCheckInDate(start);
    setCheckOutDate(end);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newBookingRecord = {
      id: `res-${Math.floor(1000 + Math.random() * 9000)}`,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      guestName: formData.name,
      guestEmail: formData.email,
      guestPhone: formData.phone,
      checkIn: format(checkInDate, 'yyyy-MM-dd'),
      checkOut: format(checkOutDate, 'yyyy-MM-dd'),
      checkInTime: '02:00 PM',
      checkOutTime: '11:00 AM',
      isSingleDay: isOneDayStay,
      adults,
      children,
      totalNights: durationCount,
      totalPrice,
      specialRequests: formData.specialRequests,
      status: 'confirmed' as const,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBookingRecord),
      });
      const data = await res.json();
      if (data && data.data && data.data._id) {
        newBookingRecord.id = data.data._id;
      }
    } catch (err) {
      console.warn('Booking API fallback:', err);
    }

    // Save into Redux store so UI instantly updates
    dispatch(addBooking(newBookingRecord));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white text-[#122119] rounded-2xl sm:rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[96vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#1b4332] text-white px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-semibold">
                Villa Reservation
              </span>
              <span className="text-[10px] text-white/60">•</span>
              <span className="text-[10px] text-emerald-200 font-mono">
                Rs. {adultRate}/adult • Rs. {childRate}/child
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-normal text-white">
              {selectedRoom.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-3 sm:p-5 overflow-y-auto space-y-4">
          {isSuccess ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-50 text-[#1b4332] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#2d6a4f]" />
              </div>
              <h4 className="text-2xl font-serif text-[#122119]">Booking Confirmed!</h4>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed font-light">
                Thank you, <span className="font-semibold text-stone-900">{formData.name}</span>. Your reservation for{' '}
                <span className="font-semibold text-[#1b4332]">{selectedRoom.name}</span> has been confirmed.
              </p>

              <div className="bg-[#f8faf8] p-4 rounded-xl max-w-sm mx-auto text-left text-xs space-y-2 border border-stone-200 font-mono">
                <div className="flex justify-between">
                  <span className="text-stone-500">Stay Duration:</span>
                  <span className="font-semibold text-stone-800">
                    {isOneDayStay
                      ? `1-Day Stay (${format(checkInDate, 'MMM d, yyyy')})`
                      : `${format(checkInDate, 'MMM d')} - ${format(checkOutDate, 'MMM d, yyyy')} (${durationCount} nights)`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Guests:</span>
                  <span className="font-semibold text-stone-800">
                    {adults} Adults{children > 0 && `, ${children} Children`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-1.5 font-bold text-stone-900">
                  <span>Total Rate:</span>
                  <span className="text-[#1b4332] text-sm">Rs. {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="bg-[#1b4332] hover:bg-[#2d6a4f] text-white px-7 py-2.5 rounded-full text-xs font-semibold tracking-wider transition cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Responsive Grid: Calendar on Left (7 cols), Details on Right (5 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left: Clean Date-Only Calendar */}
                <div className="lg:col-span-7">
                  <CustomBookingCalendar
                    checkIn={checkInDate}
                    checkOut={checkOutDate}
                    onSelectRange={handleDateRangeChange}
                    bookedDates={bookedDates}
                  />
                </div>

                {/* Right: Guests + Contact + Live Calculation */}
                <div className="lg:col-span-5 space-y-3">
                  {/* Dynamic Guest Steppers */}
                  <div className="bg-[#f8faf8] p-3.5 rounded-xl border border-stone-200 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1b4332]">
                      Guests Count
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-stone-200/60">
                      <div>
                        <span className="text-xs font-semibold text-stone-800 block">Adults</span>
                        <span className="text-[10px] text-stone-500">Rs. {adultRate} / day</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-stone-800">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults(Math.min(8, adults + 1))}
                          className="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between py-1">
                      <div>
                        <span className="text-xs font-semibold text-stone-800 block">Children</span>
                        <span className="text-[10px] text-stone-500">Rs. {childRate} / day</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-stone-800">{children}</span>
                        <button
                          type="button"
                          onClick={() => setChildren(Math.min(6, children + 1))}
                          className="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f8faf8] border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#2d6a4f]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f8faf8] border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#2d6a4f]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f8faf8] border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#2d6a4f]"
                      />
                    </div>
                  </div>

                  {/* Dynamic Price Breakdown */}
                  <div className="bg-[#f0f7f3] p-3 rounded-xl border border-emerald-200 space-y-1.5">
                    <div className="flex justify-between text-[11px] text-stone-600">
                      <span>Stay Duration:</span>
                      <span className="font-semibold text-stone-800">
                        {isOneDayStay
                          ? '1-Day Stay'
                          : `${durationCount} ${durationCount === 1 ? 'Night' : 'Nights'}`}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-stone-600">
                      <span>Adults ({adults} × Rs. {adultRate}):</span>
                      <span>Rs. {adultSubtotal.toLocaleString()}</span>
                    </div>

                    {children > 0 && (
                      <div className="flex justify-between text-[11px] text-stone-600">
                        <span>Children ({children} × Rs. {childRate}):</span>
                        <span>Rs. {childSubtotal.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex justify-between border-t border-emerald-300/60 pt-1.5 text-xs sm:text-sm font-bold text-[#122119]">
                      <span>Total Amount:</span>
                      <span className="text-[#1b4332] text-sm sm:text-base">
                        Rs. {totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1b4332] hover:bg-[#2d6a4f] disabled:opacity-50 text-white py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition shadow-md cursor-pointer"
                  >
                    {isSubmitting ? 'Processing...' : `Confirm for Rs. ${totalPrice.toLocaleString()}`}
                  </button>

                  <div className="flex items-center justify-center gap-1 text-[10px] text-stone-400">
                    <ShieldCheck className="w-3 h-3 text-[#2d6a4f]" />
                    <span>Instant Reservation Registered • Free Cancellation</span>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
