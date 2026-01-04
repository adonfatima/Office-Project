// src/components/Vet-Panel/VetSetting/VetSettingPage.tsx
import React, { useState, useEffect } from "react";
import { Upload, Clock } from "lucide-react";
import DriverLogo from "@/assets/vet-setting.png";
import SuccessDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetSuccessDialog";
import UploadCertificateDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadCertificateDialog";
import UploadSuccessDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadSuccessDialog";
import ViewDocumentDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetViewDocumentDialog";

import {
  useGetVetProfileQuery,
  useUpdateVetProfileMutation,
  useGetOperatingScheduleQuery,
  useUpdateOperatingScheduleMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useGetVetDocumentsQuery,
  useDeleteVetDocumentMutation,
  useUploadVetDocumentMutation,
} from "@/redux/features/vet/vetSettingsApi";
import { VetDocument } from "@/redux/types/vetSettings";
import VetDeleteDocumentDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetDeleteDocumentDialog";

const VetSettingPage: React.FC = () => {
  // RTK Query hooks
  const {
    data: profileData,
    refetch: refetchProfile,
    isLoading: profileLoading
  } = useGetVetProfileQuery();

  const {
    data: scheduleData,
    isLoading: scheduleLoading
  } = useGetOperatingScheduleQuery();

  const {
    data: notificationData,
    isLoading: notificationLoading
  } = useGetNotificationSettingsQuery();

  const {
    data: documentsData,
    refetch: refetchDocuments,
    isLoading: documentsLoading
  } = useGetVetDocumentsQuery();

  // Mutation hooks
  const [updateProfile, { isLoading: updateProfileLoading }] = useUpdateVetProfileMutation();
  const [updateSchedule, { isLoading: updateScheduleLoading }] = useUpdateOperatingScheduleMutation();
  const [updateNotifications, { isLoading: updateNotificationsLoading }] = useUpdateNotificationSettingsMutation();
  const [deleteVetDocument, { isLoading: deleteDocumentLoading }] = useDeleteVetDocumentMutation();
  const [uploadVetDocument, { isLoading: uploadDocumentLoading }] = useUploadVetDocumentMutation();

  // Dialog states
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showUploadCertDialog, setShowUploadCertDialog] = useState(false);
  const [showUploadSuccessDialog, setShowUploadSuccessDialog] = useState(false);
  const [showViewDocDialog, setShowViewDocDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [selectedDocument, setSelectedDocument] = useState<VetDocument | null>(null);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);

  // Form data states
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
    license: "",
    description: "",
  });

  const [scheduleForm, setScheduleForm] = useState({
    startTime: "09:00",
    endTime: "17:00",
    workingDays: "Monday,Tuesday,Wednesday,Thursday,Friday",
  });

  const [notificationForm, setNotificationForm] = useState({
    emailNotifications: true,
    smsNotifications: false,
    certificateNotifications: false,
    appointmentNotifications: true,
    tripNotifications: true,
    paymentNotifications: false,
  });

  // Load initial data from API
  useEffect(() => {
    if (profileData?.data) {
      const profile = profileData.data;
      setProfileForm({
        name: profile.name || "John",
        email: profile.email || "vet@gmail.com",
        phone: profile.phone || "",
        license: profile.license || "VET-12345",
        description: profile.description || "Specialist in small animals",
      });
    }
  }, [profileData]);

  useEffect(() => {
    if (scheduleData?.data) {
      const schedule = scheduleData.data;
      setScheduleForm({
        startTime: schedule.startTime || "09:00",
        endTime: schedule.endTime || "17:00",
        workingDays: schedule.workingDays || "Monday,Tuesday,Wednesday,Thursday,Friday",
      });
    }
  }, [scheduleData]);

  useEffect(() => {
    if (notificationData?.data) {
      const notifications = notificationData.data;
      setNotificationForm({
        emailNotifications: notifications.emailNotifications,
        smsNotifications: notifications.smsNotifications,
        certificateNotifications: notifications.certificateNotifications,
        appointmentNotifications: notifications.appointmentNotifications,
        tripNotifications: notifications.tripNotifications || true,
        paymentNotifications: notifications.paymentNotifications || false,
      });
    }
  }, [notificationData]);

  // Handler functions
  const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };

  const handleScheduleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScheduleForm({ ...scheduleForm, [e.target.name]: e.target.value });
  };

  const handleNotificationToggle = (key: keyof typeof notificationForm) => {
    setNotificationForm({ ...notificationForm, [key]: !notificationForm[key] });
  };

  const handleProfileSubmit = async () => {
    try {
      const formData = new FormData();

      if (profileForm.name) formData.append("name", profileForm.name);
      if (profileForm.phone) formData.append("phone", profileForm.phone);
      if (profileForm.license) formData.append("license", profileForm.license);
      if (profileForm.description) formData.append("description", profileForm.description);
      if (profileImage) formData.append("image", profileImage);

      await updateProfile(formData).unwrap();
      await refetchProfile();
      setShowSuccessDialog(true);
      setProfileImage(null);
      setProfileImagePreview(null);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  const handleScheduleSubmit = async () => {
    try {
      const updateData = {
        startTime: scheduleForm.startTime,
        endTime: scheduleForm.endTime,
        workingDays: scheduleForm.workingDays.toUpperCase().replace(/\s/g, ''),
      };

      await updateSchedule(updateData).unwrap();
      setShowSuccessDialog(true);
    } catch (error) {
      console.error("Failed to update schedule:", error);
    }
  };

  const handleNotificationsSubmit = async () => {
    try {
      await updateNotifications(notificationForm).unwrap();
      setShowSuccessDialog(true);
    } catch (error) {
      console.error("Failed to update notifications:", error);
    }
  };

  const handleViewDocument = (document: VetDocument) => {
    setSelectedDocument(document);
    setShowViewDocDialog(true);
  };

  const handleDeleteDocument = (document: VetDocument) => {
    setSelectedDocument(document);
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDocument) return;

    try {
      await deleteVetDocument(selectedDocument.documentId).unwrap();
      await refetchDocuments();
      setShowDeleteDialog(false);
      setSelectedDocument(null);
    } catch (error) {
      console.error("Failed to delete document:", error);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      setProfileImage(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancelProfileEdit = () => {
    // Reset form to original data
    if (profileData?.data) {
      const profile = profileData.data;
      setProfileForm({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        license: profile.license || "",
        description: profile.description || "",
      });
    }
    setProfileImage(null);
    setProfileImagePreview(null);
  };

  const handleUploadCertificate = async (name: string, type: string, file: File) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("type", type);
      formData.append("document", file);

      await uploadVetDocument(formData).unwrap();
      await refetchDocuments();
      setShowUploadCertDialog(false);
      setShowUploadSuccessDialog(true);
    } catch (error) {
      console.error("Failed to upload document:", error);
    }
  };

  const formatTime = (time: string) => {
    if (!time) return "";
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const suffix = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${suffix}`;
  };

  const getVetStatus = () => {
    return documentsData?.data?.vetStatus || "APPROVED";
  };

  const getVetStatusDescription = () => {
    return documentsData?.data?.vetStatusDescription || "Your profile is verified and approved.";
  };

  const getDocuments = () => {
    return documentsData?.data?.documents || [];
  };

  const isLoading = updateProfileLoading || updateScheduleLoading || updateNotificationsLoading ||
    deleteDocumentLoading || uploadDocumentLoading;

  // Get the display image URL (preview or saved profile picture)
  const getDisplayImageUrl = () => {
    if (profileImagePreview) {
      return profileImagePreview;
    }
    if (profileData?.data?.profilePictureUrl) {
      return profileData.data.profilePictureUrl;
    }
    return null;
  };

  return (
    <>
      <SuccessDialog
        isOpen={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
      />
      <UploadCertificateDialog
        isOpen={showUploadCertDialog}
        onClose={() => setShowUploadCertDialog(false)}
        onSuccess={handleUploadCertificate}
      />

      <UploadSuccessDialog
        isOpen={showUploadSuccessDialog}
        onClose={() => setShowUploadSuccessDialog(false)}
      />
      {selectedDocument && (
        <ViewDocumentDialog
          isOpen={showViewDocDialog}
          onClose={() => setShowViewDocDialog(false)}
          documentName={selectedDocument.name}
          documentType={selectedDocument.type}
          uploadDate={new Date(selectedDocument.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          verificationStatus={selectedDocument.status}
          documentUrl={selectedDocument.url}
        />
      )}
      {selectedDocument && (
        <VetDeleteDocumentDialog
          isOpen={showDeleteDialog}
          onClose={() => {
            setShowDeleteDialog(false);
            setSelectedDocument(null);
          }}
          onConfirm={handleConfirmDelete}
          documentName={selectedDocument.name}
          documentId={selectedDocument.documentId}
        />
      )}


      <div className="min-h-screen bg-gray-50">
        <div className="w-full">
          <div className="max-w-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Veterinarian Settings</h1>
              <p className="text-sm text-gray-500">Manage your account settings and preferences.</p>
            </div>

            {/* Profile Information */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">Profile Information</h2>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Veterinarian Photo</label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-sm overflow-hidden shrink-0">
                    {getDisplayImageUrl() ? (
                      <img
                        src={getDisplayImageUrl()!}
                        alt="Veterinarian Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = "none";
                          if (target.parentElement) {
                            target.parentElement.innerHTML =
                              '<img src="' + DriverLogo + '" alt="Default" class="w-full h-full object-cover" />';
                          }
                        }}
                      />
                    ) : (
                      <img
                        src={DriverLogo}
                        alt="Veterinarian Profile"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-2 flex-1">
                    <label className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
                      <Upload className="w-4 h-4" />
                      <span>{profileImage ? "Change Image" : "Upload New Image"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                    {profileImage && (
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-green-600 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {profileImage.name}
                        </p>
                        <button
                          onClick={() => {
                            setProfileImage(null);
                            setProfileImagePreview(null);
                          }}
                          className="text-red-600 hover:text-red-700 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                {profileImage && (
                  <p className="text-xs text-gray-500 mt-2">
                    New image will be saved when you click "Save Changes"
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profileForm.name}
                    onChange={handleProfileInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    disabled={profileLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profileForm.phone}
                    onChange={handleProfileInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    disabled={profileLoading}
                    placeholder="1234567890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    License Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="license"
                    value={profileForm.license}
                    onChange={handleProfileInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    disabled={profileLoading}
                    placeholder="VET-12345"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={profileForm.description}
                  onChange={handleProfileInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-sm"
                  disabled={profileLoading}
                  placeholder="Specialist in small animals"
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={handleCancelProfileEdit}
                  disabled={profileLoading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleProfileSubmit}
                  disabled={isLoading || profileLoading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </section>

            {/* Operating Schedule */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">Availability Settings</h2>

              <h3 className="text-sm font-semibold text-gray-900 mb-4">Working Hours</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      name="startTime"
                      value={scheduleForm.startTime}
                      onChange={handleScheduleInputChange}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                      disabled={scheduleLoading}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Display: {formatTime(scheduleForm.startTime)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      name="endTime"
                      value={scheduleForm.endTime}
                      onChange={handleScheduleInputChange}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                      disabled={scheduleLoading}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Display: {formatTime(scheduleForm.endTime)}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Days <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="workingDays"
                  value={scheduleForm.workingDays}
                  onChange={handleScheduleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                  disabled={scheduleLoading}
                  placeholder="Monday,Tuesday,Wednesday,Thursday,Friday"
                />
                <p className="text-xs text-gray-500 mt-1">Separate days with commas (e.g., Monday, Tuesday, Wednesday)</p>
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    // Reset schedule form
                    if (scheduleData?.data) {
                      setScheduleForm({
                        startTime: scheduleData.data.startTime || "09:00",
                        endTime: scheduleData.data.endTime || "17:00",
                        workingDays: scheduleData.data.workingDays || "Monday,Tuesday,Wednesday,Thursday,Friday",
                      });
                    }
                  }}
                  disabled={scheduleLoading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleSubmit}
                  disabled={isLoading || scheduleLoading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </section>

            {/* Certificate & Documents */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">Certificate & Documents</h2>

              <div className={`rounded-lg p-3 mb-4 flex items-start gap-2 ${getVetStatus() === "APPROVED"
                  ? "bg-green-50 border border-green-200"
                  : "bg-blue-50 border border-blue-200"
                }`}>
                <span className={`font-semibold text-sm ${getVetStatus() === "APPROVED" ? "text-green-600" : "text-blue-600"
                  }`}>
                  {getVetStatus()}
                </span>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-3 mb-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">Verification Status</p>
                  {getVetStatus() === "APPROVED" ? (
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <p className="text-xs text-gray-600 mt-1">{getVetStatusDescription()}</p>
              </div>

              <div className="space-y-3 mb-4">
                {documentsLoading ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-sm text-gray-500 mt-2">Loading documents...</p>
                  </div>
                ) : getDocuments().length === 0 ? (
                  <div className="text-center py-8 border border-gray-200 rounded-lg">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-sm text-gray-500">No documents uploaded yet</p>
                  </div>
                ) : (
                  getDocuments().map((document) => (
                    <div key={document.documentId} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-900">{document.name}</span>
                          <p className="text-xs text-gray-500">{document.type}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(document.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:ml-auto">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${document.status === "APPROVED"
                            ? "bg-green-100 text-green-800"
                            : document.status === "PENDING"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                          {document.status}
                        </span>
                        <button
                          onClick={() => handleViewDocument(document)}
                          className="text-blue-600 text-sm hover:underline"
                          disabled={isLoading}
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteDocument(document)}
                          className="text-red-600 text-sm hover:underline"
                          disabled={isLoading}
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
                disabled={isLoading || documentsLoading}
                className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New Certificate</span>
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">Supported formats: PDF, JPG, PNG (Max 5MB)</p>
            </section>

            {/* Notification Preference */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">Notification Preference</h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Email Notifications</p>
                    <p className="text-xs text-gray-500">Receive notifications via email</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("emailNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.emailNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.emailNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">SMS Notifications</p>
                    <p className="text-xs text-gray-500">Receive notifications via SMS</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("smsNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.smsNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.smsNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Certification Alerts</p>
                    <p className="text-xs text-gray-500">Get notified about new certification requests</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("certificateNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.certificateNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.certificateNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Appointment Reminders</p>
                    <p className="text-xs text-gray-500">Get reminded about upcoming appointments</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("appointmentNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.appointmentNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.appointmentNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Trip Notifications</p>
                    <p className="text-xs text-gray-500">Get notified about trip updates</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("tripNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.tripNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.tripNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Payment Notifications</p>
                    <p className="text-xs text-gray-500">Get notified about payment updates</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle("paymentNotifications")}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.paymentNotifications ? "bg-blue-600" : "bg-gray-300"
                      } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    disabled={notificationLoading}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.paymentNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    // Reset notification form
                    if (notificationData?.data) {
                      const notifications = notificationData.data;
                      setNotificationForm({
                        emailNotifications: notifications.emailNotifications,
                        smsNotifications: notifications.smsNotifications,
                        certificateNotifications: notifications.certificateNotifications,
                        appointmentNotifications: notifications.appointmentNotifications,
                        tripNotifications: notifications.tripNotifications || true,
                        paymentNotifications: notifications.paymentNotifications || false,
                      });
                    }
                  }}
                  disabled={notificationLoading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleNotificationsSubmit}
                  disabled={isLoading || notificationLoading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default VetSettingPage;
// // src/components/Vet-Panel/VetSetting/VetSettingPage.tsx
// import React, { useState, useEffect } from "react";
// import { Upload, Clock } from "lucide-react";
// import DriverLogo from "@/assets/vet-setting.png";
// import SuccessDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetSuccessDialog";
// import UploadCertificateDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadCertificateDialog";
// import UploadSuccessDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadSuccessDialog";
// import ViewDocumentDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetViewDocumentDialog";

// import {
//   useGetVetProfileQuery,
//   useUpdateVetProfileMutation,
//   useGetOperatingScheduleQuery,
//   useUpdateOperatingScheduleMutation,
//   useGetNotificationSettingsQuery,
//   useUpdateNotificationSettingsMutation,
//   useGetVetDocumentsQuery,
//   useDeleteVetDocumentMutation,
//   useUploadVetDocumentMutation,
// } from "@/redux/features/vet/vetSettingsApi";
// import { VetDocument } from "@/redux/types/vetSettings";
// import VetDeleteDocumentDialog from "@/components/Vet-Panel/VetSetting/SettingDialog/VetDeleteDocumentDialog";

// const VetSettingPage: React.FC = () => {
//   // RTK Query hooks
//   const {
//     data: profileData,
//     refetch: refetchProfile,
//     isLoading: profileLoading
//   } = useGetVetProfileQuery();

//   const {
//     data: scheduleData,
//     isLoading: scheduleLoading
//   } = useGetOperatingScheduleQuery();

//   const {
//     data: notificationData,
//     isLoading: notificationLoading
//   } = useGetNotificationSettingsQuery();

//   const {
//     data: documentsData,
//     refetch: refetchDocuments,
//     isLoading: documentsLoading
//   } = useGetVetDocumentsQuery();

//   // Mutation hooks
//   const [updateProfile, { isLoading: updateProfileLoading }] = useUpdateVetProfileMutation();
//   const [updateSchedule, { isLoading: updateScheduleLoading }] = useUpdateOperatingScheduleMutation();
//   const [updateNotifications, { isLoading: updateNotificationsLoading }] = useUpdateNotificationSettingsMutation();
//   const [deleteVetDocument, { isLoading: deleteDocumentLoading }] = useDeleteVetDocumentMutation();
//   const [uploadVetDocument, { isLoading: uploadDocumentLoading }] = useUploadVetDocumentMutation();

//   // Dialog states
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);
//   const [showUploadCertDialog, setShowUploadCertDialog] = useState(false);
//   const [showUploadSuccessDialog, setShowUploadSuccessDialog] = useState(false);
//   const [showViewDocDialog, setShowViewDocDialog] = useState(false);
//   const [showDeleteDialog, setShowDeleteDialog] = useState(false);

//   const [selectedDocument, setSelectedDocument] = useState<VetDocument | null>(null);
//   const [profileImage, setProfileImage] = useState<File | null>(null);

//   // Form data states
//   const [profileForm, setProfileForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     license: "",
//     description: "",
//   });

//   const [scheduleForm, setScheduleForm] = useState({
//     startTime: "09:00",
//     endTime: "17:00",
//     workingDays: "Monday,Tuesday,Wednesday,Thursday,Friday",
//   });

//   const [notificationForm, setNotificationForm] = useState({
//     emailNotifications: true,
//     smsNotifications: false,
//     certificateNotifications: false,
//     appointmentNotifications: true,
//     tripNotifications: true,
//     paymentNotifications: false,
//   });

//   // Load initial data from API
//   useEffect(() => {
//     if (profileData?.data) {
//       const profile = profileData.data;
//       setProfileForm({
//         name: profile.name || "John",
//         email: profile.email || "vet@gmail.com",
//         phone: profile.phone || "",
//         license: profile.license || "VET-12345",
//         description: profile.description || "Specialist in small animals",
//       });
//     }
//   }, [profileData]);

//   useEffect(() => {
//     if (scheduleData?.data) {
//       const schedule = scheduleData.data;
//       setScheduleForm({
//         startTime: schedule.startTime || "09:00",
//         endTime: schedule.endTime || "17:00",
//         workingDays: schedule.workingDays || "Monday,Tuesday,Wednesday,Thursday,Friday",
//       });
//     }
//   }, [scheduleData]);

//   useEffect(() => {
//     if (notificationData?.data) {
//       const notifications = notificationData.data;
//       setNotificationForm({
//         emailNotifications: notifications.emailNotifications,
//         smsNotifications: notifications.smsNotifications,
//         certificateNotifications: notifications.certificateNotifications,
//         appointmentNotifications: notifications.appointmentNotifications,
//         tripNotifications: notifications.tripNotifications || true,
//         paymentNotifications: notifications.paymentNotifications || false,
//       });
//     }
//   }, [notificationData]);

//   // Handler functions
//   const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
//   };

//   const handleScheduleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setScheduleForm({ ...scheduleForm, [e.target.name]: e.target.value });
//   };

//   const handleNotificationToggle = (key: keyof typeof notificationForm) => {
//     setNotificationForm({ ...notificationForm, [key]: !notificationForm[key] });
//   };

//   const handleProfileSubmit = async () => {
//     try {
//       const formData = new FormData();

//       if (profileForm.name) formData.append("name", profileForm.name);
//       if (profileForm.phone) formData.append("phone", profileForm.phone);
//       if (profileForm.license) formData.append("license", profileForm.license);
//       if (profileForm.description) formData.append("description", profileForm.description);
//       if (profileImage) formData.append("image", profileImage);

//       await updateProfile(formData).unwrap();
//       await refetchProfile();
//       setShowSuccessDialog(true);
//       setProfileImage(null);
//     } catch (error) {
//       console.error("Failed to update profile:", error);
//     }
//   };

//   const handleScheduleSubmit = async () => {
//     try {
//       const updateData = {
//         startTime: scheduleForm.startTime,
//         endTime: scheduleForm.endTime,
//         workingDays: scheduleForm.workingDays.toUpperCase().replace(/\s/g, ''),
//       };

//       await updateSchedule(updateData).unwrap();
//       setShowSuccessDialog(true);
//     } catch (error) {
//       console.error("Failed to update schedule:", error);
//     }
//   };

//   const handleNotificationsSubmit = async () => {
//     try {
//       await updateNotifications(notificationForm).unwrap();
//       setShowSuccessDialog(true);
//     } catch (error) {
//       console.error("Failed to update notifications:", error);
//     }
//   };

//   const handleViewDocument = (document: VetDocument) => {
//     setSelectedDocument(document);
//     setShowViewDocDialog(true);
//   };

//   const handleDeleteDocument = (document: VetDocument) => {
//     setSelectedDocument(document);
//     setShowDeleteDialog(true);
//   };

//   const handleConfirmDelete = async () => {
//     if (!selectedDocument) return;

//     try {
//       await deleteVetDocument(selectedDocument.documentId).unwrap();
//       await refetchDocuments();
//       setShowDeleteDialog(false);
//       setSelectedDocument(null);
//     } catch (error) {
//       console.error("Failed to delete document:", error);
//     }
//   };

//   const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setProfileImage(file);
//       // Preview the image
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         // You could update a preview here if needed
//         console.log(e);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleUploadCertificate = async (name: string, type: string, file: File) => {
//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       formData.append("type", type);
//       formData.append("document", file);

//       await uploadVetDocument(formData).unwrap();
//       await refetchDocuments();
//       setShowUploadCertDialog(false);
//       setShowUploadSuccessDialog(true);
//     } catch (error) {
//       console.error("Failed to upload document:", error);
//     }
//   };

//   const formatTime = (time: string) => {
//     if (!time) return "";
//     const [hours, minutes] = time.split(":");
//     const hour = parseInt(hours);
//     const suffix = hour >= 12 ? "PM" : "AM";
//     const formattedHour = hour % 12 || 12;
//     return `${formattedHour}:${minutes} ${suffix}`;
//   };

//   const getVetStatus = () => {
//     return documentsData?.data?.vetStatus || "APPROVED";
//   };

//   const getVetStatusDescription = () => {
//     return documentsData?.data?.vetStatusDescription || "Your profile is verified and approved.";
//   };

//   const getDocuments = () => {
//     return documentsData?.data?.documents || [];
//   };

//   const isLoading = updateProfileLoading || updateScheduleLoading || updateNotificationsLoading ||
//     deleteDocumentLoading || uploadDocumentLoading;

//   return (
//     <>
//       <SuccessDialog
//         isOpen={showSuccessDialog}
//         onClose={() => setShowSuccessDialog(false)}
//       />
//       {/* <UploadCertificateDialog
//         isOpen={showUploadCertDialog}
//         onClose={() => setShowUploadCertDialog(false)}
//         onSuccess={handleUploadCertificate}
//       /> */}
//       <UploadCertificateDialog
//         isOpen={showUploadCertDialog}
//         onClose={() => setShowUploadCertDialog(false)}
//         onSuccess={handleUploadCertificate}
//       />

//       <UploadSuccessDialog
//         isOpen={showUploadSuccessDialog}
//         onClose={() => setShowUploadSuccessDialog(false)}
//       />
//       {selectedDocument && (
//         <ViewDocumentDialog
//           isOpen={showViewDocDialog}
//           onClose={() => setShowViewDocDialog(false)}
//           documentName={selectedDocument.name}
//           documentType={selectedDocument.type}
//           uploadDate={new Date(selectedDocument.createdAt).toLocaleDateString("en-US", {
//             year: "numeric",
//             month: "long",
//             day: "numeric",
//           })}
//           verificationStatus={selectedDocument.status}
//           documentUrl={selectedDocument.url}
//         />
//       )}
//       {/* {selectedDocument && (
//         <VetDeleteDocumentDialog
//           isOpen={showDeleteDialog}
//           onClose={() => {
//             setShowDeleteDialog(false);
//             setSelectedDocument(null);
//           }}
//           onConfirm={handleConfirmDelete}
//           documentName={selectedDocument.name}
//         />
//       )} */}
//       {selectedDocument && (
//         <VetDeleteDocumentDialog
//           isOpen={showDeleteDialog}
//           onClose={() => {
//             setShowDeleteDialog(false);
//             setSelectedDocument(null);
//           }}
//           onConfirm={handleConfirmDelete}
//           documentName={selectedDocument.name}
//           documentId={selectedDocument.documentId}
//         />
//       )}


//       <div className="min-h-screen bg-gray-50">
//         <div className="w-full">
//           <div className="max-w-full">
//             <div className="mb-6">
//               <h1 className="text-2xl font-bold text-gray-900 mb-1">Veterinarian Settings</h1>
//               <p className="text-sm text-gray-500">Manage your account settings and preferences.</p>
//             </div>

//             {/* Profile Information */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Profile Information</h2>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Veterinarian Photo</label>
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
//                   <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-sm overflow-hidden shrink-0">
//                     {profileData?.data?.profilePictureUrl ? (
//                       <img
//                         src={profileData.data.profilePictureUrl}
//                         alt="Veterinarian Profile"
//                         className="w-full h-full object-cover"
//                         onError={(e) => {
//                           e.currentTarget.style.display = "none";
//                           e.currentTarget.parentElement!.innerHTML =
//                             '<span class="text-2xl flex items-center justify-center w-full h-full">🐾</span>';
//                         }}
//                       />
//                     ) : (
//                       <img
//                         src={DriverLogo}
//                         alt="Veterinarian Profile"
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                   </div>
//                   <label className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
//                     <Upload className="w-4 h-4" />
//                     <span>{profileImage ? "Image Selected" : "Upload New Image"}</span>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       onChange={handleLogoUpload}
//                       className="hidden"
//                     />
//                   </label>
//                 </div>
//                 {profileImage && (
//                   <p className="text-xs text-gray-500 mt-2">
//                     New image will be saved when you click "Save Changes"
//                   </p>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={profileForm.name}
//                     onChange={handleProfileInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                     disabled={profileLoading}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Email Address <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="email"
//                     value={profileForm.email}
//                     disabled
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm cursor-not-allowed"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Phone Number <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={profileForm.phone}
//                     onChange={handleProfileInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                     disabled={profileLoading}
//                     placeholder="1234567890"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     License Number <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     name="license"
//                     value={profileForm.license}
//                     onChange={handleProfileInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                     disabled={profileLoading}
//                     placeholder="VET-12345"
//                   />
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Short Description <span className="text-red-500">*</span>
//                 </label>
//                 <textarea
//                   name="description"
//                   value={profileForm.description}
//                   onChange={handleProfileInputChange}
//                   rows={3}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-sm"
//                   disabled={profileLoading}
//                   placeholder="Specialist in small animals"
//                 />
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button
//                   className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//                   onClick={() => {
//                     // Reset form to original data
//                     if (profileData?.data) {
//                       const profile = profileData.data;
//                       setProfileForm({
//                         name: profile.name || "",
//                         email: profile.email || "",
//                         phone: profile.phone || "",
//                         license: profile.license || "",
//                         description: profile.description || "",
//                       });
//                     }
//                     setProfileImage(null);
//                   }}
//                   disabled={profileLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleProfileSubmit}
//                   disabled={isLoading || profileLoading}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isLoading ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </section>

//             {/* Operating Schedule */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Availability Settings</h2>

//               <h3 className="text-sm font-semibold text-gray-900 mb-4">Working Hours</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Start Time <span className="text-red-500">*</span>
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="time"
//                       name="startTime"
//                       value={scheduleForm.startTime}
//                       onChange={handleScheduleInputChange}
//                       className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                       disabled={scheduleLoading}
//                     />
//                     <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                   </div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     Display: {formatTime(scheduleForm.startTime)}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     End Time <span className="text-red-500">*</span>
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="time"
//                       name="endTime"
//                       value={scheduleForm.endTime}
//                       onChange={handleScheduleInputChange}
//                       className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                       disabled={scheduleLoading}
//                     />
//                     <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                   </div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     Display: {formatTime(scheduleForm.endTime)}
//                   </p>
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Working Days <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="workingDays"
//                   value={scheduleForm.workingDays}
//                   onChange={handleScheduleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
//                   disabled={scheduleLoading}
//                   placeholder="Monday,Tuesday,Wednesday,Thursday,Friday"
//                 />
//                 <p className="text-xs text-gray-500 mt-1">Separate days with commas (e.g., Monday, Tuesday, Wednesday)</p>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button
//                   className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//                   onClick={() => {
//                     // Reset schedule form
//                     if (scheduleData?.data) {
//                       setScheduleForm({
//                         startTime: scheduleData.data.startTime || "09:00",
//                         endTime: scheduleData.data.endTime || "17:00",
//                         workingDays: scheduleData.data.workingDays || "Monday,Tuesday,Wednesday,Thursday,Friday",
//                       });
//                     }
//                   }}
//                   disabled={scheduleLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleScheduleSubmit}
//                   disabled={isLoading || scheduleLoading}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isLoading ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </section>

//             {/* Certificate & Documents */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Certificate & Documents</h2>

//               <div className={`rounded-lg p-3 mb-4 flex items-start gap-2 ${getVetStatus() === "APPROVED"
//                   ? "bg-green-50 border border-green-200"
//                   : "bg-blue-50 border border-blue-200"
//                 }`}>
//                 <span className={`font-semibold text-sm ${getVetStatus() === "APPROVED" ? "text-green-600" : "text-blue-600"
//                   }`}>
//                   {getVetStatus()}
//                 </span>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-3 mb-4">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm font-medium text-gray-900">Verification Status</p>
//                   {getVetStatus() === "APPROVED" ? (
//                     <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                   ) : (
//                     <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                   )}
//                 </div>
//                 <p className="text-xs text-gray-600 mt-1">{getVetStatusDescription()}</p>
//               </div>

//               <div className="space-y-3 mb-4">
//                 {documentsLoading ? (
//                   <div className="text-center py-4">
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
//                     <p className="text-sm text-gray-500 mt-2">Loading documents...</p>
//                   </div>
//                 ) : getDocuments().length === 0 ? (
//                   <div className="text-center py-8 border border-gray-200 rounded-lg">
//                     <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <p className="text-sm text-gray-500">No documents uploaded yet</p>
//                   </div>
//                 ) : (
//                   getDocuments().map((document) => (
//                     <div key={document.documentId} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
//                           <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                           </svg>
//                         </div>
//                         <div>
//                           <span className="text-sm font-medium text-gray-900">{document.name}</span>
//                           <p className="text-xs text-gray-500">{document.type}</p>
//                           <p className="text-xs text-gray-500">
//                             {new Date(document.createdAt).toLocaleDateString()}
//                           </p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2 sm:ml-auto">
//                         <span className={`px-2 py-1 rounded text-xs font-medium ${document.status === "APPROVED"
//                             ? "bg-green-100 text-green-800"
//                             : document.status === "PENDING"
//                               ? "bg-yellow-100 text-yellow-800"
//                               : "bg-red-100 text-red-800"
//                           }`}>
//                           {document.status}
//                         </span>
//                         <button
//                           onClick={() => handleViewDocument(document)}
//                           className="text-blue-600 text-sm hover:underline"
//                           disabled={isLoading}
//                         >
//                           View
//                         </button>
//                         <button
//                           onClick={() => handleDeleteDocument(document)}
//                           className="text-red-600 text-sm hover:underline"
//                           disabled={isLoading}
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>

//               <button
//                 onClick={() => setShowUploadCertDialog(true)}
//                 disabled={isLoading || documentsLoading}
//                 className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <Upload className="w-4 h-4" />
//                 <span>Upload New Certificate</span>
//               </button>
//               <p className="text-xs text-gray-500 mt-2 text-center">Supported formats: PDF, JPG, PNG (Max 5MB)</p>
//             </section>

//             {/* Notification Preference */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Notification Preference</h2>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Email Notifications</p>
//                     <p className="text-xs text-gray-500">Receive notifications via email</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("emailNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.emailNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.emailNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">SMS Notifications</p>
//                     <p className="text-xs text-gray-500">Receive notifications via SMS</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("smsNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.smsNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.smsNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Certification Alerts</p>
//                     <p className="text-xs text-gray-500">Get notified about new certification requests</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("certificateNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.certificateNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.certificateNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Appointment Reminders</p>
//                     <p className="text-xs text-gray-500">Get reminded about upcoming appointments</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("appointmentNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.appointmentNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.appointmentNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Trip Notifications</p>
//                     <p className="text-xs text-gray-500">Get notified about trip updates</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("tripNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.tripNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.tripNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Payment Notifications</p>
//                     <p className="text-xs text-gray-500">Get notified about payment updates</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle("paymentNotifications")}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${notificationForm.paymentNotifications ? "bg-blue-600" : "bg-gray-300"
//                       } ${notificationLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//                     disabled={notificationLoading}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationForm.paymentNotifications ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button
//                   className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//                   onClick={() => {
//                     // Reset notification form
//                     if (notificationData?.data) {
//                       const notifications = notificationData.data;
//                       setNotificationForm({
//                         emailNotifications: notifications.emailNotifications,
//                         smsNotifications: notifications.smsNotifications,
//                         certificateNotifications: notifications.certificateNotifications,
//                         appointmentNotifications: notifications.appointmentNotifications,
//                         tripNotifications: notifications.tripNotifications || true,
//                         paymentNotifications: notifications.paymentNotifications || false,
//                       });
//                     }
//                   }}
//                   disabled={notificationLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleNotificationsSubmit}
//                   disabled={isLoading || notificationLoading}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isLoading ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </section>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default VetSettingPage;










// import React, { useState } from 'react';
// import { Upload, Clock } from 'lucide-react';

// import DriverLogo from '@/assets/vet-setting.png';
// import AddMemberDialog from '@/components/AdminDashboard/Dashboard/SettingDialog/DriverAddMemberDialog';
// import SuccessDialog from '@/components/Vet-Panel/VetSetting/SettingDialog/VetSuccessDialog';
// import UploadCertificateDialog from '@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadCertificateDialog';
// import UploadSuccessDialog from '@/components/Vet-Panel/VetSetting/SettingDialog/VetUploadSuccessDialog';
// import ViewDocumentDialog from '@/components/Vet-Panel/VetSetting/SettingDialog/VetViewDocumentDialog';
// import DeleteDocumentDialog from '@/components/Vet-Panel/VetSetting/SettingDialog/VetDeleteDocumentDialog';



// // interface TeamMember {
// //   id: string;
// //   name: string;
// //   email: string;
// //   role: string;
// // }

// const VetSettingPage: React.FC = () => {
//   // Team Management Dialogs
//   const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);

//   // Certificate Dialogs
//   const [showUploadCertDialog, setShowUploadCertDialog] = useState(false);
//   const [showUploadSuccessDialog, setShowUploadSuccessDialog] = useState(false);
//   const [showViewDocDialog, setShowViewDocDialog] = useState(false);
//   const [showDeleteDialog, setShowDeleteDialog] = useState(false);
//   const [selectedDocument, setSelectedDocument] = useState({
//     name: '',
//     type: '',
//     uploadDate: '',
//     status: ''
//   });
//   const [formData, setFormData] = useState({
//     fullName: 'sarah miller',
//     email: 'sarah.miller@gmail.com',
//     phone: '+91 026 - 245 - 7836',
//     address: 'VET - 12345',
//     description: 'Premier healthcare facility providing comprehensive medical services with a team of experienced professionals.',
//     startTime: '09:00 AM',
//     endTime: '05:00 PM',
//     workingDays: 'Monday, Tuesday, Wednesday, Friday'
//   });

//   const [notifications, setNotifications] = useState({
//     email: true,
//     sms: false,
//     certification: true,
//     appointments: true
//   });

// //   const [teamMembers] = useState<TeamMember[]>([
// //     { id: '1', name: 'Admin User', email: 'admin@rescuetransit.com', role: 'Admin' },
// //     { id: '2', name: 'Sarah Manager', email: 'sarah@rescuetransit.com', role: 'Manager' },
// //     { id: '3', name: 'John Moderator', email: 'john@rescuetransit.com', role: 'Staff' }
// //   ]);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleNotificationToggle = (key: string) => {
//     setNotifications({ ...notifications, [key]: !notifications[key as keyof typeof notifications] });
//   };

//   const handleAddMemberSuccess = () => {
//     setShowAddMemberDialog(false);
//     setShowSuccessDialog(true);
//   };

//   const handleUploadCertSuccess = () => {
//     setShowUploadCertDialog(false);
//     setShowUploadSuccessDialog(true);
//   };

//   const handleViewDocument = (docName: string, docType: string) => {
//     setSelectedDocument({
//       name: docName,
//       type: docType,
//       uploadDate: 'October 13, 2025',
//       status: 'Verified'
//     });
//     setShowViewDocDialog(true);
//   };

//   const handleDeleteDocument = (docName: string) => {
//     setSelectedDocument({ ...selectedDocument, name: docName });
//     setShowDeleteDialog(true);
//   };

//   const confirmDelete = () => {
//     // Handle delete logic here
//     setShowDeleteDialog(false);
//   };

//   const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       // Handle file upload logic here
//       console.log('File selected:', file);
//     }
//   };

//   return (
//     <>
//       {/* All Dialogs */}
//       <AddMemberDialog
//         isOpen={showAddMemberDialog}
//         onClose={() => setShowAddMemberDialog(false)}
//         onSuccess={handleAddMemberSuccess}
//       />
//       <SuccessDialog
//         isOpen={showSuccessDialog}
//         onClose={() => setShowSuccessDialog(false)}
//       />
//       <UploadCertificateDialog
//         isOpen={showUploadCertDialog}
//         onClose={() => setShowUploadCertDialog(false)}
//         onSuccess={handleUploadCertSuccess}
//       />
//       <UploadSuccessDialog
//         isOpen={showUploadSuccessDialog}
//         onClose={() => setShowUploadSuccessDialog(false)}
//       />
//       <ViewDocumentDialog
//         isOpen={showViewDocDialog}
//         onClose={() => setShowViewDocDialog(false)}
//         documentName={selectedDocument.name}
//         documentType={selectedDocument.type}
//         uploadDate={selectedDocument.uploadDate}
//         verificationStatus={selectedDocument.status}
//       />
//       <DeleteDocumentDialog
//         isOpen={showDeleteDialog}
//         onClose={() => setShowDeleteDialog(false)}
//         onConfirm={confirmDelete}
//         documentName={selectedDocument.name}
//       />

//       <div className="min-h-screen bg-gray-50">
//         <div className="w-full">
//           <div className=" max-w-full">
//             {/* Header */}
//             <div className="mb-6">
//               <h1 className="text-2xl font-bold text-gray-900 mb-1">Veterinarian Settings</h1>
//               <p className="text-sm text-gray-500">Manage your account settings and preferences..</p>
//             </div>

//             {/* Profile Information */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Profile Information</h2>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Veterinarian Photo</label>
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
//                   <div className="w-16 h-16 bg-linear-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-sm overflow-hidden shrink-0">
//                     <img
//                       src={DriverLogo}
//                       alt="Shelter Logo"
//                       className="w-full h-full object-cover"
//                       onError={(e) => {
//                         // Fallback to emoji if image fails to load
//                         e.currentTarget.style.display = 'none';
//                         e.currentTarget.parentElement!.innerHTML = '<span class="text-2xl flex items-center justify-center w-full h-full">🐾</span>';
//                       }}
//                     />
//                   </div>
//                   <label className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
//                     <Upload className="w-4 h-4" />
//                     <span>Upload New Image</span>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       onChange={handleLogoUpload}
//                       className="hidden"
//                     />
//                   </label>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Email Address <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Phone Number <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                    License Number  <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     name="address"
//                     value={formData.address}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                   />
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Short Description <span className="text-red-500">*</span>
//                 </label>
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleInputChange}
//                   rows={3}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-sm cursor-text"
//                 />
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
//                   Cancel
//                 </button>
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer">
//                   Save Changes
//                 </button>

//               </div>
//             </section>

//             {/* Operating Schedule */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Availability Settings</h2>

//               <h3 className="text-sm font-semibold text-gray-900 mb-4">Working Hours</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Start Time <span className="text-red-500">*</span>
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       name="startTime"
//                       value={formData.startTime}
//                       onChange={handleInputChange}
//                       className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                     />
//                     <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     End Time <span className="text-red-500">*</span>
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       name="endTime"
//                       value={formData.endTime}
//                       onChange={handleInputChange}
//                       className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                     />
//                     <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                   </div>
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Working Days <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="workingDays"
//                   value={formData.workingDays}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//                 />
//                 <p className="text-xs text-gray-500 mt-1">Separate days with commas (e.g., Monday, Tuesday, Wednesday)</p>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
//                   Cancel
//                 </button>
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer">
//                   Save Changes
//                 </button>

//               </div>
//             </section>

//             {/* Certificate & Documents */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Certificate & Documents</h2>

//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-start gap-2">
//                 <span className="text-blue-600 font-semibold text-sm">Verified</span>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-3 mb-4">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm font-medium text-gray-900">Verification Status</p>
//                   <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                 </div>
//                 <p className="text-xs text-gray-600 mt-1">
//                   Your Shelter certificate has been successfully verified and approved by Rescue Transit. All documentation is current and up to date.
//                 </p>
//               </div>

//               <div className="space-y-3 mb-4">
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
//                       <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-gray-900">Driver’s License</span>
//                   </div>
//                   <div className="flex items-center gap-2 sm:ml-auto">
//                     <button
//                       onClick={() => handleViewDocument('Medical License', 'ID Verification')}
//                       className="text-blue-600 text-sm hover:underline cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleDeleteDocument('Medical License')}
//                       className="text-red-600 text-sm hover:underline cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
//                       <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-gray-900">ID Verification</span>
//                   </div>
//                   <div className="flex items-center gap-2 sm:ml-auto">
//                     <button
//                       onClick={() => handleViewDocument('Medical License', 'Shelter License')}
//                       className="text-blue-600 text-sm hover:underline cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleDeleteDocument('Shelter Certification')}
//                       className="text-red-600 text-sm hover:underline cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 {/* kguhj */}
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
//                       <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                     </div>
//                     <span className="text-sm font-medium text-gray-900">Board Certification</span>
//                   </div>
//                   <div className="flex items-center gap-2 sm:ml-auto">
//                     <button
//                       onClick={() => handleViewDocument('Medical License', 'ID Verification')}
//                       className="text-blue-600 text-sm hover:underline cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleDeleteDocument('Medical License')}
//                       className="text-red-600 text-sm hover:underline cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//               </div>

//               <button
//                 onClick={() => setShowUploadCertDialog(true)}
//                 className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
//               >
//                 <Upload className="w-4 h-4" />
//                 <span>Upload New Certificate</span>
//               </button>
//               <p className="text-xs text-gray-500 mt-2 text-center">Supported formats: PDF, JPG, PNG (Max 5MB)</p>
//             </section>

//             {/* Team Management */}
//             {/* <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
//                 <div>
//                   <h2 className="text-lg font-semibold text-gray-900">Team Management</h2>
//                   <p className="text-xs text-gray-500 mt-1">Manage team members who can access this panel</p>
//                 </div>
//                 <button
//                   onClick={() => setShowAddMemberDialog(true)}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer w-full sm:w-auto"
//                 >
//                   + Add Member
//                 </button>
//               </div>

//               <div className="space-y-3">
//                 {teamMembers.map((member) => (
//                   <div key={member.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border border-gray-200 rounded-lg gap-3">
//                     <div>
//                       <p className="text-sm font-semibold text-gray-900">{member.name}</p>
//                       <p className="text-xs text-gray-500">{member.email}</p>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium">
//                         {member.role}
//                       </span>
//                       <button className="p-1.5 hover:bg-red-50 rounded-md text-red-600 transition-colors cursor-pointer">
//                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section> */}

//             {/* Notification Preference */}
//             <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
//               <h2 className="text-lg font-semibold mb-6 text-gray-900">Notification Preference</h2>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Email Notifications</p>
//                     <p className="text-xs text-gray-500">Receive notifications via email</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle('email')}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${notifications.email ? 'bg-blue-600' : 'bg-gray-300'
//                       }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.email ? 'translate-x-6' : 'translate-x-1'
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">SMS Notifications</p>
//                     <p className="text-xs text-gray-500">Receive notifications via SMS</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle('sms')}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${notifications.sms ? 'bg-blue-600' : 'bg-gray-300'
//                       }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.sms ? 'translate-x-6' : 'translate-x-1'
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Certification Alerts</p>
//                     <p className="text-xs text-gray-500">Get notified about new certification requests</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle('certification')}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${notifications.certification ? 'bg-blue-600' : 'bg-gray-300'
//                       }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.certification ? 'translate-x-6' : 'translate-x-1'
//                         }`}
//                     />
//                   </button>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-900">Appointment Reminders</p>
//                     <p className="text-xs text-gray-500">Get reminded about upcoming appointments</p>
//                   </div>
//                   <button
//                     onClick={() => handleNotificationToggle('appointments')}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${notifications.appointments ? 'bg-blue-600' : 'bg-gray-300'
//                       }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications.appointments ? 'translate-x-6' : 'translate-x-1'
//                         }`}
//                     />
//                   </button>
//                 </div>
//               </div>

//               <div className="flex flex-col sm:flex-row justify-start gap-3">
//                 <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
//                   Cancel
//                 </button>
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer">
//                   Save Changes
//                 </button>

//               </div>
//             </section>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };


// export default VetSettingPage;