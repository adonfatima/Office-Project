// src/redux/features/driverTripsAreaTable/driverTripsAreaTableApi.ts
import { baseApi } from "@/redux/hooks/baseApi";

export const driverTripsAreaTableApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTripsByLocation: builder.query({
      query: (params: {
        latitude: number;
        longitude: number;
        radiusKm: number;
        page?: number;
        limit?: number;
        search?: string;
        dateFilter?: string;
        priority?: string;
      }) => ({
        url: "/transport/driver/location",
        method: "GET",
        params,
      }),
      providesTags: ["DriverTrips"],
    }),

    getSingleTrip: builder.query({
      query: (id: string) => ({
        url: `/transport/single/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "DriverTrips", id }],
    }),

    acceptRejectTrip: builder.mutation({
      query: ({ id, approved }: { id: string; approved: boolean }) => ({
        url: `/transport/accept-reject/${id}`,
        method: "PATCH",
        body: { approved },
      }),
      invalidatesTags: ["DriverTrips"],
    }),
  }),
});

export const {
  useGetTripsByLocationQuery,
  useGetSingleTripQuery,
  useAcceptRejectTripMutation,
} = driverTripsAreaTableApi;
