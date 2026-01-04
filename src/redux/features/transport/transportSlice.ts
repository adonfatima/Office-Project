import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TransportState } from "@/redux/types/TransportType";

const initialState: TransportState = {
  certificationStats: null,
  chartStats: null,
  loading: false,
  error: null,
};

const transportSlice = createSlice({
  name: "transport",
  initialState,
  reducers: {
    setCertificationStats: (
      state,
      action: PayloadAction<TransportState["certificationStats"]>
    ) => {
      state.certificationStats = action.payload;
    },
    setChartStats: (
      state,
      action: PayloadAction<TransportState["chartStats"]>
    ) => {
      state.chartStats = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearTransportData: (state) => {
      state.certificationStats = null;
      state.chartStats = null;
      state.error = null;
    },
  },
});

export const {
  setCertificationStats,
  setChartStats,
  setLoading,
  setError,
  clearTransportData,
} = transportSlice.actions;

export default transportSlice.reducer;