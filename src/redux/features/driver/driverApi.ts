import { baseApi } from "@/redux/hooks/baseApi";
import {
    ApiResponse,
    ApproveDocumentPayload,
    ApproveDriverPayload,
    DeleteDriverPayload,
    DriverFilterParams,
    DriversResponse,
    DriverStatsResponse,
} from "@/redux/types/driver";

export const driverApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get all drivers with pagination and filtering
        getDrivers: builder.query<DriversResponse, DriverFilterParams>({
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
                    url: `/driver/driver${queryString ? `?${queryString}` : ""}`,
                    method: "GET",
                };
            },
            providesTags: ["driver"],
        }),

        // Get single driver by ID
        getDriverById: builder.query<ApiResponse, string>({
            query: (driverId) => ({
                url: `/driver/driver/${driverId}`,
                method: "GET",
            }),
            providesTags: (_result, _error, driverId) => [{ type: "driver", id: driverId }],
        }),

        // Approve or reject driver
        approveDriver: builder.mutation<ApiResponse, ApproveDriverPayload>({
            query: ({ driverId, approved }) => ({
                url: `/driver/driver/${driverId}/approve`,
                method: "GET",
                params: { approved },
            }),
            invalidatesTags: ["driver"],
        }),

        // Approve or reject driver document
        approveDriverDocument: builder.mutation<ApiResponse, ApproveDocumentPayload>({
            query: ({ driverId, type, approved }) => ({
                url: `/driver/driver/${driverId}/document/approve`,
                method: "PATCH",
                body: { type, approved },
            }),
            invalidatesTags: (_result, _error, { driverId }) => [
                { type: "driver", id: driverId },
                "driver"
            ],
        }),

        // Delete driver and user - CORRECTED TO DELETE METHOD
        deleteDriver: builder.mutation<ApiResponse, DeleteDriverPayload>({
            query: ({ driverId }) => ({
                url: `/driver/driver/${driverId}/delete`,
                method: "DELETE",
            }),
            invalidatesTags: ["driver"],
        }),

        getDriverStats: builder.query<DriverStatsResponse, void>({
            query: () => ({
                url: "/stats/driver/stats",
                method: "GET",
            }),
            providesTags: ["driver"],
        }),
    }),
});

export const {
    useGetDriversQuery,
    useGetDriverByIdQuery,
    useApproveDriverMutation,
    useApproveDriverDocumentMutation,
    useDeleteDriverMutation,
    useGetDriverStatsQuery,
} = driverApi;

// import { baseApi } from "@/redux/hooks/baseApi";
// import {
//   ApiResponse,
//   ApproveDocumentPayload,
//   ApproveDriverPayload,
//   DeleteDriverPayload,
//   DriverFilterParams,
//   DriversResponse,
//   Driver
// } from "@/redux/types/driver";

// export const driverApi = baseApi.injectEndpoints({
//     endpoints: (builder) => ({
//         // Get all drivers with pagination and filtering
//         getDrivers: builder.query<DriversResponse, DriverFilterParams>({
//             query: (params) => {
//                 const queryParams = new URLSearchParams();

//                 if (params.page) queryParams.append("page", params.page.toString());
//                 if (params.limit) queryParams.append("limit", params.limit.toString());
//                 if (params.status && params.status !== "ALL") {
//                     queryParams.append("status", params.status);
//                 }
//                 if (params.search) queryParams.append("search", params.search);

//                 const queryString = queryParams.toString();
//                 return {
//                     url: `/driver/driver${queryString ? `?${queryString}` : ""}`,
//                     method: "GET",
//                 };
//             },
//             providesTags: ["driver"],
//         }),

//         // Get single driver by ID
//         getDriverById: builder.query<ApiResponse, string>({
//             query: (driverId) => ({
//                 url: `/driver/driver/${driverId}`,
//                 method: "GET",
//             }),
//             providesTags: (result, error, driverId) => [{ type: "driver", id: driverId }],
//         }),

//         // Approve or reject driver
//         approveDriver: builder.mutation<ApiResponse, ApproveDriverPayload>({
//             query: ({ driverId, approved }) => ({
//                 url: `/driver/driver/${driverId}/approve`,
//                 method: "GET",
//                 params: { approved },
//             }),
//             invalidatesTags: ["driver"],
//         }),

//         // Approve or reject driver document
//         approveDriverDocument: builder.mutation<ApiResponse, ApproveDocumentPayload>({
//             query: ({ driverId, type, approved }) => ({
//                 url: `/driver/driver/${driverId}/document/approve`,
//                 method: "PATCH",
//                 body: { type, approved },
//             }),
//             invalidatesTags: (result, error, { driverId }) => [
//                 { type: "driver", id: driverId },
//                 "driver"
//             ],
//         }),

//         // Delete driver and user
//         deleteDriver: builder.mutation<ApiResponse, DeleteDriverPayload>({
//             query: ({ driverId }) => ({
//                 url: `/driver/driver/${driverId}/delete`,
//                 method: "GET",
//             }),
//             invalidatesTags: ["driver"],
//         }),
//     }),
// });

// export const {
//     useGetDriversQuery,
//     useGetDriverByIdQuery,
//     useApproveDriverMutation,
//     useApproveDriverDocumentMutation,
//     useDeleteDriverMutation,
// } = driverApi;

// import { baseApi } from "@/redux/hooks/baseApi";
// import { ApiResponse, ApproveDocumentPayload, ApproveDriverPayload, DeleteDriverPayload, DriverFilterParams, DriversResponse } from "@/redux/types/driver";


// export const driverApi = baseApi.injectEndpoints({
//     endpoints: (builder) => ({
//         // Get all drivers with pagination and filtering
//         getDrivers: builder.query<DriversResponse, DriverFilterParams>({
//             query: (params) => {
//                 const queryParams = new URLSearchParams();

//                 if (params.page) queryParams.append("page", params.page.toString());
//                 if (params.limit) queryParams.append("limit", params.limit.toString());
//                 if (params.status && params.status !== "ALL") {
//                     queryParams.append("status", params.status);
//                 }
//                 if (params.search) queryParams.append("search", params.search);

//                 const queryString = queryParams.toString();
//                 return {
//                     url: `/driver/driver${queryString ? `?${queryString}` : ""}`,
//                     method: "GET",
//                 };
//             },
//             providesTags: ["driver"],
//         }),

//         // Approve or reject driver
//         approveDriver: builder.mutation<ApiResponse, ApproveDriverPayload>({
//             query: ({ driverId, approved }) => ({
//                 url: `/driver/driver/${driverId}/approve`,
//                 method: "GET",
//                 params: { approved },
//             }),
//             invalidatesTags: ["driver"],
//         }),

//         // Approve or reject driver document
//         approveDriverDocument: builder.mutation<ApiResponse, ApproveDocumentPayload>({
//             query: ({ driverId, type, approved }) => ({
//                 url: `/driver/driver/${driverId}/document/approve`,
//                 method: "PATCH",
//                 body: { type, approved },
//             }),
//             invalidatesTags: ["driver"],
//         }),

//         // Delete driver and user
//         deleteDriver: builder.mutation<ApiResponse, DeleteDriverPayload>({
//             query: ({ driverId }) => ({
//                 url: `/driver/driver/${driverId}/delete`,
//                 method: "GET",
//             }),
//             invalidatesTags: ["driver"],
//         }),
//     }),
// });

// export const {
//     useGetDriversQuery,
//     useApproveDriverMutation,
//     useApproveDriverDocumentMutation,
//     useDeleteDriverMutation,
// } = driverApi;