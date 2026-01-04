import React from "react";
import { X } from "lucide-react";
import { Shelter, ShelterDocument } from "@/redux/types/shelter";

interface PendingProps {
  isOpen: boolean;
  onClose: () => void;
  shelterId: string | null;
  shelterData: Shelter | undefined;
  onApproveShelter: (shelterId: string, approved: boolean) => Promise<void>;
  onApproveDocument: (documentId: string, approved: boolean) => Promise<void>;
}

const Pending: React.FC<PendingProps> = ({
  isOpen,
  onClose,
  shelterData,
  onApproveShelter,
  onApproveDocument,
}) => {
  console.log("shelterData", shelterData,onApproveDocument);
  if (!isOpen || !shelterData) return null;

  const handleDownload = (doc: ShelterDocument) => {
    const link = document.createElement("a");
    link.href = doc.url;
    link.download = doc.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleApproveShelter = async () => {
    if (shelterData) {
      await onApproveShelter(shelterData.id, true);
      onClose();
    }
  };

  const handleRejectShelter = async () => {
    if (shelterData) {
      await onApproveShelter(shelterData.id, false);
      onClose();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Get first document or use default
  const mainDocument =
    shelterData.documents.length > 0 ? shelterData.documents[0] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Shelter Review - {shelterData.name}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Review documents and approve/reject shelter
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
          {/* Shelter Info */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Shelter Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Shelter Name
                </label>
                <p className="text-sm text-gray-900">{shelterData.name}</p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Email
                </label>
                <p className="text-sm text-gray-900">
                  {shelterData.admins[0]?.email || "No email"}
                </p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Phone
                </label>
                <p className="text-sm text-gray-900">{shelterData.phone}</p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Address
                </label>
                <p className="text-sm text-gray-900">{shelterData.address}</p>
              </div>
            </div>
          </div>

          {/* Document Info */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Document Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Total Documents
                </label>
                <p className="text-sm text-gray-900">
                  {shelterData.documents.length}
                </p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Status
                </label>
                <span
                  className={`inline-flex px-2 py-1 rounded-full text-xs font-medium 
                                    ${
                                      shelterData.status === "PENDING"
                                        ? "bg-orange-100 text-orange-700"
                                        : shelterData.status === "APPROVED"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                >
                  {shelterData.status}
                </span>
              </div>
            </div>

            {/* Document List */}
            <div className="space-y-3">
              {shelterData.documents.map((document, index) => (
                <div
                  key={document.documentId}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Document {index + 1}
                      </p>
                      <p className="text-xs text-gray-500">
                        {document.originalName}
                      </p>
                      <p className="text-xs text-gray-500">
                        Uploaded: {formatDate(document.createdAt)} •{" "}
                        {document.type}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(document)}
                    className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Document Preview */}
          {mainDocument && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Document Preview
              </label>
              <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex items-center justify-center min-h-[200px]">
                  <div className="text-center">
                    <svg
                      className="w-12 h-12 text-gray-400 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <p className="text-sm text-gray-600 mb-2">
                      {mainDocument.originalName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {mainDocument.type} •{" "}
                      {(mainDocument.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <button
                      onClick={() => window.open(mainDocument.url, "_blank")}
                      className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition cursor-pointer"
                    >
                      Open Full Document
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleApproveShelter}
              className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm cursor-pointer"
            >
              Approve Shelter
            </button>
            <button
              onClick={handleRejectShelter}
              className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium text-sm cursor-pointer"
            >
              Reject Shelter
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
            >
              Close Review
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
//     link.download = 'shelter-license.png';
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
//               Shelter License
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
