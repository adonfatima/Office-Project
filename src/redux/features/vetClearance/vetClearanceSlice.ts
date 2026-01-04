import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { VetClearanceRequest } from "@/redux/types/vetClearanceTypes";

interface VetClearanceState {
  clearanceRequests: VetClearanceRequest[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  filters: {
    search: string;
    status: string;
    dateFilter: string;
  };
}

const initialState: VetClearanceState = {
  clearanceRequests: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 0,
  totalItems: 0,
  filters: {
    search: '',
    status: '',
    dateFilter: ''
  }
};

const vetClearanceSlice = createSlice({
  name: "vetClearance",
  initialState,
  reducers: {
    setClearanceRequests: (state, action: PayloadAction<VetClearanceRequest[]>) => {
      state.clearanceRequests = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setPagination: (state, action: PayloadAction<{ page: number; totalPages: number; totalItems: number }>) => {
      state.currentPage = action.payload.page;
      state.totalPages = action.payload.totalPages;
      state.totalItems = action.payload.totalItems;
    },
    setFilters: (state, action: PayloadAction<Partial<{ search: string; status: string; dateFilter: string }>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    resetClearanceState: () => initialState,
  },
});

export const {
  setClearanceRequests,
  setLoading,
  setError,
  setPagination,
  setFilters,
  clearFilters,
  resetClearanceState,
} = vetClearanceSlice.actions;

export default vetClearanceSlice.reducer;