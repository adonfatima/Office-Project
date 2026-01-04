/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/hooks/baseApi";
import {
  CreateTransportRequest,
  CreateTransportResponse,
  TransportFilters,
  TransportResponse,
  TransportsResponse,
} from "@/redux/types/shelterTransportTypes";

// Map date filters to API format
const mapDateFilterToApi = (filter: string | undefined): string | undefined => {
  if (!filter) return undefined;

  const filterMap: Record<string, string> = {
    "Last 1 Week": "THIS_WEEK",
    "This Week": "THIS_WEEK",
    "Last 2 Weeks": "LAST_WEEK",
    "Last Week": "LAST_WEEK",
    "Last 1 Month": "THIS_MONTH",
    "This Month": "THIS_MONTH",
    "Last 3 Months": "LAST_MONTH",
    "Last Month": "LAST_MONTH",
    "All Time": "ALL",
    Today: "TODAY",
    Yesterday: "YESTERDAY",
    "Next Week": "NEXT_WEEK",
    "Next Month": "NEXT_MONTH",
  };

  return filterMap[filter] || filter;
};

export const shelterTransportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all transport requests for shelter with filters
    getShelterTransports: builder.query<TransportsResponse, TransportFilters>({
      query: (filters) => {
        const params = new URLSearchParams();

        // Pagination
        if (filters.page) params.append("page", filters.page.toString());
        if (filters.limit) params.append("limit", filters.limit.toString());

        // Search
        if (filters.search) params.append("search", filters.search);

        // Date filter
        const mappedDateFilter = mapDateFilterToApi(filters.dateFilter);
        if (mappedDateFilter) {
          params.append("dateFilter", mappedDateFilter);
        }

        // Status filter
        if (filters.status) {
          params.append("status", filters.status);
        }

        // Priority filter
        if (filters.priority) {
          params.append("priority", filters.priority);
        }

        return {
          url: `/transport/shelter/history?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["TransportHistory"],
    }),

    // Get single transport details
    getTransportById: builder.query<TransportResponse, string>({
      query: (id) => ({
        url: `/transport/single/${id}`,
        method: "GET",
      }),
      providesTags: (result) =>
        result
          ? [{ type: "TransportHistory", id: result.data.id }]
          : ["TransportHistory"],
    }),

    // Create new transport request - Updated to handle vet clearance properly
    createTransport: builder.mutation<
      CreateTransportResponse,
      CreateTransportRequest
    >({
      query: (data) => {
        // Prepare the request body
        const requestBody: any = {
          transportNote: data.transportNote,
          priorityLevel: data.priorityLevel,
          pickUpLocation: data.pickUpLocation,
          pickUpLatitude: data.pickUpLatitude,
          pickUpLongitude: data.pickUpLongitude,
          dropOffLocation: data.dropOffLocation,
          dropOffLatitude: data.dropOffLatitude,
          dropOffLongitude: data.dropOffLongitude,
          transPortDate: data.transPortDate,
          animalId: data.animalId,
          isBondedPair: data.isBondedPair,
          vetClearanceType: data.vetClearanceType,
        };

        // Add bondedPairId only if isBondedPair is true and bondedPairId is provided
        if (data.isBondedPair && data.bondedPairId) {
          requestBody.bondedPairId = data.bondedPairId;
        }

        // Add vetId only if vetClearanceType is not 'No'
        if (data.vetClearanceType !== "No" && data.vetId) {
          requestBody.vetId = data.vetId;
        }

        // Add optional fields with defaults
        requestBody.paymentMode = data.paymentMode || "VOLUNTEER";
        requestBody.paymentEnabled = data.paymentEnabled || false;

        // Add isVetClearanceRequired based on vetClearanceType
        requestBody.isVetClearanceRequired = data.vetClearanceType !== "No";

        return {
          url: "/transport",
          method: "POST",
          body: requestBody,
        };
      },
      invalidatesTags: ["TransportHistory", "ActiveTransports"],
    }),

    // Update transport status
    updateTransportStatus: builder.mutation<
      { success: boolean; message: string },
      { id: string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/transport/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "TransportHistory", id },
        "ActiveTransports",
      ],
    }),

    // Cancel transport
    cancelTransport: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/transport/${id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "TransportHistory", id },
        "ActiveTransports",
      ],
    }),

    // Get SHELTER'S ANIMALS ONLY
    getShelterAnimals: builder.query<
      {
        success: boolean;
        message: string;
        data: Array<{
          id: string;
          name: string;
          species: string;
          breed: string;
          status: string;
          age?: number;
          gender?: string;
          shelterId?: string;
          isAvailableForTransport?: boolean;
        }>;
      },
      void
    >({
      query: () => ({
        url: "/animal/at-shelter",
        method: "GET",
      }),
      providesTags: ["ShelterAnimals"],
    }),

    // Get available veterinarians
    getVeterinarians: builder.query<
      {
        success: boolean;
        message: string;
        data: Array<{
          id: string;
          name: string;
          clinic: string;
          phone: string;
          email: string;
          specialization: string[];
          isAvailable: boolean;
        }>;
      },
      void
    >({
      query: () => ({
        url: "/vet/available",
        method: "GET",
      }),
      providesTags: ["Veterinarians"],
    }),

    // Get animals with query params
    getShelterAnimalsByStatus: builder.query<
      {
        success: boolean;
        message: string;
        data: Array<{
          id: string;
          name: string;
          species: string;
          breed: string;
          status: string;
        }>;
      },
      { status?: string }
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.status) {
          queryParams.append("status", params.status);
        }
        return {
          url: `/animal/at-shelter?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["ShelterAnimals"],
    }),
  }),
  overrideExisting: false,
});

// Export all hooks
export const {
  useGetShelterTransportsQuery,
  useLazyGetShelterTransportsQuery,
  useGetTransportByIdQuery,
  useLazyGetTransportByIdQuery,
  useCreateTransportMutation,
  useUpdateTransportStatusMutation,
  useCancelTransportMutation,
  useGetShelterAnimalsQuery,
  useGetVeterinariansQuery,
  useGetShelterAnimalsByStatusQuery,
} = shelterTransportApi;

export default shelterTransportApi;
