// src/redux/features/driverTripsAreaTable/driverTripsAreaTableSlice.ts
import { LocationData, TripFilters } from "@/redux/types/driverTripsAreaTableType";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface DriverTripsAreaTableState {
  filters: TripFilters;
  location: LocationData;
  selectedTripId: string | null;
  isViewDetailsOpen: boolean;
}

const initialState: DriverTripsAreaTableState = {
  filters: {
    radiusKm: 25,
    priority: "all",
    dateFilter: "",
    search: "",
    page: 1,
    limit: 10,
  },
  location: {
    latitude: 40.7128, // Default to NYC
    longitude: -74.006,
  },
  selectedTripId: null,
  isViewDetailsOpen: false,
};

const driverTripsAreaTableSlice = createSlice({
  name: "driverTripsAreaTable",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<TripFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLocation: (state, action: PayloadAction<LocationData>) => {
      state.location = action.payload;
    },
    setSelectedTripId: (state, action: PayloadAction<string | null>) => {
      state.selectedTripId = action.payload;
    },
    setIsViewDetailsOpen: (state, action: PayloadAction<boolean>) => {
      state.isViewDetailsOpen = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
});

export const {
  setFilters,
  setLocation,
  setSelectedTripId,
  setIsViewDetailsOpen,
  resetFilters,
} = driverTripsAreaTableSlice.actions;

export default driverTripsAreaTableSlice.reducer;