'use client';

import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { useAppDispatch } from './hooks';
import { setRooms } from './slices/roomsSlice';
import { setLoadedBookings } from './slices/bookingsSlice';
import { setLoadedSlides } from './slices/heroSlice';
import { setLoadedFacilities } from './slices/facilitiesSlice';
import { setLoadedTestimonials } from './slices/testimonialsSlice';
import { setLoadedSettings } from './slices/settingsSlice';

const LocalStorageSync: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // 1. Initial cached state from localStorage
    try {
      const savedSettings = localStorage.getItem('greenland_settings');
      if (savedSettings) dispatch(setLoadedSettings(JSON.parse(savedSettings)));

      const savedRooms = localStorage.getItem('greenland_rooms');
      if (savedRooms) dispatch(setRooms(JSON.parse(savedRooms)));

      const savedBookings = localStorage.getItem('greenland_bookings');
      if (savedBookings) dispatch(setLoadedBookings(JSON.parse(savedBookings)));

      const savedHero = localStorage.getItem('greenland_hero_slides');
      if (savedHero) dispatch(setLoadedSlides(JSON.parse(savedHero)));

      const savedFacilities = localStorage.getItem('greenland_facilities');
      if (savedFacilities) dispatch(setLoadedFacilities(JSON.parse(savedFacilities)));

      const savedTestimonials = localStorage.getItem('greenland_testimonials');
      if (savedTestimonials) dispatch(setLoadedTestimonials(JSON.parse(savedTestimonials)));
    } catch (e) {
      console.warn('Could not sync initial state from localStorage', e);
    }

    // 2. Live database sync from MongoDB backend API
    const fetchLiveDatabaseData = async () => {
      try {
        // Fetch Settings
        fetch('/api/settings')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data) {
              dispatch(setLoadedSettings(res.data));
              localStorage.setItem('greenland_settings', JSON.stringify(res.data));
            }
          })
          .catch(() => {});

        // Fetch Rooms
        fetch('/api/rooms')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data && res.data.length > 0) {
              dispatch(setRooms(res.data));
              localStorage.setItem('greenland_rooms', JSON.stringify(res.data));
            }
          })
          .catch(() => {});

        // Fetch Bookings (for dynamic booked days & admin)
        fetch('/api/bookings')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data) {
              dispatch(setLoadedBookings(res.data));
              localStorage.setItem('greenland_bookings', JSON.stringify(res.data));
            }
          })
          .catch(() => {});

        // Fetch Hero Slides
        fetch('/api/hero')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data && res.data.length > 0) {
              dispatch(setLoadedSlides(res.data));
              localStorage.setItem('greenland_hero_slides', JSON.stringify(res.data));
            }
          })
          .catch(() => {});

        // Fetch Facilities
        fetch('/api/facilities')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data && res.data.length > 0) {
              dispatch(setLoadedFacilities(res.data));
              localStorage.setItem('greenland_facilities', JSON.stringify(res.data));
            }
          })
          .catch(() => {});

        // Fetch Testimonials
        fetch('/api/testimonials')
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data && res.data.length > 0) {
              dispatch(setLoadedTestimonials(res.data));
              localStorage.setItem('greenland_testimonials', JSON.stringify(res.data));
            }
          })
          .catch(() => {});
      } catch (err) {
        console.warn('Live API sync notice:', err);
      }
    };

    fetchLiveDatabaseData();
  }, [dispatch]);

  return <>{children}</>;
};

export const ReduxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Provider store={store}>
      <LocalStorageSync>{children}</LocalStorageSync>
    </Provider>
  );
};

