/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import { Upload, Clock } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { AppRootState } from "@/redux/store";
export type UserRole = "MANAGER" | "SHELTER_ADMIN";

import shelterLogo from "../../../assets/sel.png";
import AddMemberDialog from "./AddMemberDialog";
import SuccessDialog from "./SuccessDialog";
import UploadCertificateDialog from "./UploadCertificateDialog";
import UploadSuccessDialog from "./UploadSuccessDialog";
import ViewDocumentDialog from "./ViewDocumentDialog";
import DeleteDocumentDialog from "./DeleteDocumentDialog";
import {
  useDeleteDocumentMutation,
  useGetShelterDocumentsQuery,
  useGetTeamMembersQuery,
  useGetUserProfileQuery,
  useInviteTeamMemberMutation,
  useRemoveTeamMemberMutation,
  useUpdateMemberRoleMutation,
  useUpdateShelterProfileNowMutation,
  useUploadDocumentMutation,
} from "@/redux/features/driver/shelter/shelterSettingsApi";
import {
  useGetNotificationSettingsQuery,
  useGetOperatingScheduleQuery,
  useUpdateNotificationSettingsMutation,
  useUpdateOperatingScheduleMutation,
  // useUploadDocumentMutation,
} from "@/redux/features/driver/driverSettingsApi";
import { TeamMember } from "@/redux/types/shelterSettingsTypes";
import { setProfile } from "@/redux/features/driver/driverSettingsSlice";
import {
  addDocument,
  addTeamMember,
  removeDocument,
  setDocuments,
  setNotificationSettings,
  setOperatingSchedule,
  setTeamMembers,
  updateTeamMemberRole,
} from "@/redux/features/driver/shelter/shelterSettingsSlice";
import toast from "react-hot-toast";

const Settings: React.FC = () => {
  const dispatch = useDispatch();
  const {
    profile,
    operatingSchedule,
    notificationSettings,
    documents,
    shelterStatus,
    shelterStatusDescription,
    teamMembers,
  } = useSelector((state: AppRootState) => state.shelterSettings);

  // API Queries
  const { data: profileData, refetch: refetchProfile } =
    useGetUserProfileQuery();
  const { data: scheduleData, refetch: refetchSchedule } =
    useGetOperatingScheduleQuery();
  const { data: notificationData, refetch: refetchNotifications } =
    useGetNotificationSettingsQuery();
  const { data: documentsData } = useGetShelterDocumentsQuery();
  const { data: teamData } = useGetTeamMembersQuery();

  // API Mutations
  const [updateShelterProfile] = useUpdateShelterProfileNowMutation();
  const [updateOperatingScheduleNow] = useUpdateOperatingScheduleMutation();
  const [updateNotificationSettings] = useUpdateNotificationSettingsMutation();
  const [uploadDocument] = useUploadDocumentMutation();
  const [deleteDocument] = useDeleteDocumentMutation();
  const [inviteTeamMember] = useInviteTeamMemberMutation();
  const [updateMemberRole] = useUpdateMemberRoleMutation();
  const [removeTeamMember] = useRemoveTeamMemberMutation();

  // Dialog states
  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showUploadCertDialog, setShowUploadCertDialog] = useState(false);
  const [showUploadSuccessDialog, setShowUploadSuccessDialog] = useState(false);
  const [showViewDocDialog, setShowViewDocDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDeleteMemberDialog, setShowDeleteMemberDialog] = useState(false);

  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isChangingRole, setIsChangingRole] = useState<string | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    description: "",
    startTime: "",
    endTime: "",
    workingDays: "",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    certificateNotifications: false,
    appointmentNotifications: true,
    tripNotifications: true,
    paymentNotifications: false,
  });

  const [File, setFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // Initialize data from API
  useEffect(() => {
    if (profileData?.data) {
      dispatch(setProfile(profileData.data));
      const roleData = profileData.data.roleData;
      setFormData((prev) => ({
        ...prev,
        name: roleData?.name || "",
        email: profileData.data.email || "",
        phone: roleData?.phone || "",
        address: roleData?.address || "",
        description: roleData?.description || "",
      }));
      if (roleData?.logoUrl) {
        setLogoPreview(roleData.logoUrl);
      }
    }

    if (scheduleData?.data) {
      dispatch(setOperatingSchedule(scheduleData.data));
      setFormData((prev) => ({
        ...prev,
        startTime: scheduleData.data.startTime || "09:00",
        endTime: scheduleData.data.endTime || "17:00",
        workingDays:
          scheduleData.data.workingDays || "MONDAY, TUESDAY, WEDNESDAY, FRIDAY",
      }));
    }

    if (notificationData?.data) {
      dispatch(setNotificationSettings(notificationData.data));
      setNotifications({
        email: notificationData.data.emailNotifications,
        sms: notificationData.data.smsNotifications,
        certificateNotifications:
          notificationData.data.certificateNotifications || false,
        appointmentNotifications:
          notificationData.data.appointmentNotifications || true,
        tripNotifications: notificationData.data.tripNotifications || true,
        paymentNotifications:
          notificationData.data.paymentNotifications || false,
      });
    }

    if (documentsData?.data) {
      dispatch(
        setDocuments({
          documents: documentsData.data.documents,
          shelterStatus: documentsData.data.shelterStatus,
          shelterStatusDescription: documentsData.data.shelterStatusDescription,
        })
      );
    }

    if (teamData?.data) {
      dispatch(setTeamMembers(teamData.data));
    }
  }, [
    profileData,
    scheduleData,
    notificationData,
    documentsData,
    teamData,
    dispatch,
  ]);

  // Handlers
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        toast.error("Only JPEG, PNG, and GIF images are allowed");
        return;
      }

      setFile(file);

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setLogoPreview(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const formDataToSend = new FormData();
      // Add logo if selected
      if (File) {
        formDataToSend.append("image", File);
      }

      // Add other fields if they have values
      if (formData.name) formDataToSend.append("name", formData.name);
      if (formData.address) formDataToSend.append("address", formData.address);
      if (formData.phone) formDataToSend.append("phone", formData.phone);
      if (formData.description)
        formDataToSend.append("description", formData.description);

      await updateShelterProfile(formDataToSend).unwrap();
      await refetchProfile();
      setFile(null);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to update profile:", error);
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  const handleSaveSchedule = async () => {
    try {
      await updateOperatingScheduleNow({
        startTime: formData.startTime,
        endTime: formData.endTime,
        workingDays: formData.workingDays,
      }).unwrap();
      await refetchSchedule();
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to update schedule:", error);
      toast.error(error?.data?.message || "Failed to update schedule");
    }
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    const newNotifications = {
      ...notifications,
      [key]: !notifications[key],
    };
    setNotifications(newNotifications);

    // Prepare data for API
    const updateData = {
      emailNotifications: newNotifications.email,
      smsNotifications: newNotifications.sms,
      certificateNotifications: newNotifications.certificateNotifications,
      appointmentNotifications: newNotifications.appointmentNotifications,
      tripNotifications: newNotifications.tripNotifications,
      paymentNotifications: newNotifications.paymentNotifications,
    };

    // Update API
    updateNotificationSettings(updateData)
      .unwrap()
      .then(() => {
        refetchNotifications();
      })
      .catch((error) => {
        console.error("Failed to update notifications:", error);
        alert(error?.data?.message || "Failed to update notifications");
      });
  };

  const handleAddMember = async (
    name: string,
    email: string,
    role: "MANAGER" | "SHELTER_ADMIN"
  ) => {
    try {
      const response = await inviteTeamMember({ name, email, role }).unwrap();
      dispatch(addTeamMember(response.data));
      setShowAddMemberDialog(false);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to invite team member:", error);
      alert(error?.data?.message || "Failed to invite team member");
    }
  };

  const handleUpdateMemberRole = async (
    id: string,
    role: "MANAGER" | "SHELTER_ADMIN"
  ) => {
    try {
      await updateMemberRole({ id, role }).unwrap();
      dispatch(updateTeamMemberRole({ id, role }));
      setIsChangingRole(null);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to update member role:", error);
      alert(error?.data?.message || "Failed to update member role");
    }
  };

  const handleRemoveMember = async () => {
    if (!selectedMember) return;

    try {
      const response = await removeTeamMember({
        id: selectedMember.id,
      }).unwrap();
      dispatch(response as any);
      setShowDeleteMemberDialog(false);
      setSelectedMember(null);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to remove member:", error);
      alert(error?.data?.message || "Failed to remove member");
    }
  };

  const handleUploadCertificate = async (
    name: string,
    type: string,
    file: File
  ) => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", name);
      formDataToSend.append("type", type);
      formDataToSend.append("document", file);

      const response = await uploadDocument(formDataToSend as any).unwrap();
      dispatch(addDocument(response.data));
      setShowUploadCertDialog(false);
      setShowUploadSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to upload document:", error);
      alert(error?.data?.message || "Failed to upload document");
    }
  };

  const handleViewDocument = (document: any) => {
    setSelectedDocument(document);
    setShowViewDocDialog(true);
  };

  const handleDeleteDocument = (document: any) => {
    setSelectedDocument(document);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!selectedDocument) return;

    try {
      await deleteDocument({ documentId: selectedDocument.id }).unwrap();
      dispatch(removeDocument(selectedDocument.id));
      setShowDeleteDialog(false);
      setSelectedDocument(null);
      setShowSuccessDialog(true);
    } catch (error: any) {
      console.error("Failed to delete document:", error);
      alert(error?.data?.message || "Failed to delete document");
    }
  };

  // Get logo URL
  const getLogoUrl = () => {
    if (logoPreview) return logoPreview;
    if (profile?.roleData?.logoUrl) return profile.roleData.logoUrl;
    return shelterLogo;
  };

  // Format working days for display
  // const formatWorkingDays = (days: string) => {
  //   if (!days) return "No working days set";
  //   return days
  //     .split(",")
  //     .map((day) => {
  //       const dayName = day.trim().toLowerCase();
  //       return dayName.charAt(0).toUpperCase() + dayName.slice(1);
  //     })
  //     .join(", ");
  // };

  return (
    <>
      {/* All Dialogs */}
      <AddMemberDialog
        isOpen={showAddMemberDialog}
        onClose={() => setShowAddMemberDialog(false)}
        onAddMember={handleAddMember}
      />

      <SuccessDialog
        isOpen={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        // title="Success!"
        // message="Operation completed successfully."
      />

      {/* <UploadCertificateDialog
        isOpen={showUploadCertDialog}
        onClose={() => setShowUploadCertDialog(false)}
        onUpload={handleUploadCertificate}
      /> */}
      <UploadCertificateDialog
        isOpen={showUploadCertDialog}
        onClose={() => setShowUploadCertDialog(false)}
        onSuccess={handleUploadCertificate} // ✅ Changed from onUpload to onSuccess
      />

      <UploadSuccessDialog
        isOpen={showUploadSuccessDialog}
        onClose={() => setShowUploadSuccessDialog(false)}
        // documentName={selectedDocument?.name || "Document"}
      />

      {selectedDocument && (
        <ViewDocumentDialog
          isOpen={showViewDocDialog}
          onClose={() => {
            setShowViewDocDialog(false);
            setSelectedDocument(null);
          }}
          documentName={selectedDocument.name}
          documentType={selectedDocument.type}
          uploadDate={new Date(selectedDocument.createdAt).toLocaleDateString()}
          verificationStatus={selectedDocument.status}
          documentUrl={selectedDocument.documentUrl}
        />
      )}

      <DeleteDocumentDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedDocument(null);
        }}
        onConfirm={confirmDelete}
        documentName={selectedDocument?.name || ""}
      />

      {/* Delete Member Dialog */}
      {selectedMember && (
        <DeleteDocumentDialog
          isOpen={showDeleteMemberDialog}
          onClose={() => {
            setShowDeleteMemberDialog(false);
            setSelectedMember(null);
          }}
          onConfirm={handleRemoveMember}
          documentName={`member ${selectedMember.name}`}
          type="member"
        />
      )}

      <div className="min-h-screen ">
        <div className="w-full">
          <div className="max-w-full">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Shelter Admin Settings
              </h1>
              <p className="text-sm text-gray-500">
                Manage your shelter settings and preferences.
              </p>
            </div>

            {/* Profile Information */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">
                Profile Information
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shelter Logo
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-sm overflow-hidden shrink-0">
                    <img
                      src={getLogoUrl()}
                      alt="Shelter Logo"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement!.innerHTML =
                          '<span class="text-2xl flex items-center justify-center w-full h-full">🐾</span>';
                      }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover: transition-colors flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
                      <Upload className="w-4 h-4" />
                      <span>
                        {profile?.roleData?.logoUrl
                          ? "Change Logo"
                          : "Upload Logo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500">
                      Recommended: Square image, max 5MB
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Shelter Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm "
                    readOnly
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ""}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address || ""}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description || ""}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  onClick={() => {
                    if (profile?.roleData) {
                      setFormData({
                        name: profile.roleData.name || "",
                        email: profile?.email || "",
                        phone: profile.roleData.phone || "",
                        address: profile.roleData.address || "",
                        description: profile.roleData.description || "",
                        startTime: formData.startTime,
                        endTime: formData.endTime,
                        workingDays: formData.workingDays,
                      });
                    }
                    // setLogoFile(null);
                    setLogoPreview(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover: transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  Save Changes
                </button>
              </div>
            </section>

            {/* Operating Schedule */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">
                Operating Schedule
              </h2>

              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Working Hours
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Days <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="workingDays"
                  value={formData.workingDays}
                  onChange={handleInputChange}
                  placeholder="MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter days in uppercase separated by commas (e.g., MONDAY,
                  TUESDAY, WEDNESDAY)
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  onClick={() => {
                    if (operatingSchedule) {
                      setFormData((prev) => ({
                        ...prev,
                        startTime: operatingSchedule.startTime || "",
                        endTime: operatingSchedule.endTime || "",
                        workingDays: operatingSchedule.workingDays || "",
                      }));
                    }
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover: transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={handleSaveSchedule}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </section>

            {/* Certificate & Documents */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">
                Certificate & Documents
              </h2>

              <div
                className={`mb-4 flex items-start gap-2 ${
                  shelterStatus === "APPROVED"
                    ? "bg-green-50 border border-green-200"
                    : shelterStatus === "PENDING"
                    ? "bg-yellow-50 border border-yellow-200"
                    : "bg-red-50 border border-red-200"
                } rounded-lg p-3`}
              >
                <span
                  className={`font-semibold text-sm ${
                    shelterStatus === "APPROVED"
                      ? "text-green-600"
                      : shelterStatus === "PENDING"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {shelterStatus || "NOT_SET"}
                </span>
                {shelterStatusDescription && (
                  <p className="text-xs text-gray-600 mt-1">
                    {shelterStatusDescription}
                  </p>
                )}
              </div>

              {shelterStatus === "APPROVED" && (
                <div className="bg-white border border-gray-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      Verification Status
                    </p>
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Your Shelter certificate has been successfully verified and
                    approved by Rescue Transit. All documentation is current and
                    up to date.
                  </p>
                </div>
              )}

              <div className="space-y-3 mb-4">
                {documents.length === 0 ? (
                  <div className="text-center py-8 border border-gray-200 rounded-lg">
                    <svg
                      className="w-12 h-12 text-gray-400 mx-auto mb-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <p className="text-sm text-gray-500">
                      No documents uploaded yet
                    </p>
                  </div>
                ) : (
                  documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                          <svg
                            className="w-5 h-5 text-blue-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-900">
                            {doc.name}
                          </span>
                          <p className="text-xs text-gray-500">
                            {doc.type} • {doc.status}
                          </p>
                          <p className="text-xs text-gray-400">
                            Uploaded:{" "}
                            {new Date(doc.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:ml-auto">
                        <button
                          onClick={() => handleViewDocument(doc)}
                          className="text-blue-600 text-sm hover:underline"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteDocument(doc)}
                          className="text-red-600 text-sm hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <button
                onClick={() => setShowUploadCertDialog(true)}
                className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New Document</span>
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Supported formats: PDF, JPG, PNG (Max 5MB)
              </p>
            </section>

            {/* Team Management */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Team Management
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Manage team members who can access this panel
                  </p>
                </div>
                <button
                  onClick={() => setShowAddMemberDialog(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto"
                >
                  + Add Member
                </button>
              </div>

              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {member.name}
                      </p>
                      <p className="text-xs text-gray-500">{member.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {isChangingRole === member.id ? (
                        <select
                          value={member.role}
                          onChange={(e) =>
                            handleUpdateMemberRole(
                              member.id,
                              e.target.value as "MANAGER" | "SHELTER_ADMIN"
                            )
                          }
                          onBlur={() => setIsChangingRole(null)}
                          className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium border-none outline-none"
                          autoFocus
                        >
                          <option value="MANAGER">Manager</option>
                          <option value="SHELTER_ADMIN">Shelter Admin</option>
                        </select>
                      ) : (
                        <>
                          <span
                            className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium cursor-pointer hover:bg-blue-700"
                            onClick={() => setIsChangingRole(member.id)}
                          >
                            {member.role === "SHELTER_ADMIN"
                              ? "Shelter Admin"
                              : "Manager"}
                          </span>
                          <button
                            onClick={() => {
                              setSelectedMember(member);
                              setShowDeleteMemberDialog(true);
                            }}
                            className="p-1.5 hover:bg-red-50 rounded-md text-red-600 transition-colors"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Notification Preference */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">
                Notification Preference
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Email Notifications
                    </p>
                    <p className="text-xs text-gray-500">
                      Receive notifications via email
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("email")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.email ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.email ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      SMS Notifications
                    </p>
                    <p className="text-xs text-gray-500">
                      Receive notifications via SMS
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("sms")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.sms ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.sms ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Certification Alerts
                    </p>
                    <p className="text-xs text-gray-500">
                      Get notified about new certification requests
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleNotificationToggle("certificateNotifications")
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.certificateNotifications
                        ? "bg-blue-600"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.certificateNotifications
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Appointment Reminders
                    </p>
                    <p className="text-xs text-gray-500">
                      Get reminded about upcoming appointments
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleNotificationToggle("appointmentNotifications")
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.appointmentNotifications
                        ? "bg-blue-600"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.appointmentNotifications
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Trip Notifications
                    </p>
                    <p className="text-xs text-gray-500">
                      Get notified about trip updates
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleNotificationToggle("tripNotifications")
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.tripNotifications
                        ? "bg-blue-600"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.tripNotifications
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Payment Notifications
                    </p>
                    <p className="text-xs text-gray-500">
                      Get notified about payments
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleNotificationToggle("paymentNotifications")
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
                      notifications.paymentNotifications
                        ? "bg-blue-600"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications.paymentNotifications
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div> */}
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  onClick={() => {
                    if (notificationSettings) {
                      setNotifications({
                        email: notificationSettings.emailNotifications,
                        sms: notificationSettings.smsNotifications,
                        certificateNotifications:
                          notificationSettings.certificateNotifications,
                        appointmentNotifications:
                          notificationSettings.appointmentNotifications,
                        tripNotifications:
                          notificationSettings.tripNotifications || true,
                        paymentNotifications:
                          notificationSettings.paymentNotifications || false,
                      });
                    }
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover: transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={() => {
                    const updateData = {
                      emailNotifications: notifications.email,
                      smsNotifications: notifications.sms,
                      certificateNotifications:
                        notifications.certificateNotifications,
                      appointmentNotifications:
                        notifications.appointmentNotifications,
                      tripNotifications: notifications.tripNotifications,
                      paymentNotifications: notifications.paymentNotifications,
                    };
                    updateNotificationSettings(updateData)
                      .unwrap()
                      .then(() => {
                        refetchNotifications();
                        setShowSuccessDialog(true);
                      })
                      .catch((error) => {
                        console.error("Failed to update notifications:", error);
                        alert(
                          error?.data?.message ||
                            "Failed to update notifications"
                        );
                      });
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;
