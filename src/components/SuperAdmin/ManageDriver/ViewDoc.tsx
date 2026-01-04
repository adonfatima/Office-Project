import React from "react";
import { X, Download } from "lucide-react";

interface ViewDocProps {
  isOpen: boolean;
  onClose: () => void;
  documentType: string;
  fileUrl?: string;
  fileFormat?: string;
  uploadDate?: string;
  verificationStatus?: string;
  onApprove?: () => void;
}

const ViewDoc: React.FC<ViewDocProps> = ({
  isOpen,
  onClose,
  documentType,
  fileUrl,
  fileFormat,
  uploadDate,
  verificationStatus = "PENDING",
  onApprove,
}) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    if (!fileUrl) return;
    
    const link = document.createElement('a');
    link.href = fileUrl;
    const extension = fileFormat?.split('/')[1] || 'pdf';
    link.download = `${documentType.replace(/_/g, '-')}.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const safeFileFormat = fileFormat || '';
  const isImage = safeFileFormat.startsWith('image/');
  const isPDF = safeFileFormat === 'application/pdf';
  const hasValidUrl = !!fileUrl && fileUrl.trim() !== '';

  const formatDocumentType = (type: string) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "APPROVED":
        return "text-green-600";
      case "REJECTED":
        return "text-red-600";
      case "PENDING":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            {formatDocumentType(documentType)}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {/* Document Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Document Type
              </label>
              <p className="text-sm text-gray-900">{formatDocumentType(documentType)}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                File Format
              </label>
              <p className="text-sm text-gray-900">{fileFormat || "Unknown"}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Upload Date
              </label>
              <p className="text-sm text-gray-900">{uploadDate || "N/A"}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Verification Status
              </label>
              <p className={`text-sm ${getStatusColor(verificationStatus)}`}>
                {verificationStatus?.toUpperCase() || "PENDING"}
              </p>
            </div>
          </div>

          {/* Document Viewer */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Document Viewer
              </label>
              <button
                onClick={handleDownload}
                disabled={!hasValidUrl}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition ${
                  hasValidUrl
                    ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <Download className="w-4 h-4" />
                Download
              </button>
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
                  src={fileUrl}
                  alt={documentType}
                  className="max-w-full max-h-[500px] object-contain rounded shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle'%3EImage Not Available%3C/text%3E%3C/svg%3E";
                  }}
                />
              ) : isPDF ? (
                <iframe
                  src={fileUrl}
                  className="w-full h-[500px] rounded"
                  title={documentType}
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
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {verificationStatus?.toUpperCase() === "PENDING" && onApprove && (
              <button
                onClick={onApprove}
                disabled={!hasValidUrl}
                className={`flex-1 px-4 py-2.5 rounded-lg transition font-medium text-sm ${
                  hasValidUrl
                    ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Approve Document
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
            >
              Close Document
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDoc;
// import React from "react";
// import { X, Download } from "lucide-react";

// interface ViewDocProps {
//   isOpen: boolean;
//   onClose: () => void;
//   documentType: string;
//   fileUrl: string;
//   fileFormat: string;
//   uploadDate: string;
//   verificationStatus: string;
//   onApprove: () => void;
// }

// const ViewDoc: React.FC<ViewDocProps> = ({
//   isOpen,
//   onClose,
//   documentType,
//   fileUrl,
//   fileFormat,
//   uploadDate,
//   verificationStatus,
//   onApprove,
// }) => {
//   if (!isOpen) return null;

//   const handleDownload = () => {
//     const link = document.createElement('a');
//     link.href = fileUrl;
//     link.download = `${documentType.replace('_', '-')}.${fileFormat.split('/')[1] || 'pdf'}`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const isImage = fileFormat.startsWith('image/');
//   const isPDF = fileFormat === 'application/pdf';

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//       <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
//           <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//             {documentType.replace('_', ' ')}
//           </h2>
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
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Document Type
//               </label>
//               <p className="text-sm text-gray-900">{documentType.replace('_', ' ')}</p>
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 File Format
//               </label>
//               <p className="text-sm text-gray-900">{fileFormat}</p>
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Upload Date
//               </label>
//               <p className="text-sm text-gray-900">{uploadDate}</p>
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Verification Status
//               </label>
//               <p className={`text-sm ${verificationStatus === "APPROVED" ? "text-green-600" : verificationStatus === "REJECTED" ? "text-red-600" : "text-yellow-600"}`}>
//                 {verificationStatus}
//               </p>
//             </div>
//           </div>

//           {/* Document Viewer */}
//           <div className="mb-6">
//             <div className="flex justify-between items-center mb-3">
//               <label className="block text-sm font-medium text-gray-700">
//                 Document Viewer
//               </label>
//               <button
//                 onClick={handleDownload}
//                 className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
//               >
//                 <Download className="w-4 h-4" />
//                 Download
//               </button>
//             </div>
            
//             <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[500px]">
//               {isImage ? (
//                 <img
//                   src={fileUrl}
//                   alt={documentType}
//                   className="max-w-full h-auto rounded shadow-lg"
//                   onError={(e) => {
//                     e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle'%3EDocument Image%3C/text%3E%3C/svg%3E";
//                   }}
//                 />
//               ) : isPDF ? (
//                 <iframe
//                   src={fileUrl}
//                   className="w-full h-[500px] rounded"
//                   title={documentType}
//                 />
//               ) : (
//                 <div className="text-center p-8">
//                   <div className="text-gray-500 mb-4">
//                     Preview not available for this file type
//                   </div>
//                   <button
//                     onClick={handleDownload}
//                     className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
//                   >
//                     Download to view
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-3">
//             {verificationStatus === "PENDING" && (
//               <button
//                 onClick={onApprove}
//                 className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//               >
//                 Approve Document
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//             >
//               Close Document
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDoc;

// import React from "react";
// import { X } from "lucide-react";

// interface ViewDocProps {
//   isOpen: boolean;
//   onClose: () => void;
//   documentType: string;
//   fileFormat: string;
//   uploadDate: string;
//   verificationStatus: string;
//   onApprove: () => void;
// }

// const ViewDoc: React.FC<ViewDocProps> = ({
//   isOpen,
//   onClose,
//   documentType,
//   fileFormat,
//   uploadDate,
//   verificationStatus,
//   onApprove,
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//       <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
//           <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//             {documentType}
//           </h2>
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
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Document Type
//               </label>
//               <p className="text-sm text-gray-900">{documentType}</p>
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 File Format
//               </label>
//               <p className="text-sm text-gray-900">{fileFormat}</p>
//             </div>
//             <div className="sm:col-span-1"></div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Upload Date
//               </label>
//               <p className="text-sm text-gray-900">{uploadDate}</p>
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">
//                 Verification Status
//               </label>
//               <p className="text-sm text-yellow-600">{verificationStatus}</p>
//             </div>
//           </div>

//           {/* Document Viewer */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Document Viewer
//             </label>
//             <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[400px]">
//               <img
//                 src="/src/assets/j.png"
//                 alt="Shelter License"
//                 className="max-w-full h-auto rounded"
//                 onError={(e) => {
//                   // Fallback if image not found
//                   e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='%236b7280' text-anchor='middle'%3EShelter License Document%3C/text%3E%3C/svg%3E";
//                 }}
//               />
//             </div>
//             <div className="flex items-center justify-between mt-3">
//               <div className="flex items-center gap-2">
//                 <button className="p-2 hover:bg-gray-200 rounded transition cursor-pointer">
//                   <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
//                   </svg>
//                 </button>
//                 <span className="text-sm text-gray-600">100%</span>
//                 <button className="p-2 hover:bg-gray-200 rounded transition cursor-pointer">
//                   <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-3">
//             <button
//               onClick={onApprove}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//             >
//               Approve Certificate
//             </button>
//             <button
//               onClick={onClose}
//               className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//             >
//               Close Document
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDoc;