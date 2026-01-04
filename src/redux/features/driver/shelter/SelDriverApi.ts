/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/hooks/baseApi";
import { ApprovedDriversResponse, GetDriversParams, SingleDriverResponse } from "@/redux/types/selDriverTypes";


export const driversApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all approved drivers (for shelter)
    getApprovedDrivers: builder.query<ApprovedDriversResponse, GetDriversParams>({
      query: ({ page = 1, limit = 50, search = "" }) => ({
        url: "/driver/driver/approved",
        method: "GET",
        params: {
          page,
          limit,
          ...(search && { search }),
        },
      }),
      providesTags: ["AvailableDrivers"],
    }),

    // Get single driver by driverId
    getDriverById: builder.query<SingleDriverResponse, string>({
      query: (driverId) => ({
        url: `/driver/driver/${driverId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, driverId) => [
        { type: "AvailableDrivers", id: driverId },
      ],
    }),

    // Get driver trips/stats (you'll need to create or use existing endpoint)
    getDriverStats: builder.query<any, string>({
      query: (driverId) => ({
        url: `/driver/${driverId}/stats`, // This endpoint needs to be created
        method: "GET",
      }),
    }),

    // Get driver trips history
    getDriverTrips: builder.query<any, { driverId: string; page?: number; limit?: number }>({
      query: ({ driverId, page = 1, limit = 10 }) => ({
        url: `/driver/${driverId}/trips`,
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["DriverTrips"],
    }),
  }),
});

export const {
  useGetApprovedDriversQuery,
  useGetDriverByIdQuery,
  useGetDriverStatsQuery,
  useGetDriverTripsQuery,
  useLazyGetApprovedDriversQuery,
  useLazyGetDriverByIdQuery,
} = driversApi;