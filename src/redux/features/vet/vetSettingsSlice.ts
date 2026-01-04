// src/redux/features/vet/vetSettingsSlice.ts
import { VetSettingsState } from "@/redux/types/vetSettings";
import { createSlice, isRejected } from "@reduxjs/toolkit";

const initialState: VetSettingsState = {
  profile: null,
  operatingSchedule: null,
  notificationSettings: null,
  documents: [],
  vetStatus: "",
  vetStatusDescription: "",
  loading: false,
  error: null,
};

export const vetSettingsSlice = createSlice({
  name: "vetSettings",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetVetSettings: () => initialState,
  },
  extraReducers: (builder) => {
    // Profile updates
    builder.addMatcher(
      (action) => action.type.endsWith("/pending"),
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );

    builder.addMatcher(
      (action) => action.type.endsWith("/fulfilled"),
      (state) => {
        state.loading = false;
      }
    );

    builder.addMatcher(isRejected, (state, action) => {
      state.loading = false;
      state.error = action.error?.message || "An error occurred";
    });
  },
});

export const { clearError, resetVetSettings } = vetSettingsSlice.actions;
export default vetSettingsSlice.reducer;
