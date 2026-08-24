import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  desc: string;
  details: string;
  image: string;
}

export const DEFAULT_FACILITIES: FacilityItem[] = [
  {
    id: 'f-1',
    index: '01',
    title: 'Canopy Infinity Pools',
    tag: 'Thermal Mineral Waters',
    desc: 'Suspended 30 meters above the rainforest floor. Heated natural mineral waters blend effortlessly into the mist horizon.',
    details: 'Organic mineral filtration • Heated mountain water • Sunset cocktail bar',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=95',
  },
  {
    id: 'f-2',
    index: '02',
    title: 'Botanical Forest Spa',
    tag: 'Ancient Biophilic Healing',
    desc: 'Awaken stillness through wild botanical scrubs, sound baths by crystal cascades, and in-villa therapeutic massage rituals.',
    details: 'Wild plant oils • Master Ayurvedic practitioners • In-villa massage decks',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=95',
  },
  {
    id: 'f-3',
    index: '03',
    title: 'Wild Forest Gastronomy',
    tag: 'Farm to Canopy Table',
    desc: 'Michelin-caliber culinary artistry. Wild highland herbs, freshly foraged mushrooms, and curated biodynamic vintages.',
    details: 'Private chef tables • Canopy dining decks • 100% locally sourced',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=95',
  },
  {
    id: 'f-4',
    index: '04',
    title: 'Private Jungle Expeditions',
    tag: 'Uncharted Nature Trails',
    desc: 'Guided by resident botanists and naturalists through hidden crystalline waterfalls, ancient tree canopies, and bird habitats.',
    details: 'Certified resident botanist • Sunrise birdwatching • Private trail access',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1600&q=95',
  },
];

export interface FacilitiesState {
  facilities: FacilityItem[];
}

const initialState: FacilitiesState = {
  facilities: DEFAULT_FACILITIES,
};

const facilitiesSlice = createSlice({
  name: 'facilities',
  initialState,
  reducers: {
    setLoadedFacilities: (state, action: PayloadAction<FacilityItem[]>) => {
      state.facilities = action.payload;
    },
    updateFacility: (state, action: PayloadAction<FacilityItem>) => {
      const idx = state.facilities.findIndex((f) => f.id === action.payload.id);
      if (idx !== -1) {
        state.facilities[idx] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('greenland_facilities', JSON.stringify(state.facilities));
        }
      }
    },
    addFacility: (state, action: PayloadAction<FacilityItem>) => {
      state.facilities.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_facilities', JSON.stringify(state.facilities));
      }
    },
    deleteFacility: (state, action: PayloadAction<string>) => {
      state.facilities = state.facilities.filter((f) => f.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_facilities', JSON.stringify(state.facilities));
      }
    },
    resetFacilities: (state) => {
      state.facilities = DEFAULT_FACILITIES;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_facilities', JSON.stringify(DEFAULT_FACILITIES));
      }
    },
  },
});

export const {
  setLoadedFacilities,
  updateFacility,
  addFacility,
  deleteFacility,
  resetFacilities,
} = facilitiesSlice.actions;
export default facilitiesSlice.reducer;
