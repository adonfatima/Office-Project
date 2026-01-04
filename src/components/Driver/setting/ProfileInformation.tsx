/* eslint-disable @typescript-eslint/no-explicit-any */
import { Upload } from "lucide-react";
import {
  useGetDriverProfileQuery,
  useUpdateDriverProfileMutation,
} from "@/redux/features/driver/driverSettingsApi";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { ProfileInformationSkeleton } from "./ProfileSkeleton";

const ProfileInformation = () => {
  const { data: profileData, isLoading: isLoadingProfile } =
    useGetDriverProfileQuery();
  const [updateProfile] = useUpdateDriverProfileMutation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    state: "",
    address: "",
    vehicleType: "",
    vehicleCapacity: "",
    yearsOfExperience: "",
    previousExperience: "",
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const profile = profileData?.data;

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        phone: profile.roleData?.phone || "",
        state: profile.roleData?.state || "",
        address: profile.roleData?.address || "",
        vehicleType: profile.roleData?.vehicleType || "",
        vehicleCapacity: profile.roleData?.vehicleCapacity?.toString() || "",
        yearsOfExperience:
          profile.roleData?.yearsOfExperience?.toString() || "",
        previousExperience: profile.roleData?.previousExperience || "",
      });
      if (profile.profilePictureUrl) {
        setPreviewImage(profile.profilePictureUrl);
      }
    }
  }, [profile]);

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSave = async () => {
    setIsSaving(true);
    try {
      const saveData = {
        name: formData.name,
        phone: formData.phone,
        state: formData.state,
        address: formData.address,
        vehicleType: formData.vehicleType,
        vehicleCapacity: formData.vehicleCapacity
          ? parseInt(formData.vehicleCapacity)
          : undefined,
        yearsOfExperience: formData.yearsOfExperience
          ? parseInt(formData.yearsOfExperience)
          : undefined,
        previousExperience: formData.previousExperience,
      };

      // Create FormData for file upload
      const formDataToSend = new FormData();
      Object.entries(saveData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formDataToSend.append(key, value.toString());
        }
      });

      // Add image file if selected
      if (selectedFile) {
        formDataToSend.append("image", selectedFile);
      }
      const result = await updateProfile(formDataToSend).unwrap();
      console.log("Saving data:", saveData);
      if (!result.success) {
        throw new Error(result.message);
      }
      if (selectedFile) {
        console.log("Uploading image:", selectedFile.name);
      }

      // Handle success
      toast.success("Profile updated successfully!");
      setSelectedFile(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const onCancel = () => {
    // Reset form to original profile data
    if (profile) {
      setFormData({
        name: profile.name || "",
        phone: profile.roleData?.phone || "",
        state: profile.roleData?.state || "",
        address: profile.roleData?.address || "",
        vehicleType: profile.roleData?.vehicleType || "",
        vehicleCapacity: profile.roleData?.vehicleCapacity?.toString() || "",
        yearsOfExperience:
          profile.roleData?.yearsOfExperience?.toString() || "",
        previousExperience: profile.roleData?.previousExperience || "",
      });

      // Reset image preview
      if (profile.profilePictureUrl) {
        setPreviewImage(profile.profilePictureUrl);
      } else {
        setPreviewImage(null);
      }
      setSelectedFile(null);
    }
  };

  if (isLoadingProfile) {
    return <ProfileInformationSkeleton />;
  }

  return (
    <section className="bg-white rounded-lg border border-[#CED4DA] p-4 sm:p-6 mb-6">
      <h2 className="text-lg font-semibold mb-6 text-gray-900">
        Profile Information
      </h2>

      {/* Profile Image Upload Section */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Profile Image
        </label>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-sm overflow-hidden flex-shrink-0">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Profile Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <span className="text-3xl">🚗</span>
              </div>
            )}
          </div>

          <div className="flex-1">
            <label className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              <span>{selectedFile ? "Change Image" : "Upload Image"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="mt-2 text-sm text-gray-600">
                <p>Selected: {selectedFile.name}</p>
                <p className="text-xs">
                  Size: {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-2">
              Upload a profile picture (JPG, PNG, or GIF format)
            </p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            placeholder="Enter your full name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={onInputChange}
            placeholder="Enter phone number"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={onInputChange}
            placeholder="Enter your state"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vehicle Type
          </label>
          <input
            type="text"
            name="vehicleType"
            value={formData.vehicleType}
            onChange={onInputChange}
            placeholder="e.g., Truck, Van, Car"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address
        </label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={onInputChange}
          placeholder="Enter your address"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vehicle Capacity (tons)
          </label>
          <input
            type="number"
            name="vehicleCapacity"
            value={formData.vehicleCapacity}
            onChange={onInputChange}
            placeholder="e.g., 5"
            min="0"
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience
          </label>
          <input
            type="number"
            name="yearsOfExperience"
            value={formData.yearsOfExperience}
            onChange={onInputChange}
            placeholder="e.g., 3"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Previous Experience
        </label>
        <textarea
          name="previousExperience"
          value={formData.previousExperience}
          onChange={onInputChange}
          placeholder="Describe your previous driving experience..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Optional: Share your previous work experience in the transportation
          industry
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          disabled={isSaving}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSave}
          className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </section>
  );
};

export default ProfileInformation;
