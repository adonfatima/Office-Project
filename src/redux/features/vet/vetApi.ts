// features/vet/vetApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  ApproveDocumentRequest,
  BaseResponse,
  VetFilters,
  VetsResponse,
  SingleVetResponse,
} from "@/redux/types/vet";

export const vetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all vets with pagination and filters
    getVets: builder.query<VetsResponse, VetFilters>({
      query: (filters) => ({
        url: "/vet/vet",
        method: "GET",
        params: filters,
      }),
      providesTags: ["Vet"],
    }),

    // Get single vet by ID
    getVetById: builder.query<SingleVetResponse, string>({
      query: (vetId) => ({
        url: `/vet/vet/${vetId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, vetId) => [{ type: "Vet", id: vetId }],
    }),

    // Approve or reject vet
    approveVet: builder.mutation<
      BaseResponse,
      { vetId: string; approved: boolean }
    >({
      query: ({ vetId, approved }) => ({
        url: `/vet/vet/${vetId}/approve`,
        method: "GET",
        params: { approved },
      }),
      invalidatesTags: ["Vet"],
    }),

    // Delete vet
    deleteVet: builder.mutation<BaseResponse, string>({
      query: (vetId) => ({
        url: `/vet/vet/${vetId}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["Vet"],
    }),

    // Approve or reject vet document
    approveDocument: builder.mutation<
      BaseResponse,
      {
        documentId: string;
        body: ApproveDocumentRequest;
      }
    >({
      query: ({ documentId, body }) => ({
        url: `/vet/vet/document/${documentId}/approve`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Vet"],
    }),
  }),
});

export const {
  useGetVetsQuery,
  useGetVetByIdQuery,
  useApproveVetMutation,
  useDeleteVetMutation,
  useApproveDocumentMutation,
} = vetApi;
