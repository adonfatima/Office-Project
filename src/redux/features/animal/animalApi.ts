/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/animal/animalApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetClearanceRequestsParams,
  GetClearanceRequestsResponse,
  GetSingleClearanceRequestResponse,
  ActionRequestPayload,
  ScheduleAppointmentPayload,
  ScheduleAppointmentResponse,
} from "@/redux/types/animalTypes";

export const animalApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get own vet clearance requests
    getClearanceRequests: builder.query<
      GetClearanceRequestsResponse,
      GetClearanceRequestsParams
    >({
      query: ({
        page = 1,
        limit = 50,
        search,
        status,
        dateFilter,
      }) => {
        const params: Record<string, any> = {
          page,
          limit,
        };

        if (search) params.search = search;
        if (status) params.status = status;
        if (dateFilter && dateFilter !== "ALL") {
          params.dateFilter = dateFilter;
        }

        return {
          url: "/vca/vet/clearance-requests",
          method: "GET",
          params,
        };
      },
      providesTags: ["Vet"],
    }),


    // Get single vet clearance request
    getClearanceRequestById: builder.query<
      GetSingleClearanceRequestResponse,
      string
    >({
      query: (id) => ({
        url: `/vca/vet/clearance-requests/${id}`,
        method: "GET",
      }),
      providesTags: ["Vet"],
    }),

    // Approve or reject vet clearance request
    actionClearanceRequest: builder.mutation<
      { success: boolean; message: string; data: any },
      ActionRequestPayload
    >({
      query: ({ id, action }) => ({
        url: `/vca/vet/clearance-requests/${id}/action`,
        method: "PATCH",
        params: { action },
      }),
      invalidatesTags: ["Vet"],
    }),

    // Schedule appointment
    scheduleAppointment: builder.mutation<
      ScheduleAppointmentResponse,
      ScheduleAppointmentPayload
    >({
      query: ({ id, appointmentDate }) => ({
        url: `/vca/vet/clearance-requests/${id}/appointment`,
        method: "PATCH",
        params: { appointmentDate },
      }),
      invalidatesTags: ["Vet"],
    }),

    // Get animal by ID (optional - if you need detailed animal info)
    getAnimalById: builder.query<
      { success: boolean; message: string; data: any },
      string
    >({
      query: (id) => ({
        url: `/animal/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetClearanceRequestsQuery,
  useGetClearanceRequestByIdQuery,
  useActionClearanceRequestMutation,
  useScheduleAppointmentMutation,
  useGetAnimalByIdQuery,
} = animalApi;