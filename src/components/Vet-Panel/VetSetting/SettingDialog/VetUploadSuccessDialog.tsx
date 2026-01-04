
import React from 'react';
import { X } from 'lucide-react';

interface UploadSuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const VetUploadSuccessDialog: React.FC<UploadSuccessDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M5 13l4 4L19 7" 
              />
            </svg>
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Uploaded Successfully</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your License has been Submitted for Verification.<br />
            You'll be notified Once it gets approval.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Back to Settings
        </button>
      </div>
    </div>
  );
};

export default VetUploadSuccessDialog;









// import React from 'react';
// import { X } from 'lucide-react';

// interface UploadSuccessDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const VetUploadSuccessDialog: React.FC<UploadSuccessDialogProps> = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={onClose}
//       />
      
//       {/* Dialog */}
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm p-8">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//         >
//           <X className="w-5 h-5 text-gray-500" />
//         </button>

//         {/* Success Icon */}
//         <div className="flex justify-center mb-6">
//           <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
//             <svg 
//               className="w-8 h-8 text-white" 
//               fill="none" 
//               viewBox="0 0 24 24" 
//               stroke="currentColor"
//             >
//               <path 
//                 strokeLinecap="round" 
//                 strokeLinejoin="round" 
//                 strokeWidth={3} 
//                 d="M5 13l4 4L19 7" 
//               />
//             </svg>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="text-center mb-6">
//           <h3 className="text-lg font-bold text-gray-900 mb-2">Uploaded Successfully</h3>
//           <p className="text-sm text-gray-600 leading-relaxed">
//             Your License has been Submitted for Verification.<br />
//             You'll be notified Once it gets approval.
//           </p>
//         </div>

//         {/* Button */}
//         <button
//           onClick={onClose}
//           className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//         >
//           Back to Settings
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VetUploadSuccessDialog;
