/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/DriverSubmitApplication.tsx
import logo from "@/assets/Logo/LogoMain.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, AppRootState } from "@/redux/store";
import { useRegisterDriverMutation } from "@/redux/features/driver/driverRegApi";
import { useState, useEffect } from "react";
import { setRegistrationError, setRegistrationLoading, setRegistrationSuccess } from "@/redux/features/driver/driverRegSlice";

const DriverSubmitApplication = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { formData, registrationStatus } = useSelector((state: AppRootState) => state.driverRegistration);
  const [registerDriver, { isLoading }] = useRegisterDriverMutation();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Validate form data before submission
  useEffect(() => {
    const errors: string[] = [];
    
    // Check required fields
    if (!formData.email) errors.push("Email is required");
    if (!formData.password) errors.push("Password is required");
    if (!formData.name) errors.push("Name is required");
    if (!formData.phone) errors.push("Phone number is required");
    if (!formData.address) errors.push("Address is required");
    if (!formData.state) errors.push("State is required");
    if (!formData.vehicleType) errors.push("Vehicle type is required");
    if (!formData.licenseNumber) errors.push("License number is required");
    if (!formData.vehicleCapacity) errors.push("Vehicle capacity is required");
    if (!formData.yearsOfExperience) errors.push("Years of experience is required");
    
    // Check phone validation
    if (formData.phone) {
      const phoneStr = formData.phone.toString();
      if (phoneStr.includes('+')) {
        errors.push("Phone number must not contain + sign");
      }
      if (!/^\d+$/.test(phoneStr)) {
        errors.push("Phone number must contain only digits");
      }
      if (phoneStr.length < 10 || phoneStr.length > 15) {
        errors.push("Phone number must be 10-15 digits");
      }
    }
    
    // Check files
    if (!formData.driverLicense) errors.push("Driver's license is required");
    if (!formData.vehicleRegistration) errors.push("Vehicle registration is required");
    if (!formData.transportCertificate) errors.push("Transport certificate is required");
    
    setValidationErrors(errors);
  }, [formData]);

  const validateFormData = () => {
    // Check if there are any validation errors
    if (validationErrors.length > 0) {
      alert(`Please fix the following errors:\n\n${validationErrors.join('\n')}`);
      return false;
    }
    
    // Additional validation for phone number
    if (formData.phone) {
      const phoneStr = formData.phone.toString();
      if (!/^\d+$/.test(phoneStr)) {
        alert("Phone number must contain only digits (no + sign)");
        return false;
      }
    }
    
    return true;
  };

  const handleSubmit = async () => {
    try {
      // Validate before submission
      if (!validateFormData()) {
        return;
      }

      setIsSubmitting(true);
      dispatch(setRegistrationLoading(true));
      
      // Debug: Check what's being sent
      console.log("Submitting driver registration with data:", {
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
        phoneDigitsOnly: /^\d+$/.test(formData.phone),
        vehicleType: formData.vehicleType,
        licenseNumber: formData.licenseNumber,
        files: {
          driverLicense: formData.driverLicense?.name,
          vehicleRegistration: formData.vehicleRegistration?.name,
          transportCertificate: formData.transportCertificate?.name,
        }
      });

      // Prepare FormData
      const formDataToSend = new FormData();
      
      // Add all form fields - MUST match API field names exactly
      formDataToSend.append("email", formData.email);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("name", formData.name);
      formDataToSend.append("phone", formData.phone.toString()); // Already cleaned in Redux
      formDataToSend.append("address", formData.address);
      formDataToSend.append("state", formData.state);
      formDataToSend.append("vehicleType", formData.vehicleType);
      formDataToSend.append("licenseNumber", formData.licenseNumber);
      formDataToSend.append("vehicleCapacity", formData.vehicleCapacity.toString());
      formDataToSend.append("yearsOfExperience", formData.yearsOfExperience.toString());
      
      // Optional field
      if (formData.previousExperience) {
        formDataToSend.append("previousExperience", formData.previousExperience);
      }
      
      // Add files - MUST match API field names exactly
      if (formData.driverLicense) {
        formDataToSend.append("driverLicense", formData.driverLicense);
      }
      if (formData.vehicleRegistration) {
        formDataToSend.append("vehicleRegistration", formData.vehicleRegistration);
      }
      if (formData.transportCertificate) {
        formDataToSend.append("transportCertificate", formData.transportCertificate);
      }
      
      // Debug: Log FormData contents
      console.log("FormData contents:");
      for (const [key, value] of formDataToSend.entries()) {
        console.log(`${key}:`, value instanceof File ? `${value.name} (${value.type})` : value);
      }
      
      // Call API
      const response = await registerDriver(formDataToSend).unwrap();
      
      console.log("Registration successful:", response);
      
      // Dispatch success
      dispatch(setRegistrationSuccess(response));
      
      // Navigate to driver login
      navigate("/driver-login");
      
    } catch (err: any) {
      console.error("Registration error details:", err);
      
      // Extract error message
      let errorMessage = "Registration failed. Please try again.";
      
      if (err?.data?.message) {
        errorMessage = err.data.message;
      } else if (err?.error) {
        errorMessage = err.error;
      } else if (err?.status === 400) {
        errorMessage = "Bad request. Please check your information.";
      } else if (err?.status === 409) {
        errorMessage = "User already exists with this email or phone.";
      } else if (err?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      }
      
      // Dispatch error
      dispatch(setRegistrationError(errorMessage));
      
      // Show detailed error alert
      let alertMessage = errorMessage;
      
      if (err?.data?.errors) {
        // Handle validation errors from API
        const errorDetails = Object.entries(err.data.errors)
          .map(([field, message]) => `${field}: ${message}`)
          .join('\n');
        alertMessage = `${errorMessage}\n\nDetails:\n${errorDetails}`;
      }
      
      alert(alertMessage);
      
    } finally {
      setIsSubmitting(false);
      dispatch(setRegistrationLoading(false));
    }
  };

  const handleCheckStatus = () => {
    handleSubmit();
  };

  const formatPhoneForDisplay = (phone: string) => {
    if (!phone) return "Not provided";
    
    // Clean the phone for display (just in case)
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX if 10 digits
    if (cleanPhone.length === 10) {
      return `(${cleanPhone.slice(0, 3)}) ${cleanPhone.slice(3, 6)}-${cleanPhone.slice(6)}`;
    }
    
    return cleanPhone || "Not provided";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <img src={logo} alt="Rescue Transit" className="h-12" />
          <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
            <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Training</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Review</span>
            </div>
          </div>

          {/* Review Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Review Your Application</h2>
            
            {validationErrors.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 text-red-800 mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">Please fix the following issues:</span>
                </div>
                <ul className="text-sm text-red-700 list-disc pl-5 space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Name</h3>
                  <p className="text-gray-900">{formData.name || "Not provided"}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Email</h3>
                  <p className="text-gray-900">{formData.email || "Not provided"}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Phone</h3>
                  <p className="text-gray-900">
                    {formatPhoneForDisplay(formData.phone)}
                    {formData.phone && !/^\d+$/.test(formData.phone) && (
                      <span className="ml-2 text-xs text-red-500">(Contains non-digit characters!)</span>
                    )}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">State</h3>
                  <p className="text-gray-900">{formData.state || "Not provided"}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Vehicle Type</h3>
                  <p className="text-gray-900">{formData.vehicleType || "Not provided"}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">License Plate</h3>
                  <p className="text-gray-900">{formData.licenseNumber || "Not provided"}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Documents Uploaded</h3>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    formData.driverLicense 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    Driver's License: {formData.driverLicense ? "✓" : "✗"}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    formData.vehicleRegistration 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    Vehicle Registration: {formData.vehicleRegistration ? "✓" : "✗"}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    formData.transportCertificate 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    Transport Certificate: {formData.transportCertificate ? "✓" : "✗"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Status Messages */}
          {registrationStatus.error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 text-red-800">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Submission Error</span>
              </div>
              <p className="text-sm text-red-700 mt-1">
                {registrationStatus.error}
              </p>
            </div>
          )}

          {isSubmitting ? (
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2E6FF3]"></div>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Submitting Application...</h2>
              <p className="text-gray-600">Please wait while we process your registration.</p>
            </div>
          ) : (
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Submit?</h2>
              <p className="text-gray-600">
                Review your information above. Once submitted, your application will be processed within 1-3 business days.
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleCheckStatus}
              disabled={isSubmitting || isLoading || validationErrors.length > 0}
              className="w-full bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </button>

            <button
              onClick={() => navigate("/driver-register-training")}
              disabled={isSubmitting}
              className="w-full bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition disabled:opacity-50"
            >
              Back to Training
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverSubmitApplication;



















// /* eslint-disable @typescript-eslint/no-explicit-any */
// // src/components/DriverSubmitApplication.tsx
// import logo from "@/assets/Logo/LogoMain.svg";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { AppDispatch, AppRootState } from "@/redux/store";
// import { useRegisterDriverMutation } from "@/redux/features/driver/driverRegApi";
// import { useState } from "react";
// import { setRegistrationError, setRegistrationLoading, setRegistrationSuccess } from "@/redux/features/driver/driverRegSlice";

// const DriverSubmitApplication = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch<AppDispatch>();
  
//   const { formData } = useSelector((state: AppRootState) => state.driverRegistration);
//   const [registerDriver, { isLoading, error }] = useRegisterDriverMutation();
  
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleSubmit = async () => {
//     try {
//       setIsSubmitting(true);
//       dispatch(setRegistrationLoading(true));
      
//       // Prepare FormData
//       const formDataToSend = new FormData();
      
//       // Add all form fields
//       formDataToSend.append("email", formData.email);
//       formDataToSend.append("password", formData.password);
//       formDataToSend.append("name", formData.name);
//       formDataToSend.append("phone", formData.phone);
//       formDataToSend.append("address", formData.address);
//       formDataToSend.append("state", formData.state);
//       formDataToSend.append("vehicleType", formData.vehicleType);
//       formDataToSend.append("licenseNumber", formData.licenseNumber);
//       formDataToSend.append("vehicleCapacity", formData.vehicleCapacity.toString());
//       formDataToSend.append("yearsOfExperience", formData.yearsOfExperience.toString());
      
//       if (formData.previousExperience) {
//         formDataToSend.append("previousExperience", formData.previousExperience);
//       }
      
//       // Add files
//       if (formData.driverLicense) {
//         formDataToSend.append("driverLicense", formData.driverLicense);
//       }
//       if (formData.vehicleRegistration) {
//         formDataToSend.append("vehicleRegistration", formData.vehicleRegistration);
//       }
//       if (formData.transportCertificate) {
//         formDataToSend.append("transportCertificate", formData.transportCertificate);
//       }
      
//       console.log("Submitting form data...", {
//         email: formData.email,
//         name: formData.name,
//         vehicleType: formData.vehicleType,
//         licenseNumber: formData.licenseNumber
//       });
      
//       // Call API
//       const response = await registerDriver(formDataToSend).unwrap();
      
//       console.log("Registration successful:", response);
      
//       // Dispatch success
//       dispatch(setRegistrationSuccess(response));
      
//       // Navigate to status page
//       navigate("/driver-check-status");
      
//     } catch (err: any) {
//       console.error("Registration error:", err);
//       dispatch(setRegistrationError(err?.data?.message || "Registration failed. Please try again."));
      
//       // Show error alert
//       alert(err?.data?.message || "Registration failed. Please try again.");
      
//     } finally {
//       setIsSubmitting(false);
//       dispatch(setRegistrationLoading(false));
//     }
//   };

//   const handleCheckStatus = () => {
//     // Validate if we have required data
//     if (!formData.email || !formData.password || !formData.name) {
//       alert("Please complete all registration steps first");
//       return;
//     }
    
//     handleSubmit();
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
//       <div className="w-full max-w-2xl">
//         {/* Logo */}
//         <div className="flex items-center justify-center mb-8">
//           <img src={logo} alt="Rescue Transit" className="h-12" />
//           <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white rounded-2xl shadow-lg p-8">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
//             <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
//           </div>

//           {/* Progress Steps */}
//           <div className="flex items-center justify-between mb-8">
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Training</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Review</span>
//             </div>
//           </div>

//           {/* Review Section */}
//           <div className="mb-8">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Review Your Application</h2>
            
//             <div className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">Name</h3>
//                   <p className="text-gray-900">{formData.name || "Not provided"}</p>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">Email</h3>
//                   <p className="text-gray-900">{formData.email || "Not provided"}</p>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">Phone</h3>
//                   <p className="text-gray-900">{formData.phone || "Not provided"}</p>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">State</h3>
//                   <p className="text-gray-900">{formData.state || "Not provided"}</p>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">Vehicle Type</h3>
//                   <p className="text-gray-900">{formData.vehicleType || "Not provided"}</p>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium text-gray-500">License Plate</h3>
//                   <p className="text-gray-900">{formData.licenseNumber || "Not provided"}</p>
//                 </div>
//               </div>
              
//               <div>
//                 <h3 className="text-sm font-medium text-gray-500 mb-1">Documents Uploaded</h3>
//                 <div className="flex flex-wrap gap-2">
//                   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                     formData.driverLicense 
//                       ? "bg-green-100 text-green-800" 
//                       : "bg-red-100 text-red-800"
//                   }`}>
//                     Driver's License: {formData.driverLicense ? "✓" : "✗"}
//                   </span>
//                   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                     formData.vehicleRegistration 
//                       ? "bg-green-100 text-green-800" 
//                       : "bg-red-100 text-red-800"
//                   }`}>
//                     Vehicle Registration: {formData.vehicleRegistration ? "✓" : "✗"}
//                   </span>
//                   <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                     formData.transportCertificate 
//                       ? "bg-green-100 text-green-800" 
//                       : "bg-red-100 text-red-800"
//                   }`}>
//                     Transport Certificate: {formData.transportCertificate ? "✓" : "✗"}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Success Message - Show before submission */}
//           {isSubmitting ? (
//             <div className="text-center mb-8">
//               <div className="flex justify-center mb-4">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2E6FF3]"></div>
//               </div>
//               <h2 className="text-xl font-bold text-gray-900 mb-2">Submitting Application...</h2>
//               <p className="text-gray-600">Please wait while we process your registration.</p>
//             </div>
//           ) : (
//             <div className="text-center mb-8">
//               <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Submit?</h2>
//               <p className="text-gray-600">
//                 Review your information above. Once submitted, your application will be processed within 1-3 business days.
//               </p>
//             </div>
//           )}

//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
//               <div className="flex items-center gap-2 text-red-800">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                 </svg>
//                 <span className="text-sm font-medium">Submission Error</span>
//               </div>
//               <p className="text-sm text-red-700 mt-1">
//                 {typeof error === 'string' ? error : 'An error occurred. Please try again.'}
//               </p>
//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             onClick={handleCheckStatus}
//             disabled={isSubmitting || isLoading}
//             className="w-full bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//           >
//             {isSubmitting ? (
//               <>
//                 <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Submitting...
//               </>
//             ) : (
//               "Submit Application"
//             )}
//           </button>

//           {/* Back Button */}
//           <button
//             onClick={() => navigate("/driver-register-training")}
//             disabled={isSubmitting}
//             className="w-full mt-4 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition disabled:opacity-50"
//           >
//             Back to Training
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverSubmitApplication;










// import logo from "@/assets/Logo/LogoMain.svg";
// import { useNavigate } from "react-router-dom";

// const DriverSubmitApplication = () => {
//   const navigate = useNavigate();

//   const handleSubmit = () => {
//     navigate("/driver-application-submitted");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
//       <div className="w-full max-w-2xl">
//         {/* Logo */}
//         <div className="flex items-center justify-center mb-8">
//           <img src={logo} alt="Rescue Transit" className="h-12" />
//           <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white rounded-2xl shadow-lg p-8">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
//             <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
//           </div>

//           {/* Progress Steps */}
//           <div className="flex items-center justify-between mb-8">
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Training</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Review</span>
//             </div>
//           </div>

//           {/* Success Icon */}
//           <div className="flex justify-center mb-6">
//             <div className="w-24 h-24 bg-[#2E6FF3] rounded-full flex items-center justify-center">
//               <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//               </svg>
//             </div>
//           </div>

//           {/* Success Message */}
//           <div className="text-center mb-8">
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted Successfully</h2>
//             <div className="space-y-2 text-gray-600">
//               <p className="text-sm">Thank you, John.</p>
//               <p className="text-sm">Your driver registration is now under review.</p>
//               <p className="text-sm">You'll get notified when approved.</p>
//             </div>
//           </div>

//           {/* Check Status Button */}
//           <button
//             onClick={handleSubmit}
//             className="w-full bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition cursor-pointer"
//           >
//             Check Status
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverSubmitApplication;