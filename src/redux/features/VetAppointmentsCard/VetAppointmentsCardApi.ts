import { baseApi } from "@/redux/hooks/baseApi";
import { VetAppointmentsStatsResponse } from "@/redux/types/VetAppointmentsCardTypes";

export const vetAppointmentsCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVetAppointmentsStats: builder.query<VetAppointmentsStatsResponse, void>({
      query: () => ({
        url: "/vca/vet/appointments/stats/me",
        method: "GET",
      }),
      providesTags: ["Vet"],
    }),
  }),
});

export const { useGetVetAppointmentsStatsQuery } = vetAppointmentsCardApi;