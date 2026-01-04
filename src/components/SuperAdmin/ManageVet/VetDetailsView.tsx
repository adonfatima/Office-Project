/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { X, Download, ExternalLink } from "lucide-react";

import { useApproveVetMutation, useApproveDocumentMutation } from "@/redux/features/vet/vetApi";

import ApproveDialog from "./ApproveDialog";
import RejectDialog from "./RejectDialog";
import { useAppSelector } from "@/redux/hooks/redux-hook";

const VetDetailsView: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { selectedVet } = useAppSelector((state: any) => state.vets);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [approveVet] = useApproveVetMutation();
  const [approveDocument] = useApproveDocumentMutation();

  if (!isOpen || !selectedVet) return null;

  const handleApproveVet = () => {
    setApproveDialogOpen(true);
  };

  const handleConfirmApproval = async () => {
    try {
      await approveVet({
        vetId: selectedVet.id,
        approved: true
      }).unwrap();
      setApproveDialogOpen(false);
      onClose();
    } catch (error) {
      console.error("Failed to approve vet:", error);
    }
  };

  const handleRejectVet = () => {
    setRejectDialogOpen(true);
  };

  const handleConfirmReject = async () => {
    try {
      await approveVet({
        vetId: selectedVet.id,
        approved: false
      }).unwrap();
      setRejectDialogOpen(false);
      onClose();
    } catch (error) {
      console.error("Failed to reject vet:", error);
    }
  };

  const handleDeleteDocument = async (documentId: string) => {
    if (window.confirm("Are you sure you want to remove this document?")) {
      try {
        await approveDocument({
          documentId,
          body: { approved: false }
        }).unwrap();
      } catch (error) {
        console.error("Failed to delete document:", error);
      }
    }
  };

  const handleDownloadDocument = (url: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewDocument = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Vet Profile - {selectedVet.name}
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
              View vet details, credentials, and verification documents
            </p>

            {/* Vet Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vet Name
                </label>
                <input
                  type="text"
                  value={selectedVet.name}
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
                  value={selectedVet.email}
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
                  value={selectedVet.phone || "N/A"}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  License Number
                </label>
                <input
                  type="text"
                  value={selectedVet.license || "N/A"}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Hours
                </label>
                <input
                  type="text"
                  value={`${selectedVet.startTime} - ${selectedVet.endTime}`}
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
                  value={selectedVet.status}
                  readOnly
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={selectedVet.description || "No description provided"}
                  readOnly
                  rows={3}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 text-sm resize-none"
                />
              </div>
            </div>

            {/* Verification Documents */}
            {selectedVet.documents.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Verification Documents ({selectedVet.documents.length})
                </label>
                <div className="space-y-3">
                  {selectedVet.documents.map((doc: any) => (
                    <div key={doc.documentId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700 block">
                            {doc.name || doc.originalName}
                          </span>
                          <span className="text-xs text-gray-500">
                            {doc.type} • {new Date(doc.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDocument(doc.url)}
                          className="text-blue-600 hover:text-blue-700 p-1 cursor-pointer"
                          title="View Document"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownloadDocument(doc.url, doc.originalName)}
                          className="text-green-600 hover:text-green-700 p-1 cursor-pointer"
                          title="Download Document"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteDocument(doc.documentId)}
                          className="text-red-600 hover:text-red-700 p-1 cursor-pointer"
                          title="Remove Document"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {selectedVet.status === 'PENDING' && (
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleApproveVet}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
                >
                  Approve Vet
                </button>
                <button
                  onClick={handleRejectVet}
                  className="flex-1 px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
                >
                  Reject Application
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Approve Dialog */}
      <ApproveDialog
        isOpen={approveDialogOpen}
        onClose={() => setApproveDialogOpen(false)}
        onConfirm={handleConfirmApproval}
        vetName={selectedVet.name || "Vet"}
      />

      {/* Reject Dialog */}
      <RejectDialog
        isOpen={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        onConfirm={handleConfirmReject}
        title="Reject Vet Application"
        message={`Are you sure you want to reject ${selectedVet.name}'s vet application? This action cannot be undone.`}
        type="reject"
      />
    </>
  );
};

export default VetDetailsView;