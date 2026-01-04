import { createSlice } from "@reduxjs/toolkit";
import { ShelterState } from "@/redux/types/shelter";
import { shelterApi } from "./shelterApi";

// Helper function to convert API shelter status to UI status
const convertShelterStatus = (
  status: string
): "Active" | "Pending" | "Inactive" => {
  let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

  switch (status) {
    case "APPROVED":
    case "ACTIVE":
      uiStatus = "Active";
      break;
    case "REJECTED":
    case "INACTIVE":
      uiStatus = "Inactive";
      break;
    case "PENDING":
      uiStatus = "Pending";
      break;
  }

  return uiStatus;
};

const initialState: ShelterState = {
  shelters: [],
  loading: false,
  error: null,
  totalShelters: 0,
  currentPage: 1,
  totalPages: 1,
  limit: 50,
};

const shelterSlice = createSlice({
  name: "shelter",
  initialState,
  reducers: {
    clearShelters: (state) => {
      state.shelters = [];
      state.totalShelters = 0;
      state.currentPage = 1;
      state.totalPages = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(shelterApi.endpoints.getShelters.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        shelterApi.endpoints.getShelters.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.shelters = action.payload.data;
          state.totalShelters = action.payload.metadata.total;
          state.currentPage = action.payload.metadata.page;
          state.totalPages = action.payload.metadata.totalPage;
          state.limit = action.payload.metadata.limit;
        }
      )
      .addMatcher(
        shelterApi.endpoints.getShelters.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch shelters";
        }
      );
  },
});

export const { clearShelters } = shelterSlice.actions;

export { convertShelterStatus };
export default shelterSlice.reducer;
