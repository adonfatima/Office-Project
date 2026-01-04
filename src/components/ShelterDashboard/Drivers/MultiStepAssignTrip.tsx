// MultiStepAssignTrip.tsx - Proper 3-Step Design
import React, { useState } from "react";
import { Check } from "lucide-react";

export type CompleteFormData = {
  // Step 1
  passengerName: string;
  passengerPhone: string;
  // Step 2
  pickupLocation: string;
  dropoffLocation: string;
  pickupTime: string;
  // Step 3
  notes: string;
};

export type MultiStepAssignTripProps = {
  isOpen: boolean;
  driverName: string;
  onClose: () => void;
  onComplete: (data: CompleteFormData) => void;
};

const MultiStepAssignTrip: React.FC<MultiStepAssignTripProps> = ({
  isOpen,
  driverName,
  onClose,
  onComplete,
}) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CompleteFormData>({
    passengerName: "",
    passengerPhone: "",
    pickupLocation: "",
    dropoffLocation: "",
    pickupTime: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.passengerName.trim()) {
        newErrors.passengerName = "Name is required";
      }
      if (!formData.passengerPhone.trim()) {
        newErrors.passengerPhone = "Phone is required";
      }
    } else if (currentStep === 2) {
      if (!formData.pickupLocation.trim()) {
        newErrors.pickupLocation = "Pickup location is required";
      }
      if (!formData.dropoffLocation.trim()) {
        newErrors.dropoffLocation = "Dropoff location is required";
      }
      if (!formData.pickupTime) {
        newErrors.pickupTime = "Time is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 3) {
        setStep(step + 1);
      } else {
        onComplete(formData);
        setTimeout(() => {
          setStep(1);
          setFormData({
            passengerName: "",
            passengerPhone: "",
            pickupLocation: "",
            dropoffLocation: "",
            pickupTime: "",
            notes: "",
          });
          onClose();
        }, 1500);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/15 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal - Compact Size */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-sm">
          {/* ====== STEP 1: Basic Info ====== */}
          {step === 1 && (
            <div className="p-6">
              {/* Header */}
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Assign Trip
              </h2>
              <p className="text-sm text-gray-600 mb-6">Basic Information</p>

              {/* Form */}
              <div className="space-y-4 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Passenger Name
                  </label>
                  <input
                    type="text"
                    name="passengerName"
                    value={formData.passengerName}
                    onChange={handleInputChange}
                    placeholder="Enter name"
                    className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
                      errors.passengerName
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                  />
                  {errors.passengerName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.passengerName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="passengerPhone"
                    value={formData.passengerPhone}
                    onChange={handleInputChange}
                    placeholder="Enter phone"
                    className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
                      errors.passengerPhone
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                  />
                  {errors.passengerPhone && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.passengerPhone}
                    </p>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 px-4 py-2 bg-blue-600 rounded text-sm font-medium text-white hover:bg-blue-700"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* ====== STEP 2: Location ====== */}
          {step === 2 && (
            <div className="p-6">
              {/* Header */}
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Assign Trip
              </h2>
              <p className="text-sm text-gray-600 mb-6">Trip Details</p>

              {/* Form */}
              <div className="space-y-4 mb-6">
                {/* Pickup */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleInputChange}
                    placeholder="Enter pickup location"
                    className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
                      errors.pickupLocation
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                  />
                  {errors.pickupLocation && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.pickupLocation}
                    </p>
                  )}
                </div>

                {/* Dropoff */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Dropoff Location
                  </label>
                  <input
                    type="text"
                    name="dropoffLocation"
                    value={formData.dropoffLocation}
                    onChange={handleInputChange}
                    placeholder="Enter dropoff location"
                    className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
                      errors.dropoffLocation
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                  />
                  {errors.dropoffLocation && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.dropoffLocation}
                    </p>
                  )}
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Pickup Time
                  </label>
                  <input
                    type="datetime-local"
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
                      errors.pickupTime
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                  />
                  {errors.pickupTime && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.pickupTime}
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any special requests..."
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleBack}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 px-4 py-2 bg-blue-600 rounded text-sm font-medium text-white hover:bg-blue-700"
                >
                  Review
                </button>
              </div>
            </div>
          )}

          {/* ====== STEP 3: Summary & Success ====== */}
          {step === 3 && (
            <div className="p-6">
              {/* Success Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
              </div>

              {/* Success Message */}
              <h2 className="text-lg font-bold text-center text-gray-900 mb-2">
                Trip Assigned Successfully!
              </h2>
              <p className="text-sm text-center text-gray-600 mb-6">
                Trip has been assigned to{" "}
                <span className="font-semibold">{driverName}</span>
              </p>

              {/* Summary */}
              <div className="bg-gray-50 rounded p-4 mb-6 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Passenger:</span>
                  <span className="font-medium text-gray-900">
                    {formData.passengerName}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium text-gray-900">
                    {formData.passengerPhone}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between text-xs">
                  <span className="text-gray-600">From:</span>
                  <span className="font-medium text-gray-900">
                    {formData.pickupLocation}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium text-gray-900">
                    {formData.dropoffLocation}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(formData.pickupTime).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-full px-4 py-2 bg-blue-600 rounded text-sm font-medium text-white hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MultiStepAssignTrip;
