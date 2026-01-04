import React, { useState } from "react";
import { Upload, Eye, Trash2 } from "lucide-react";
import { useDeleteDriverDocumentMutation } from "@/redux/features/driver/driverSettingsApi";
import ConfirmDialog from "./dialogs/ConfirmDialog";

interface DocumentsManagementProps {
  documents: any;
  getDocumentStatus: (doc: any) => { text: string; color: string };
  onUploadClick: () => void;
  onViewDocument: (docName: string, docType: string, document: any) => void;
}

const DocumentsManagement: React.FC<DocumentsManagementProps> = ({
  documents,
  getDocumentStatus,
  onUploadClick,
  onViewDocument,
}) => {
  const [deleteDriverDocument, { isLoading: isDeleting }] =
    useDeleteDriverDocumentMutation();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDocType, setSelectedDocType] = useState<string | null>(null);

  const documentTypes = [
    { key: "driverLicense", name: "Driver's License", type: "DRIVER_LICENSE" },
    {
      key: "vehicleRegistration",
      name: "Vehicle Registration",
      type: "VEHICLE_REGISTRATION",
    },
    {
      key: "transportCertificate",
      name: "Transport Certificate",
      type: "TRANSPORT_CERTIFICATE",
    },
  ];

  const handleDeleteClick = (docType: string) => {
    setSelectedDocType(docType);
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDocType) return;

    try {
      await deleteDriverDocument(selectedDocType).unwrap();
      // optional: show success toast here
    } catch (err: any) {
      console.error(err);
      // optional: show error toast here
    } finally {
      setDialogOpen(false);
      setSelectedDocType(null);
    }
  };

  return (
    <>
      <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Documents & Certificates
          </h2>
          <button
            type="button"
            onClick={onUploadClick}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 justify-center sm:justify-start"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
        </div>

        <div className="space-y-4">
          {documentTypes.map((docType) => {
            const document = documents?.[docType.key];
            const status = getDocumentStatus(document);

            return (
              <div
                key={docType.key}
                className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">
                      {docType.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-semibold ${status.color}`}>
                        {status.text}
                      </span>
                      {document?.uploadedAt && (
                        <span className="text-xs text-gray-500">
                          • Uploaded{" "}
                          {new Date(document.uploadedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {document?.id ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onViewDocument(docType.name, docType.type, document)
                        }
                        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(docType.type)}
                        disabled={isDeleting}
                        className="px-3 py-1.5 border border-red-300 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={onUploadClick}
                      className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={dialogOpen}
        title="Delete Document?"
        description="Are you sure you want to delete this document? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDialogOpen(false)}
      />
    </>
  );
};

export default DocumentsManagement;
