// services/vetDashboardCardApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import { VetStatsResponse, VetChartResponse } from "@/redux/types/VetDashboardCardTypes";

export const vetDashboardCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVetStats: builder.query<VetStatsResponse, void>({
      query: () => ({
        url: "/stats/vet/stats",
        method: "GET",
      }),
      providesTags: ["Vet"],
    }),
    getVetChartStats: builder.query<VetChartResponse, void>({
      query: () => ({
        url: "/stats/vet/stats/chart",
        method: "GET",
      }),
      providesTags: ["VetChart"],
    }),
  }),
});

export const { useGetVetStatsQuery, useGetVetChartStatsQuery } = vetDashboardCardApi;


// import { baseApi } from "@/redux/hooks/baseApi";
// import { VetStatsResponse } from "@/redux/types/VetDashboardCardTypes";

// export const vetDashboardCardApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     getVetStats: builder.query<VetStatsResponse, void>({
//       query: () => ({
//         url: "/stats/vet/stats",
//         method: "GET",
//       }),
//       providesTags: ["Vet"],
//     }),
//   }),
// });

// export const { useGetVetStatsQuery } = vetDashboardCardApi;