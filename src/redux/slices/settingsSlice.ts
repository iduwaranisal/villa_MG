import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SanctuarySettings {
  hotelName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  weatherTicker: string;
  adultRatePerNight: number;
  childRatePerNight: number;
  currencySymbol: string;
  autoCycleSeconds: number;
}

export const DEFAULT_SETTINGS: SanctuarySettings = {
  hotelName: 'GREENLAND',
  tagline: 'Jungle Sanctuary • Eco Luxury',
  phone: '+1 800 473 3652',
  email: 'concierge@greenland-sanctuary.com',
  address: 'Emerald Valley Reserve, Cloud Highlands',
  weatherTicker: 'Sanctuary Open • 24°C Highland Mist',
  adultRatePerNight: 2500,
  childRatePerNight: 1000,
  currencySymbol: 'Rs.',
  autoCycleSeconds: 3,
};

export interface SettingsState {
  settings: SanctuarySettings;
}

const initialState: SettingsState = {
  settings: DEFAULT_SETTINGS,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLoadedSettings: (state, action: PayloadAction<SanctuarySettings>) => {
      state.settings = action.payload;
    },
    updateSettings: (state, action: PayloadAction<Partial<SanctuarySettings>>) => {
      state.settings = { ...state.settings, ...action.payload };
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_settings', JSON.stringify(state.settings));
      }
    },
    resetSettings: (state) => {
      state.settings = DEFAULT_SETTINGS;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_settings', JSON.stringify(DEFAULT_SETTINGS));
      }
    },
  },
});

export const { setLoadedSettings, updateSettings, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
