import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AdminCardState, AdminStatsData, AdminCardData } from "@/redux/types/AdminCardTypes";
import { adminCardApi } from "./adminCardApi";

// Import your icon assets
import Patients from "@/assets/Dashboard (1).png";
import Doctors from "@/assets/Dashboard (2).png";
import Bookings from "@/assets/Dashboard (3).png";
import Rating from "@/assets/Dashboard (4).png";
import Revenue from "@/assets/Dashboard (5).png";

const initialState: AdminCardState = {
  statsData: null,
  formattedCards: [],
  isLoading: false,
  error: null,
};

// Helper function to format API data to match UI structure
const formatStatsToCards = (statsData: AdminStatsData): AdminCardData[] => {
  // Map API fields to corresponding UI titles and icons
  const iconMap: Record<string, string> = {
    activeTrips: Patients,
    totalTrips: Bookings,
    completedTrips: Bookings,
    totalAnimalRescued: Rating,
    totalDriver: Revenue,
    totalShelter: Doctors,
  };

  // Map API field names to UI titles
  const titleMap: Record<string, string> = {
    activeTrips: "Active Trips",
    totalTrips: "Total Trips",
    completedTrips: "Completed Trips",
    totalAnimalRescued: "Total Animals Rescued",
    totalDriver: "Driver Available",
    totalShelter: "Total Shelter",
  };

  // Convert stats object to array and format for UI
  return Object.entries(statsData).map(([key, stat]) => {
    // Format the percentage change (remove % sign and handle negative)
    const changeValue = stat.moreThanLastMonth.replace('%', '');
    
    return {
      title: titleMap[key] || stat.label,
      amount: stat.total.toString(),
      change: changeValue,
      unit: "vs last month",
      icon: iconMap[key] || Patients,
    };
  });
};

const adminCardSlice = createSlice({
  name: "adminCard",
  initialState,
  reducers: {
    setAdminStats: (state, action: PayloadAction<AdminStatsData>) => {
      state.statsData = action.payload;
      state.formattedCards = formatStatsToCards(action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetAdminCard: (state) => {
      state.statsData = null;
      state.formattedCards = [];
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        adminCardApi.endpoints.getAdminStats.matchPending,
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        adminCardApi.endpoints.getAdminStats.matchFulfilled,
        (state, action) => {
          state.isLoading = false;
          state.statsData = action.payload.data;
          state.formattedCards = formatStatsToCards(action.payload.data);
        }
      )
      .addMatcher(
        adminCardApi.endpoints.getAdminStats.matchRejected,
        (state, action) => {
          state.isLoading = false;
          state.error = action.error.message || "Failed to fetch admin stats";
        }
      );
  },
});

export const { setAdminStats, setLoading, setError, resetAdminCard } = adminCardSlice.actions;
export default adminCardSlice.reducer;