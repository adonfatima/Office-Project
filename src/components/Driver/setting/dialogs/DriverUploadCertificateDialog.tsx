import React, { useState } from "react";
import { X, Upload, Loader2 } from "lucide-react";
import { useUploadDriverDocumentMutation } from "@/redux/features/driver/driverSettingsApi";

interface UploadCertificateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const documentTypes = [
  { value: "DRIVER_LICENSE", label: "Driver License" },
  { value: "VEHICLE_REGISTRATION", label: "Vehicle Registration" },
  { value: "TRANSPORT_CERTIFICATE", label: "Transport Certificate" },
];

const DriverUploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingType, setUploadingType] = useState("");
  const [uploadDocument, { isLoading }] = useUploadDriverDocumentMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);

    const name = file.name.toLowerCase();
    if (name.includes("license")) setUploadingType("DRIVER_LICENSE");
    else if (name.includes("registration"))
      setUploadingType("VEHICLE_REGISTRATION");
    else if (name.includes("certificate"))
      setUploadingType("TRANSPORT_CERTIFICATE");
  };

  const handleUpload = async () => {
    if (!selectedFile || !uploadingType) return;
    try {
      const result = await uploadDocument({
        type: uploadingType as "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
        document: selectedFile,
      }).unwrap();
      if (result.success) {
        onSuccess?.();
        setSelectedFile(null);
        setUploadingType("");
        onClose();
      }
    } catch (error) {
      console.error("Upload failed", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg"
          disabled={isLoading}
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <h2 className="text-xl font-bold text-gray-900 mb-1">
          Upload Document
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Upload required driver documents
        </p>

        <div className="space-y-4">
          {/* Document Type */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Document Type <span className="text-red-500">*</span>
            </label>
            <select
              value={uploadingType}
              onChange={(e) => setUploadingType(e.target.value)}
              className="w-full px-3 py-2.5 border rounded-lg"
              disabled={isLoading}
            >
              <option value="">Select Document Type</option>
              {documentTypes.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Upload Document <span className="text-red-500">*</span>
            </label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center ${
                selectedFile ? "border-blue-500" : "border-gray-300"
              }`}
            >
              <input
                type="file"
                id="fileUpload"
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png"
                disabled={isLoading}
              />
              <label htmlFor="fileUpload" className="cursor-pointer">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {isLoading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <Upload className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <p className="text-sm font-medium">
                    {selectedFile
                      ? selectedFile.name
                      : "Click to upload document"}
                  </p>
                  {selectedFile && (
                    <p className="text-xs text-gray-500">
                      Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  )}
                  <p className="text-xs text-gray-500">
                    Supported formats: PDF, JPG, PNG (Max 5MB)
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 border rounded-lg py-2.5"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              className="flex-1 bg-blue-600 text-white rounded-lg py-2.5 flex justify-center items-center gap-2"
              disabled={!selectedFile || !uploadingType || isLoading}
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverUploadCertificateDialog;
