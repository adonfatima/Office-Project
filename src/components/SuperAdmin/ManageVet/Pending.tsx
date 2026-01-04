import React, { useState } from "react";
import { X, Download, CheckCircle, XCircle } from "lucide-react";

import { useApproveDocumentMutation } from "@/redux/features/vet/vetApi";
import { useAppSelector } from "@/redux/hooks/redux-hook";

interface PendingProps {
  isOpen: boolean;
  onClose: () => void;
}

const Pending: React.FC<PendingProps> = ({ isOpen, onClose }) => {
  const { selectedVet } = useAppSelector((state: any) => state.vets);
  const [approveDocument] = useApproveDocumentMutation();
  const [selectedDocIndex, setSelectedDocIndex] = useState(0);

  if (!isOpen || !selectedVet || selectedVet.documents.length === 0) return null;

  const selectedDoc = selectedVet.documents[selectedDocIndex];

  const handleApproveDocument = async (approved: boolean) => {
    try {
      await approveDocument({
        documentId: selectedDoc.documentId,
        body: { approved }
      }).unwrap();

      if (selectedDocIndex < selectedVet.documents.length - 1) {
        setSelectedDocIndex(prev => prev + 1);
      } else {
        onClose();
      }
    } catch (error) {
      console.error("Failed to update document:", error);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = selectedDoc.url;
    link.download = selectedDoc.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              {selectedVet.name} - Document Review
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Document {selectedDocIndex + 1} of {selectedVet.documents.length}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Document Name
              </label>
              <input
                type="text"
                value={selectedDoc.name || selectedDoc.originalName}
                readOnly
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                File Type
              </label>
              <input
                type="text"
                value={selectedDoc.mimeType}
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
                value={new Date(selectedDoc.createdAt).toLocaleDateString()}
                readOnly
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                File Size
              </label>
              <input
                type="text"
                value={`${(selectedDoc.size / 1024 / 1024).toFixed(2)} MB`}
                readOnly
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Document Type
              </label>
              <input
                type="text"
                value={selectedDoc.type}
                readOnly
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Status
              </label>
              <input
                type="text"
                value={selectedDoc.status}
                readOnly
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
              />
            </div>
          </div>

          {/* Document Viewer */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Document Preview
            </label>
            <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[400px]">
              {selectedDoc.mimeType.includes('pdf') ? (
                <iframe
                  src={selectedDoc.url}
                  title={selectedDoc.originalName}
                  className="w-full h-[400px] rounded-lg"
                  style={{ border: 'none' }}
                />
              ) : selectedDoc.mimeType.includes('image') ? (
                <img
                  src={selectedDoc.url}
                  alt={selectedDoc.originalName}
                  className="max-w-full h-auto max-h-[400px] rounded-lg shadow-lg"
                />
              ) : (
                <div className="text-center p-8">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-gray-600 mb-2">Preview not available for this file type</p>
                  <button
                    onClick={handleDownload}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Download to view
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDownload}
              className="flex-1 px-4 py-2.5 border border-blue-300 text-blue-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Original
            </button>
            <button
              onClick={() => handleApproveDocument(false)}
              className="flex-1 px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition font-medium text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              Reject Document
            </button>
            <button
              onClick={() => handleApproveDocument(true)}
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Approve Document
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pending;
// import React from "react";
// import { X } from "lucide-react";
// import driverLicense from "../../../assets/j.png";

// interface PendingProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const Pending: React.FC<PendingProps> = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   const handleDownload = () => {
//     const link = document.createElement('a');
//     link.href = driverLicense;
//     link.download = 'vet-certificate.png';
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
//               Vet Certificate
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
//                 value="Shelter License"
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