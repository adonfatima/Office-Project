import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HealthReportStats } from "@/redux/types/DashboardHealthTypes";

interface DashboardHealthState {
  stats: HealthReportStats | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardHealthState = {
  stats: null,
  isLoading: false,
  error: null,
};

const dashboardHealthSlice = createSlice({
  name: "dashboardHealth",
  initialState,
  reducers: {
    setHealthStats: (state, action: PayloadAction<HealthReportStats>) => {
      state.stats = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetHealthStats: (state) => {
      state.stats = null;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setHealthStats,
  setLoading,
  setError,
  resetHealthStats,
} = dashboardHealthSlice.actions;

export default dashboardHealthSlice.reducer;