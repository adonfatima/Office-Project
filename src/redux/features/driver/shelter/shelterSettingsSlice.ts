/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/shelter/shelterSettingsSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TeamMember } from "./shelterSettingsApi";

interface ShelterSettingsState {
  profile: any | null;
  operatingSchedule: {
    startTime: string;
    endTime: string;
    workingDays: string;
  } | null;
  notificationSettings: any | null;
  documents: any[];
  shelterStatus: string;
  shelterStatusDescription: string;
  teamMembers: TeamMember[];
  loading: {
    profile: boolean;
    schedule: boolean;
    notifications: boolean;
    documents: boolean;
    upload: boolean;
    team: boolean;
  };
  error: string | null;
}

const initialState: ShelterSettingsState = {
  profile: null,
  operatingSchedule: null,
  notificationSettings: null,
  documents: [],
  shelterStatus: "",
  shelterStatusDescription: "",
  teamMembers: [],
  loading: {
    profile: false,
    schedule: false,
    notifications: false,
    documents: false,
    upload: false,
    team: false,
  },
  error: null,
};

const shelterSettingsSlice = createSlice({
  name: "shelterSettings",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<any>) => {
      state.profile = action.payload;
      state.loading.profile = false;
    },
    setOperatingSchedule: (state, action: PayloadAction<any>) => {
      state.operatingSchedule = action.payload;
      state.loading.schedule = false;
    },
    setNotificationSettings: (state, action: PayloadAction<any>) => {
      state.notificationSettings = action.payload;
      state.loading.notifications = false;
    },
    setDocuments: (
      state,
      action: PayloadAction<{
        documents: any[];
        shelterStatus: string;
        shelterStatusDescription: string;
      }>
    ) => {
      state.documents = action.payload.documents;
      state.shelterStatus = action.payload.shelterStatus;
      state.shelterStatusDescription = action.payload.shelterStatusDescription;
      state.loading.documents = false;
    },
    setTeamMembers: (state, action: PayloadAction<TeamMember[]>) => {
      state.teamMembers = action.payload;
      state.loading.team = false;
    },
    addDocument: (state, action: PayloadAction<any>) => {
      state.documents.push(action.payload);
      state.loading.upload = false;
    },
    removeDocument: (state, action: PayloadAction<string>) => {
      state.documents = state.documents.filter(
        (doc) => doc.id !== action.payload
      );
    },
    addTeamMember: (state, action: PayloadAction<TeamMember>) => {
      state.teamMembers.push(action.payload);
    },
    removeTeamMember: (state, action: PayloadAction<string>) => {
      state.teamMembers = state.teamMembers.filter(
        (member) => member.id !== action.payload
      );
    },
    updateTeamMemberRole: (
      state,
      action: PayloadAction<{ id: string; role: "SHELTER_ADMIN" | "MANAGER" }>
    ) => {
      const member = state.teamMembers.find((m) => m.id === action.payload.id);
      if (member) {
        member.role = action.payload.role;
      }
    },
    setLoading: (
      state,
      action: PayloadAction<{
        key: keyof ShelterSettingsState["loading"];
        value: boolean;
      }>
    ) => {
      state.loading[action.payload.key] = action.payload.value;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetSettings: () => initialState,
  },
});

export const {
  setProfile,
  setOperatingSchedule,
  setNotificationSettings,
  setDocuments,
  setTeamMembers,
  addDocument,
  removeDocument,
  addTeamMember,
  removeTeamMember,
  updateTeamMemberRole,
  setLoading,
  setError,
  clearError,
  resetSettings,
} = shelterSettingsSlice.actions;

export default shelterSettingsSlice.reducer;
