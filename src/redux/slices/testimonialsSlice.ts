import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MOCK_TESTIMONIALS, TestimonialItem } from '@/data/mockData';

export interface TestimonialsState {
  testimonials: TestimonialItem[];
}

const initialState: TestimonialsState = {
  testimonials: MOCK_TESTIMONIALS,
};

const testimonialsSlice = createSlice({
  name: 'testimonials',
  initialState,
  reducers: {
    setLoadedTestimonials: (state, action: PayloadAction<TestimonialItem[]>) => {
      state.testimonials = action.payload;
    },
    addTestimonial: (state, action: PayloadAction<TestimonialItem>) => {
      state.testimonials.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_testimonials', JSON.stringify(state.testimonials));
      }
    },
    updateTestimonial: (state, action: PayloadAction<TestimonialItem>) => {
      const idx = state.testimonials.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) {
        state.testimonials[idx] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('greenland_testimonials', JSON.stringify(state.testimonials));
        }
      }
    },
    deleteTestimonial: (state, action: PayloadAction<string>) => {
      state.testimonials = state.testimonials.filter((t) => t.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_testimonials', JSON.stringify(state.testimonials));
      }
    },
    resetTestimonials: (state) => {
      state.testimonials = MOCK_TESTIMONIALS;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_testimonials', JSON.stringify(MOCK_TESTIMONIALS));
      }
    },
  },
});

export const {
  setLoadedTestimonials,
  addTestimonial,
  updateTestimonial,
  deleteTestimonial,
  resetTestimonials,
} = testimonialsSlice.actions;
export default testimonialsSlice.reducer;
