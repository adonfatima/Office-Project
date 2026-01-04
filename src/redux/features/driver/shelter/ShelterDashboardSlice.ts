// src/redux/features/shelterDashboard/shelterDashSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


// Import your icons
import ActiveTripsIcon from "@/assets/Dashboard (1).png";
import TotalTripsIcon from "@/assets/Dashboard (2).png";
import CompletedTripsIcon from "@/assets/Dashboard (3).png";
import RescuedAnimalsIcon from "@/assets/Dashboard (4).png";
import DriversIcon from "@/assets/Dashboard (5).png";
import { DashboardCardData, ShelterChartData, ShelterDashboardState, ShelterStatsData, ShelterTripData } from "@/redux/types/ShelterDashboardTypes";

const initialState: ShelterDashboardState = {
  stats: null,
  chartStats: null,
  tripStats: null,
  dashboardCards: [],
  loading: false,
  error: null,
};

// Helper function to convert API stats to dashboard cards
const convertStatsToCards = (stats: ShelterStatsData): DashboardCardData[] => {
  return [
    {
      title: stats.activeTrips.label,
      amount: stats.activeTrips.total,
      change: stats.activeTrips.moreThanLastMonth.replace("%", ""),
      unit: "vs last month",
      icon: ActiveTripsIcon,
    },
    {
      title: stats.totalTrips.label,
      amount: stats.totalTrips.total,
      change: stats.totalTrips.moreThanLastMonth.replace("%", ""),
      unit: "vs last month",
      icon: TotalTripsIcon,
    },
    {
      title: stats.completedTrips.label,
      amount: stats.completedTrips.total,
      change: stats.completedTrips.moreThanLastMonth.replace("%", ""),
      unit: "vs last month",
      icon: CompletedTripsIcon,
    },
    {
      title: stats.totalAnimalRescued.label,
      amount: stats.totalAnimalRescued.total,
      change: stats.totalAnimalRescued.moreThanLastMonth.replace("%", ""),
      unit: "vs last month",
      icon: RescuedAnimalsIcon,
    },
    {
      title: stats.driverAvailable.label,
      amount: stats.driverAvailable.total,
      change: stats.driverAvailable.moreThanLastMonth.replace("%", ""),
      unit: "vs last month",
      icon: DriversIcon,
    },
  ];
};

const shelterDashboardSlice = createSlice({
  name: "shelterDashboard",
  initialState,
  reducers: {
    setStats: (state, action: PayloadAction<ShelterStatsData>) => {
      state.stats = action.payload;
      state.dashboardCards = convertStatsToCards(action.payload);
    },
    setChartStats: (state, action: PayloadAction<ShelterChartData>) => {
      state.chartStats = action.payload;
    },
    setTripStats: (state, action: PayloadAction<ShelterTripData>) => {
      state.tripStats = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetDashboard: () => initialState,
  },
});

export const {
  setStats,
  setChartStats,
  setTripStats,
  setLoading,
  setError,
  clearError,
  resetDashboard,
} = shelterDashboardSlice.actions;

export default shelterDashboardSlice.reducer;