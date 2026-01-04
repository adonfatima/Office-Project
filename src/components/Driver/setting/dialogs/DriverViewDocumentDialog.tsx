import React, { useState } from "react";
import { X, ZoomIn, ZoomOut, Download, Loader2 } from "lucide-react";

interface ViewDocumentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
  documentType: string;
  uploadDate: string;
  verificationStatus: string;
  documentUrl: string;
}

const DriverViewDocumentDialog: React.FC<ViewDocumentDialogProps> = ({
  isOpen,
  onClose,
  documentName,
  documentType,
  uploadDate,
  verificationStatus,
  documentUrl,
}) => {
  const [zoom, setZoom] = useState(100);
  const [isLoading, setIsLoading] = useState(true);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 25);
  };

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 25);
  };

  const handleDownload = () => {
    if (documentUrl) {
      const link = document.createElement("a");
      link.href = documentUrl;
      link.download = documentName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const getFileType = (url: string) => {
    if (url.includes(".pdf")) return "PDF Document";
    if (url.includes(".jpg") || url.includes(".jpeg")) return "JPEG Image";
    if (url.includes(".png")) return "PNG Image";
    return "Document";
  };

  const isImage =
    documentUrl &&
    (documentUrl.includes(".jpg") ||
      documentUrl.includes(".jpeg") ||
      documentUrl.includes(".png"));
  const isPDF = documentUrl && documentUrl.includes(".pdf");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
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
              <h2 className="text-xl font-bold text-gray-900">
                {documentName}
              </h2>
              <p className="text-sm text-gray-500">{documentType}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Document Info */}
        <div className="p-6 border-b border-gray-200 flex-shrink-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Document Type
              </h3>
              <p className="text-sm font-semibold text-gray-900">
                {documentType}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                File Format
              </h3>
              <p className="text-sm font-semibold text-gray-900">
                {documentUrl ? getFileType(documentUrl) : "N/A"}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Upload Date
              </h3>
              <p className="text-sm font-semibold text-gray-900">
                {uploadDate}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    verificationStatus === "Verified"
                      ? "bg-green-500"
                      : verificationStatus === "Pending Review"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                />
                <p className="text-sm font-semibold text-gray-900">
                  {verificationStatus}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Document Viewer */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Controls */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={handleDownload}
                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomOut}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-gray-600" />
              </button>
              <span className="text-sm font-semibold text-blue-600 min-w-[60px] text-center">
                {zoom}%
              </span>
              <button
                onClick={handleZoomIn}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Document Preview */}
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <div className="flex items-center justify-center min-h-full">
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                </div>
              )}

              {isImage ? (
                <img
                  src={documentUrl}
                  alt={documentName}
                  style={{ width: `${zoom}%` }}
                  className="h-auto object-contain rounded-lg shadow-lg"
                  onLoad={() => setIsLoading(false)}
                  onError={() => setIsLoading(false)}
                />
              ) : isPDF ? (
                <div className="w-full h-full">
                  <iframe
                    src={`${documentUrl}#zoom=${zoom}`}
                    title={documentName}
                    className="w-full h-full min-h-[500px] border-0 rounded-lg shadow-lg"
                    onLoad={() => setIsLoading(false)}
                  />
                </div>
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600">
                    Preview not available for this file type
                  </p>
                  <a
                    href={documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Open in New Tab
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverViewDocumentDialog;
