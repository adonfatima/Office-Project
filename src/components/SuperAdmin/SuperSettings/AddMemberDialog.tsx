/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useInviteAdminMutation } from '@/redux/features/superAdminSettings/superAdminSettingsApi';
import { useAppSelector } from '@/redux/hooks/redux-hook';

interface AddMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: any) => void;
  isLoading?: boolean;
}

const AddMemberDialog: React.FC<AddMemberDialogProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess,
  isLoading = false 
}) => {
  const [inviteAdmin, { isLoading: isInviting }] = useInviteAdminMutation();
  const { user } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: 'ADMIN' // Default role
  });

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    role?: string;
  }>({});

  const [submitError, setSubmitError] = useState<string>('');

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (isOpen) {
      resetForm();
    }
  }, [isOpen]);

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      role: 'ADMIN'
    });
    setErrors({});
    setSubmitError('');
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.role) {
      newErrors.role = 'Please select a role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // Prepare payload for API
      const payload = {
        name: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        role: formData.role as 'ADMIN' | 'SUPER_ADMIN'
      };

      // Call API
      const response = await inviteAdmin(payload).unwrap();
      
      if (response.success) {
        // Call success callback with response data
        onSuccess(response.data);
        
        // Close dialog after successful submission
        setTimeout(() => {
          onClose();
        }, 500);
      } else {
        setSubmitError(response.message || 'Failed to invite admin');
      }
    } catch (error: any) {
      console.error('Error inviting admin:', error);
      
      // Handle specific error messages from API
      if (error?.data?.message) {
        setSubmitError(error.data.message);
      } else if (error?.status === 409) {
        setSubmitError('This email is already registered');
      } else if (error?.status === 400) {
        setSubmitError('Invalid input data');
      } else {
        setSubmitError('Failed to invite admin. Please try again.');
      }
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  const isSubmitting = isLoading || isInviting;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={handleClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Invite New Admin</h2>
          <p className="text-sm text-gray-500 mt-1">
            {user?.role === 'SUPER_ADMIN' 
              ? 'Invite new administrators to manage the system' 
              : 'Invite new team members'}
          </p>
        </div>

        {/* Error Message */}
        {submitError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {submitError}
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                disabled={isSubmitting}
                placeholder="Saimor Alam"
                className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm ${
                  errors.fullName ? 'border-red-300' : 'border-gray-300'
                } ${isSubmitting ? 'bg-gray-50 cursor-not-allowed' : 'cursor-text'}`}
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isSubmitting}
                placeholder="saimorux@gmail.com"
                className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                } ${isSubmitting ? 'bg-gray-50 cursor-not-allowed' : 'cursor-text'}`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assign Role <span className="text-red-500">*</span>
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                disabled={isSubmitting}
                className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm appearance-none ${
                  errors.role ? 'border-red-300' : 'border-gray-300'
                } ${isSubmitting ? 'bg-gray-50 cursor-not-allowed' : 'cursor-pointer'}`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                  paddingRight: '2.5rem'
                }}
              >
                <option value="">Select Role</option>
                {user?.role === 'SUPER_ADMIN' && (
                  <option value="SUPER_ADMIN">Super Admin</option>
                )}
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="STAFF">Staff</option>
              </select>
              {errors.role && (
                <p className="mt-1 text-sm text-red-600">{errors.role}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                {formData.role === 'SUPER_ADMIN' 
                  ? 'Full system access with all permissions'
                  : formData.role === 'ADMIN'
                  ? 'Can manage users and settings'
                  : formData.role === 'MANAGER'
                  ? 'Can manage daily operations'
                  : formData.role === 'STAFF'
                  ? 'Limited access for basic tasks'
                  : 'Select a role to see description'}
              </p>
            </div>

            {/* Note */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700">
                <span className="font-semibold">Note:</span> An invitation email will be sent to the provided email address with instructions to set up their account.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Inviting...
                  </>
                ) : (
                  'Invite Member'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberDialog;











// import React, { useState } from 'react';
// import { X } from 'lucide-react';

// interface AddMemberDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const AddMemberDialog: React.FC<AddMemberDialogProps> = ({ isOpen, onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     role: ''
//   });

//   const handleSubmit = () => {
//     if (formData.fullName && formData.email && formData.role) {
//       onSuccess();
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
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
//       <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
//         >
//           <X className="w-5 h-5 text-gray-500" />
//         </button>

//         {/* Header */}
//         <div className="mb-6">
//           <h2 className="text-xl font-bold text-gray-900">Add New Member</h2>
//           <p className="text-sm text-gray-500 mt-1">Create a new administrator account for your shelter</p>
//         </div>

//         {/* Form Fields */}
//         <div className="space-y-4">
//           {/* Full Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Member Full Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleInputChange}
//               placeholder="Saimor Alam"
//               className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Email Address <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               placeholder="saimorux@gmail.com"
//               className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-text"
//             />
//           </div>

//           {/* Role */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Assign Role <span className="text-red-500">*</span>
//             </label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleInputChange}
//               className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm cursor-pointer bg-white appearance-none"
//               style={{
//                 backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
//                 backgroundPosition: 'right 0.5rem center',
//                 backgroundRepeat: 'no-repeat',
//                 backgroundSize: '1.5em 1.5em',
//                 paddingRight: '2.5rem'
//               }}
//             >
//               <option value="">Select Role</option>
//               <option value="admin">Admin</option>
//               <option value="manager">Manager</option>
//               <option value="staff">Staff</option>
//             </select>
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
//               onClick={handleSubmit}
//               className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//             >
//               Add Member
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddMemberDialog;
