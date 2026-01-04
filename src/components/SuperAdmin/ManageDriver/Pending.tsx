import React, { useState } from "react";
import { X, Download } from "lucide-react";
import ApproveDialog from "./ApproveDialog";
import RejectDialog from "./RejectDialog";
import { Driver } from "@/redux/types/driver";

interface PendingProps {
  isOpen: boolean;
  onClose: () => void;
  driver: Driver;
  onApproveDocument: (
    driverId: string,
    type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
    approved: boolean
  ) => Promise<void>;
}

interface DocumentInfo {
  type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE";
  title: string;
  data: {
    url?: string;
    documentType?: string;
    uploadedAt?: string;
  };
}

const Pending: React.FC<PendingProps> = ({ 
  isOpen, 
  onClose, 
  driver,
  onApproveDocument 
}) => {
  const [currentDocIndex, setCurrentDocIndex] = useState(0);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  if (!isOpen || !driver) return null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return "Invalid Date";
    }
  };

  const getDocuments = (): DocumentInfo[] => {
    const docs: DocumentInfo[] = [];
    
    if (driver.driverLicense && driver.driverLicense.url) {
      docs.push({
        type: "DRIVER_LICENSE",
        title: "Driver's License",
        data: driver.driverLicense
      });
    }
    
    if (driver.vehicleRegistration && driver.vehicleRegistration.url) {
      docs.push({
        type: "VEHICLE_REGISTRATION",
        title: "Vehicle Registration",
        data: driver.vehicleRegistration
      });
    }
    
    if (driver.transportCertificate && driver.transportCertificate.url) {
      docs.push({
        type: "TRANSPORT_CERTIFICATE",
        title: "Transport Certificate",
        data: driver.transportCertificate
      });
    }
    
    return docs;
  };

  const documents = getDocuments();
  const currentDoc = documents[currentDocIndex];

  const handleDownload = () => {
    if (!currentDoc || !currentDoc.data.url) return;
    
    const link = document.createElement('a');
    link.href = currentDoc.data.url;
    const fileExtension = currentDoc.data.documentType?.split('/')[1] || 'pdf';
    link.download = `${currentDoc.title}_${driver.userName || 'driver'}.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNextDoc = () => {
    if (currentDocIndex < documents.length - 1) {
      setCurrentDocIndex(currentDocIndex + 1);
    }
  };

  const handlePrevDoc = () => {
    if (currentDocIndex > 0) {
      setCurrentDocIndex(currentDocIndex - 1);
    }
  };

  const handleApproveDocumentClick = async () => {
    if (currentDoc) {
      try {
        await onApproveDocument(driver.driverId, currentDoc.type, true);
        setApproveDialogOpen(true);
      } catch (error) {
        console.error("Failed to approve document:", error);
      }
    }
  };

  const handleRejectDocument = () => {
    setRejectDialogOpen(true);
  };

  const handleConfirmReject = async () => {
    if (currentDoc) {
      try {
        await onApproveDocument(driver.driverId, currentDoc.type, false);
        setRejectDialogOpen(false);
        // Move to next document if available
        if (documents.length > 1 && currentDocIndex < documents.length - 1) {
          setCurrentDocIndex(currentDocIndex + 1);
        }
      } catch (error) {
        console.error("Failed to reject document:", error);
      }
    }
  };

  if (!currentDoc) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
        <div className="bg-white rounded-lg w-full max-w-md p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            No Documents Available
          </h2>
          <p className="text-gray-600 mb-6">
            This driver has no pending documents to review.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const documentType = currentDoc.data.documentType || '';
  const isImage = documentType.startsWith('image/');
  const isPDF = documentType === 'application/pdf';
  const hasValidUrl = currentDoc.data.url && currentDoc.data.url.trim() !== '';

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
        <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {currentDoc.title}
              </h2>
              <p className="text-sm text-gray-600">
                Driver: {driver.userName || 'Unknown Driver'} • Document {currentDocIndex + 1} of {documents.length}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6">
            {/* Document Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Document Type
                </label>
                <input
                  type="text"
                  value={currentDoc.title}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  File Format
                </label>
                <input
                  type="text"
                  value={currentDoc.data.documentType || "Unknown"}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Date
                </label>
                <input
                  type="text"
                  value={formatDate(currentDoc.data.uploadedAt)}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>
            </div>

            {/* Document Viewer */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Document Viewer
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownload}
                    disabled={!hasValidUrl}
                    className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition ${hasValidUrl
                      ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
              
              <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[500px]">
                {!hasValidUrl ? (
                  <div className="text-center p-8">
                    <div className="text-gray-500 mb-4">
                      No document available for preview
                    </div>
                    <p className="text-sm text-gray-400">
                      Document URL is missing or invalid
                    </p>
                  </div>
                ) : isImage ? (
                  <img
                    src={currentDoc.data.url}
                    alt={currentDoc.title}
                    className="max-w-full max-h-[500px] object-contain rounded shadow-lg"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle'%3EImage Not Available%3C/text%3E%3C/svg%3E";
                    }}
                  />
                ) : isPDF ? (
                  <iframe
                    src={currentDoc.data.url}
                    className="w-full h-[500px] rounded"
                    title={currentDoc.title}
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="text-gray-500 mb-4">
                      Preview not available for this file type
                    </div>
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                    >
                      Download to view
                    </button>
                  </div>
                )}
              </div>

              {/* Document Navigation */}
              {documents.length > 1 && (
                <div className="flex justify-between items-center mt-4">
                  <button
                    onClick={handlePrevDoc}
                    disabled={currentDocIndex === 0}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 ${currentDocIndex === 0
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                      }`}
                  >
                    Previous Document
                  </button>
                  <div className="text-sm text-gray-600">
                    {currentDocIndex + 1} / {documents.length}
                  </div>
                  <button
                    onClick={handleNextDoc}
                    disabled={currentDocIndex === documents.length - 1}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 ${currentDocIndex === documents.length - 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                      }`}
                  >
                    Next Document
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleApproveDocumentClick}
                disabled={!hasValidUrl}
                className={`flex-1 px-4 py-2.5 rounded-lg transition font-medium text-sm ${hasValidUrl
                  ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Approve Document
              </button>
              <button
                onClick={handleRejectDocument}
                disabled={!hasValidUrl}
                className={`flex-1 px-4 py-2.5 border rounded-lg transition font-medium text-sm ${hasValidUrl
                  ? "border-red-300 text-red-700 hover:bg-gray-50 cursor-pointer"
                  : "border-gray-300 text-gray-400 bg-gray-100 cursor-not-allowed"
                }`}
              >
                Reject Document
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Approve Dialog */}
      <ApproveDialog
        isOpen={approveDialogOpen}
        onClose={() => setApproveDialogOpen(false)}
        onConfirm={() => setApproveDialogOpen(false)}
        driverName={`${driver.userName || 'Driver'}'s ${currentDoc.title}`}
      />

      {/* Reject Dialog */}
      <RejectDialog
        isOpen={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        onConfirm={handleConfirmReject}
        title="Reject Document"
        message={`Are you sure you want to reject this ${currentDoc.title}? This action cannot be undone.`}
        type="reject"
      />
    </>
  );
};

export default Pending;
// import React, { useState } from "react";
// import { X, Download } from "lucide-react";
// import ApproveDialog from "./ApproveDialog";
// import RejectDialog from "./RejectDialog";
// import { Driver } from "@/redux/types/driver";

// interface PendingProps {
//   isOpen: boolean;
//   onClose: () => void;
//   driver: Driver;
//   onApproveDocument: (
//     driverId: string,
//     type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
//     approved: boolean
//   ) => Promise<void>;
// }

// const Pending: React.FC<PendingProps> = ({ 
//   isOpen, 
//   onClose, 
//   driver,
//   onApproveDocument 
// }) => {
//   const [currentDocIndex, setCurrentDocIndex] = useState(0);
//   const [approveDialogOpen, setApproveDialogOpen] = useState(false);
//   const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

//   if (!isOpen || !driver) return null;

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   const getDocuments = () => {
//     const docs = [];
    
//     if (driver.driverLicense) {
//       docs.push({
//         type: "DRIVER_LICENSE",
//         title: "Driver's License",
//         data: driver.driverLicense
//       });
//     }
    
//     if (driver.vehicleRegistration) {
//       docs.push({
//         type: "VEHICLE_REGISTRATION",
//         title: "Vehicle Registration",
//         data: driver.vehicleRegistration
//       });
//     }
    
//     if (driver.transportCertificate) {
//       docs.push({
//         type: "TRANSPORT_CERTIFICATE",
//         title: "Transport Certificate",
//         data: driver.transportCertificate
//       });
//     }
    
//     return docs;
//   };

//   const documents = getDocuments();
//   const currentDoc = documents[currentDocIndex];

//   const handleDownload = () => {
//     if (!currentDoc) return;
    
//     const link = document.createElement('a');
//     link.href = currentDoc.data.url;
//     link.download = `${currentDoc.title}.${currentDoc.data.documentType.split('/')[1] || 'pdf'}`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleNextDoc = () => {
//     if (currentDocIndex < documents.length - 1) {
//       setCurrentDocIndex(currentDocIndex + 1);
//     }
//   };

//   const handlePrevDoc = () => {
//     if (currentDocIndex > 0) {
//       setCurrentDocIndex(currentDocIndex - 1);
//     }
//   };

//   const handleApproveDocumentClick = async () => {
//     if (currentDoc) {
//       try {
//         await onApproveDocument(driver.driverId, currentDoc.type, true);
//         setApproveDialogOpen(true);
//       } catch (error) {
//         console.error("Failed to approve document:", error);
//       }
//     }
//   };

//   const handleRejectDocument = () => {
//     setRejectDialogOpen(true);
//   };

//   const handleConfirmReject = async () => {
//     if (currentDoc) {
//       try {
//         await onApproveDocument(driver.driverId, currentDoc.type, false);
//         setRejectDialogOpen(false);
//         // Move to next document if available
//         if (documents.length > 1 && currentDocIndex < documents.length - 1) {
//           setCurrentDocIndex(currentDocIndex + 1);
//         }
//       } catch (error) {
//         console.error("Failed to reject document:", error);
//       }
//     }
//   };

//   if (!currentDoc) {
//     return (
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//         <div className="bg-white rounded-lg w-full max-w-md p-6 text-center">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">
//             No Documents Available
//           </h2>
//           <p className="text-gray-600 mb-6">
//             This driver has no pending documents to review.
//           </p>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const isImage = currentDoc.data.documentType.startsWith('image/');
//   const isPDF = currentDoc.data.documentType === 'application/pdf';

//   return (
//     <>
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//         <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
//           {/* Header */}
//           <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
//             <div>
//               <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//                 {currentDoc.title}
//               </h2>
//               <p className="text-sm text-gray-600">
//                 Driver: {driver.userName} • Document {currentDocIndex + 1} of {documents.length}
//               </p>
//             </div>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
//             >
//               <X className="w-5 h-5 sm:w-6 sm:h-6" />
//             </button>
//           </div>

//           {/* Content */}
//           <div className="p-4 sm:p-6">
//             {/* Document Info */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Document Type
//                 </label>
//                 <input
//                   type="text"
//                   value={currentDoc.title}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   File Format
//                 </label>
//                 <input
//                   type="text"
//                   value={currentDoc.data.documentType}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Upload Date
//                 </label>
//                 <input
//                   type="text"
//                   value={formatDate(currentDoc.data.uploadedAt)}
//                   readOnly
//                   className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//                 />
//               </div>
//             </div>

//             {/* Document Viewer */}
//             <div className="mb-6">
//               <div className="flex justify-between items-center mb-3">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Document Viewer
//                 </label>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={handleDownload}
//                     className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
//                   >
//                     <Download className="w-4 h-4" />
//                     Download
//                   </button>
//                 </div>
//               </div>
              
//               <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[500px]">
//                 {isImage ? (
//                   <img
//                     src={currentDoc.data.url}
//                     alt={currentDoc.title}
//                     className="max-w-full h-auto rounded shadow-lg"
//                     onError={(e) => {
//                       e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle'%3EDocument Image%3C/text%3E%3C/svg%3E";
//                     }}
//                   />
//                 ) : isPDF ? (
//                   <iframe
//                     src={currentDoc.data.url}
//                     className="w-full h-[500px] rounded"
//                     title={currentDoc.title}
//                   />
//                 ) : (
//                   <div className="text-center p-8">
//                     <div className="text-gray-500 mb-4">
//                       Preview not available for this file type
//                     </div>
//                     <button
//                       onClick={handleDownload}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
//                     >
//                       Download to view
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {/* Document Navigation */}
//               {documents.length > 1 && (
//                 <div className="flex justify-between items-center mt-4">
//                   <button
//                     onClick={handlePrevDoc}
//                     disabled={currentDocIndex === 0}
//                     className={`px-4 py-2 rounded-lg flex items-center gap-2 ${currentDocIndex === 0
//                       ? "bg-gray-100 text-gray-400 cursor-not-allowed"
//                       : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
//                       }`}
//                   >
//                     Previous Document
//                   </button>
//                   <div className="text-sm text-gray-600">
//                     {currentDocIndex + 1} / {documents.length}
//                   </div>
//                   <button
//                     onClick={handleNextDoc}
//                     disabled={currentDocIndex === documents.length - 1}
//                     className={`px-4 py-2 rounded-lg flex items-center gap-2 ${currentDocIndex === documents.length - 1
//                       ? "bg-gray-100 text-gray-400 cursor-not-allowed"
//                       : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
//                       }`}
//                   >
//                     Next Document
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3">
//               <button
//                 onClick={handleApproveDocumentClick}
//                 className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//               >
//                 Approve Document
//               </button>
//               <button
//                 onClick={handleRejectDocument}
//                 className="flex-1 px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//               >
//                 Reject Document
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Approve Dialog */}
//       <ApproveDialog
//         isOpen={approveDialogOpen}
//         onClose={() => setApproveDialogOpen(false)}
//         onConfirm={() => setApproveDialogOpen(false)}
//         driverName={`${driver.userName}'s ${currentDoc.title}`}
//       />

//       {/* Reject Dialog */}
//       <RejectDialog
//         isOpen={rejectDialogOpen}
//         onClose={() => setRejectDialogOpen(false)}
//         onConfirm={handleConfirmReject}
//         title="Reject Document"
//         message={`Are you sure you want to reject this ${currentDoc.title}? This action cannot be undone.`}
//         type="reject"
//       />
//     </>
//   );
// };

// export default Pending;
// import React from "react";
// import { X } from "lucide-react";
// import driverLicense from "../../../assets/i.png";

// interface PendingProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const Pending: React.FC<PendingProps> = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   const handleDownload = () => {
//     const link = document.createElement('a');
//     link.href = driverLicense;
//     link.download = 'driver-license.png';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//       <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
//           <div>
//             <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//               Driver License
//             </h2>
//           </div>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
//           >
//             <X className="w-5 h-5 sm:w-6 sm:h-6" />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="p-4 sm:p-6">
//           {/* Document Info */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Document Type
//               </label>
//               <input
//                 type="text"
//                 value="Driving License"
//                 readOnly
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 File Format
//               </label>
//               <input
//                 type="text"
//                 value="PDF Document"
//                 readOnly
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Upload Date
//               </label>
//               <input
//                 type="text"
//                 value="October 16, 2025"
//                 readOnly
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Verification Status
//               </label>
//               <input
//                 type="text"
//                 value="Verified"
//                 readOnly
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
//               />
//             </div>
//           </div>

//           {/* Document Viewer */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Document Viewer
//             </label>
//             <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[400px]">
//               <img
//                 src={driverLicense}
//                 alt="Driver License"
//                 className="max-w-full h-auto rounded-lg shadow-lg"
//               />
//             </div>
//             <div className="flex items-center justify-between mt-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600">100%</span>
//                 <svg
//                   className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
//                   />
//                 </svg>
//               </div>
//               <button
//                 onClick={handleDownload}
//                 className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
//               >
//                 Download Original
//               </button>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-3">
//             <button
//               onClick={handleDownload}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//             >
//               Download Original
//             </button>
//             <button
//               onClick={onClose}
//               className="flex-1 px-4 py-2.5 border border-blue-300 text-blue-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//             >
//               Close Document
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Pending;