
/* eslint-disable @typescript-eslint/no-explicit-any */
import { 
  Transport, 
  TransportDetails, 
  TransportFilters, 
  TransportResponse, 
  TransportsResponse,
  CreateTransportResponse
} from '@/redux/types/shelterTransportTypes'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ShelterTransportState {
  transports: Transport[]
  currentTransport: TransportDetails | null
  loading: boolean
  error: string | null
  filters: TransportFilters
  pagination: {
    page: number
    limit: number
    total: number
    totalPage: number
  }
  createLoading: boolean
  createError: string | null
}

const initialState: ShelterTransportState = {
  transports: [],
  currentTransport: null,
  loading: false,
  error: null,
  filters: {
    page: 1,
    limit: 8,
    search: '',
    dateFilter: 'All Time'
  },
  pagination: {
    page: 1,
    limit: 8,
    total: 0,
    totalPage: 1
  },
  createLoading: false,
  createError: null
}

const shelterTransportSlice = createSlice({
  name: 'shelterTransport',
  initialState,
  reducers: {
    setTransports: (state, action: PayloadAction<TransportsResponse>) => {
      state.transports = action.payload.data
      state.pagination = action.payload.metadata
      state.loading = false
      state.error = null
    },

    setTransport: (state, action: PayloadAction<TransportResponse>) => {
      state.currentTransport = action.payload.data
      state.loading = false
      state.error = null
    },

    clearCurrentTransport: (state) => {
      state.currentTransport = null
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
      if (action.payload) {
        state.error = null
      }
    },

    setCreateLoading: (state, action: PayloadAction<boolean>) => {
      state.createLoading = action.payload
      if (action.payload) {
        state.createError = null
      }
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },

    setCreateError: (state, action: PayloadAction<string | null>) => {
      state.createError = action.payload
      state.createLoading = false
    },

    updateFilters: (state, action: PayloadAction<Partial<TransportFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },

    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload
    },

    setDateFilter: (state, action: PayloadAction<string>) => {
      state.filters.dateFilter = action.payload
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload
      state.filters.page = 1
    },

    resetFilters: (state) => {
      state.filters = {
        page: 1,
        limit: 8,
        search: '',
        dateFilter: 'THIS_WEEK'
      }
    },

    addTransport: (state, action: PayloadAction<CreateTransportResponse['data']>) => {
      const transportData = action.payload;
      
      // Convert CreateTransportResponse data to Transport format
      const newTransport: Transport = {
        id: transportData.id,
        animalName: '', // Will be fetched separately
        bondedPairName: null, // Will be fetched separately
        from: transportData.pickUpLocation,
        to: transportData.dropOffLocation,
        driverName: null,
        driverPhone: null,
        vetName: null,
        priority: transportData.priorityLevel,
        status: transportData.status,
        vetClearanceRequired: transportData.isVetClearanceRequired,
        transportDate: transportData.transPortDate,
        shelterName: '', // Will be fetched separately
        estimatedDuration: 0, // Default value
        distance: 0 // Default value
      };
      
      state.transports.unshift(newTransport);
      state.pagination.total += 1;
      state.pagination.totalPage = Math.ceil(state.pagination.total / state.pagination.limit);
    },

    updateTransportStatus: (
      state,
      action: PayloadAction<{ id: string; status: string }>
    ) => {
      const index = state.transports.findIndex(t => t.id === action.payload.id)
      if (index !== -1) {
        state.transports[index].status = action.payload.status as any
      }
      if (state.currentTransport?.id === action.payload.id) {
        state.currentTransport.status = action.payload.status as any
      }
    },

    clearTransportData: () => initialState
  }
})

export const {
  setTransports,
  setTransport,
  clearCurrentTransport,
  setLoading,
  setCreateLoading,
  setError,
  setCreateError,
  updateFilters,
  setPage,
  setDateFilter,
  setSearchQuery,
  resetFilters,
  addTransport,
  updateTransportStatus,
  clearTransportData
} = shelterTransportSlice.actions

export default shelterTransportSlice.reducer








