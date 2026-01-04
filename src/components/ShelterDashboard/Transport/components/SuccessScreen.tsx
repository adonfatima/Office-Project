import React from "react";
import { CheckCircle, ArrowLeft, Plus } from "lucide-react";
import type { Animal } from "@/redux/types/selActiveTableTypes";

interface Props {
  createdTransportId: string;
  selectedAnimal: Animal | null;
  onReset?: () => void;
  onGoBack?: () => void;
}

const SuccessScreen: React.FC<Props> = ({
  createdTransportId,
  selectedAnimal,
  onReset,
  onGoBack,
}) => {
  // Short ID for display
  const shortId =
    createdTransportId.length > 8
      ? `...${createdTransportId.slice(-6)}`
      : createdTransportId;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Success Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* Success Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Transport Request Created
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Your request has been submitted successfully
          </p>

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Transport ID</p>
                <p className="font-medium text-gray-900">{shortId}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-gray-900">PENDING</span>
                </div>
              </div>

              {selectedAnimal && (
                <div>
                  <p className="text-sm text-gray-500">Animal</p>
                  <p className="font-medium text-gray-900">
                    {selectedAnimal.name} ({selectedAnimal.breed})
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Note */}
          <div className="text-center text-sm text-gray-500 mb-6">
            You will receive email notifications about your transport status.
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            {onGoBack && (
              <button
                onClick={onGoBack}
                className="w-full py-2.5 px-4 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Go Back to Dashboard
              </button>
            )}

            {onReset && (
              <button
                onClick={onReset}
                className="w-full py-2.5 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Another Request
              </button>
            )}
          </div>

          {/* Footer Note */}
          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-400">
              Need help? Contact support at transport@help.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;
