/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Upload, X } from "lucide-react";
import { useCreateHealthReportMutation } from "@/redux/features/health/healthApi";
import { toast } from "sonner";

const HealthReportManagement: React.FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [species, setSpecies] = useState(""); // Added species field
  const [gender, setGender] = useState("");
  const [reportType, setReportType] = useState("");
  const [note, setNote] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const [createHealthReport, { isLoading: isCreating }] =
    useCreateHealthReportMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    // Check all required fields including new animal fields
    if (
      !selectedFile ||
      !reportType ||
      !note ||
      !name ||
      !breed ||
      !species ||
      !gender
    ) {
      toast.error(
        "Please fill all required fields: Name, Breed, Species, Gender, Report Type, and Note"
      );
      return;
    }

    try {
      const formData = new FormData();

      // Required fields for new animal
      formData.append("name", name);
      formData.append("breed", breed);
      formData.append("species", species);
      formData.append("gender", gender);

      // Required fields for report
      formData.append("report", selectedFile);
      formData.append("reportType", reportType);
      formData.append("note", note);

      const response = await createHealthReport(formData).unwrap();

      console.log("Upload successful:", response);
      toast.success("Health report uploaded successfully!");

      handleClose();
    } catch (error: any) {
      console.error("Upload failed:", error);
      toast.error(error?.data?.message || "Failed to upload health report");
    }
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    setSelectedFile(null);
    setName("");
    setBreed("");
    setSpecies(""); // Reset species
    setGender("");
    setReportType("");
    setNote("");
  };

  // Updated upload disabled condition
  const isUploadDisabled =
    !selectedFile ||
    !reportType ||
    !note ||
    !name ||
    !breed ||
    !species ||
    !gender ||
    isCreating;

  return (
    <div className="w-full ">
      {/* Header Section */}
      <div className="w-full mx-auto mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
              Health Report Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              View and manage health documentation
            </p>
          </div>
          <button
            onClick={() => setIsDialogOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200 w-full sm:w-auto justify-center"
          >
            <Upload size={18} />
            <span>Upload Report</span>
          </button>
        </div>
      </div>

      {/* Dialog/Modal */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-[#2D3C5266] bg-opacity-40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-auto max-h-[90vh] overflow-y-auto">
            {/* Dialog Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b sticky top-0 bg-white">
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                  Upload Health Report
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Submit and manage animal health certifications for transport
                  readiness
                </p>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors ml-4"
                disabled={isCreating}
              >
                <X size={24} />
              </button>
            </div>

            {/* Dialog Content */}
            <div className="p-4 md:p-6 space-y-6">
              {/* Animal Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Animal Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Buddy"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Breed *
                  </label>
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    placeholder="Labrador"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Species and Gender Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Species *
                  </label>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    required
                  >
                    <option value="">Select Species...</option>
                    <option value="DOG">Dog</option>
                    <option value="CAT">Cat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    required
                  >
                    <option value="">Select Gender...</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>
              </div>

              {/* Report Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Report Type *
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select Report Type...</option>
                  <option value="vaccination">Vaccination Record</option>
                  <option value="health-certificate">Health Certificate</option>
                  <option value="medical-report">Medical Report</option>
                  <option value="lab-results">Lab Results</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Upload Report */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Report *
                </label>
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    required
                  />
                  {!selectedFile ? (
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                          <Upload className="w-6 h-6 text-blue-600" />
                        </div>
                        <p className="text-sm text-blue-600 font-medium mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF, DOC or Image (Max 10 MB)
                        </p>
                      </div>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-md p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                          <Upload className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-gray-900">
                            {selectedFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(selectedFile.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedFile(null);
                        }}
                        className="text-gray-400 hover:text-gray-600"
                        disabled={isCreating}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes *
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add any additional notes..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  required
                />
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="flex flex-col-reverse sm:flex-row gap-3 p-4 md:p-6 border-t bg-gray-50 sticky bottom-0">
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50"
                disabled={isCreating}
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={isUploadDisabled}
                className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isCreating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Uploading...
                  </>
                ) : (
                  "Upload Report"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthReportManagement;
