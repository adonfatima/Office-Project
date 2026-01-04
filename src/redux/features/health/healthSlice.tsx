import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AppRootState } from "@/redux/store";
import { HealthReport } from "@/redux/types/healthtype";

interface HealthState {
  selectedReport: HealthReport | null;
  filterStatus: string;
  searchQuery: string;
  dateFilter: string;
  currentPage: number;
  itemsPerPage: number;
  uploadDialogOpen: boolean;
  detailsDialogOpen: boolean;
  deleteDialogOpen: boolean;
  selectedReportId: string | null;
  isUploading: boolean;
  uploadError: string | null;
  uploadSuccess: boolean;
}

const initialState: HealthState = {
  selectedReport: null,
  filterStatus: "all",
  searchQuery: "",
  dateFilter: "ALL", // Changed from "" to "ALL"
  currentPage: 1,
  itemsPerPage: 50,
  uploadDialogOpen: false,
  detailsDialogOpen: false,
  deleteDialogOpen: false,
  selectedReportId: null,
  isUploading: false,
  uploadError: null,
  uploadSuccess: false,
};

const healthSlice = createSlice({
  name: "health",
  initialState,
  reducers: {
    setSelectedReport: (state, action: PayloadAction<HealthReport | null>) => {
      state.selectedReport = action.payload;
    },

    setFilterStatus: (state, action: PayloadAction<string>) => {
      state.filterStatus = action.payload;
      state.currentPage = 1;
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },

    setDateFilter: (state, action: PayloadAction<string>) => {
      // Only set if it's a valid value, otherwise default to ALL
      const validValues = ["TODAY", "THIS_WEEK", "LAST_WEEK", "THIS_MONTH", "LAST_MONTH", "ALL"];
      state.dateFilter = validValues.includes(action.payload) ? action.payload : "ALL";
      state.currentPage = 1;
    },

    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },

    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },

    openUploadDialog: (state) => {
      state.uploadDialogOpen = true;
      state.uploadError = null;
      state.uploadSuccess = false;
    },

    closeUploadDialog: (state) => {
      state.uploadDialogOpen = false;
      state.selectedReport = null;
      state.uploadError = null;
      state.uploadSuccess = false;
    },

    openDetailsDialog: (state, action: PayloadAction<HealthReport>) => {
      state.selectedReport = action.payload;
      state.detailsDialogOpen = true;
    },

    // New action: Open details dialog with report ID
    openDetailsDialogWithId: (state, action: PayloadAction<string>) => {
      state.selectedReportId = action.payload;
      state.detailsDialogOpen = true;
    },

    closeDetailsDialog: (state) => {
      state.detailsDialogOpen = false;
      state.selectedReport = null;
      state.selectedReportId = null; // Also clear the selected report ID
    },

    openDeleteDialog: (state, action: PayloadAction<string>) => {
      state.selectedReportId = action.payload;
      state.deleteDialogOpen = true;
    },

    closeDeleteDialog: (state) => {
      state.selectedReportId = null;
      state.deleteDialogOpen = false;
    },

    setUploading: (state, action: PayloadAction<boolean>) => {
      state.isUploading = action.payload;
    },

    setUploadError: (state, action: PayloadAction<string | null>) => {
      state.uploadError = action.payload;
    },

    setUploadSuccess: (state, action: PayloadAction<boolean>) => {
      state.uploadSuccess = action.payload;
    },

    resetHealthState: (state) => {
      return {
        ...initialState,
        filterStatus: state.filterStatus,
        searchQuery: state.searchQuery,
        dateFilter: state.dateFilter,
      };
    },
  },
});

// Selectors
export const selectHealthState = (state: AppRootState) => state.health;
export const selectSelectedReport = (state: AppRootState) =>
  state.health.selectedReport;
export const selectFilterStatus = (state: AppRootState) =>
  state.health.filterStatus;
export const selectSearchQuery = (state: AppRootState) =>
  state.health.searchQuery;
export const selectDateFilter = (state: AppRootState) =>
  state.health.dateFilter;
export const selectCurrentPage = (state: AppRootState) =>
  state.health.currentPage;
export const selectItemsPerPage = (state: AppRootState) =>
  state.health.itemsPerPage;
export const selectIsUploadDialogOpen = (state: AppRootState) =>
  state.health.uploadDialogOpen;
export const selectIsDetailsDialogOpen = (state: AppRootState) =>
  state.health.detailsDialogOpen;
export const selectIsDeleteDialogOpen = (state: AppRootState) =>
  state.health.deleteDialogOpen;
export const selectSelectedReportId = (state: AppRootState) =>
  state.health.selectedReportId;
export const selectIsUploading = (state: AppRootState) =>
  state.health.isUploading;
export const selectUploadError = (state: AppRootState) =>
  state.health.uploadError;
export const selectUploadSuccess = (state: AppRootState) =>
  state.health.uploadSuccess;

export const {
  setSelectedReport,
  setFilterStatus,
  setSearchQuery,
  setDateFilter,
  setCurrentPage,
  setItemsPerPage,
  openUploadDialog,
  closeUploadDialog,
  openDetailsDialog,
  openDetailsDialogWithId, // Export the new action
  closeDetailsDialog,
  openDeleteDialog,
  closeDeleteDialog,
  setUploading,
  setUploadError,
  setUploadSuccess,
  resetHealthState,
} = healthSlice.actions;

export default healthSlice.reducer;

// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import type { AppRootState } from "@/redux/store";
// import { HealthReport } from "@/redux/types/healthtype";

// interface HealthState {
//   selectedReport: HealthReport | null;
//   filterStatus: string;
//   searchQuery: string;
//   dateFilter: string;
//   currentPage: number;
//   itemsPerPage: number;
//   uploadDialogOpen: boolean;
//   detailsDialogOpen: boolean;
//   deleteDialogOpen: boolean;
//   selectedReportId: string | null;
//   isUploading: boolean;
//   uploadError: string | null;
//   uploadSuccess: boolean;
// }

// const initialState: HealthState = {
//   selectedReport: null,
//   filterStatus: "all",
//   searchQuery: "",
//   dateFilter: "ALL", // Changed from "" to "ALL"
//   currentPage: 1,
//   itemsPerPage: 50,
//   uploadDialogOpen: false,
//   detailsDialogOpen: false,
//   deleteDialogOpen: false,
//   selectedReportId: null,
//   isUploading: false,
//   uploadError: null,
//   uploadSuccess: false,
// };

// const healthSlice = createSlice({
//   name: "health",
//   initialState,
//   reducers: {
//     setSelectedReport: (state, action: PayloadAction<HealthReport | null>) => {
//       state.selectedReport = action.payload;
//     },

//     setFilterStatus: (state, action: PayloadAction<string>) => {
//       state.filterStatus = action.payload;
//       state.currentPage = 1;
//     },

//     setSearchQuery: (state, action: PayloadAction<string>) => {
//       state.searchQuery = action.payload;
//       state.currentPage = 1;
//     },

//     setDateFilter: (state, action: PayloadAction<string>) => {
//       // Only set if it's a valid value, otherwise default to ALL
//       const validValues = ["TODAY", "THIS_WEEK", "LAST_WEEK", "THIS_MONTH", "LAST_MONTH", "ALL"];
//       state.dateFilter = validValues.includes(action.payload) ? action.payload : "ALL";
//       state.currentPage = 1;
//     },

//     setCurrentPage: (state, action: PayloadAction<number>) => {
//       state.currentPage = action.payload;
//     },

//     setItemsPerPage: (state, action: PayloadAction<number>) => {
//       state.itemsPerPage = action.payload;
//       state.currentPage = 1;
//     },

//     openUploadDialog: (state) => {
//       state.uploadDialogOpen = true;
//       state.uploadError = null;
//       state.uploadSuccess = false;
//     },

//     closeUploadDialog: (state) => {
//       state.uploadDialogOpen = false;
//       state.selectedReport = null;
//       state.uploadError = null;
//       state.uploadSuccess = false;
//     },

//     openDetailsDialog: (state, action: PayloadAction<HealthReport>) => {
//       state.selectedReport = action.payload;
//       state.detailsDialogOpen = true;
//     },

//     closeDetailsDialog: (state) => {
//       state.detailsDialogOpen = false;
//       state.selectedReport = null;
//     },

//     openDeleteDialog: (state, action: PayloadAction<string>) => {
//       state.selectedReportId = action.payload;
//       state.deleteDialogOpen = true;
//     },

//     closeDeleteDialog: (state) => {
//       state.selectedReportId = null;
//       state.deleteDialogOpen = false;
//     },

//     setUploading: (state, action: PayloadAction<boolean>) => {
//       state.isUploading = action.payload;
//     },

//     setUploadError: (state, action: PayloadAction<string | null>) => {
//       state.uploadError = action.payload;
//     },

//     setUploadSuccess: (state, action: PayloadAction<boolean>) => {
//       state.uploadSuccess = action.payload;
//     },

//     resetHealthState: (state) => {
//       return {
//         ...initialState,
//         filterStatus: state.filterStatus,
//         searchQuery: state.searchQuery,
//         dateFilter: state.dateFilter,
//       };
//     },
//   },
// });

// // Selectors
// export const selectHealthState = (state: AppRootState) => state.health;
// export const selectSelectedReport = (state: AppRootState) =>
//   state.health.selectedReport;
// export const selectFilterStatus = (state: AppRootState) =>
//   state.health.filterStatus;
// export const selectSearchQuery = (state: AppRootState) =>
//   state.health.searchQuery;
// export const selectDateFilter = (state: AppRootState) =>
//   state.health.dateFilter;
// export const selectCurrentPage = (state: AppRootState) =>
//   state.health.currentPage;
// export const selectItemsPerPage = (state: AppRootState) =>
//   state.health.itemsPerPage;
// export const selectIsUploadDialogOpen = (state: AppRootState) =>
//   state.health.uploadDialogOpen;
// export const selectIsDetailsDialogOpen = (state: AppRootState) =>
//   state.health.detailsDialogOpen;
// export const selectIsDeleteDialogOpen = (state: AppRootState) =>
//   state.health.deleteDialogOpen;
// export const selectSelectedReportId = (state: AppRootState) =>
//   state.health.selectedReportId;
// export const selectIsUploading = (state: AppRootState) =>
//   state.health.isUploading;
// export const selectUploadError = (state: AppRootState) =>
//   state.health.uploadError;
// export const selectUploadSuccess = (state: AppRootState) =>
//   state.health.uploadSuccess;

// export const {
//   setSelectedReport,
//   setFilterStatus,
//   setSearchQuery,
//   setDateFilter,
//   setCurrentPage,
//   setItemsPerPage,
//   openUploadDialog,
//   closeUploadDialog,
//   openDetailsDialog,
//   closeDetailsDialog,
//   openDeleteDialog,
//   closeDeleteDialog,
//   setUploading,
//   setUploadError,
//   setUploadSuccess,
//   resetHealthState,
// } = healthSlice.actions;

// export default healthSlice.reducer;