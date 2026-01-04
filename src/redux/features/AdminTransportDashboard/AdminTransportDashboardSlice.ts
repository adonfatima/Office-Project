import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  AdminTransportDashboardState, 
  TransportGraphData, 
  OperationalGraphData, 
  Range,
  TimeFilter 
} from '@/redux/types/AdminTransportDashboardtypes';

const initialState: AdminTransportDashboardState = {
  transportGraphData: [],
  operationalOverviewData: [],
  selectedTimeRange: 'LAST_7_DAYS',
  range: {
    from: '',
    to: ''
  },
  loading: false,
  error: null,
};

const adminTransportDashboardSlice = createSlice({
  name: 'adminTransportDashboard',
  initialState,
  reducers: {
    setTransportGraphData: (state, action: PayloadAction<TransportGraphData[]>) => {
      state.transportGraphData = action.payload;
    },
    setOperationalOverviewData: (state, action: PayloadAction<OperationalGraphData[]>) => {
      state.operationalOverviewData = action.payload;
    },
    setTimeRange: (state, action: PayloadAction<TimeFilter>) => {
      state.selectedTimeRange = action.payload;
    },
    setRange: (state, action: PayloadAction<Range>) => {
      state.range = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetDashboardData: (state) => {
      state.transportGraphData = [];
      state.operationalOverviewData = [];
      state.range = { from: '', to: '' };
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setTransportGraphData,
  setOperationalOverviewData,
  setTimeRange,
  setRange,
  setLoading,
  setError,
  resetDashboardData,
} = adminTransportDashboardSlice.actions;

export default adminTransportDashboardSlice.reducer;