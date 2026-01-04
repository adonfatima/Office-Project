import React from "react";

interface ApproveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  driverName: string;
}

const ApproveDialog: React.FC<ApproveDialogProps> = ({
  isOpen,
  // onClose,
  onConfirm,
  driverName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-md shadow-2xl relative">
        {/* Content */}
        <div className="p-6 text-center">
          {/* Success Icon */}
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Approval Successful
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            {driverName} has been successfully approved.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApproveDialog;

// import React from "react";

// interface ApproveDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onConfirm: () => void;
//   shelterName: string;
// }

// const ApproveDialog: React.FC<ApproveDialogProps> = ({
//   isOpen,
//   onClose,
//   onConfirm,
//   shelterName,
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
//       <div className="bg-white rounded-lg w-full max-w-md shadow-2xl relative">
//         {/* Content */}
//         <div className="p-6 text-center">
//           {/* Success Icon */}
//           <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
//             <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//             </svg>
//           </div>

//           <h2 className="text-xl font-semibold text-gray-900 mb-2">
//             Approve Shelter
//           </h2>
//           <p className="text-sm text-gray-600 mb-6">
//             Are you sure you want to approve <br />
//             <span className="font-medium text-gray-900">{shelterName}?</span> This will allow them <br />
//             access to transport services.
//           </p>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-3">
//             <button
//               onClick={onClose}
//               className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={onConfirm}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
//             >
//               Confirm
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ApproveDialog;