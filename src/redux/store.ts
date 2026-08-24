import { configureStore } from '@reduxjs/toolkit';
import roomsReducer from './slices/roomsSlice';
import bookingsReducer from './slices/bookingsSlice';
import heroReducer from './slices/heroSlice';
import facilitiesReducer from './slices/facilitiesSlice';
import testimonialsReducer from './slices/testimonialsSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    rooms: roomsReducer,
    bookings: bookingsReducer,
    hero: heroReducer,
    facilities: facilitiesReducer,
    testimonials: testimonialsReducer,
    settings: settingsReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
