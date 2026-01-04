import React from "react";
import { AlertCircle } from "lucide-react";

interface SuspendProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  shelterName?: string;
}

const Suspend: React.FC<SuspendProps> = ({
  isOpen,
  onClose,
  onConfirm,
  shelterName = "Shelter",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-md shadow-2xl">
        {/* Content */}
        <div className="p-6">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Suspend Shelter Profile
          </h2>

          {/* Message */}
          <p className="text-sm text-gray-600 text-center mb-6">
            Are you sure you want to suspend{" "}
            <span className="font-semibold text-gray-900">{shelterName}</span>?
            This action can be undone later.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium text-sm cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suspend;
