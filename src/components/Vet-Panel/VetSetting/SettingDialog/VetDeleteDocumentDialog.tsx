import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useDeleteVetDocumentMutation } from "@/redux/features/vet/vetSettingsApi";

export interface DeleteDocumentDialogProps {
  isOpen: boolean;
  documentId: string;
  documentName: string;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

const VetDeleteDocumentDialog: React.FC<DeleteDocumentDialogProps> = ({
  isOpen,
  documentId,
  documentName,
  onClose,
  onConfirm,
}) => {
  const [deleteDocument] = useDeleteVetDocumentMutation();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await deleteDocument(documentId).unwrap();
      await onConfirm();
    } catch (error) {
      console.error("Failed to delete document:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Remove Document</h3>
          <p className="text-sm text-gray-600 mt-2">
            <strong>{documentName}</strong> will be permanently deleted.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleConfirm}
            disabled={isDeleting}
            className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VetDeleteDocumentDialog;










// import React from 'react';
// import { AlertTriangle } from 'lucide-react';
// interface DeleteDocumentDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onConfirm: () => void;
//   documentName: string;
// }

// const VetDeleteDocumentDialog: React.FC<DeleteDocumentDialogProps> = ({ 
//   isOpen, 
//   onClose, 
//   onConfirm,
//   documentName 
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={onClose}
//       />
      
//       {/* Dialog */}
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
//         {/* Warning Icon */}
//         <div className="flex justify-center mb-4">
//           <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
//             <AlertTriangle className="w-6 h-6 text-red-600" />
//           </div>
//         </div>

//         {/* Content */}
//         <div className="text-center mb-6">
//           <h3 className="text-lg font-bold text-gray-900 mb-2">Remove Documents</h3>
//           <p className="text-sm text-gray-600 leading-relaxed">
//             <strong>{documentName}</strong> Once Removed it can not be retrieved.
//           </p>
//         </div>

//         {/* Buttons */}
//         <div className="flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onConfirm}
//             className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VetDeleteDocumentDialog;