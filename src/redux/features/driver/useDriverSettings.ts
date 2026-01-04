/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback } from "react";
import {
  setProfile,
  setOperatingSchedule,
  setNotificationSettings,
  setError,
  clearError,
} from "./driverSettingsSlice";
import {
  useGetDriverProfileQuery,
  useUpdateDriverProfileMutation,
  useGetOperatingScheduleQuery,
  useUpdateOperatingScheduleMutation,
  useGetDriverDocumentsQuery,
  useUploadDriverDocumentMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
} from "./driverSettingsApi";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import { UploadDocumentData } from "@/redux/types/driverSettingsType";

export const useDriverSettings = () => {
  const dispatch = useAppDispatch();
  const driverSettings = useAppSelector((state) => state.driverSettings);

  // API hooks
  const { data: profileData, isLoading: isLoadingProfile } =
    useGetDriverProfileQuery();
  const { data: scheduleData, isLoading: isLoadingSchedule } =
    useGetOperatingScheduleQuery();
  const { data: documentsData, isLoading: isLoadingDocuments } =
    useGetDriverDocumentsQuery();
  const { data: notificationData, isLoading: isLoadingNotifications } =
    useGetNotificationSettingsQuery();

  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateDriverProfileMutation();
  const [updateSchedule, { isLoading: isUpdatingSchedule }] =
    useUpdateOperatingScheduleMutation();
  const [uploadDocument, { isLoading: isUploadingDocument }] =
    useUploadDriverDocumentMutation();
  const [updateNotifications, { isLoading: isUpdatingNotifications }] =
    useUpdateNotificationSettingsMutation();

  // Helper function to convert time format
  const formatTimeForDisplay = (time: string) => {
    if (!time) return "";
    if (time.includes("AM") || time.includes("PM")) return time;

    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours, 10);
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${period}`;
  };

  const formatTimeForAPI = (time: string) => {
    if (!time) return "09:00";

    const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return time;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, hours, minutes, period] = match;
    let hour = parseInt(hours, 10);

    if (period.toUpperCase() === "PM" && hour < 12) hour += 12;
    if (period.toUpperCase() === "AM" && hour === 12) hour = 0;

    return `${hour.toString().padStart(2, "0")}:${minutes}`;
  };

  // Profile functions
  const handleUpdateProfile = useCallback(
    async (data: any) => {
      try {
        const formData = new FormData();

        // Add text fields
        if (data.name) formData.append("name", data.name);
        if (data.phone) formData.append("phone", data.phone);
        if (data.state) formData.append("state", data.state);
        if (data.address) formData.append("address", data.address);
        if (data.vehicleType) formData.append("vehicleType", data.vehicleType);
        if (data.vehicleCapacity)
          formData.append("vehicleCapacity", data.vehicleCapacity.toString());
        if (data.yearsOfExperience)
          formData.append(
            "yearsOfExperience",
            data.yearsOfExperience.toString()
          );
        if (data.previousExperience)
          formData.append("previousExperience", data.previousExperience);

        // Add image if provided
        if (data.image) {
          formData.append("image", data.image);
        }

        const result = await updateProfile(formData).unwrap();
        if (result.success) {
          dispatch(setProfile(result.data));
          return { success: true, message: result.message };
        }
        return { success: false, message: result.message };
      } catch (error: any) {
        dispatch(setError(error?.data?.message || "Failed to update profile"));
        return {
          success: false,
          message: error?.data?.message || "Failed to update profile",
        };
      }
    },
    [updateProfile, dispatch]
  );

  // Schedule functions
  const handleUpdateSchedule = useCallback(
    async (data: any) => {
      try {
        const formattedData = {
          startTime: formatTimeForAPI(data.startTime),
          endTime: formatTimeForAPI(data.endTime),
          workingDays: data.workingDays,
        };

        const result = await updateSchedule(formattedData).unwrap();
        if (result.success) {
          dispatch(setOperatingSchedule(formattedData));
          return { success: true, message: result.message };
        }
        return { success: false, message: result.message };
      } catch (error: any) {
        dispatch(setError(error?.data?.message || "Failed to update schedule"));
        return {
          success: false,
          message: error?.data?.message || "Failed to update schedule",
        };
      }
    },
    [updateSchedule, dispatch]
  );

  // Document functions
  const handleUploadDocument = async (
    type: UploadDocumentData["type"],
    file: File
  ) => {
    try {
      const res = await uploadDocument({ type, document: file }).unwrap();
      return { success: true, data: res.data };
    } catch (error: any) {
      console.log("Upload failed", error);
      return { success: false, error };
    }
  };

  // Notification functions
  const handleUpdateNotifications = useCallback(
    async (data: any) => {
      try {
        const result = await updateNotifications(data).unwrap();
        if (result.success) {
          dispatch(setNotificationSettings(result.data));
          return { success: true, message: result.message };
        }
        return { success: false, message: result.message };
      } catch (error: any) {
        dispatch(
          setError(error?.data?.message || "Failed to update notifications")
        );
        return {
          success: false,
          message: error?.data?.message || "Failed to update notifications",
        };
      }
    },
    [updateNotifications, dispatch]
  );

  // Get document status
  const getDocumentStatus = useCallback((document: any) => {
    if (!document) return { text: "Not Uploaded", color: "text-red-600" };

    switch (document.status) {
      case "PENDING":
        return { text: "Pending Review", color: "text-yellow-600" };
      case "APPROVED":
        return { text: "Verified", color: "text-green-600" };
      case "REJECTED":
        return { text: "Rejected", color: "text-red-600" };
      default:
        return { text: document.status, color: "text-gray-600" };
    }
  }, []);

  return {
    // State
    driverSettings,
    profile: profileData?.data,
    schedule: scheduleData?.data,
    documents: documentsData?.data,
    notifications: notificationData?.data,

    // Loading states
    isLoading:
      isLoadingProfile ||
      isLoadingSchedule ||
      isLoadingDocuments ||
      isLoadingNotifications,
    isUpdatingProfile,
    isUpdatingSchedule,
    isUploadingDocument,
    isUpdatingNotifications,

    // Functions
    handleUpdateProfile,
    handleUpdateSchedule,
    handleUploadDocument,
    handleUpdateNotifications,
    formatTimeForDisplay,
    formatTimeForAPI,
    getDocumentStatus,

    // Error handling
    error: driverSettings.error,
    clearError: () => dispatch(clearError()),
  };
};
