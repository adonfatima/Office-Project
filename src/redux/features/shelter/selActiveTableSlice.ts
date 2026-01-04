
import { ActiveTripsState, TransportFilters } from "@/redux/types/selActiveTableTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const initialState: ActiveTripsState = {
  transports: [],
  transportDetails: null,
  animals: [],
  vets: [],
  filters: {
    page: 1,
    limit: 50,
    search: '',
    dateFilter: 'LAST_WEEK'
  },
  loading: false,
  error: null,
  success: false,
  metadata: null
};

const selActiveTableSlice = createSlice({
  name: "activeTrips",
  initialState,
  reducers: {
    // Filter actions
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.filters.page = 1; // Reset to first page when searching
    },
    
    setDateFilter: (state, action: PayloadAction<TransportFilters['dateFilter']>) => {
      state.filters.dateFilter = action.payload;
      state.filters.page = 1; // Reset to first page when changing date filter
    },
    
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    
    setLimit: (state, action: PayloadAction<number>) => {
      state.filters.limit = action.payload;
    },
    
    // Data management
    setTransports: (state, action: PayloadAction<ActiveTripsState['transports']>) => {
      state.transports = action.payload;
    },
    
    setTransportDetails: (state, action: PayloadAction<ActiveTripsState['transportDetails']>) => {
      state.transportDetails = action.payload;
    },
    
    setAnimals: (state, action: PayloadAction<ActiveTripsState['animals']>) => {
      state.animals = action.payload;
    },
    
    setVets: (state, action: PayloadAction<ActiveTripsState['vets']>) => {
      state.vets = action.payload;
    },
    
    // Update metadata
    setMetadata: (state, action: PayloadAction<ActiveTripsState['metadata']>) => {
      state.metadata = action.payload;
    },
    
    // Status management
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setSuccess: (state, action: PayloadAction<boolean>) => {
      state.success = action.payload;
    },
    
    // Clear all filters
    clearFilters: (state) => {
      state.filters = {
        page: 1,
        limit: 50,
        search: '',
        dateFilter: 'LAST_WEEK'
      };
    },
    
    // Reset state
    resetActiveTripsState: () => initialState
  }
});

export const {
  setSearchFilter,
  setDateFilter,
  setPage,
  setLimit,
  setTransports,
  setTransportDetails,
  setAnimals,
  setVets,
  setMetadata,
  setLoading,
  setError,
  setSuccess,
  clearFilters,
  resetActiveTripsState
} = selActiveTableSlice.actions;

export default selActiveTableSlice.reducer;