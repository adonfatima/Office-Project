import { baseApi } from "@/redux/hooks/baseApi";
import { AdminStatsResponse } from "@/redux/types/AdminCardTypes";

export const adminCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminStats: builder.query<AdminStatsResponse, void>({
      query: () => ({
        url: "/stats/admin/stats",
        method: "GET",
      }),
      providesTags: ["AdminStats"],
    }),
  }),
});

export const { useGetAdminStatsQuery } = adminCardApi;