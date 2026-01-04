/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSelector } from "react-redux";
import { AppRootState } from "@/redux/store";
// import logo from "@/assets/Logo/LogoMain.svg";
import { useNavigate } from "react-router-dom";

const DriverCheckStatus = () => {
  const navigate = useNavigate();

  // Get auth data
  const { user } = useSelector((state: AppRootState) => state.auth);
  // Get registration data as fallback
  const { registrationStatus, formData } = useSelector(
    (state: AppRootState) => state.driverRegistration
  );

  // Determine status from User object (if available) or Registration slice
  const userDriverStatus =
    (user as any)?.drivers?.status || (user as any)?.driver?.status;

  const currentStatus = {
    status:
      userDriverStatus ||
      registrationStatus.data?.data?.driver?.status ||
      "PENDING",
    submittedTime:
      registrationStatus.data?.data?.driver?.createdAt ||
      new Date().toISOString(),
    documentStatus: {
      license:
        (user as any)?.drivers?.driverLicenseStatus ||
        registrationStatus.data?.data?.driver?.driverLicenseStatus ||
        "PENDING",
      registration:
        (user as any)?.drivers?.vehicleRegistrationStatus ||
        registrationStatus.data?.data?.driver?.vehicleRegistrationStatus ||
        "PENDING",
      certificate:
        (user as any)?.drivers?.transportCertificateStatus ||
        registrationStatus.data?.data?.driver?.transportCertificateStatus ||
        "PENDING",
    },
    driverId:
      (user as any)?.drivers?.id || registrationStatus.data?.data?.driver?.id,
  };

  // Format date for display
  const formatSubmittedTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffMinutes = Math.floor(diffMs / (1000 * 60));

      if (diffMinutes < 1) {
        return "Just now";
      } else if (diffMinutes < 60) {
        return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
      } else if (diffHours === 1) {
        return "1 hour ago";
      } else if (diffHours < 24) {
        return `${diffHours} hours ago`;
      } else {
        return date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Recently";
    }
  };

  // Get status color and icon
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "APPROVED":
        return {
          color: "bg-green-100 text-green-800",
          icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          ),
        };
      case "REJECTED":
        return {
          color: "bg-red-100 text-red-800",
          icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          ),
        };
      case "ACTIVE":
        return {
          color: "bg-blue-100 text-blue-800",
          icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          ),
        };
      default: // PENDING
        return {
          color: "bg-yellow-100 text-yellow-800",
          icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
          ),
        };
    }
  };

  const statusConfig = getStatusConfig(currentStatus.status);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        {/* <div className="flex items-center justify-center mb-8">
          <img src={logo} alt="Rescue Transit" className="h-12" />
          <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
        </div> */}

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Application Status
            </h1>
            <p className="text-gray-600">
              Track your driver registration progress
            </p>
          </div>

          {/* Progress Steps - Showing completed registration */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">
                Application
              </span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">
                Documents
              </span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">
                Training
              </span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Review</span>
            </div>
          </div>

          {/* Status Box */}
          <div className="border-2 border-blue-200 rounded-2xl p-8 bg-blue-50">
            {/* Status Badge */}
            <div className="flex justify-center mb-6">
              <div
                className={`px-4 py-2 rounded-full font-semibold flex items-center gap-2 ${statusConfig.color}`}
              >
                {statusConfig.icon}
                {currentStatus.status}
              </div>
            </div>

            {/* Status Text */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Registration Status
              </h2>
              <p className="text-sm text-gray-600">
                Submitted {formatSubmittedTime(currentStatus.submittedTime)}
              </p>
            </div>

            {/* Application Info */}
            {(currentStatus.driverId || formData.name || user?.name) && (
              <div className="mb-6 p-4 bg-white rounded-lg border border-blue-100">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Application Details
                </h3>
                <div className="space-y-2 text-sm">
                  {(formData.name || user?.name) && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium text-gray-900">
                        {formData.name || user?.name}
                      </span>
                    </div>
                  )}
                  {(formData.email || user?.email) && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-900">
                        {formData.email || user?.email}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Document Status - Only show if we explicitly have document info, safely checking nested properties */}
            {currentStatus.documentStatus.license !== "PENDING" && (
              <div className="mb-6 space-y-3">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Document Verification
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">
                      Driver's License:
                    </span>
                    <span
                      className={`text-sm font-medium px-2 py-1 rounded ${
                        currentStatus.documentStatus.license === "APPROVED"
                          ? "bg-green-100 text-green-800"
                          : currentStatus.documentStatus.license === "REJECTED"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {currentStatus.documentStatus.license}
                    </span>
                  </div>
                  {/* ... other docs ... simplified for brevity or can include all if preferred. User wants simplicity? */}
                </div>
              </div>
            )}

            {/* Dotted Divider */}
            <div className="border-t-2 border-dotted border-blue-300 mb-6"></div>

            {/* Estimated Time */}
            <div className="text-center mb-6">
              <p className="text-sm font-medium text-[#2E6FF3] mb-1">
                Estimated Approval Time
              </p>
              <p className="text-lg font-semibold text-gray-900">
                1-3 Business Days
              </p>
              <p className="text-xs text-gray-500 mt-1">
                You'll receive an email notification once your application is
                reviewed.
              </p>
            </div>

            {/* Go to Dashboard Button */}
            <button
              onClick={() => navigate("/driver-dashboard")}
              className="w-full bg-[#2E6FF3] text-white font-semibold py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2"
            >
              Go to Dashboard
            </button>

            {/* Additional Actions */}
            {/* <div className="mt-4 flex gap-3">
              <button
                onClick={() => navigate('/')}
                className="flex-1 bg-white border border-[#2E6FF3] text-[#2E6FF3] font-medium py-2 rounded-lg hover:bg-blue-50 transition text-sm"
              >
                Back to Home
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverCheckStatus;
