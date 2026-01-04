// src/redux/features/animal/animalSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AnimalState, VetClearanceRequest, VetClearanceRequestDetail } from "@/redux/types/animalTypes";

const initialState: AnimalState = {
  clearanceRequests: [],
  selectedRequest: null,
  loading: false,
  error: null,
  metadata: {
    page: 1,
    limit: 50,
    total: 0,
    totalPage: 1,
  },
};

// Helper function to map API status to UI status
export const mapApiStatusToUIStatus = (status: string): string => {
  switch (status) {
    case 'CERTIFIED':
      return 'Certified';
    case 'PENDING_REVIEW':
      return 'Pending Review';
    case 'PENDING_EVALUATION':
      return 'Pending Evaluation';
    case 'NEEDS_VISIT':
      return 'Needs Visit';
    case 'NOT_FIT':
    case 'REJECTED':
      return 'Not Fit';
    default:
      return status;
  }
};

// Helper function to format time ago
export const formatTimeAgo = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  } catch {
    return 'Recently';
  }
};

const animalSlice = createSlice({
  name: "animal",
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set error message
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Set clearance requests
    setClearanceRequests: (state, action: PayloadAction<{
      data: VetClearanceRequest[];
      metadata: AnimalState["metadata"];
    }>) => {
      state.clearanceRequests = action.payload.data;
      state.metadata = action.payload.metadata;
      state.loading = false;
      state.error = null;
    },

    // Set selected request
    setSelectedRequest: (state, action: PayloadAction<VetClearanceRequestDetail | null>) => {
      state.selectedRequest = action.payload;
    },

    // Update request status (for local state updates)
    updateRequestStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: 'CERTIFIED' | 'PENDING_REVIEW' | 'PENDING_EVALUATION' | 'REJECTED' | 'NOT_FIT' | 'NEEDS_VISIT';
      }>
    ) => {
      const request = state.clearanceRequests.find(req => req.id === action.payload.id);
      if (request) {
        request.status = action.payload.status;
        request.updatedAt = new Date().toISOString();
      }
    },

    // // Format clearance request for UI (utility function)
    // formatClearanceRequestForUI: (_state, action: PayloadAction<VetClearanceRequest>) => {
    //   const request = action.payload;
    //   return {
    //     id: request.id,
    //     name: request.animalInfo.name,
    //     breed: request.animalInfo.breed,
    //     age: `${request.animalInfo.age} Years`,
    //     image: request.animalInfo.imageUrl || '',
    //     status: mapApiStatusToUIStatus(request.status) as any,
    //     shelter: request.shelterInfo.name,
    //     updatedTime: formatTimeAgo(request.updatedAt),
    //     transportDate: new Date(request.transPortDate).toLocaleDateString('en-US', {
    //       month: 'short',
    //       day: 'numeric',
    //       year: 'numeric',
    //     }),
    //     healthConcerns: request.notFitReasons.length > 0 ? request.notFitReasons : undefined,
    //   };
    // },
    

    // Clear state
    clearAnimalState: (state) => {
      state.clearanceRequests = [];
      state.selectedRequest = null;
      state.loading = false;
      state.error = null;
      state.metadata = {
        page: 1,
        limit: 50,
        total: 0,
        totalPage: 1,
      };
    },
  },
});

export const {
  setLoading,
  setError,
  setClearanceRequests,
  setSelectedRequest,
  updateRequestStatus,
  clearAnimalState,
} = animalSlice.actions;

export default animalSlice.reducer;