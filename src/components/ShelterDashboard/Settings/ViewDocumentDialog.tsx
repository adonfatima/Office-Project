
import React from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

interface ViewDocumentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
  documentType: string;
  uploadDate: string;
  verificationStatus: string;
  documentUrl: string;
}

const ViewDocumentDialog: React.FC<ViewDocumentDialogProps> = ({ 
  isOpen, 
  onClose, 
  documentName,
  documentType,
  uploadDate,
  verificationStatus,
  documentUrl
}) => {
  const [zoom, setZoom] = React.useState(100);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 25);
  };

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 25);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{documentName}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Document Info */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-5">
            {/* Document Type */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Document Type</h3>
              <div className="border border-gray-300 rounded-lg p-3 bg-white">
                <p className="text-sm text-gray-700">{documentType}</p>
              </div>
            </div>

            {/* Upload Date */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Upload Date</h3>
              <div className="border border-gray-300 rounded-lg p-3 bg-white">
                <p className="text-sm text-gray-700">{uploadDate}</p>
              </div>
            </div>

            {/* Verification Status */}
            <div className="col-span-2">
              <h3 className="text-base font-semibold text-gray-900 mb-2">Verification Status</h3>
              <div className="border border-gray-300 rounded-lg p-3 bg-white">
                <p className="text-sm text-gray-700">{verificationStatus}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Document Viewer */}
        <div className="px-6 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-base font-semibold text-gray-900">Document Viewer</span>
            </div>
            
            {/* Zoom Controls */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-gray-600" />
              </button>
              <span className="text-sm font-semibold text-blue-600 min-w-[45px] text-center">
                {zoom}%
              </span>
              <button 
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Document Preview */}
        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex items-center justify-center">
            {documentUrl ? (
              documentUrl.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                <img 
                  src={documentUrl}
                  alt={documentName}
                  style={{ width: `${zoom}%` }}
                  className="h-auto object-contain rounded"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `
                      <div class="text-center p-8">
                        <svg class="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p class="text-sm text-gray-500">Document preview not available</p>
                        <a href="${documentUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline text-sm mt-2 inline-block">
                          Download Document
                        </a>
                      </div>
                    `;
                  }}
                />
              ) : (
                <div className="text-center p-8">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm text-gray-500 mb-2">Preview not available for this file type</p>
                  <a 
                    href={documentUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors inline-block"
                  >
                    Download Document
                  </a>
                </div>
              )
            ) : (
              <div className="text-center p-8">
                <p className="text-sm text-gray-500">No document available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDocumentDialog;




































// import React from 'react';
// import certificateImage from '../../../assets/c.jpg';
// import { X, ZoomIn, ZoomOut } from 'lucide-react';

// interface ViewDocumentDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   documentName: string;
//   documentType: string;
//   uploadDate: string;
//   verificationStatus: string;
// }

// const ViewDocumentDialog: React.FC<ViewDocumentDialogProps> = ({ 
//   isOpen, 
//   onClose, 
//   documentName,
//   documentType,
//   uploadDate,
//   verificationStatus
// }) => {
//   const [zoom, setZoom] = React.useState(100);

//   if (!isOpen) return null;

//   const handleZoomIn = () => {
//     if (zoom < 200) setZoom(zoom + 25);
//   };

//   const handleZoomOut = () => {
//     if (zoom > 50) setZoom(zoom - 25);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={onClose}
//       />
      
//       {/* Dialog */}
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl">
//         {/* Header */}
//         <div className="flex items-center justify-between p-5 border-b border-gray-200">
//           <h2 className="text-xl font-bold text-gray-900">{documentName}</h2>
//           <button
//             onClick={onClose}
//             className="p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//           >
//             <X className="w-5 h-5 text-gray-500" />
//           </button>
//         </div>

//         {/* Document Info - 2 Column Grid with borders */}
//         <div className="p-6">
//           <div className="grid grid-cols-2 gap-5">
//             {/* Document Type */}
//             <div>
//               <h3 className="text-base font-semibold text-gray-900 mb-2">Document Type</h3>
//               <div className="border border-gray-300 rounded-lg p-3 bg-white">
//                 <p className="text-sm text-gray-700">{documentType}</p>
//               </div>
//             </div>

//             {/* File Format */}
//             <div>
//               <h3 className="text-base font-semibold text-gray-900 mb-2">File Format</h3>
//               <div className="border border-gray-300 rounded-lg p-3 bg-white">
//                 <p className="text-sm text-gray-700">PDF Document</p>
//               </div>
//             </div>

//             {/* Upload Date */}
//             <div>
//               <h3 className="text-base font-semibold text-gray-900 mb-2">Upload Date</h3>
//               <div className="border border-gray-300 rounded-lg p-3 bg-white">
//                 <p className="text-sm text-gray-700">{uploadDate}</p>
//               </div>
//             </div>

//             {/* Verification Status */}
//             <div>
//               <h3 className="text-base font-semibold text-gray-900 mb-2">Verification Status</h3>
//               <div className="border border-gray-300 rounded-lg p-3 bg-white">
//                 <p className="text-sm text-gray-700">{verificationStatus}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Document Viewer Header */}
//         <div className="px-6 pb-3">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               <span className="text-base font-semibold text-gray-900">Document Viewer</span>
//             </div>
            
//             {/* Zoom Controls */}
//             <div className="flex items-center gap-2">
//               <button 
//                 onClick={handleZoomOut}
//                 className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//                 title="Zoom Out"
//               >
//                 <ZoomOut className="w-4 h-4 text-gray-600" />
//               </button>
//               <span className="text-sm font-semibold text-blue-600 min-w-[45px] text-center">
//                 {zoom}%
//               </span>
//               <button 
//                 onClick={handleZoomIn}
//                 className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//                 title="Zoom In"
//               >
//                 <ZoomIn className="w-4 h-4 text-gray-600" />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Document Preview - No Scroll, Fixed */}
//         <div className="px-6 pb-6">
//           <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex items-center justify-center">
//             <img 
//               src={certificateImage} 
//               alt={documentName}
//               style={{ width: `${zoom}%` }}
//               className="h-auto object-contain rounded"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDocumentDialog;