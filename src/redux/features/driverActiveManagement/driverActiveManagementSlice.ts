import { ActiveTransportFilters, ActiveTransportState } from "@/redux/types/driverActiveManagementTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const initialState: ActiveTransportState = {
  transports: [],
  selectedTransport: null,
  loading: false,
  error: null,
  filters: {
    page: 1,
    limit: 10,
    search: "",
    dateFilter: "",
    priority: "",
    distance: "",
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    limit: 10,
  },
};

const driverActiveManagementSlice = createSlice({
  name: "driverActiveManagement",
  initialState,
  reducers: {
    setTransports: (state, action) => {
      state.transports = action.payload;
    },
    setSelectedTransport: (state, action) => {
      state.selectedTransport = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ActiveTransportFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filters.page = 1; // Reset to page 1 when filters change
    },
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    clearSelectedTransport: (state) => {
      state.selectedTransport = null;
    },
  },
});

export const {
  setTransports,
  setSelectedTransport,
  setLoading,
  setError,
  setFilters,
  setPagination,
  clearFilters,
  clearSelectedTransport,
} = driverActiveManagementSlice.actions;

export default driverActiveManagementSlice.reducer;