import React, { useState, useEffect } from "react";
import { Upload, Trash2, Edit } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  useGetProfileQuery,
  useGetAdminsQuery,
  useInviteAdminMutation,
  useUpdateAdminRoleMutation,
  useDeleteAdminMutation,
  useUpdateProfileMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
} from "@/redux/features/superAdminSettings/superAdminSettingsApi";
import {
  updateFormData,
  setNotificationSettings,
  resetFormData,
} from "@/redux/features/superAdminSettings/superAdminSettingsSlice";
import AddMemberDialog from "./AddMemberDialog";
import SuccessDialog from "./SuccessDialog";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";
import EditRoleDialog from "./EditRoleDialog";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { NotificationSettings } from "@/redux/types/superAdminSettings";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
}

type SuperAdminNotificationKey =
  | "emailNotifications"
  | "smsNotifications"
  | "tripNotifications"
  | "paymentNotifications";

const DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS: Record<
  SuperAdminNotificationKey,
  boolean
> = {
  emailNotifications: true,
  smsNotifications: false,
  tripNotifications: true,
  paymentNotifications: false,
};

const SuperSettings: React.FC = () => {
  const dispatch = useDispatch();
  const { formData } = useAppSelector((state) => state.superAdminSettings);

  // API Hooks
  const {
    data: profileData,
    isLoading: isLoadingProfile,
    refetch: refetchProfile,
  } = useGetProfileQuery();
  const { data: notificationData, isLoading: isLoadingNotifications } =
    useGetNotificationSettingsQuery();
  const { data: adminsData, refetch: refetchAdmins } = useGetAdminsQuery();

  const [inviteAdmin, { isLoading: isInviting }] = useInviteAdminMutation();
  const [updateAdminRole, { isLoading: isUpdatingRole }] =
    useUpdateAdminRoleMutation();
  const [deleteAdmin, { isLoading: isDeleting }] = useDeleteAdminMutation();
  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateProfileMutation();
  const [updateNotificationSettings, { isLoading: isUpdatingNotifications }] =
    useUpdateNotificationSettingsMutation();

  // Local state for notifications
  const [notificationSettings, setLocalNotificationSettings] = useState<
    Record<SuperAdminNotificationKey, boolean>
  >(DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS);

  // Dialogs
  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showEditRoleDialog, setShowEditRoleDialog] = useState<string | null>(
    null
  );
  const [showDeleteDialog, setShowDeleteDialog] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Initialize form data from profile
  useEffect(() => {
    if (profileData?.data) {
      dispatch(
        updateFormData({
          name: profileData.data.name,
          email: profileData.data.email,
        })
      );
    }
  }, [profileData, dispatch]);

  // Initialize notification settings
  useEffect(() => {
    if (notificationData?.data) {
      const data = notificationData.data as NotificationSettings;

      setLocalNotificationSettings({
        ...DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS,
        emailNotifications: data.emailNotifications,
        smsNotifications: data.smsNotifications,
        tripNotifications:
          data.tripNotifications ??
          DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS.tripNotifications,
        paymentNotifications:
          data.paymentNotifications ??
          DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS.paymentNotifications,
      });
      dispatch(setNotificationSettings(notificationData.data));
    }
  }, [notificationData, dispatch]);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    dispatch(updateFormData({ [name]: value }));
  };

  // Handle notification toggle
  const handleNotificationToggle = (key: SuperAdminNotificationKey) => {
    const updatedSettings = {
      ...notificationSettings,
      [key]: !notificationSettings[key],
    };
    setLocalNotificationSettings(updatedSettings);
  };

  // Handle image upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  // Handle save profile changes
  const handleSaveProfile = async () => {
    try {
      const formDataToSend = new FormData();
      let hasChanges = false;

      if (formData.name !== profileData?.data?.name) {
        formDataToSend.append("name", formData.name);
        hasChanges = true;
      }

      if (selectedImage) {
        formDataToSend.append("image", selectedImage);
        hasChanges = true;
      }

      if (!hasChanges) {
        console.log("No changes to save");
        return;
      }

      await updateProfile(formDataToSend).unwrap();
      refetchProfile();
    } catch (error) {
      console.error("Failed to save profile:", error);
    }
  };

  // Handle save notification settings
  const handleSaveNotificationSettings = async () => {
    try {
      await updateNotificationSettings(notificationSettings).unwrap();
    } catch (error) {
      console.error("Failed to save notification settings:", error);
    }
  };

  // Handle adding new member
  const handleAddMember = async (memberData: {
    name: string;
    email: string;
    role: string;
  }) => {
    try {
      await inviteAdmin({
        name: memberData.name,
        email: memberData.email,
        role: memberData.role as "ADMIN" | "SUPER_ADMIN",
      }).unwrap();

      setShowAddMemberDialog(false);
      setShowSuccessDialog(true);
      refetchAdmins();
    } catch (error) {
      console.error("Failed to invite admin:", error);
    }
  };

  // Handle role update
  const handleUpdateRole = async (adminId: string, newRole: string) => {
    try {
      await updateAdminRole({
        id: adminId,
        role: newRole,
      }).unwrap();

      setShowEditRoleDialog(null);
      refetchAdmins();
    } catch (error) {
      console.error("Failed to update role:", error);
    }
  };

  // Handle delete admin
  const handleDeleteAdmin = async (adminId: string) => {
    try {
      await deleteAdmin(adminId).unwrap();
      setShowDeleteDialog(null);
      refetchAdmins();
    } catch (error) {
      console.error("Failed to delete admin:", error);
    }
  };

  // Reset form to original values
  const handleCancel = () => {
    dispatch(resetFormData());
    setSelectedImage(null);
    setImagePreview(null);
  };

  // Reset notifications to default
  const handleResetNotifications = () => {
    setLocalNotificationSettings(DEFAULT_SUPER_ADMIN_NOTIFICATION_SETTINGS);
  };

  if (isLoadingProfile || isLoadingNotifications) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  const teamMembers: TeamMember[] =
    adminsData?.data?.map((admin) => ({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role.replace("_", " "),
    })) || [];

  return (
    <>
      {/* Dialogs */}
      <AddMemberDialog
        isOpen={showAddMemberDialog}
        onClose={() => setShowAddMemberDialog(false)}
        onSuccess={handleAddMember}
        isLoading={isInviting}
      />
      <SuccessDialog
        isOpen={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        // message="Admin invited successfully!"
      />
      {showEditRoleDialog && (
        <EditRoleDialog
          isOpen={!!showEditRoleDialog}
          onClose={() => setShowEditRoleDialog(null)}
          onSubmit={(role) => handleUpdateRole(showEditRoleDialog!, role)}
          isLoading={isUpdatingRole}
          currentRole={
            adminsData?.data?.find((admin) => admin.id === showEditRoleDialog)
              ?.role || ""
          }
        />
      )}
      {showDeleteDialog && (
        <DeleteConfirmationDialog
          isOpen={!!showDeleteDialog}
          onClose={() => setShowDeleteDialog(null)}
          onConfirm={() => handleDeleteAdmin(showDeleteDialog!)}
          isLoading={isDeleting}
          animalName={
            adminsData?.data?.find((admin) => admin.id === showDeleteDialog)
              ?.name || ""
          }
        />
      )}

      <div className="min-h-screen">
        <div className="w-full">
          <div className="max-w-full">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                System Settings
              </h1>
              <p className="text-sm text-gray-500">
                Configure system-wide settings and preferences.
              </p>
            </div>

            {/* Profile Information */}
            <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 text-gray-900">
                Profile Information
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Picture
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg shadow-sm overflow-hidden shrink-0 flex items-center justify-center">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : profileData?.data?.profilePictureUrl ? (
                      <img
                        src={profileData.data.profilePictureUrl}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-2xl">
                        {formData.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <label className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
                    <Upload className="w-4 h-4" />
                    <span>Upload New Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  {selectedImage && (
                    <button
                      onClick={() => {
                        setSelectedImage(null);
                        setImagePreview(null);
                      }}
                      className="px-3 py-2 text-sm text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                    disabled
                  />
                </div>
              </div>

              {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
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
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Short Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-sm"
                />
              </div> */}

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  disabled={isUpdatingProfile}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isUpdatingProfile}
                >
                  {isUpdatingProfile ? "Saving..." : "Save Changes"}
                </button>
              </div>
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
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {member.role}
                      </span>
                      <button
                        onClick={() => setShowEditRoleDialog(member.id)}
                        className="p-1.5 hover:bg-blue-50 rounded-md text-blue-600 transition-colors"
                        title="Edit Role"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShowDeleteDialog(member.id)}
                        className="p-1.5 hover:bg-red-50 rounded-md text-red-600 transition-colors"
                        title="Delete Admin"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
                {(
                  [
                    "emailNotifications",
                    "smsNotifications",
                    "tripNotifications",
                    "paymentNotifications",
                  ] as const
                ).map((key) => {
                  const value = notificationSettings[key];

                  return (
                    <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 capitalize">
                        {key
                          .replace(/([A-Z])/g, " $1")
                          .replace("Notifications", "")}
                      </p>
                      <p className="text-xs text-gray-500">
                        {key === "emailNotifications" && "Receive notifications via email"}
                        {key === "smsNotifications" && "Receive notifications via SMS"}
                        {key === "tripNotifications" && "Get updates about trips"}
                        {key === "paymentNotifications" && "Get notifications about payments"}
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationToggle(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        value ? "bg-blue-600" : "bg-gray-300"
                      }`}
                      disabled={isUpdatingNotifications}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          value ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row justify-start gap-3">
                <button
                  onClick={handleResetNotifications}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  disabled={isUpdatingNotifications}
                >
                  Reset to Default
                </button>
                <button
                  onClick={handleSaveNotificationSettings}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isUpdatingNotifications}
                >
                  {isUpdatingNotifications ? "Saving..." : "Save Preferences"}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuperSettings;











