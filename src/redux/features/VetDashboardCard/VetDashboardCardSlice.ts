// slices/vetDashboardCardSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { VetDashboardCardState, VetStatsData, VetChartData } from "@/redux/types/VetDashboardCardTypes";

const initialState: VetDashboardCardState = {
  statsData: null,
  chartData: null,
  loading: false,
  error: null,
};

const vetDashboardCardSlice = createSlice({
  name: "vetDashboardCard",
  initialState,
  reducers: {
    setVetStatsData: (state, action: PayloadAction<VetStatsData>) => {
      state.statsData = action.payload;
      state.loading = false;
      state.error = null;
    },
    setVetChartData: (state, action: PayloadAction<VetChartData>) => {
      state.chartData = action.payload;
      state.loading = false;
      state.error = null;
    },
    setVetLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setVetError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearVetData: (state) => {
      state.statsData = null;
      state.chartData = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setVetStatsData,
  setVetChartData,
  setVetLoading,
  setVetError,
  clearVetData,
} = vetDashboardCardSlice.actions;

export default vetDashboardCardSlice.reducer;

// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { VetDashboardCardState, VetStatsData } from "@/redux/types/VetDashboardCardTypes";

// const initialState: VetDashboardCardState = {
//   data: null,
//   loading: false,
//   error: null,
// };

// const vetDashboardCardSlice = createSlice({
//   name: "vetDashboardCard",
//   initialState,
//   reducers: {
//     setVetStatsData: (state, action: PayloadAction<VetStatsData>) => {
//       state.data = action.payload;
//       state.loading = false;
//       state.error = null;
//     },
//     setVetStatsLoading: (state, action: PayloadAction<boolean>) => {
//       state.loading = action.payload;
//     },
//     setVetStatsError: (state, action: PayloadAction<string>) => {
//       state.error = action.payload;
//       state.loading = false;
//     },
//     clearVetStats: (state) => {
//       state.data = null;
//       state.loading = false;
//       state.error = null;
//     },
//   },
// });

// export const {
//   setVetStatsData,
//   setVetStatsLoading,
//   setVetStatsError,
//   clearVetStats,
// } = vetDashboardCardSlice.actions;

// export default vetDashboardCardSlice.reducer;