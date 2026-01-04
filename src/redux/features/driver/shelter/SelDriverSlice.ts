/* eslint-disable @typescript-eslint/no-explicit-any */
import { Driver, DriversState, mapDriverToUI, PaginationMetadata } from "@/redux/types/selDriverTypes";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";


// Initial state
const initialState: DriversState = {
  drivers: [],
  currentDriver: null,
  uiDrivers: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 50,
    total: 0,
    totalPage: 0,
  },
};

// Async thunks
export const fetchDrivers = createAsyncThunk(
  "drivers/fetchDrivers",
  async (
    params: { page?: number; limit?: number; search?: string },
    { rejectWithValue }
  ) => {
    try {
      // In a real implementation, you would call the API here
      // For now, we'll rely on RTK Query hooks
      return params;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch drivers");
    }
  }
);

export const fetchDriverById = createAsyncThunk(
  "drivers/fetchDriverById",
  async (driverId: string, { rejectWithValue }) => {
    try {
      // This would be your API call
      return driverId;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch driver");
    }
  }
);

// Slice
const driversSlice = createSlice({
  name: "drivers",
  initialState,
  reducers: {
    setDrivers: (state, action: PayloadAction<Driver[]>) => {
      state.drivers = action.payload;
      // Map to UI format
      state.uiDrivers = action.payload.map((driver) => mapDriverToUI(driver));
    },
    
    setCurrentDriver: (state, action: PayloadAction<Driver | null>) => {
      state.currentDriver = action.payload;
    },
    
    setPagination: (state, action: PayloadAction<PaginationMetadata>) => {
      state.pagination = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    clearDrivers: (state) => {
      state.drivers = [];
      state.uiDrivers = [];
      state.currentDriver = null;
      state.error = null;
      state.pagination = initialState.pagination;
    },
    
    updateDriverStatus: (state, action: PayloadAction<{ driverId: string; status: string }>) => {
      const { driverId, status } = action.payload;
      const driver = state.drivers.find(d => d.driverId === driverId);
      if (driver) {
        driver.status = status;
      }
      if (state.currentDriver?.driverId === driverId) {
        state.currentDriver.status = status;
      }
      // Update UI drivers as well
      state.uiDrivers = state.drivers.map(driver => mapDriverToUI(driver));
    },
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(fetchDrivers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDrivers.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(fetchDrivers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      .addCase(fetchDriverById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDriverById.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(fetchDriverById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setDrivers,
  setCurrentDriver,
  setPagination,
  setLoading,
  setError,
  clearDrivers,
  updateDriverStatus,
} = driversSlice.actions;

export default driversSlice.reducer;