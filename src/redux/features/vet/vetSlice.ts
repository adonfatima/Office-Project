import { Vet } from "@/redux/types/vet";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface VetState {
  selectedVet: Vet | null;
  selectedVetId: string | null;
  filters: {
    page: number;
    limit: number;
    search: string;
    status: string;
  };
}

const initialState: VetState = {
  selectedVet: null,
  selectedVetId: null,
  filters: {
    page: 1,
    limit: 10,
    search: '',
    status: 'All Status',
  },
};

const vetSlice = createSlice({
  name: "vet",
  initialState,
  reducers: {
    setSelectedVet: (state, action: PayloadAction<Vet | null>) => {
      state.selectedVet = action.payload;
    },
    setSelectedVetId: (state, action: PayloadAction<string | null>) => {
      state.selectedVetId = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<VetState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    clearSelectedVet: (state) => {
      state.selectedVet = null;
      state.selectedVetId = null;
    },
  },
});

export const {
  setSelectedVet,
  setSelectedVetId,
  setFilters,
  resetFilters,
  clearSelectedVet
} = vetSlice.actions;

export default vetSlice.reducer;