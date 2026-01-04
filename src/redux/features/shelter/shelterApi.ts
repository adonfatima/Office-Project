import { baseApi } from "@/redux/hooks/baseApi";
import {
  SheltersResponse,
  ApiResponse,
  ApproveShelterPayload,
  ApproveDocumentPayload,
  DeleteShelterPayload,
  ShelterFilterParams,
  SingleShelterResponse,
} from "@/redux/types/shelter";

export const shelterApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all shelters with pagination and filtering
    getShelters: builder.query<SheltersResponse, ShelterFilterParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();

        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.status && params.status !== "ALL") {
          queryParams.append("status", params.status);
        }
        if (params.search) queryParams.append("search", params.search);

        const queryString = queryParams.toString();
        return {
          url: `/shelter/shelter${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["Shelter"],
    }),

    // Approve or reject shelter
    approveShelter: builder.mutation<ApiResponse, ApproveShelterPayload>({
      query: ({ shelterId, approved }) => ({
        url: `/shelter/shelter/${shelterId}/approve`,
        method: "GET",
        params: { approved },
      }),
      invalidatesTags: ["Shelter"],
    }),

    getShelterDetails: builder.query<SingleShelterResponse, string>({
      query: (shelterId) => ({
        url: `/shelter/shelter/${shelterId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, shelterId) => [
        { type: "Shelter", id: shelterId },
      ],
    }),

    // Approve or reject shelter document
    approveShelterDocument: builder.mutation<
      ApiResponse,
      ApproveDocumentPayload
    >({
      query: ({ documentId, approved }) => ({
        url: `/shelter/shelter/document/${documentId}/approve`,
        method: "PATCH",
        body: { approved },
      }),
      invalidatesTags: ["Shelter"],
    }),

    // Delete shelter
    deleteShelter: builder.mutation<ApiResponse, DeleteShelterPayload>({
      query: ({ shelterId }) => ({
        url: `/shelter/shelter/${shelterId}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["Shelter"],
    }),
  }),
});

export const {
  useGetSheltersQuery,
  useApproveShelterMutation,
  useApproveShelterDocumentMutation,
  useDeleteShelterMutation,
  useGetShelterDetailsQuery,
} = shelterApi;
