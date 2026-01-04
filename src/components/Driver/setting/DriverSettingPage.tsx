import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useDriverSettings } from "@/redux/features/driver/useDriverSettings";

// Components
import ProfileInformation from "./ProfileInformation";
import OperatingSchedule from "./OperatingSchedule";
import DocumentsManagement from "./DocumentsManagement";
import NotificationPreferences from "./NotificationPreferences";

// Dialogs
import SuccessDialog from "./dialogs/DriverSuccessDialog";
import UploadCertificateDialog from "./dialogs/DriverUploadCertificateDialog";
import UploadSuccessDialog from "./dialogs/DriverUploadSuccessDialog";
import ViewDocumentDialog from "./dialogs/DriverViewDocumentDialog";
import DeleteDocumentDialog from "./dialogs/DriverDeleteDocumentDialog";

const DriverSettingPage: React.FC = () => {
  const {
    profile,
    schedule,
    documents,
    notifications,
    isLoading,
    handleUpdateSchedule,
    handleUpdateNotifications,
    formatTimeForDisplay,
    getDocumentStatus,
  } = useDriverSettings();

  // Team Management Dialogs
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  // Certificate Dialogs
  const [showUploadCertDialog, setShowUploadCertDialog] = useState(false);
  const [showUploadSuccessDialog, setShowUploadSuccessDialog] = useState(false);
  const [showViewDocDialog, setShowViewDocDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState({
    name: "",
    type: "",
    uploadDate: "",
    status: "",
    url: "",
  });

  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    address: "",
    description: "",
    vehicleType: "",
    vehicleCapacity: "",
    yearsOfExperience: "",
    previousExperience: "",
    startTime: "09:00 AM",
    endTime: "05:00 PM",
    workingDays: "Monday, Tuesday, Wednesday, Friday",
    profileImageFile: null,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    sms: false,
    trip: true,
    payment: false,
    certificateNotifications: true,
    appointmentNotifications: true,
  });

  // Separate saving states for each section
  const [isSavingSchedule, setIsSavingSchedule] = useState(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);

  // Initialize profile data from API
  useEffect(() => {
    if (profile) {
      setFormData((prev) => ({
        ...prev,
        fullName: profile.name || "",
        email: profile.email || "",
        phone: profile.roleData?.phone || "",
        state: profile.roleData?.state || "",
        address: profile.roleData?.address || "",
        vehicleType: profile.roleData?.vehicleType || "",
        vehicleCapacity: profile.roleData?.vehicleCapacity?.toString() || "",
        yearsOfExperience:
          profile.roleData?.yearsOfExperience?.toString() || "",
        previousExperience: profile.roleData?.previousExperience || "",
      }));
    }
  }, [profile]);

  // Initialize schedule data from API
  useEffect(() => {
    if (schedule) {
      setFormData((prev) => ({
        ...prev,
        startTime: formatTimeForDisplay(schedule.startTime),
        endTime: formatTimeForDisplay(schedule.endTime),
        workingDays: schedule.workingDays || "",
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schedule]);

  // Initialize notification settings from API
  useEffect(() => {
    if (notifications) {
      setNotificationSettings((prev) => ({
        ...prev,
        email: notifications.emailNotifications ?? true,
        sms: notifications.smsNotifications ?? false,
        trip: notifications.tripNotifications ?? true,
        payment: notifications.paymentNotifications ?? false,
      }));
    }
  }, [notifications]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNotificationToggle = (
    type: "email" | "sms" | "trip" | "payment"
  ) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleViewDocument = (
    docName: string,
    docType: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    document: any
  ) => {
    if (document) {
      setSelectedDocument({
        name: docName,
        type: docType,
        uploadDate: new Date(document.uploadedAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        status: getDocumentStatus(document).text,
        url: document.url,
      });
      setShowViewDocDialog(true);
    }
  };

  const confirmDelete = () => {
    // Handle delete logic here (API call to delete document)
    setShowDeleteDialog(false);
  };
  const handleSaveSchedule = async () => {
    setIsSavingSchedule(true);
    try {
      const result = await handleUpdateSchedule({
        startTime: formData.startTime,
        endTime: formData.endTime,
        workingDays: formData.workingDays,
      });

      if (result.success) {
        console.log("Schedule updated successfully");
      }
    } catch (error) {
      console.error("Failed to update schedule:", error);
    } finally {
      setIsSavingSchedule(false);
    }
  };

  const handleSaveNotifications = async () => {
    setIsSavingNotifications(true);
    try {
      const result = await handleUpdateNotifications({
        emailNotifications: notificationSettings.email,
        smsNotifications: notificationSettings.sms,
        tripNotifications: notificationSettings.trip,
        paymentNotifications: notificationSettings.payment,
        certificateNotifications: notificationSettings.certificateNotifications,
        appointmentNotifications: notificationSettings.appointmentNotifications,
      });

      if (result.success) {
        console.log("Notifications updated successfully");
      }
    } catch (error) {
      console.error("Failed to update notifications:", error);
    } finally {
      setIsSavingNotifications(false);
    }
  };

  const handleCancelSchedule = () => {
    // Reset schedule to original values
    if (schedule) {
      setFormData((prev) => ({
        ...prev,
        startTime: formatTimeForDisplay(schedule.startTime),
        endTime: formatTimeForDisplay(schedule.endTime),
        workingDays: schedule.workingDays || "",
      }));
    }
  };

  const handleCancelNotifications = () => {
    // Reset notifications to original values
    if (notifications) {
      setNotificationSettings((prev) => ({
        ...prev,
        email: notifications.emailNotifications ?? true,
        sms: notifications.smsNotifications ?? false,
        trip: notifications.tripNotifications ?? true,
        payment: notifications.paymentNotifications ?? false,
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <>
      {/* All Dialogs */}
      <SuccessDialog
        isOpen={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
      />
      <UploadCertificateDialog
        isOpen={showUploadCertDialog}
        onClose={() => setShowUploadCertDialog(false)}
      />
      <UploadSuccessDialog
        isOpen={showUploadSuccessDialog}
        onClose={() => setShowUploadSuccessDialog(false)}
      />
      <ViewDocumentDialog
        isOpen={showViewDocDialog}
        onClose={() => setShowViewDocDialog(false)}
        documentName={selectedDocument.name}
        documentType={selectedDocument.type}
        uploadDate={selectedDocument.uploadDate}
        verificationStatus={selectedDocument.status}
        documentUrl={selectedDocument.url}
      />
      <DeleteDocumentDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        documentName={selectedDocument.name}
      />

      <div className="min-h-screen">
        <div className="w-full">
          <div className="max-w-full">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Driver Settings
              </h1>
              <p className="text-sm text-gray-500">
                Manage your account settings and preferences.
              </p>
            </div>

            {/* Profile Information */}
            <ProfileInformation />

            {/* Operating Schedule */}
            <OperatingSchedule
              formData={formData}
              isSaving={isSavingSchedule}
              onInputChange={handleInputChange}
              onSave={handleSaveSchedule}
              onCancel={handleCancelSchedule}
            />

            {/* Documents Management */}
            <DocumentsManagement
              documents={documents}
              getDocumentStatus={getDocumentStatus}
              onUploadClick={() => setShowUploadCertDialog(true)}
              onViewDocument={handleViewDocument}
            />

            {/* Notification Preferences */}
            <NotificationPreferences
              notificationSettings={notificationSettings}
              isSaving={isSavingNotifications}
              onToggle={handleNotificationToggle}
              onSave={handleSaveNotifications}
              onCancel={handleCancelNotifications}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DriverSettingPage;
