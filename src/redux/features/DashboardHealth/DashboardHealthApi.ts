import { baseApi } from "@/redux/hooks/baseApi";
import { HealthReportStatsResponse } from "@/redux/types/DashboardHealthTypes";

export const dashboardHealthApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVetHealthReportStats: build.query<HealthReportStatsResponse, void>({
      query: () => ({
        url: '/health-reports/stats/veterinarians',
        method: 'GET',
      }),
      providesTags: ['HealthReport'],
    }),
  }),
});

export const { useGetVetHealthReportStatsQuery } = dashboardHealthApi;