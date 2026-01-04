import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DriverSettingsState } from "@/redux/types/driverSettingsType";
import { driverSettingsApi } from "./driverSettingsApi";

const initialState: DriverSettingsState = {
  profile: null,
  operatingSchedule: null,
  notificationSettings: null,
  documents: null,
  loading: false,
  error: null,
};

const driverSettingsSlice = createSlice({
  name: "driverSettings",
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    setOperatingSchedule: (state, action) => {
      state.operatingSchedule = action.payload;
    },
    setNotificationSettings: (state, action) => {
      state.notificationSettings = action.payload;
    },
    setDocuments: (state, action) => {
      state.documents = action.payload;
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
  },
  extraReducers: (builder) => {
    // Update profile
    builder.addMatcher(
      driverSettingsApi.endpoints.updateDriverProfile.matchPending,
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );
    builder.addMatcher(
      driverSettingsApi.endpoints.updateDriverProfile.matchFulfilled,
      (state, action) => {
        state.loading = false;
        if (action.payload.data) {
          state.profile = { ...state.profile, ...action.payload.data };
        }
      }
    );
    builder.addMatcher(
      driverSettingsApi.endpoints.updateDriverProfile.matchRejected,
      (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to update profile";
      }
    );

    // Update notification settings
    builder.addMatcher(
      driverSettingsApi.endpoints.updateNotificationSettings.matchFulfilled,
      (state, action) => {
        state.notificationSettings = action.payload.data;
      }
    );
  },
});

export const {
  setProfile,
  setOperatingSchedule,
  setNotificationSettings,
  setDocuments,
  setLoading,
  setError,
  clearError,
} = driverSettingsSlice.actions;

export default driverSettingsSlice.reducer;

// // src/redux/features/driver/driverSettingsSlice.ts
// import { DriverSettingsState } from "@/redux/types/driverSettingsType";
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// const initialState: DriverSettingsState = {
//   userProfile: null,
//   operatingSchedule: null,
//   documents: null,
//   notificationSettings: null,
//   loading: false,
//   error: null,
//   uploadProgress: 0,
//   isUpdating: false,
// };

// const driverSettingsSlice = createSlice({
//   name: "driverSettings",
//   initialState,
//   reducers: {
//     setUserProfile: (state, action: PayloadAction<any>) => {
//       state.userProfile = action.payload;
//     },
//     setOperatingSchedule: (state, action: PayloadAction<any>) => {
//       state.operatingSchedule = action.payload;
//     },
//     setDocuments: (state, action: PayloadAction<any>) => {
//       state.documents = action.payload;
//     },
//     setNotificationSettings: (state, action: PayloadAction<any>) => {
//       state.notificationSettings = action.payload;
//     },
//     setLoading: (state, action: PayloadAction<boolean>) => {
//       state.loading = action.payload;
//     },
//     setError: (state, action: PayloadAction<string | null>) => {
//       state.error = action.payload;
//     },
//     setUploadProgress: (state, action: PayloadAction<number>) => {
//       state.uploadProgress = action.payload;
//     },
//     setIsUpdating: (state, action: PayloadAction<boolean>) => {
//       state.isUpdating = action.payload;
//     },
//     resetDriverSettings: () => initialState,
//   },
// });

// export const {
//   setUserProfile,
//   setOperatingSchedule,
//   setDocuments,
//   setNotificationSettings,
//   setLoading,
//   setError,
//   setUploadProgress,
//   setIsUpdating,
//   resetDriverSettings,
// } = driverSettingsSlice.actions;

// export default driverSettingsSlice.reducer;
