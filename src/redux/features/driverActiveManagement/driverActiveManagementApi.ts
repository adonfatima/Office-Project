import { baseApi } from "@/redux/hooks/baseApi";
import {
  ActiveTransportFilters,
  ActiveTransportsResponse,
  TransportDetailsResponse,
} from "@/redux/types/driverActiveManagementTypes";

export const driverActiveManagementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getActiveTransport: builder.query<
      ActiveTransportsResponse,
      ActiveTransportFilters
    >({
      query: (filters) => ({
        url: "/transport/driver/active",
        method: "GET",
        params: {
          page: filters.page || 1,
          limit: filters.limit || 10,
          search: filters.search,
          dateFilter: filters.dateFilter,
        },
      }),
      providesTags: ["DriverTrips"],
    }),

    getTransportDetails: builder.query<
      TransportDetailsResponse,
      { id: string }
    >({
      query: ({ id }) => ({
        url: `/transport/single/${id}`,
        method: "GET",
      }),
      providesTags: ["DriverTrips"],
    }),

    // updateTransportStatus: builder.mutation<
    //   { success: boolean; message: string },
    //   { id: string; status: string; latitude?: number; longitude?: number }
    // >({
    //   query: ({ id, status, latitude, longitude }) => ({
    //     url: `/transport/${id}/status`,
    //     method: "PATCH",
    //     params: { status, latitude, longitude },
    //     body: undefined,
    //   }),
    //   invalidatesTags: ["DriverTrips"],
    // }),
  }),
});

export const {
  useGetActiveTransportQuery,
  useGetTransportDetailsQuery,
  // useUpdateTransportStatusMutation,
} = driverActiveManagementApi;
