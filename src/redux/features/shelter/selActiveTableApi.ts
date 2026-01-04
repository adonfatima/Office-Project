import { baseApi } from "@/redux/hooks/baseApi";
import { ActiveTransportsResponse, AnimalsAtShelterResponse, ApprovedVetsResponse, CreateTransportRequest, CreateTransportResponse, DeleteTransportResponse, SingleTransportResponse, TransportFilters } from "@/redux/types/selActiveTableTypes";
import { ApprovedDriversResponse } from "@/redux/types/selDriverTypes";


export const selActiveTableApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET active transports
    getActiveTransports: builder.query<ActiveTransportsResponse, Partial<TransportFilters>>({
      query: (filters) => ({
        url: '/transport/shelter/active',
        method: 'GET',
        params: {
          page: filters.page || 1,
          limit: filters.limit || 50,
          search: filters.search || '',
          dateFilter: filters.dateFilter || 'LAST_WEEK'
        }
      }),
      providesTags: ['ActiveTransports']
    }),

    // GET approved drivers
    getApprovedDrivers: builder.query<ApprovedDriversResponse, { page?: number; limit?: number; search?: string }>({
      query: (params) => ({
        url: '/driver/driver/approved',
        method: 'GET',
        params: {
          page: params.page || 1,
          limit: params.limit || 50,
          search: params.search || ''
        }
      }),
      providesTags: ['ApprovedDrivers']
    }),

    // GET single transport by ID
    getTransportById: builder.query<SingleTransportResponse, string>({
      query: (id) => ({
        url: `/transport/single/${id}`,
        method: 'GET'
      }),
      providesTags: (_result, _error, id) => [{ type: 'ActiveTransports', id }]
    }),

    // DELETE transport
    deleteTransport: builder.mutation<DeleteTransportResponse, string>({
      query: (id) => ({
        url: `/transport/delete/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['ActiveTransports']
    }),

    // POST create transport
    createTransport: builder.mutation<CreateTransportResponse, CreateTransportRequest>({
      query: (transportData) => ({
        url: '/transport',
        method: 'POST',
        body: transportData
      }),
      invalidatesTags: ['ActiveTransports']
    }),

    // GET animals at shelter (for dropdown)
    getAnimalsAtShelter: builder.query<AnimalsAtShelterResponse, { search?: string; limit?: number }>({
      query: (params) => ({
        url: '/animal/at-shelter',
        method: 'GET',
        params: {
          search: params.search || '',
          limit: params.limit || 10
        }
      }),
      providesTags: ['ShelterAnimals']
    }),

    // GET approved vets (for dropdown)
    getApprovedVets: builder.query<ApprovedVetsResponse, { page?: number; limit?: number; search?: string }>({
      query: (params) => ({
        url: '/vet/vet/approved',
        method: 'GET',
        params: {
          page: params.page || 1,
          limit: params.limit || 50,
          search: params.search || ''
        }
      }),
      providesTags: ['ApprovedVets']
    }),

    // GET transport timeline/status updates
    updateTransportStatus: builder.mutation({
      query: ({ id, status, note, latitude, longitude }) => ({
        url: `/transport/${id}/status`,
        method: 'PATCH',
        params: { status, note, latitude, longitude }
      }),
      invalidatesTags: ['ActiveTransports']
    }),
    assignADriver: builder.mutation({
      query: ({ id, driverId }) => ({
        url: `/transport/shelter/${id}/driver/${driverId}/assign`,
        method: 'PATCH',
      }),
      invalidatesTags: ['ActiveTransports']
    })
  })
});

export const {
  useGetActiveTransportsQuery,
  useGetTransportByIdQuery,
  useDeleteTransportMutation,
  useCreateTransportMutation,
  useGetAnimalsAtShelterQuery,
  useGetApprovedVetsQuery,
  useGetApprovedDriversQuery,
  useUpdateTransportStatusMutation,
  useAssignADriverMutation
} = selActiveTableApi;



















// import { baseApi } from "@/redux/hooks/baseApi";
// import { ActiveTransportsResponse, AnimalsAtShelterResponse, CreateTransportRequest, CreateTransportResponse, DeleteTransportResponse, SingleTransportResponse, TransportFilters } from "@/redux/types/selActiveTableTypes";


// export const selActiveTableApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // GET active transports
//     getActiveTransports: builder.query<ActiveTransportsResponse, Partial<TransportFilters>>({
//       query: (filters) => ({
//         url: '/transport/shelter/active',
//         method: 'GET',
//         params: {
//           page: filters.page || 1,
//           limit: filters.limit || 50,
//           search: filters.search || '',
//           dateFilter: filters.dateFilter || 'LAST_WEEK'
//         }
//       }),
//       providesTags: ['ActiveTransports']
//     }),

//     // GET single transport by ID
//     getTransportById: builder.query<SingleTransportResponse, string>({
//       query: (id) => ({
//         url: `/transport/single/${id}`,
//         method: 'GET'
//       }),
//       providesTags: (_result, _error, id) => [{ type: 'ActiveTransports', id }]
//     }),

//     // DELETE transport
//     deleteTransport: builder.mutation<DeleteTransportResponse, string>({
//       query: (id) => ({
//         url: `/transport/delete/${id}`,
//         method: 'DELETE'
//       }),
//       invalidatesTags: ['ActiveTransports']
//     }),

//     // POST create transport
//     createTransport: builder.mutation<CreateTransportResponse, CreateTransportRequest>({
//       query: (transportData) => ({
//         url: '/transport',
//         method: 'POST',
//         body: transportData
//       }),
//       invalidatesTags: ['ActiveTransports']
//     }),

//     // GET animals at shelter (for dropdown)
//     getAnimalsAtShelter: builder.query<AnimalsAtShelterResponse, { search?: string; limit?: number }>({
//       query: (params) => ({
//         url: '/animal/at-shelter',
//         method: 'GET',
//         params: {
//           search: params.search || '',
//           limit: params.limit || 10
//         }
//       }),
//       providesTags: ['ShelterAnimals']
//     }),

//     // GET approved vets (for dropdown)
//     getApprovedVets: builder.query<ApprovedVetsResponse, { page?: number; limit?: number; search?: string }>({
//       query: (params) => ({
//         url: '/vet/vet/approved',
//         method: 'GET',
//         params: {
//           page: params.page || 1,
//           limit: params.limit || 50,
//           search: params.search || ''
//         }
//       }),
//       providesTags: ['ApprovedVets']
//     }),

//     // GET transport timeline/status updates
//     updateTransportStatus: builder.mutation({
//       query: ({ id, status, note, latitude, longitude }) => ({
//         url: `/transport/${id}/status`,
//         method: 'PATCH',
//         body: { status, note, latitude, longitude }
//       }),
//       invalidatesTags: ['ActiveTransports']
//     })
//   })
// });

// export const {
//   useGetActiveTransportsQuery,
//   useGetTransportByIdQuery,
//   useDeleteTransportMutation,
//   useCreateTransportMutation,
//   useGetAnimalsAtShelterQuery,
//   useGetApprovedVetsQuery,
//   useUpdateTransportStatusMutation
// } = selActiveTableApi;