import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BookingRecord {
  id: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  checkInTime: string;
  checkOutTime: string;
  isSingleDay: boolean;
  adults: number;
  children: number;
  totalNights: number;
  totalPrice: number;
  specialRequests?: string;
  status: 'confirmed' | 'checked-in' | 'completed' | 'cancelled';
  createdAt: string;
}

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'res-8942',
    roomId: 'room-1',
    roomName: 'Emerald Canopy Pool Villa',
    guestName: 'Eleanor Vance',
    guestEmail: 'eleanor.v@luxetravel.com',
    guestPhone: '+1 415 892 4431',
    checkIn: '2026-09-12',
    checkOut: '2026-09-15',
    checkInTime: '02:00 PM',
    checkOutTime: '11:00 AM',
    isSingleDay: false,
    adults: 2,
    children: 1,
    totalNights: 3,
    totalPrice: 18000,
    specialRequests: 'Private champagne breakfast on the canopy deck.',
    status: 'confirmed',
    createdAt: '2026-08-20T10:30:00.000Z',
  },
  {
    id: 'res-8943',
    roomId: 'room-2',
    roomName: 'Bamboo Forest Mist Suite',
    guestName: 'Julian & Claire Sterling',
    guestEmail: 'julian.sterling@oxford.edu',
    guestPhone: '+44 20 7946 0912',
    checkIn: '2026-09-24',
    checkOut: '2026-09-24',
    checkInTime: '11:00 AM',
    checkOutTime: '06:00 PM',
    isSingleDay: true,
    adults: 2,
    children: 0,
    totalNights: 1,
    totalPrice: 5000,
    specialRequests: 'Couple Ayurvedic herbal treatment reservation.',
    status: 'confirmed',
    createdAt: '2026-08-22T14:15:00.000Z',
  },
  {
    id: 'res-8944',
    roomId: 'room-4',
    roomName: 'Presidential Treehouse Villa',
    guestName: 'Kenji Takahashi',
    guestEmail: 'kenji.takahashi@tokyodesign.jp',
    guestPhone: '+81 90 1234 5678',
    checkIn: '2026-10-05',
    checkOut: '2026-10-08',
    checkInTime: '02:00 PM',
    checkOutTime: '12:00 PM',
    isSingleDay: false,
    adults: 4,
    children: 2,
    totalNights: 3,
    totalPrice: 36000,
    specialRequests: 'Helipad arrival transfer + private resident botanist.',
    status: 'confirmed',
    createdAt: '2026-08-23T08:00:00.000Z',
  },
];

export interface BookingsState {
  bookings: BookingRecord[];
}

const initialState: BookingsState = {
  bookings: INITIAL_BOOKINGS,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setLoadedBookings: (state, action: PayloadAction<BookingRecord[]>) => {
      state.bookings = action.payload;
    },
    addBooking: (state, action: PayloadAction<BookingRecord>) => {
      state.bookings.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_bookings', JSON.stringify(state.bookings));
      }
    },
    updateBookingStatus: (
      state,
      action: PayloadAction<{ id: string; status: BookingRecord['status'] }>
    ) => {
      const b = state.bookings.find((item) => item.id === action.payload.id);
      if (b) {
        b.status = action.payload.status;
        if (typeof window !== 'undefined') {
          localStorage.setItem('greenland_bookings', JSON.stringify(state.bookings));
        }
      }
    },
    deleteBooking: (state, action: PayloadAction<string>) => {
      state.bookings = state.bookings.filter((item) => item.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_bookings', JSON.stringify(state.bookings));
      }
    },
    resetBookings: (state) => {
      state.bookings = INITIAL_BOOKINGS;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_bookings', JSON.stringify(INITIAL_BOOKINGS));
      }
    },
  },
});

export const { setLoadedBookings, addBooking, updateBookingStatus, deleteBooking, resetBookings } =
  bookingsSlice.actions;
export default bookingsSlice.reducer;
