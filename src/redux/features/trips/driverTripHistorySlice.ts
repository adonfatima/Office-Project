// redux/features/driverTripHistory/driverTripHistorySlice.ts
import { AppRootState } from "@/redux/store";
import { TransportDetail, TransportHistoryItem, TransportPriority, TransportStatus } from "@/redux/types/driverTripHistoryTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface TripHistoryState {
  trips: TransportHistoryItem[];
  selectedTrip: TransportDetail | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    priority: TransportPriority | "ALL";
    status: TransportStatus | "ALL";
    startDate: string | null;
    endDate: string | null;
  };
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

const initialState: TripHistoryState = {
  trips: [],
  selectedTrip: null,
  isLoading: false,
  error: null,
  filters: {
    priority: "ALL",
    status: "ALL",
    startDate: null,
    endDate: null,
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  },
};

const driverTripHistorySlice = createSlice({
  name: "driverTripHistory",
  initialState,
  reducers: {
    setTrips: (state, action: PayloadAction<TransportHistoryItem[]>) => {
      state.trips = action.payload;
    },
    setSelectedTrip: (state, action: PayloadAction<TransportDetail | null>) => {
      state.selectedTrip = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setPriorityFilter: (state, action: PayloadAction<TransportPriority | "ALL">) => {
      state.filters.priority = action.payload;
      state.pagination.currentPage = 1;
    },
    setStatusFilter: (state, action: PayloadAction<TransportStatus | "ALL">) => {
      state.filters.status = action.payload;
      state.pagination.currentPage = 1;
    },
    setDateFilter: (state, action: PayloadAction<{ startDate: string | null; endDate: string | null }>) => {
      state.filters.startDate = action.payload.startDate;
      state.filters.endDate = action.payload.endDate;
      state.pagination.currentPage = 1;
    },
    setPagination: (state, action: PayloadAction<{
      currentPage: number;
      totalPages: number;
      totalItems: number;
    }>) => {
      state.pagination = {
        ...state.pagination,
        ...action.payload,
      };
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.currentPage = 1;
    },
    clearTrips: (state) => {
      state.trips = [];
      state.selectedTrip = null;
      state.error = null;
    },
  },
});

export const {
  setTrips,
  setSelectedTrip,
  setLoading,
  setError,
  setPriorityFilter,
  setStatusFilter,
  setDateFilter,
  setPagination,
  setCurrentPage,
  resetFilters,
  clearTrips,
} = driverTripHistorySlice.actions;

// Selectors
export const selectAllTrips = (state: AppRootState) => state.driverTripHistory.trips;
export const selectSelectedTrip = (state: AppRootState) => state.driverTripHistory.selectedTrip;
export const selectIsLoading = (state: AppRootState) => state.driverTripHistory.isLoading;
export const selectError = (state: AppRootState) => state.driverTripHistory.error;
export const selectFilters = (state: AppRootState) => state.driverTripHistory.filters;
export const selectPagination = (state: AppRootState) => state.driverTripHistory.pagination;

// Filtered trips selector
export const selectFilteredTrips = (state: AppRootState) => {
  const { trips, filters } = state.driverTripHistory;
  
  return trips.filter(trip => {
    if (filters.priority !== "ALL" && trip.priority !== filters.priority) {
      return false;
    }
    if (filters.status !== "ALL" && trip.status !== filters.status) {
      return false;
    }
    
    if (filters.startDate || filters.endDate) {
      const tripDate = new Date(trip.transportDate);
      
      if (filters.startDate) {
        const startDate = new Date(filters.startDate);
        if (tripDate < startDate) return false;
      }
      
      if (filters.endDate) {
        const endDate = new Date(filters.endDate);
        endDate.setHours(23, 59, 59, 999);
        if (tripDate > endDate) return false;
      }
    }
    
    return true;
  });
};

export default driverTripHistorySlice.reducer;