import { baseApi } from "@/redux/hooks/baseApi";
import { VetClearanceParams, VetClearanceResponse } from "@/redux/types/vetClearanceTypes";

export const vetClearanceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVetClearanceRequests: build.query<VetClearanceResponse, VetClearanceParams>({
      query: (params) => ({
        url: '/vca/vet/clearance-requests',
        method: 'GET',
        params: {
          page: params.page || 1,
          limit: params.limit || 50,
          ...(params.search && { search: params.search }),
          ...(params.status && { status: params.status }),
          ...(params.dateFilter && { dateFilter: params.dateFilter })
        }
      }),
      providesTags: ['VetClearance'],
    }),
  }),
});

export const { useGetVetClearanceRequestsQuery } = vetClearanceApi;