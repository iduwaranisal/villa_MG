'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  isBefore,
  startOfToday,
  parseISO,
} from 'date-fns';

interface CustomBookingCalendarProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onSelectRange: (start: Date, end: Date) => void;
  bookedDates?: string[]; // e.g. ['2026-09-12', '2026-09-13', '2026-09-24', '2026-10-05', '2026-10-06']
}

export const CustomBookingCalendar: React.FC<CustomBookingCalendarProps> = ({
  checkIn,
  checkOut,
  onSelectRange,
  bookedDates = [],
}) => {
  const today = startOfToday();
  const [currentMonth, setCurrentMonth] = useState<Date>(() => (checkIn ? new Date(checkIn) : today));
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  // Helper to check if a single date string is booked
  const isDateBooked = (date: Date) => {
    const formatted = format(date, 'yyyy-MM-dd');
    return bookedDates.includes(formatted);
  };

  // Helper to check if range intersects any booked date
  const hasBookedDateBetween = (start: Date, end: Date) => {
    let cur = addDays(start, 1);
    while (cur < end) {
      if (isDateBooked(cur)) return true;
      cur = addDays(cur, 1);
    }
    return false;
  };

  // Real-world smooth date selection (Airbnb style - zero annoying errors):
  // 1. Click any available date A -> Sets 1-Day Stay on date A immediately.
  // 2. Click another available date B (after A, without booked dates in between) -> Expands to multi-day range [A, B].
  // 3. If user clicks a date where a booked date lies in between, or an earlier date -> Cleanly starts a fresh 1-Day stay on that clicked date!
  const handleDateClick = (day: Date) => {
    if (isBefore(day, today) || isDateBooked(day)) {
      return; // Disabled
    }

    if (!checkIn || (checkIn && checkOut && !isSameDay(checkIn, checkOut))) {
      // Start fresh 1-day stay
      onSelectRange(day, day);
    } else if (checkIn && isSameDay(checkIn, checkOut || checkIn)) {
      if (isBefore(day, checkIn) || hasBookedDateBetween(checkIn, day)) {
        // If clicked earlier date or crossed a booked block, start fresh at this date smoothly
        onSelectRange(day, day);
      } else {
        // Extend to multi-day range smoothly
        onSelectRange(checkIn, day);
      }
    }
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderMonth = (monthDate: Date) => {
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const rows = [];
    let days = [];
    let day = startDate;
    const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isPast = isBefore(day, today);
        const isBooked = isDateBooked(day);
        const isCheckInDay = checkIn && isSameDay(day, checkIn);
        const isCheckOutDay = checkOut && isSameDay(day, checkOut);
        const isSingleDaySelected = isCheckInDay && isCheckOutDay;
        const isInSelectedRange =
          checkIn &&
          checkOut &&
          !isSingleDaySelected &&
          isWithinInterval(day, { start: checkIn, end: checkOut });

        // Hover range preview
        const isHoverRange =
          checkIn &&
          isSameDay(checkIn, checkOut || checkIn) &&
          hoveredDate &&
          isBefore(checkIn, hoveredDate) &&
          !hasBookedDateBetween(checkIn, hoveredDate) &&
          isWithinInterval(day, { start: checkIn, end: hoveredDate });

        let cellClass = 'text-stone-700 hover:bg-emerald-50 cursor-pointer';

        if (!isCurrentMonth) {
          cellClass = 'text-stone-300 pointer-events-none opacity-20';
        } else if (isPast) {
          cellClass = 'text-stone-300 pointer-events-none line-through opacity-30';
        } else if (isBooked) {
          cellClass =
            'bg-stone-100/90 text-stone-400 pointer-events-none cursor-not-allowed border border-stone-200/80';
        } else if (isSingleDaySelected || isCheckInDay || isCheckOutDay) {
          cellClass = 'bg-[#1b4332] text-white font-bold shadow-md scale-105 z-10';
        } else if (isInSelectedRange) {
          cellClass = 'bg-[#d8f3e5] text-[#1b4332] font-semibold';
        } else if (isHoverRange) {
          cellClass = 'bg-emerald-50 text-[#1b4332]';
        }

        days.push(
          <button
            key={day.toString()}
            type="button"
            disabled={!isCurrentMonth || isPast || isBooked}
            onMouseEnter={() => !isBooked && setHoveredDate(cloneDay)}
            onMouseLeave={() => setHoveredDate(null)}
            onClick={() => handleDateClick(cloneDay)}
            className={`h-7 w-7 sm:h-8 sm:w-8 text-[11px] sm:text-xs rounded-full flex flex-col items-center justify-center relative mx-auto transition-all ${cellClass}`}
          >
            <span>{format(day, 'd')}</span>
            {/* Discrete Booked Indicator Dot */}
            {isBooked && isCurrentMonth && (
              <span className="w-1 h-1 rounded-full bg-stone-400 absolute bottom-1" />
            )}
          </button>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7 gap-1 text-center">
          {days}
        </div>
      );
      days = [];
    }

    return (
      <div className="w-full">
        <div className="text-center font-serif text-sm font-semibold text-[#122119] mb-2">
          {format(monthDate, 'MMMM yyyy')}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {weekDays.map((d, i) => (
            <span key={i} className="text-[10px] font-bold text-stone-400 uppercase">
              {d}
            </span>
          ))}
        </div>
        <div className="space-y-1">{rows}</div>
      </div>
    );
  };

  return (
    <div className="bg-[#f8faf8] p-3 sm:p-4 rounded-2xl border border-stone-200 space-y-3">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1b4332]">
          Select Dates
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevMonth}
            className="p-1 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-1 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition"
            aria-label="Next Month"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Selected Stay Bar */}
      <div className="text-[11px] font-mono font-semibold text-[#1b4332] bg-emerald-50/80 px-3 py-1.5 rounded-lg border border-emerald-200/60 flex items-center justify-between">
        <span>
          {checkIn && checkOut && isSameDay(checkIn, checkOut)
            ? `1-Day Stay: ${format(checkIn, 'EEE, MMM d, yyyy')}`
            : checkIn && checkOut
            ? `${format(checkIn, 'MMM d')} → ${format(checkOut, 'MMM d, yyyy')}`
            : checkIn
            ? `Selected: ${format(checkIn, 'MMM d, yyyy')}`
            : 'Click 1 date for 1-day stay, or 2 dates for multi-day'}
        </span>
        {checkIn && <Check className="w-3.5 h-3.5 text-[#2d6a4f]" />}
      </div>

      {/* Calendar Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>{renderMonth(currentMonth)}</div>
        <div className="hidden md:block">{renderMonth(addMonths(currentMonth, 1))}</div>
      </div>

      {/* Real-World Legend */}
      <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1.5 border-t border-stone-200/60">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1b4332]" />
            Selected
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-stone-200 border border-stone-300" />
            Booked
          </span>
        </div>
        <span className="text-emerald-700 font-medium hidden sm:inline">
          Click 1 date for 1-day • Click 2nd date for multi-day
        </span>
      </div>
    </div>
  );
};
