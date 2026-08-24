import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  description: string;
}

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2400&q=95',
    title: 'Exhale Now,',
    subtitle: 'Check In.',
    location: 'Emerald Water Pavilion',
    category: 'Master Sanctuary 01',
    description: 'Suspended seamlessly over turquoise mountain waters and lush wild canopies.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2400&q=95',
    title: 'Lost in Nature,',
    subtitle: 'Found in Luxury.',
    location: 'Canopy Infinity Ridge',
    category: 'Master Sanctuary 02',
    description: 'Private 270-degree heated plunge pool hovering above ancient primeval rainforest.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2400&q=95',
    title: 'Awaken Above',
    subtitle: 'The Morning Mist.',
    location: 'Highland Biophilic Villa',
    category: 'Master Sanctuary 03',
    description: 'Floor-to-ceiling panoramic glass facing sunlit mountain clouds and wildlife.',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=95',
    title: 'Where Wild Rivers',
    subtitle: 'Meet Pure Quietude.',
    location: 'Waterfall Rock Sanctuary',
    category: 'Master Sanctuary 04',
    description: 'Direct private trail to secret crystalline cascades and ancient ironwood groves.',
  },
];

export interface HeroState {
  slides: HeroSlide[];
  transitionDurationMs: number;
}

const initialState: HeroState = {
  slides: DEFAULT_HERO_SLIDES,
  transitionDurationMs: 3000,
};

const heroSlice = createSlice({
  name: 'hero',
  initialState,
  reducers: {
    setLoadedSlides: (state, action: PayloadAction<HeroSlide[]>) => {
      state.slides = action.payload;
    },
    updateSlide: (state, action: PayloadAction<HeroSlide>) => {
      const idx = state.slides.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) {
        state.slides[idx] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('greenland_hero_slides', JSON.stringify(state.slides));
        }
      }
    },
    addSlide: (state, action: PayloadAction<HeroSlide>) => {
      state.slides.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_hero_slides', JSON.stringify(state.slides));
      }
    },
    deleteSlide: (state, action: PayloadAction<number>) => {
      state.slides = state.slides.filter((s) => s.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_hero_slides', JSON.stringify(state.slides));
      }
    },
    setTransitionDuration: (state, action: PayloadAction<number>) => {
      state.transitionDurationMs = action.payload;
    },
    resetHero: (state) => {
      state.slides = DEFAULT_HERO_SLIDES;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_hero_slides', JSON.stringify(DEFAULT_HERO_SLIDES));
      }
    },
  },
});

export const {
  setLoadedSlides,
  updateSlide,
  addSlide,
  deleteSlide,
  setTransitionDuration,
  resetHero,
} = heroSlice.actions;
export default heroSlice.reducer;
