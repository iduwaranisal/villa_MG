import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MOCK_ROOMS, RoomItem } from '@/data/mockData';

export interface RoomsState {
  rooms: RoomItem[];
}

const initialState: RoomsState = {
  rooms: MOCK_ROOMS,
};

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setRooms: (state, action: PayloadAction<RoomItem[]>) => {
      state.rooms = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_rooms', JSON.stringify(action.payload));
      }
    },
    addRoom: (state, action: PayloadAction<RoomItem>) => {
      state.rooms.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_rooms', JSON.stringify(state.rooms));
      }
    },
    updateRoom: (state, action: PayloadAction<RoomItem>) => {
      const index = state.rooms.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) {
        state.rooms[index] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('greenland_rooms', JSON.stringify(state.rooms));
        }
      }
    },
    deleteRoom: (state, action: PayloadAction<string>) => {
      state.rooms = state.rooms.filter((r) => r.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_rooms', JSON.stringify(state.rooms));
      }
    },
    resetRooms: (state) => {
      state.rooms = MOCK_ROOMS;
      if (typeof window !== 'undefined') {
        localStorage.setItem('greenland_rooms', JSON.stringify(MOCK_ROOMS));
      }
    },
  },
});

export const { setRooms, addRoom, updateRoom, deleteRoom, resetRooms } = roomsSlice.actions;
export default roomsSlice.reducer;
