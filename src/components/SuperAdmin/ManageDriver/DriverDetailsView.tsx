import React, { useState } from "react";
import { X } from "lucide-react";
import ViewDoc from "./ViewDoc";
import ApproveDialog from "./ApproveDialog";
import RejectDialog from "./RejectDialog";
import { Driver } from "@/redux/types/driver";

interface DriverDetailsViewProps {
  isOpen: boolean;
  onClose: () => void;
  driver: Driver;
  onApproveDriver: (driverId: string, approved: boolean) => Promise<void>;
  onApproveDocument: (
    driverId: string,
    type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
    approved: boolean
  ) => Promise<void>;
}

const DriverDetailsView: React.FC<DriverDetailsViewProps> = ({
  isOpen,
  onClose,
  driver,
  onApproveDriver,
  onApproveDocument,
}) => {
  const [viewDocOpen, setViewDocOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<{
    type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE";
    url: string;
    format: string;
    uploadDate: string;
    status: string;
  } | null>(null);
  
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectDialogConfig, setRejectDialogConfig] = useState({
    title: "",
    message: "",
    type: "reject" as "reject" | "remove",
    documentType: "" as "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
  });

  if (!isOpen || !driver) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "APPROVED":
      case "ACTIVE":
        return "Active";
      case "PENDING":
        return "Pending";
      case "REJECTED":
      case "INACTIVE":
        return "Inactive";
      default:
        return status;
    }
  };

  const handleViewDocument = (docType: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE") => {
    let documentData = null;
    
    switch (docType) {
      case "DRIVER_LICENSE":
        documentData = driver.driverLicense;
        break;
      case "VEHICLE_REGISTRATION":
        documentData = driver.vehicleRegistration;
        break;
      case "TRANSPORT_CERTIFICATE":
        documentData = driver.transportCertificate;
        break;
    }

    if (documentData) {
      setSelectedDocument({
        type: docType,
        url: documentData.url,
        format: documentData.documentType,
        uploadDate: formatDate(documentData.uploadedAt),
        status: documentData.status,
      });
      setViewDocOpen(true);
    }
  };

  const handleApproveFromDoc = async () => {
    if (selectedDocument) {
      try {
        await onApproveDocument(driver.driverId, selectedDocument.type, true);
        setViewDocOpen(false);
        setApproveDialogOpen(true);
      } catch (error) {
        console.error("Failed to approve document:", error);
      }
    }
  };

  const handleApproveDriver = () => {
    setApproveDialogOpen(true);
  };

  const handleConfirmApproval = async () => {
    try {
      await onApproveDriver(driver.driverId, true);
      setApproveDialogOpen(false);
    } catch (error) {
      console.error("Failed to approve driver:", error);
    }
  };

  const handleRejectApplication = () => {
    setRejectDialogConfig({
      title: "Reject Application",
      message: `Are you sure you want to reject ${driver.userName}'s driver application? This action cannot be undone.`,
      type: "reject",
      documentType: "DRIVER_LICENSE",
    });
    setRejectDialogOpen(true);
  };

  const handleRemoveDocument = (docType: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE") => {
    setRejectDialogConfig({
      title: "Remove Document",
      message: `Are you sure you want to remove the ${docType.replace('_', ' ')} document? This action cannot be undone.`,
      type: "remove",
      documentType: docType,
    });
    setRejectDialogOpen(true);
  };

  const handleConfirmReject = async () => {
    try {
      if (rejectDialogConfig.type === "reject") {
        await onApproveDriver(driver.driverId, false);
      } else {
        await onApproveDocument(driver.driverId, rejectDialogConfig.documentType, false);
      }
      setRejectDialogOpen(false);
    } catch (error) {
      console.error("Failed to reject:", error);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Driver Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6">
            <p className="text-sm text-gray-600 mb-6">
              Complete information about driver {driver.userName}
            </p>

            {/* Driver Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Driver Name
                </label>
                <input
                  type="text"
                  value={driver.userName}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="text"
                  value={driver.userEmail}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  value={driver.address}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={driver.userPhone}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <input
                  type="text"
                  value={driver.state}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Type
                </label>
                <input
                  type="text"
                  value={driver.vehicleType}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Capacity
                </label>
                <input
                  type="text"
                  value={driver.vehicleCapacity}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Experience
                </label>
                <input
                  type="text"
                  value={driver.yearsOfExperience}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <input
                  type="text"
                  value={getStatusDisplay(driver.status)}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Created At
                </label>
                <input
                  type="text"
                  value={formatDate(driver.createdAt)}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>
            </div>

            {/* Verification Documents */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Verification Documents
              </label>
              <div className="space-y-3">
                {/* Driver's License */}
                {driver.driverLicense && (
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm text-gray-700">Driver's License</span>
                      <span className={`text-xs px-2 py-1 rounded ${driver.driverLicense.status === "APPROVED" ? "bg-green-100 text-green-700" : driver.driverLicense.status === "REJECTED" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {driver.driverLicense.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDocument("DRIVER_LICENSE")}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
                      >
                        View Document
                      </button>
                      <button
                        onClick={() => handleRemoveDocument("DRIVER_LICENSE")}
                        className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}

                {/* Vehicles Registration */}
                {driver.vehicleRegistration && (
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm text-gray-700">Vehicle Registration</span>
                      <span className={`text-xs px-2 py-1 rounded ${driver.vehicleRegistration.status === "APPROVED" ? "bg-green-100 text-green-700" : driver.vehicleRegistration.status === "REJECTED" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {driver.vehicleRegistration.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDocument("VEHICLE_REGISTRATION")}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
                      >
                        View Document
                      </button>
                      <button
                        onClick={() => handleRemoveDocument("VEHICLE_REGISTRATION")}
                        className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}

                {/* Animal Transport Certifications */}
                {driver.transportCertificate && (
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm text-gray-700">Transport Certificate</span>
                      <span className={`text-xs px-2 py-1 rounded ${driver.transportCertificate.status === "APPROVED" ? "bg-green-100 text-green-700" : driver.transportCertificate.status === "REJECTED" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {driver.transportCertificate.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDocument("TRANSPORT_CERTIFICATE")}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
                      >
                        View Document
                      </button>
                      <button
                        onClick={() => handleRemoveDocument("TRANSPORT_CERTIFICATE")}
                        className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleApproveDriver}
                disabled={driver.status === "APPROVED" || driver.status === "ACTIVE"}
                className={`flex-1 px-4 py-2.5 rounded-lg transition font-medium text-sm cursor-pointer ${driver.status === "APPROVED" || driver.status === "ACTIVE" 
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                  : "bg-blue-600 text-white hover:bg-blue-700"}`}
              >
                {driver.status === "APPROVED" || driver.status === "ACTIVE" ? "Already Approved" : "Approve Driver"}
              </button>
              <button
                onClick={handleRejectApplication}
                disabled={driver.status === "REJECTED" || driver.status === "INACTIVE"}
                className={`flex-1 px-4 py-2.5 rounded-lg transition font-medium text-sm cursor-pointer ${driver.status === "REJECTED" || driver.status === "INACTIVE"
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed border border-gray-300"
                  : "border border-red-300 text-red-700 hover:bg-gray-50"}`}
              >
                {driver.status === "REJECTED" || driver.status === "INACTIVE" ? "Already Rejected" : "Reject Application"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Document Dialog */}
      {selectedDocument && (
        <ViewDoc
          isOpen={viewDocOpen}
          onClose={() => {
            setViewDocOpen(false);
            setSelectedDocument(null);
          }}
          documentType={selectedDocument.type}
          fileUrl={selectedDocument.url}
          fileFormat={selectedDocument.format}
          uploadDate={selectedDocument.uploadDate}
          verificationStatus={selectedDocument.status}
          onApprove={handleApproveFromDoc}
        />
      )}

      {/* Approve Dialog */}
      <ApproveDialog
        isOpen={approveDialogOpen}
        onClose={() => setApproveDialogOpen(false)}
        onConfirm={handleConfirmApproval}
        driverName={driver.userName}
      />

      {/* Reject Dialog */}
      <RejectDialog
        isOpen={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        onConfirm={handleConfirmReject}
        title={rejectDialogConfig.title}
        message={rejectDialogConfig.message}
        type={rejectDialogConfig.type}
      />
    </>
  );
};

export default DriverDetailsView;

// import React, { useState } from "react";
// import { X } from "lucide-react";
// import ViewDoc from "./ViewDoc";
// import ApproveDialog from "./ApproveDialog";
// import RejectDialog from "./RejectDialog";

// interface DriverDetailsViewProps {
//   isOpen: boolean;
//   onClose: () => void;
//   driver: {
//     name: string;
//     email: string;
//     vehicleType: string;
//     trips: string;
//     phoneNumber: string;
//     address: string;
//     status: string;
//   } | null;
// }

// const DriverDetailsView: React.FC<DriverDetailsViewProps> = ({
//   isOpen,
//   onClose,
//   driver,
// }) => {
//   const [viewDocOpen, setViewDocOpen] = useState(false);
//   const [selectedDocument, setSelectedDocument] = useState({
//     type: "",
//     format: "",
//     uploadDate: "",
//     status: "",
//   });
//   const [approveDialogOpen, setApproveDialogOpen] = useState(false);
//   const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
//   const [rejectDialogConfig, setRejectDialogConfig] = useState({
//     title: "",
//     message: "",
//     type: "reject" as "reject" | "remove",
//     documentType: "",
//   });

//   if (!isOpen || !driver) return null;

//   const handleViewDocument = (docType: string) => {
//     const documents = {
//       "Driver's License": {
//         type: "Driver License",
//         format: "PDF Document",
//         uploadDate: "October 16, 2025",
//         status: "Pending",
//       },
//       "Vehicles Registration": {
//         type: "Vehicles Registration",
//         format: "PDF Document",
//         uploadDate: "October 15, 2025",
//         status: "Pending",
//       },
//       "Animal Transport Certifications": {
//         type: "Animal Transport Certifications",
//         format: "PDF Document",
//         uploadDate: "October 14, 2025",
//         status: "Pending",
//       },
//     };

//     setSelectedDocument(documents[docType as keyof typeof documents]);
//     setViewDocOpen(true);
//   };

//   const handleApproveFromDoc = () => {
//     setViewDocOpen(false);
//     setApproveDialogOpen(true);
//   };

//   const handleApproveDriver = () => {
//     setApproveDialogOpen(true);
//   };

//   const handleConfirmApproval = () => {
//     setApproveDialogOpen(false);
//     // Add your approval logic here
//     console.log("Driver approved!");
//   };

//   const handleRejectApplication = () => {
//     setRejectDialogConfig({
//       title: "Reject Application",
//       message: `Are you sure you want to reject ${driver.name}'s driver application? This action cannot be undone.`,
//       type: "reject",
//       documentType: "",
//     });
//     setRejectDialogOpen(true);
//   };

//   const handleRemoveDocument = (docType: string) => {
//     setRejectDialogConfig({
//       title: "Remove Document",
//       message: `Are you sure you want to remove the ${docType} document? This action cannot be undone.`,
//       type: "remove",
//       documentType: docType,
//     });
//     setRejectDialogOpen(true);
//   };

//   const handleConfirmReject = () => {
//     setRejectDialogOpen(false);
//     if (rejectDialogConfig.type === "reject") {
//       // Add your rejection logic here
//       console.log("Driver application rejected!");
//     } else {
//       // Add your document removal logic here
//       console.log(`Document removed: ${rejectDialogConfig.documentType}`);
//     }
//   };

//   return (
//     <>
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//         <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
//           {/* Header */}
//           <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
//             <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//               Driver Details
//             </h2>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
//             >
//               <X className="w-5 h-5 sm:w-6 sm:h-6" />
//             </button>
//           </div>

//           {/* Content */}
//           <div className="p-4 sm:p-6">
//             <p className="text-sm text-gray-600 mb-6">
//               Complete information about driver {driver.name}
//             </p>

//             {/* Driver Information Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Driver Name
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.name}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Email Address
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.email}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div className="sm:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Address
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.address}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Phone Number
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.phoneNumber}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Trips
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.trips}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Vehicle Type
//                 </label>
//                 <input
//                   type="text"
//                   value={driver.vehicleType}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   License Number
//                 </label>
//                 <input
//                   type="text"
//                   value="DL-2346678"
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Status Pending
//                 </label>
//                 <input
//                   type="text"
//                   value="2017-09-19"
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>
//             </div>

//             {/* Verification Documents */}
//             <div className="mb-6">
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Verification Documents
//               </label>
//               <div className="space-y-3">
//                 {/* Driver's License */}
//                 <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="text-sm text-gray-700">Driver's License</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleViewDocument("Driver's License")}
//                       className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleRemoveDocument("Driver's License")}
//                       className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 {/* Vehicles Registration */}
//                 <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="text-sm text-gray-700">Vehicles Registration</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleViewDocument("Vehicles Registration")}
//                       className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleRemoveDocument("Vehicles Registration")}
//                       className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 {/* Animal Transport Certifications */}
//                 <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="text-sm text-gray-700">Animal Transport Certifications</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleViewDocument("Animal Transport Certifications")}
//                       className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleRemoveDocument("Animal Transport Certifications")}
//                       className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3">
//               <button
//                 onClick={handleApproveDriver}
//                 className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//               >
//                 Approve Driver
//               </button>
//               <button
//                 onClick={handleRejectApplication}
//                 className="flex-1 px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//               >
//                 Reject Application
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* View Document Dialog */}
//       <ViewDoc
//         isOpen={viewDocOpen}
//         onClose={() => setViewDocOpen(false)}
//         documentType={selectedDocument.type}
//         fileFormat={selectedDocument.format}
//         uploadDate={selectedDocument.uploadDate}
//         verificationStatus={selectedDocument.status}
//         onApprove={handleApproveFromDoc}
//       />

//       {/* Approve Dialog */}
//       <ApproveDialog
//         isOpen={approveDialogOpen}
//         onClose={() => setApproveDialogOpen(false)}
//         onConfirm={handleConfirmApproval}
//         shelterName="Safe Haven Animal Shelter"
//       />

//       {/* Reject Dialog */}
//       <RejectDialog
//         isOpen={rejectDialogOpen}
//         onClose={() => setRejectDialogOpen(false)}
//         onConfirm={handleConfirmReject}
//         title={rejectDialogConfig.title}
//         message={rejectDialogConfig.message}
//         type={rejectDialogConfig.type}
//       />
//     </>
//   );
// };

// export default DriverDetailsView;