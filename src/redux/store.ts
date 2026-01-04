// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./hooks/baseApi";
import authReducer from "@/redux/features/auth/authSlice";
import superAdminSettingsReducer from "@/redux/features/superAdminSettings/superAdminSettingsSlice";
import vetSettingsReducer from "@/redux/features/vet/vetSettingsSlice";
import shelterDashboardReducer from "@/redux/features/driver/shelter/ShelterDashboardSlice";
import driversReducer from "@/redux/features/driver/shelter/SelDriverSlice";
import vetReducer from "@/redux/features/vet/vetSlice";
import driverReducer from "@/redux/features/driver/driverSlice";
import shelterReducer from "@/redux/features/shelter/shelterSlice";
import shelterTransportReducer from "@/redux/features/shelter/shelterTransportSlice";
import activeTripsReducer from "@/redux/features/shelter/selActiveTableSlice";

import driverSettingsReducer from "@/redux/features/driver/driverSettingsSlice";
import healthReducer from "@/redux/features/health/healthSlice";
import animalReducer from "@/redux/features/animal/animalSlice";
import vetDashboardCardReducer from "@/redux/features/VetDashboardCard/VetDashboardCardSlice";
import vetAppointmentsCardReducer from "@/redux/features/VetAppointmentsCard/VetAppointmentsCardSlice";
import appointmentActivityReducer from "@/redux/features/AppointmentActivity/AppointmentActivitySlice";
import vetClearanceReducer from "@/redux/features/vetClearance/vetClearanceSlice";
import dashboardHealthReducer from "@/redux/features/DashboardHealth/DashboardHealthSlice";
import adminCardReducer from "@/redux/features/adminCard/adminCardSlice";
import adminTransportDashboardReducer from "@/redux/features/AdminTransportDashboard/AdminTransportDashboardSlice";
import transportReducer from "@/redux/features/transport/transportSlice";
import driverTripHistoryReducer from "@/redux/features/trips/driverTripHistorySlice";
import shelterSettingsReducer from "@/redux/features/driver/shelter/shelterSettingsSlice";
import driverActiveManagementReducer from "@/redux/features/driverActiveManagement/driverActiveManagementSlice";
import driverTripsAreaTableReducer from "@/redux/features/driverTripsAreaTable/driverTripsAreaTableSlice";
import driverRegistrationReducer from "@/redux/features/driver/driverRegSlice"; 
import vetNotificationReducer from "@/redux/features/vetNotification/vetNotificationSlice";




import {
  persistReducer,
  persistStore,
  PERSIST,
  REHYDRATE,
  PAUSE,
  FLUSH,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// Persist config for authentication
const persistConfig = {
  key: "auth",

  storage,
  whitelist: ["token", "user"],
};

const persistedReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: persistedReducer,
    superAdminSettings: superAdminSettingsReducer,
    vet: vetSettingsReducer,
    shelterDashboard: shelterDashboardReducer,
    drivers: driversReducer,
    vets: vetReducer,
    driver: driverReducer,
    shelter: shelterReducer,
    driverSettings: driverSettingsReducer,
    health: healthReducer,
    animal: animalReducer,
    vetDashboardCard: vetDashboardCardReducer,
    transport: transportReducer,
    vetAppointmentsCard: vetAppointmentsCardReducer,
    appointmentActivity: appointmentActivityReducer,
    vetClearance: vetClearanceReducer,
    dashboardHealth: dashboardHealthReducer,
    adminCard: adminCardReducer,
    adminTransportDashboard: adminTransportDashboardReducer,
    driverTripHistory: driverTripHistoryReducer,
    shelterSettings: shelterSettingsReducer,
    driverActiveManagement: driverActiveManagementReducer,
    driverTripsAreaTable: driverTripsAreaTableReducer,
    shelterTransport: shelterTransportReducer, 
     activeTrips: activeTripsReducer,
    driverRegistration: driverRegistrationReducer,
     vetNotification: vetNotificationReducer,
  
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [PERSIST, REHYDRATE, PAUSE, FLUSH, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware),
  
});

export const persistor = persistStore(store);

export type AppRootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
