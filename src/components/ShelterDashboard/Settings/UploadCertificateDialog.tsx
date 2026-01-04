import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';

interface UploadCertificateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (name: string, type: string, file: File) => void;
}

const UploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess 
}) => {
  const [formData, setFormData] = useState({
    name: 'my-document.pdf', // Changed from certificateName to name
    type: 'PDF', // Changed from certificateType to type
    file: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }

      // Validate file type
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('Only PDF, JPG, and PNG files are allowed');
        return;
      }

      setFormData({ ...formData, file: file });
      if (error) setError(null);
    }
  };

  const handleUpload = async () => {
    // Validate form
    if (!formData.name.trim()) {
      setError('Certificate name is required');
      return;
    }
    
    if (!formData.type.trim()) {
      setError('Certificate type is required');
      return;
    }
    
    if (!formData.file) {
      setError('Please select a file to upload');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Call the success callback with the form data
      onSuccess(formData.name, formData.type, formData.file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload certificate');
      // Don't close on error
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      type: '',
      file: null
    });
    setError(null);
    onClose();
  };

  const getFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const documentTypes = [
    { value: 'PDF', label: 'PDF Document' },
    { value: 'LICENSE', label: 'License' },
    { value: 'CERTIFICATE', label: 'Certificate' },
    { value: 'INSURANCE', label: 'Insurance' },
    { value: 'REGISTRATION', label: 'Registration' },
    { value: 'PERMIT', label: 'Permit' },
    { value: 'OTHER', label: 'Other Document' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={isSubmitting ? undefined : onClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
        {/* Close Button */}
        <button
          onClick={handleReset}
          disabled={isSubmitting}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Upload Certificate</h2>
          <p className="text-sm text-gray-500 mt-1">Upload relevant licenses and certifications</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Form */}
        <div className="space-y-4">
          {/* Certificate Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name" // Changed from certificateName to name
              value={formData.name}
              onChange={handleInputChange}
              placeholder="E.g., Shelter Business License"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            />
          </div>

          {/* Certificate Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Certificate Type <span className="text-red-500">*</span>
            </label>
            <select
              name="type" // Changed from certificateType to type
              value={formData.type}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-pointer bg-white appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
                paddingRight: '2.5rem'
              }}
              disabled={isSubmitting}
            >
              <option value="">Select Type</option>
              {documentTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Certificate <span className="text-red-500">*</span>
            </label>
            <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              formData.file 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-500'
            }`}>
              <input
                type="file"
                id="fileUpload"
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
                disabled={isSubmitting}
              />
              <label 
                htmlFor="fileUpload" 
                className={`cursor-pointer ${isSubmitting ? 'pointer-events-none opacity-50' : ''}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Upload className="w-6 h-6 text-gray-500" />
                  </div>
                  
                  {formData.file ? (
                    <>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
                          {formData.file.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {getFileSize(formData.file.size)} • {formData.file.type.split('/')[1].toUpperCase()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFormData({ ...formData, file: null });
                        }}
                        className="mt-2 text-sm text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isSubmitting}
                      >
                        Remove file
                      </button>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Supported formats: PDF, JPG, PNG (Max 5MB)
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleReset}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={isSubmitting || !formData.name || !formData.type || !formData.file}
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg 
                    className="animate-spin h-4 w-4 text-white" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                  >
                    <circle 
                      className="opacity-25" 
                      cx="12" 
                      cy="12" 
                      r="10" 
                      stroke="currentColor" 
                      strokeWidth="4"
                    ></circle>
                    <path 
                      className="opacity-75" 
                      fill="currentColor" 
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Uploading...
                </>
              ) : (
                'Upload Certificate'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadCertificateDialog;

























// import React, { useState } from 'react';
// import { X, Upload } from 'lucide-react';

// interface UploadCertificateDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess: (name: string, type: string, file: File) => void;
// }

// const UploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({ 
//   isOpen, 
//   onClose, 
//   onSuccess 
// }) => {
//   const [formData, setFormData] = useState({
//     certificateName: '',
//     certificateType: '',
//     file: null as File | null
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     if (error) setError(null);
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const file = e.target.files[0];
      
//       // Validate file size (max 5MB)
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size must be less than 5MB');
//         return;
//       }

//       // Validate file type
//       const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
//       if (!validTypes.includes(file.type)) {
//         setError('Only PDF, JPG, and PNG files are allowed');
//         return;
//       }

//       setFormData({ ...formData, file: file });
//       if (error) setError(null);
//     }
//   };

//   const handleUpload = async () => {
//     // Validate form
//     if (!formData.certificateName.trim()) {
//       setError('Certificate name is required');
//       return;
//     }
    
//     if (!formData.certificateType.trim()) {
//       setError('Certificate type is required');
//       return;
//     }
    
//     if (!formData.file) {
//       setError('Please select a file to upload');
//       return;
//     }

//     setIsSubmitting(true);
//     setError(null);

//     try {
//       // Call the success callback with the form data
//       onSuccess(formData.certificateName, formData.certificateType, formData.file);
      
//       // Reset form
//       setFormData({
//         certificateName: '',
//         certificateType: '',
//         file: null
//       });
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Failed to upload certificate');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleReset = () => {
//     setFormData({
//       certificateName: '',
//       certificateType: '',
//       file: null
//     });
//     setError(null);
//     onClose();
//   };

//   const getFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const documentTypes = [
//     { value: 'PDF', label: 'PDF Document' },
//     { value: 'LICENSE', label: 'License' },
//     { value: 'CERTIFICATE', label: 'Certificate' },
//     { value: 'INSURANCE', label: 'Insurance' },
//     { value: 'REGISTRATION', label: 'Registration' },
//     { value: 'PERMIT', label: 'Permit' },
//     { value: 'OTHER', label: 'Other Document' }
//   ];

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={isSubmitting ? undefined : onClose}
//       />
      
//       {/* Dialog */}
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
//         {/* Close Button */}
//         <button
//           onClick={handleReset}
//           disabled={isSubmitting}
//           className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <X className="w-5 h-5 text-gray-500" />
//         </button>

//         {/* Header */}
//         <div className="mb-6">
//           <h2 className="text-xl font-bold text-gray-900">Upload Certificate</h2>
//           <p className="text-sm text-gray-500 mt-1">Upload relevant licenses and certifications</p>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
//             <p className="text-sm text-red-600">{error}</p>
//           </div>
//         )}

//         {/* Form */}
//         <div className="space-y-4">
//           {/* Certificate Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Certificate Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="certificateName"
//               value={formData.certificateName}
//               onChange={handleInputChange}
//               placeholder="E.g., Shelter Business License"
//               className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={isSubmitting}
//             />
//           </div>

//           {/* Certificate Type */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Certificate Type <span className="text-red-500">*</span>
//             </label>
//             <select
//               name="certificateType"
//               value={formData.certificateType}
//               onChange={handleInputChange}
//               className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-pointer bg-white appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
//               style={{
//                 backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
//                 backgroundPosition: 'right 0.5rem center',
//                 backgroundRepeat: 'no-repeat',
//                 backgroundSize: '1.5em 1.5em',
//                 paddingRight: '2.5rem'
//               }}
//               disabled={isSubmitting}
//             >
//               <option value="">Select Type</option>
//               {documentTypes.map((type) => (
//                 <option key={type.value} value={type.value}>
//                   {type.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* File Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Upload Certificate <span className="text-red-500">*</span>
//             </label>
//             <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
//               formData.file 
//                 ? 'border-blue-500 bg-blue-50' 
//                 : 'border-gray-300 hover:border-blue-500'
//             }`}>
//               <input
//                 type="file"
//                 id="fileUpload"
//                 onChange={handleFileChange}
//                 className="hidden"
//                 accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/jpg,image/png"
//                 disabled={isSubmitting}
//               />
//               <label 
//                 htmlFor="fileUpload" 
//                 className={`cursor-pointer ${isSubmitting ? 'pointer-events-none opacity-50' : ''}`}
//               >
//                 <div className="flex flex-col items-center gap-2">
//                   <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
//                     <Upload className="w-6 h-6 text-gray-500" />
//                   </div>
                  
//                   {formData.file ? (
//                     <>
//                       <div className="text-center">
//                         <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
//                           {formData.file.name}
//                         </p>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {getFileSize(formData.file.size)} • {formData.file.type.split('/')[1].toUpperCase()}
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setFormData({ ...formData, file: null });
//                         }}
//                         className="mt-2 text-sm text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
//                         disabled={isSubmitting}
//                       >
//                         Remove file
//                       </button>
//                     </>
//                   ) : (
//                     <>
//                       <div>
//                         <p className="text-sm font-medium text-gray-700">
//                           Click to upload or drag and drop
//                         </p>
//                         <p className="text-xs text-gray-500 mt-1">
//                           Supported formats: PDF, JPG, PNG (Max 5MB)
//                         </p>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </label>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               onClick={handleReset}
//               disabled={isSubmitting}
//               className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleUpload}
//               disabled={isSubmitting || !formData.certificateName || !formData.certificateType || !formData.file}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//             >
//               {isSubmitting ? (
//                 <>
//                   <svg 
//                     className="animate-spin h-4 w-4 text-white" 
//                     xmlns="http://www.w3.org/2000/svg" 
//                     fill="none" 
//                     viewBox="0 0 24 24"
//                   >
//                     <circle 
//                       className="opacity-25" 
//                       cx="12" 
//                       cy="12" 
//                       r="10" 
//                       stroke="currentColor" 
//                       strokeWidth="4"
//                     ></circle>
//                     <path 
//                       className="opacity-75" 
//                       fill="currentColor" 
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     ></path>
//                   </svg>
//                   Uploading...
//                 </>
//               ) : (
//                 'Upload Certificate'
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UploadCertificateDialog;












// import React, { useState } from 'react';
// import { X, Upload } from 'lucide-react';

// interface UploadCertificateDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess: (name: string, type: string, file: File) => void;
// }

// const UploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({ isOpen, onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     certificateName: '',
//     certificateType: '',
//     file: null as File | null
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFormData({ ...formData, file: e.target.files[0] });
//     }
//   };

//   const handleUpload = () => {
//     if (formData.certificateName && formData.certificateType && formData.file) {
//       onSuccess(formData.certificateName, formData.certificateType, formData.file);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     // ... same JSX structure as before
//     // Update the onSuccess call in the handleUpload function
//   );
// };

// export default UploadCertificateDialog;

// import React, { useState } from 'react';
// import { X, Upload } from 'lucide-react';

// interface UploadCertificateDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const UploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({ isOpen, onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     certificateName: '',
//     certificateType: '',
//     file: null as File | null
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFormData({ ...formData, file: e.target.files[0] });
//     }
//   };

//   const handleUpload = () => {
//     if (formData.certificateName && formData.certificateType && formData.file) {
//       onSuccess();
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={onClose}
//       />
      
//       {/* Dialog */}
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//         >
//           <X className="w-5 h-5 text-gray-500" />
//         </button>

//         {/* Header */}
//         <div className="mb-6">
//           <h2 className="text-xl font-bold text-gray-900">Upload Certificate</h2>
//           <p className="text-sm text-gray-500 mt-1">Upload relevant licenses and certifications</p>
//         </div>

//         {/* Form */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Certificate Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Certificate Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="certificateName"
//                 value={formData.certificateName}
//                 onChange={handleInputChange}
//                 placeholder="Ester Shelter License"
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//               />
//             </div>

//             {/* Certificate Type */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Certificate Type <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="certificateType"
//                 value={formData.certificateType}
//                 onChange={handleInputChange}
//                 placeholder="Shelter License"
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//               />
//             </div>
//           </div>

//           {/* File Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Upload Certificates <span className="text-red-500">*</span>
//             </label>
//             <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
//               <input
//                 type="file"
//                 id="fileUpload"
//                 onChange={handleFileChange}
//                 className="hidden"
//                 accept=".pdf,.jpg,.jpeg,.png"
//               />
//               <label htmlFor="fileUpload" className="cursor-pointer">
//                 <div className="flex flex-col items-center gap-2">
//                   <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
//                     <Upload className="w-6 h-6 text-gray-500" />
//                   </div>
//                   <p className="text-sm font-medium text-gray-700">
//                     {formData.file ? formData.file.name : 'Upload your Certificate'}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     Supported formats: PDF, JPG, PNG (Max 5MB)
//                   </p>
//                 </div>
//               </label>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               onClick={onClose}
//               className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleUpload}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//             >
//               Upload
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UploadCertificateDialog;
