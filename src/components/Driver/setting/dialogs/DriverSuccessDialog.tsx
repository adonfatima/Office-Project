
import React from 'react';
import { X } from 'lucide-react';

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const DriverSuccessDialog: React.FC<SuccessDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center relative">
            {/* Badge Shape */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 64">
              <path
                d="M32 4 L36 12 L45 11 L44 20 L52 24 L48 32 L52 40 L44 44 L45 53 L36 52 L32 60 L28 52 L19 53 L20 44 L12 40 L16 32 L12 24 L20 20 L19 11 L28 12 Z"
                fill="#2563eb"
              />
            </svg>
            <svg 
              className="w-8 h-8 text-white relative z-10" 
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

        {/* Message */}
        {/* <div className="text-center mb-6">
          <p className="text-gray-900 text-base leading-relaxed">
            An invitation email will be sent to the new admin with login instructions.
          </p>
        </div> */}

        {/* Button */}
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

export default DriverSuccessDialog;