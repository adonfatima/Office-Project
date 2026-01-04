import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { VetAppointmentsCardState, VetAppointmentsStats } from "@/redux/types/VetAppointmentsCardTypes";

const initialState: VetAppointmentsCardState = {
  stats: null,
  isLoading: false,
  error: null,
};

const vetAppointmentsCardSlice = createSlice({
  name: "vetAppointmentsCard",
  initialState,
  reducers: {
    setVetAppointmentsStats: (state, action: PayloadAction<VetAppointmentsStats>) => {
      state.stats = action.payload;
      state.error = null;
    },
    setVetAppointmentsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setVetAppointmentsError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.stats = null;
    },
    clearVetAppointmentsStats: (state) => {
      state.stats = null;
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  setVetAppointmentsStats,
  setVetAppointmentsLoading,
  setVetAppointmentsError,
  clearVetAppointmentsStats,
} = vetAppointmentsCardSlice.actions;

export default vetAppointmentsCardSlice.reducer;