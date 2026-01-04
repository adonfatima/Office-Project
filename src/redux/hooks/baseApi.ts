//src/redux/hooks/baseApi.tsx
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseURL = import.meta.env.VITE_API_ENDPOINT;

if (!baseURL) {
  throw new Error("VITE_API_ENDPOINT is not defined in environment variables");
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: baseURL,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = Cookies.get("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    // Only set Content-Type if it's not already set (like by FormData)
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    return headers;
  },
});

const baseQueryWithErrorHandler: typeof rawBaseQuery = async (
  args,
  api,
  extraOptions
) => {
  try {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error?.status === 401) {
      Cookies.remove("token");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }

    return result;
  } catch (error) {
    console.error("API Error:", error);
    return {
      error: {
        status: "FETCH_ERROR",
        error: "Failed to fetch",
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithErrorHandler,
  tagTypes: [
    "User",
    "Notification",
    "Profile",
    "Vet",
    "driver",
    "Shelter",
    "Trip",
    "HealthReport",
    "AdminStats",
    "VetAppointments",
    "DriverTrips",
    "OperatingSchedule",
    "NotificationSettings",
    "AdminPaymentSettings",
    "PricingRule",
    "ComplexityFee",
    "Transactions",
    "PaymentStats",
    "DriverPayoutStatus",
    "VetDocuments",
    "VetProfile",
    "Animal",
    "TransportHistory",
    "ShelterStats",
    "ActiveTransports",
    "ShelterAnimals",
    "ApprovedShelters",
    "ApprovedVets",
    "AvailableDrivers",
    "ShelterChartStats",
    "DriverStats",
    "ShelterDocuments",
    "ShelterProfile",
    "TeamMembers",
    "VetClearance",
    "AnimalAvailability",
    "Veterinarians",
    "TransportStatistics",
    "UpcomingTransports",
    "TransportTimeline",
    "Notifications",
    "ApprovedDrivers",
    "Driver",
    "VetChart",
    "getVetNotifications",
    "DriverDocuments",
    "DriverPayoutStatus",
    "DriverPaymentStats",
    "DriverTransactions",
    "ShelterPaymentMethod",
    "ShelterPaymentStats",
    "ShelterTransactions"
  ],
  endpoints: () => ({}),
});
