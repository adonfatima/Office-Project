import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DriverState, Driver } from "@/redux/types/driver";
import { driverApi } from "./driverApi";

// Helper function to convert API driver status to UI status
export const convertDriverStatus = (driver: Driver): "Active" | "Pending" | "Inactive" => {
    let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

    switch (driver.status) {
        case "APPROVED":
        case "ACTIVE":
            uiStatus = "Active";
            break;
        case "REJECTED":
        case "INACTIVE":
            uiStatus = "Inactive";
            break;
        case "PENDING":
            uiStatus = "Pending";
            break;
    }

    return uiStatus;
};

const initialState: DriverState = {
    drivers: [],
    loading: false,
    error: null,
    totalDrivers: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 50,
};

const driverSlice = createSlice({
    name: "driver",
    initialState,
    reducers: {
        setDrivers: (state, action: PayloadAction<Driver[]>) => {
            state.drivers = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
        setLimit: (state, action: PayloadAction<number>) => {
            state.limit = action.payload;
        },
        clearDrivers: (state) => {
            state.drivers = [];
            state.totalDrivers = 0;
            state.currentPage = 1;
            state.totalPages = 1;
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                driverApi.endpoints.getDrivers.matchPending,
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                driverApi.endpoints.getDrivers.matchFulfilled,
                (state, action) => {
                    state.loading = false;
                    state.drivers = action.payload.data;
                    state.totalDrivers = action.payload.metadata.total;
                    state.currentPage = action.payload.metadata.page;
                    state.totalPages = action.payload.metadata.totalPage;
                    state.limit = action.payload.metadata.limit;
                }
            )
            .addMatcher(
                driverApi.endpoints.getDrivers.matchRejected,
                (state, action) => {
                    state.loading = false;
                    state.error = action.error.message || "Failed to fetch drivers";
                }
            );
    },
});

export const {
    setDrivers,
    setLoading,
    setError,
    setCurrentPage,
    setLimit,
    clearDrivers,
} = driverSlice.actions;

export default driverSlice.reducer;

// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { DriverState, Driver } from "@/redux/types/driver";
// import { driverApi } from "./driverApi";

// // Helper function to convert API driver status to UI status
// export const convertDriverStatus = (driver: Driver): "Active" | "Pending" | "Inactive" => {
//     let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

//     switch (driver.status) {
//         case "APPROVED":
//         case "ACTIVE":
//             uiStatus = "Active";
//             break;
//         case "REJECTED":
//         case "INACTIVE":
//             uiStatus = "Inactive";
//             break;
//         case "PENDING":
//             uiStatus = "Pending";
//             break;
//     }

//     return uiStatus;
// };

// const initialState: DriverState = {
//     drivers: [],
//     loading: false,
//     error: null,
//     totalDrivers: 0,
//     currentPage: 1,
//     totalPages: 1,
//     limit: 50,
// };

// const driverSlice = createSlice({
//     name: "driver",
//     initialState,
//     reducers: {
//         setDrivers: (state, action: PayloadAction<Driver[]>) => {
//             state.drivers = action.payload;
//         },
//         setLoading: (state, action: PayloadAction<boolean>) => {
//             state.loading = action.payload;
//         },
//         setError: (state, action: PayloadAction<string | null>) => {
//             state.error = action.payload;
//         },
//         setCurrentPage: (state, action: PayloadAction<number>) => {
//             state.currentPage = action.payload;
//         },
//         setLimit: (state, action: PayloadAction<number>) => {
//             state.limit = action.payload;
//         },
//         clearDrivers: (state) => {
//             state.drivers = [];
//             state.totalDrivers = 0;
//             state.currentPage = 1;
//             state.totalPages = 1;
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addMatcher(
//                 driverApi.endpoints.getDrivers.matchPending,
//                 (state) => {
//                     state.loading = true;
//                     state.error = null;
//                 }
//             )
//             .addMatcher(
//                 driverApi.endpoints.getDrivers.matchFulfilled,
//                 (state, action) => {
//                     state.loading = false;
//                     state.drivers = action.payload.data;
//                     state.totalDrivers = action.payload.metadata.total;
//                     state.currentPage = action.payload.metadata.page;
//                     state.totalPages = action.payload.metadata.totalPage;
//                     state.limit = action.payload.metadata.limit;
//                 }
//             )
//             .addMatcher(
//                 driverApi.endpoints.getDrivers.matchRejected,
//                 (state, action) => {
//                     state.loading = false;
//                     state.error = action.error.message || "Failed to fetch drivers";
//                 }
//             );
//     },
// });

// export const {
//     setDrivers,
//     setLoading,
//     setError,
//     setCurrentPage,
//     setLimit,
//     clearDrivers,
// } = driverSlice.actions;

// export default driverSlice.reducer;