// src/redux/features/shelterDashboard/shelterDasApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  ShelterChartResponse,
  ShelterStatsResponse,
  ShelterTripResponse,
} from "@/redux/types/ShelterDashboardTypes";

export const shelterDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get shelter stats for dashboard cards
    getShelterStats: builder.query<ShelterStatsResponse, void>({
      query: () => ({
        url: "/stats/shelter/stats",
        method: "GET",
      }),
      providesTags: ["ShelterStats"],
      transformResponse: (response: ShelterStatsResponse) => {
        // Ensure all properties have proper types
        const data = response.data;
        return {
          ...response,
          data: {
            activeTrips: {
              total: Number(data.activeTrips.total) || 0,
              moreThanLastMonth: data.activeTrips.moreThanLastMonth || "0%",
              label: data.activeTrips.label || "Active Trips",
            },
            totalTrips: {
              total: Number(data.totalTrips.total) || 0,
              moreThanLastMonth: data.totalTrips.moreThanLastMonth || "0%",
              label: data.totalTrips.label || "Total Trips",
            },
            completedTrips: {
              total: Number(data.completedTrips.total) || 0,
              moreThanLastMonth: data.completedTrips.moreThanLastMonth || "0%",
              label: data.completedTrips.label || "Completed Trips",
            },
            totalAnimalRescued: {
              total: Number(data.totalAnimalRescued.total) || 0,
              moreThanLastMonth:
                data.totalAnimalRescued.moreThanLastMonth || "0%",
              label: data.totalAnimalRescued.label || "Total Animals Rescued",
            },
            driverAvailable: {
              total: Number(data.driverAvailable.total) || 0,
              moreThanLastMonth: data.driverAvailable.moreThanLastMonth || "0%",
              label: data.driverAvailable.label || "Total Driver",
            },
          },
        };
      },
    }),

    // Get shelter chart stats for donut chart
    getShelterChartStats: builder.query<ShelterChartResponse, void>({
      query: () => ({
        url: "/stats/shelter/stats/chart",
        method: "GET",
      }),
      providesTags: ["ShelterChartStats"],
      transformResponse: (response: ShelterChartResponse) => {
        const data = response.data;
        return {
          ...response,
          data: {
            percentCompleted: Number(data.percentCompleted) || 0,
            pending: Number(data.pending) || 0,
            active: Number(data.active) || 0,
            inTransit: Number(data.inTransit) || 0,
            completed: Number(data.completed) || 0,
          },
        };
      },
    }),

    // Get shelter trip stats for capacity section
    getShelterTripStats: builder.query<ShelterTripResponse, void>({
      query: () => ({
        url: "/stats/shelter/stats/trips",
        method: "GET",
      }),
      providesTags: ["ShelterStats"],
      transformResponse: (response: ShelterTripResponse) => {
        const data = response.data;
        return {
          ...response,
          data: {
            currentPercentage: Number(data.currentPercentage) || 0,
            pendingPercentage: Number(data.pendingPercentage) || 0,
            totalTrips: Number(data.totalTrips) || 0,
            activeTrips: Number(data.activeTrips) || 0,
            completedTrips: Number(data.completedTrips) || 0,
            incomingAnimals: Number(data.incomingAnimals) || 0,
          },
        };
      },
    }),

    // Combined query to get all dashboard data at once
    getAllShelterDashboardData: builder.query<
      {
        stats: ShelterStatsResponse;
        chartStats: ShelterChartResponse;
        tripStats: ShelterTripResponse;
      },
      void
    >({
      async queryFn(_arg, _queryApi, _extraOptions, fetchWithBQ) {
        const statsResult = await fetchWithBQ("/stats/shelter/stats");
        if (statsResult.error) {
          return { error: statsResult.error };
        }

        const chartResult = await fetchWithBQ("/stats/shelter/stats/chart");
        if (chartResult.error) {
          return { error: chartResult.error };
        }

        const tripResult = await fetchWithBQ("/stats/shelter/stats/trips");
        if (tripResult.error) {
          return { error: tripResult.error };
        }

        return {
          data: {
            stats: statsResult.data as ShelterStatsResponse,
            chartStats: chartResult.data as ShelterChartResponse,
            tripStats: tripResult.data as ShelterTripResponse,
          },
        };
      },

      providesTags: ["ShelterStats", "ShelterChartStats"],
    }),
  }),
});

export const {
  useGetShelterStatsQuery,
  useGetShelterChartStatsQuery,
  useGetShelterTripStatsQuery,
  useGetAllShelterDashboardDataQuery,
} = shelterDashboardApi;
