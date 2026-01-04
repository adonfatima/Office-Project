import { baseApi } from "@/redux/hooks/baseApi";
import {
  TransportApiResponse,
  VetCertificationStats,
  VetChartStats,
} from "@/redux/types/TransportType";

export const transportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get vet certification stats
    getVetCertificationStats: builder.query<
      TransportApiResponse<VetCertificationStats>,
      void
    >({
      query: () => ({
        url: "/stats/vet/stats/certification",
        method: "GET",
      }),
      providesTags: ["Vet"],
    }),

    // Get vet pie chart stats
    getVetChartStats: builder.query<
      TransportApiResponse<VetChartStats>,
      void
    >({
      query: () => ({
        url: "/stats/vet/stats/chart",
        method: "GET",
      }),
      providesTags: ["Vet"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetVetCertificationStatsQuery,
  useGetVetChartStatsQuery,
} = transportApi;