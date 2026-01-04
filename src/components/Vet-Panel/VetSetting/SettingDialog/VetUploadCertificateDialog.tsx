import React, { useState } from "react";

export interface UploadCertificateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (name: string, type: string, file: File) => void;
}

const VetUploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [file, setFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!file) return;
    onSuccess(name, type, file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Upload Certificate
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Certificate Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <input
            type="text"
            placeholder="Certificate Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-sm"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-md text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm"
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default VetUploadCertificateDialog;






// // src/components/Vet-Panel/VetSetting/SettingDialog/VetUploadCertificateDialog.tsx
// import React, { useState } from "react";
// import { X, Upload } from "lucide-react";
// // import { useUploadVetDocumentMutation } from "@/redux/features/vet/vetSettingsApi";
// import { useUploadVetDocumentMutation } from '@/redux/features/vet/vetSettingsApi';

// interface UploadCertificateDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const VetUploadCertificateDialog: React.FC<UploadCertificateDialogProps> = ({ 
//   isOpen, 
//   onClose,  
//   onSuccess 
// }) => {
//   const [uploadDocument] = useUploadVetDocumentMutation();
//   const [formData, setFormData] = useState({
//     certificateName: "",
//     certificateType: "",
//     file: null as File | null,
//   });
//   const [isUploading, setIsUploading] = useState(false);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFormData({ ...formData, file: e.target.files[0] });
//     }
//   };

//   const handleUpload = async () => {
//     if (!formData.certificateName || !formData.certificateType || !formData.file) {
//       alert("Please fill all required fields");
//       return;
//     }

//     setIsUploading(true);
//     try {
//       await uploadDocument({
//         name: formData.certificateName,
//         type: formData.certificateType,
//         document: formData.file,
//       }).unwrap();
      
//       onSuccess();
//       setFormData({
//         certificateName: "",
//         certificateType: "",
//         file: null,
//       });
//     } catch (error) {
//       console.error("Failed to upload document:", error);
//       alert("Failed to upload document. Please try again.");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
//         onClick={onClose}
//       />
      
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//         >
//           <X className="w-5 h-5 text-gray-500" />
//         </button>

//         <div className="mb-6">
//           <h2 className="text-xl font-bold text-gray-900">Upload Certificate</h2>
//           <p className="text-sm text-gray-500 mt-1">Upload relevant licenses and certifications</p>
//         </div>

//         <div className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Certificate Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="certificateName"
//                 value={formData.certificateName}
//                 onChange={handleInputChange}
//                 placeholder="Medical License"
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Certificate Type <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="certificateType"
//                 value={formData.certificateType}
//                 onChange={handleInputChange}
//                 placeholder="License"
//                 className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//               />
//             </div>
//           </div>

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
//                     {formData.file ? formData.file.name : "Upload your Certificate"}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     Supported formats: PDF, JPG, PNG (Max 5MB)
//                   </p>
//                 </div>
//               </label>
//             </div>
//           </div>

//           <div className="flex gap-3 pt-4">
//             <button
//               onClick={onClose}
//               disabled={isUploading}
//               className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleUpload}
//               disabled={isUploading || !formData.certificateName || !formData.certificateType || !formData.file}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {isUploading ? "Uploading..." : "Upload"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VetUploadCertificateDialog;

