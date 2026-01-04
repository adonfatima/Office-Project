/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/trips/driverTripHistoryApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  SingleTransportResponse,
  TransportHistoryParams,
  TransportHistoryResponse,
  TransportStatus
} from "@/redux/types/driverTripHistoryTypes";

export const driverTripHistoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get driver transport history
    getDriverTransportHistory: builder.query<
      TransportHistoryResponse,
      TransportHistoryParams | void
    >({
      query: (params) => {
        const queryParams: Record<string, any> = {};

        if (params?.search) queryParams.search = params.search;
        if (params?.page) queryParams.page = params.page;
        if (params?.limit) queryParams.limit = params.limit;
        if (params?.status) queryParams.status = params.status;
        if (params?.dateFilter) queryParams.dateFilter = params.dateFilter;
        if (params?.endDate) queryParams.endDate = params.endDate;

        return {
          url: "/transport/driver/history",
          method: "GET",
          params: queryParams,
        };
      },
      providesTags: ["DriverTrips"],
    }),

    // Get single transport details
    getTransportById: builder.query<SingleTransportResponse, string>({
      query: (id) => ({
        url: `/transport/single/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "DriverTrips", id }],
    }),

    // Update transport status
    updateTransportStatus: builder.mutation<
      { success: boolean; message: string },
      { id: string; status: TransportStatus }
    >({
      query: ({ id, status }) => ({
        url: `/transport/${id}/status`,
        method: "PATCH",
        params: { status },
      }),
      invalidatesTags: ["DriverTrips"],
    }),
  }),
});

export const {
  useGetDriverTransportHistoryQuery,
  useGetTransportByIdQuery,
  useUpdateTransportStatusMutation,
} = driverTripHistoryApi;
