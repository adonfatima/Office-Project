/* eslint-disable @typescript-eslint/no-unused-vars */
import { baseApi } from "@/redux/hooks/baseApi";
import {
  HealthReportsListResponse,
  SingleHealthReportResponse,
  CreateHealthReportResponse,
  GetHealthReportsParams,
} from "@/redux/types/healthtype";

export interface DeleteHealthReportResponse {
  success: boolean;
  message: string;
  data: null;
}

export const healthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all health reports with pagination and search
    getHealthReports: builder.query<HealthReportsListResponse, GetHealthReportsParams>({
      query: (params) => {
        const queryParams: Record<string, string | number> = {
          page: params.page || 1,
          limit: params.limit || 50,
          search: params.search || "",
          dateFilter: params.dateFilter || "",
        };
        
        // Only add search if it has value
        if (params.search && params.search.trim() !== "") {
          queryParams.search = params.search.trim();
        }
        
        // Only add dateFilter if it has value
        if (params.dateFilter && params.dateFilter !== "") {
          queryParams.dateFilter = params.dateFilter;
        }
        
        return {
          url: "/health-reports/veterinarian/list",
          method: "GET",
          params: queryParams,
        };
      },
      providesTags: ["HealthReport"],
    }),

    // Get single health report by ID
    getHealthReportById: builder.query<SingleHealthReportResponse, string>({
      query: (reportId) => ({
        url: `/health-reports/${reportId}/single`,
        method: "GET",
      }),
      providesTags: (_result, _error, reportId) => [
        { type: "HealthReport", id: reportId },
      ],
    }),

    // Create new health report
    createHealthReport: builder.mutation<CreateHealthReportResponse, FormData>({
      query: (formData) => ({
        url: "/health-reports/veterinarian/create",
        method: "POST",
        body: formData,
        headers: {
          // Don't set Content-Type here, let browser set it with boundary
        },
      }),
      invalidatesTags: ["HealthReport"],
    }),

    // Update health report status
    updateHealthReportStatus: builder.mutation({
      query: ({ reportId, status }: { reportId: string; status: string }) => ({
        url: `/health-reports/${reportId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["HealthReport"],
    }),

    // Delete health report
    deleteHealthReport: builder.mutation<DeleteHealthReportResponse, string>({
      query: (reportId) => ({
        url: `/health-reports/${reportId}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["HealthReport"],
    }),
  }),
});

export const {
  useGetHealthReportsQuery,
  useGetHealthReportByIdQuery,
  useCreateHealthReportMutation,
  useUpdateHealthReportStatusMutation,
  useDeleteHealthReportMutation, // Export the new delete mutation
} = healthApi;
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { baseApi } from "@/redux/hooks/baseApi";
// import {
//   HealthReportsListResponse,
//   SingleHealthReportResponse,
//   CreateHealthReportResponse,
//   GetHealthReportsParams,
// } from "@/redux/types/healthtype";

// export const healthApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // Get all health reports with pagination and search
//     getHealthReports: builder.query<HealthReportsListResponse, GetHealthReportsParams>({
//       query: (params) => {
//         const queryParams: Record<string, string | number> = {
//           page: params.page || 1,
//           limit: params.limit || 50,
//         };
        
//         // Only add search if it has value
//         if (params.search && params.search.trim() !== "") {
//           queryParams.search = params.search.trim();
//         }
        
//         // Only add dateFilter if it has value
//         if (params.dateFilter && params.dateFilter !== "") {
//           queryParams.dateFilter = params.dateFilter;
//         }
        
//         return {
//           url: "/health-reports/veterinarian/list",
//           method: "GET",
//           params: queryParams,
//         };
//       },
//       providesTags: ["HealthReport"],
//     }),

//     // Get single health report by ID
//     getHealthReportById: builder.query<SingleHealthReportResponse, string>({
//       query: (reportId) => ({
//         url: `/health-reports/${reportId}/single`,
//         method: "GET",
//       }),
//       providesTags: (_result, _error, reportId) => [
//         { type: "HealthReport", id: reportId },
//       ],
//     }),

//     // Create new health report
//     createHealthReport: builder.mutation<CreateHealthReportResponse, FormData>({
//       query: (formData) => ({
//         url: "/health-reports/veterinarian/create",
//         method: "POST",
//         body: formData,
//         headers: {
//           // Don't set Content-Type here, let browser set it with boundary
//         },
//       }),
//       invalidatesTags: ["HealthReport"],
//     }),

//     // Update health report status
//     updateHealthReportStatus: builder.mutation({
//       query: ({ reportId, status }: { reportId: string; status: string }) => ({
//         url: `/health-reports/${reportId}/status`,
//         method: "PATCH",
//         body: { status },
//       }),
//       invalidatesTags: ["HealthReport"],
//     }),

//     // Delete health report
//     deleteHealthReport: builder.mutation({
//       query: (reportId: string) => ({
//         url: `/health-reports/${reportId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["HealthReport"],
//     }),
//   }),
// });

// export const {
//   useGetHealthReportsQuery,
//   useGetHealthReportByIdQuery,
//   useCreateHealthReportMutation,
//   useUpdateHealthReportStatusMutation,
//   useDeleteHealthReportMutation,
// } = healthApi;