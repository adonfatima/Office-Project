import React, { useState } from "react";
import { X } from "lucide-react";
import ViewDoc from "./ViewDoc";
import ApproveDialog from "./ApproveDialog";
import RejectDialog from "./RejectDialog";
import { Shelter, ShelterDocument } from "@/redux/types/shelter";

interface ShelterDetailsViewProps {
    isOpen: boolean;
    onClose: () => void;
    shelterId: string | null;
    shelterData: Shelter | undefined;
    onApproveShelter: (shelterId: string, approved: boolean) => Promise<void>;
    onApproveDocument: (documentId: string, approved: boolean) => Promise<void>;
}

const ShelterDetailsView: React.FC<ShelterDetailsViewProps> = ({
    isOpen,
    onClose,
    shelterId,
    shelterData,
    onApproveShelter,
    onApproveDocument,
}) => {
    const [viewDocOpen, setViewDocOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState<ShelterDocument | null>(null);
    const [approveDialogOpen, setApproveDialogOpen] = useState(false);
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [rejectDialogConfig, setRejectDialogConfig] = useState({
        title: "",
        message: "",
        type: "reject" as "reject" | "remove",
        documentId: "",
    });

    if (!isOpen || !shelterData) return null;

    const handleViewDocument = (document: ShelterDocument) => {
        setSelectedDocument(document);
        setViewDocOpen(true);
    };

    const handleApproveFromDoc = async () => {
        if (selectedDocument) {
            await onApproveDocument(selectedDocument.documentId, true);
            setViewDocOpen(false);
        }
    };

    const handleApproveShelter = () => {
        setApproveDialogOpen(true);
    };

    const handleConfirmApproval = async () => {
        if (shelterId) {
            await onApproveShelter(shelterId, true);
            setApproveDialogOpen(false);
        }
    };

    const handleRejectApplication = () => {
        setRejectDialogConfig({
            title: "Reject Application",
            message: `Are you sure you want to reject ${shelterData.name}'s shelter application? This action cannot be undone.`,
            type: "reject",
            documentId: "",
        });
        setRejectDialogOpen(true);
    };

    const handleRemoveDocument = (document: ShelterDocument) => {
        setRejectDialogConfig({
            title: "Remove Document",
            message: `Are you sure you want to remove the ${document.originalName} document? This action cannot be undone.`,
            type: "remove",
            documentId: document.documentId,
        });
        setRejectDialogOpen(true);
    };

    const handleConfirmReject = async () => {
        if (rejectDialogConfig.type === "reject" && shelterId) {
            await onApproveShelter(shelterId, false);
        } else if (rejectDialogConfig.type === "remove" && rejectDialogConfig.documentId) {
            await onApproveDocument(rejectDialogConfig.documentId, false);
        }
        setRejectDialogOpen(false);
    };

    // Format date to readable format
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Get UI status
    const getUIStatus = (status: string): string => {
        switch (status) {
            case "APPROVED":
            case "ACTIVE":
                return "Active";
            case "REJECTED":
            case "INACTIVE":
                return "Inactive";
            case "PENDING":
                return "Pending";
            default:
                return status;
        }
    };

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
                <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
                    {/* Header */}
                    <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
                        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                            Shelter Details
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
                            Complete information for {shelterData.name}
                        </p>

                        {/* Shelter Information Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Shelter Name
                                </label>
                                <input
                                    type="text"
                                    value={shelterData.name}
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
                                    value={shelterData.admins[0]?.email || "No email"}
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
                                    value={shelterData.address}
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
                                    value={shelterData.phone}
                                    readOnly
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Total Animals
                                </label>
                                <input
                                    type="text"
                                    value={shelterData.animalsNumber.toString()}
                                    readOnly
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Total Transports
                                </label>
                                <input
                                    type="text"
                                    value={shelterData.transportsNumber.toString()}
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
                                    value={getUIStatus(shelterData.status)}
                                    readOnly
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Created Date
                                </label>
                                <input
                                    type="text"
                                    value={formatDate(shelterData.createdAt)}
                                    readOnly
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                <textarea
                                    value={shelterData.description}
                                    readOnly
                                    rows={3}
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Opening Hours
                                </label>
                                <input
                                    type="text"
                                    value={`${shelterData.startTime} - ${shelterData.endTime}`}
                                    readOnly
                                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                                />
                            </div>
                        </div>

                        {/* Verification Documents */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Verification Documents ({shelterData.documents.length})
                            </label>
                            <div className="space-y-3">
                                {shelterData.documents.length > 0 ? (
                                    shelterData.documents.map((document) => (
                                        <div key={document.documentId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                                            <div className="flex items-center gap-2">
                                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                                <div>
                                                    <span className="text-sm text-gray-700">{document.originalName}</span>
                                                    <p className="text-xs text-gray-500">Uploaded: {formatDate(document.createdAt)} • Size: {(document.size / 1024 / 1024).toFixed(2)} MB</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleViewDocument(document)}
                                                    className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
                                                >
                                                    View Document
                                                </button>
                                                <button
                                                    onClick={() => handleRemoveDocument(document)}
                                                    className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500 text-center py-4">No documents available</p>
                                )}
                            </div>
                        </div>

                        {/* Admin Information */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Shelter Admins ({shelterData.admins.length})
                            </label>
                            <div className="space-y-3">
                                {shelterData.admins.map((admin) => (
                                    <div key={admin.id} className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                                        <p className="text-sm font-medium text-gray-900">{admin.name}</p>
                                        <p className="text-sm text-gray-600">{admin.email}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons - Only show if status is PENDING */}
                        {shelterData.status === "PENDING" && (
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleApproveShelter}
                                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
                                >
                                    Approve Shelter
                                </button>
                                <button
                                    onClick={handleRejectApplication}
                                    className="flex-1 px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
                                >
                                    Reject Application
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* View Document Dialog */}
            <ViewDoc
                isOpen={viewDocOpen}
                onClose={() => setViewDocOpen(false)}
                doc={selectedDocument}
                onApprove={handleApproveFromDoc}
            />

            {/* Approve Dialog */}
            <ApproveDialog
                isOpen={approveDialogOpen}
                onClose={() => setApproveDialogOpen(false)}
                onConfirm={handleConfirmApproval}
                shelterName={shelterData.name}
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

export default ShelterDetailsView;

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

// const ShelterDetailsView: React.FC<DriverDetailsViewProps> = ({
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
//       "Shelter License": {
//         type: "Driver License",
//         format: "PDF Document",
//         uploadDate: "October 16, 2025",
//         status: "Pending",
//       },
//       "ID Verifications": {
//         type: "Vehicles Registration",
//         format: "PDF Document",
//         uploadDate: "October 15, 2025",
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
//       message: `Are you sure you want to reject ${driver.name}'s shelter application? This action cannot be undone.`,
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
//       console.log("Shelter application rejected!");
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
//               Shelter Admin Details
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
//               Complete information for Furever Home Foundation {driver.name}
//             </p>

//             {/* Driver Information Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Shelter Name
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
//                   Location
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
//                   Total Animals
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
//                   Total Transport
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
//                   Status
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
//                   Joining Date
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
//                 {/* Shelter License */}
//                 <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="text-sm text-gray-700">Shelter License</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleViewDocument("Shelter License")}
//                       className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleRemoveDocument("Shelter License")}
//                       className="text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 {/* ID Verifications */}
//                 <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="text-sm text-gray-700">ID Verifications</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleViewDocument("ID Verifications")}
//                       className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer"
//                     >
//                       View Document
//                     </button>
//                     <button
//                       onClick={() => handleRemoveDocument("ID Verifications")}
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

// export default ShelterDetailsView;