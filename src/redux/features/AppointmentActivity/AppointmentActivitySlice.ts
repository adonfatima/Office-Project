import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Appointment } from "@/redux/types/AppointmentActivityTypes";
import { appointmentActivityApi } from "./AppointmentActivityApi";

interface AppointmentActivityState {
  appointments: Appointment[];
  selectedAppointment: Appointment | null;
  filters: {
    page: number;
    limit: number;
    search: string;
    dateFilter: string;
  };
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  loading: boolean;
  error: string | null;
}

const initialState: AppointmentActivityState = {
  appointments: [],
  selectedAppointment: null,
  filters: {
    page: 1,
    limit: 50,
    search: "",
    dateFilter: "ALL",
  },
  metadata: {
    page: 1,
    limit: 50,
    total: 0,
    totalPage: 1,
  },
  loading: false,
  error: null,
};

const appointmentActivitySlice = createSlice({
  name: "appointmentActivity",
  initialState,
  reducers: {
    setFilters: (
      state,
      action: PayloadAction<Partial<AppointmentActivityState["filters"]>>
    ) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSelectedAppointment: (
      state,
      action: PayloadAction<Appointment | null>
    ) => {
      state.selectedAppointment = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        appointmentActivityApi.endpoints.getVetAppointments.matchPending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        appointmentActivityApi.endpoints.getVetAppointments.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.appointments = action.payload.data;
          state.metadata = action.payload.metadata;
        }
      )
      .addMatcher(
        appointmentActivityApi.endpoints.getVetAppointments.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch appointments";
        }
      )
      .addMatcher(
        appointmentActivityApi.endpoints.getVetAppointmentById.matchFulfilled,
        (state, action) => {
          state.selectedAppointment = action.payload.data;
        }
      );
  },
});

export const {
  setFilters,
  setSelectedAppointment,
  resetFilters,
  setLoading,
  setError,
} = appointmentActivitySlice.actions;

export default appointmentActivitySlice.reducer;