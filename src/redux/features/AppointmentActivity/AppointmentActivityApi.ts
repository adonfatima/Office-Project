import { baseApi } from "@/redux/hooks/baseApi";
import {
  AppointmentsListResponse,
  AppointmentDetailResponse,
  UpdateAppointmentStatusResponse,
  AppointmentFilterParams,
  UpdateAppointmentStatusParams,
} from "@/redux/types/AppointmentActivityTypes";

export const appointmentActivityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get vet appointments with filters
    getVetAppointments: builder.query<
      AppointmentsListResponse,
      AppointmentFilterParams
    >({
      query: ({ page = 1, limit = 50, search = "", dateFilter = "" }) => ({
        url: `/vca/vet/appointments`,
        method: "GET",
        params: {
          page,
          limit,
          ...(search && { search }),
          ...(dateFilter && { dateFilter }),
        },
      }),
      providesTags: ["VetAppointments"],
    }),

    // Get single appointment by ID
    getVetAppointmentById: builder.query<AppointmentDetailResponse, string>({
      query: (id) => ({
        url: `/vca/vet/appointments/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "VetAppointments", id }],
    }),

    // Update appointment status
    updateAppointmentStatus: builder.mutation<
      UpdateAppointmentStatusResponse,
      UpdateAppointmentStatusParams
    >({
      query: ({ id, status }) => ({
        url: `/vca/vet/appointments/${id}/status`,
        method: "PATCH",
        params: { status },
      }),
      invalidatesTags: ["VetAppointments"],
    }),
  }),
});

export const {
  useGetVetAppointmentsQuery,
  useGetVetAppointmentByIdQuery,
  useUpdateAppointmentStatusMutation,
} = appointmentActivityApi;