// src/components/DriverRegDoc.tsx
import logo from "@/assets/Logo/LogoMain.svg";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, AppRootState } from "@/redux/store";
import { goToNextStep, goToPreviousStep, updateDocuments, updateVehicleInfo } from "@/redux/features/driver/driverRegSlice";

const DriverRegDoc = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { formData } = useSelector((state: AppRootState) => state.driverRegistration);
  
  const [files, setFiles] = useState({
    driverLicense: null as File | null,
    vehicleRegistration: null as File | null,
    animalTransportCert: null as File | null
  });

  const [formDataLocal, setFormDataLocal] = useState({
    vehicleType: "",
    licensePlateNumber: "",
    vehicleCapacity: "",
    drivingExperience: "",
    previousExperience: ""
  });

  const [formErrors, setFormErrors] = useState({
    vehicleType: "",
    licensePlateNumber: "",
    vehicleCapacity: "",
    drivingExperience: "",
    driverLicense: "",
    vehicleRegistration: "",
  });

  // Initialize form data from Redux
  useEffect(() => {
    setFormDataLocal({
      vehicleType: formData.vehicleType || "",
      licensePlateNumber: formData.licenseNumber || "",
      vehicleCapacity: formData.vehicleCapacity?.toString() || "",
      drivingExperience: formData.yearsOfExperience?.toString() || "",
      previousExperience: formData.previousExperience || ""
    });
  }, [formData]);

  // Update files from Redux if they exist
  useEffect(() => {
    // Note: We can't store File objects directly in Redux
    // They need to be re-created or stored as base64
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof typeof files) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload PDF, JPG, or PNG files only');
        return;
      }
      
      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        alert('File size should be less than 5MB');
        return;
      }
      
      setFiles(prev => ({
        ...prev,
        [fieldName]: file
      }));
      
      // Clear error for this field
      setFormErrors(prev => ({
        ...prev,
        [fieldName]: ""
      }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormDataLocal(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    setFormErrors(prev => ({
      ...prev,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const errors = {
      vehicleType: "",
      licensePlateNumber: "",
      vehicleCapacity: "",
      drivingExperience: "",
      driverLicense: "",
      vehicleRegistration: "",
    };
    
    let isValid = true;
    
    // Validate vehicle type
    if (!formDataLocal.vehicleType) {
      errors.vehicleType = "Please select a vehicle type";
      isValid = false;
    }
    
    // Validate license plate
    if (!formDataLocal.licensePlateNumber.trim()) {
      errors.licensePlateNumber = "Please enter license plate number";
      isValid = false;
    }
    
    // Validate vehicle capacity
    if (!formDataLocal.vehicleCapacity) {
      errors.vehicleCapacity = "Please select vehicle capacity";
      isValid = false;
    } else {
      const capacity = parseInt(formDataLocal.vehicleCapacity);
      if (isNaN(capacity) || capacity < 1) {
        errors.vehicleCapacity = "Please enter a valid number";
        isValid = false;
      }
    }
    
    // Validate driving experience
    if (!formDataLocal.drivingExperience) {
      errors.drivingExperience = "Please enter years of experience";
      isValid = false;
    } else {
      const experience = parseInt(formDataLocal.drivingExperience);
      if (isNaN(experience) || experience < 0) {
        errors.drivingExperience = "Please enter a valid number";
        isValid = false;
      }
    }
    
    // Validate required files
    if (!files.driverLicense) {
      errors.driverLicense = "Please upload driver's license";
      isValid = false;
    }
    
    if (!files.vehicleRegistration) {
      errors.vehicleRegistration = "Please upload vehicle registration";
      isValid = false;
    }
    
    setFormErrors(errors);
    return isValid;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      alert("Please fill in all required fields correctly");
      return;
    }
    
    // Parse numeric values
    const vehicleCapacity = parseInt(formDataLocal.vehicleCapacity) || 0;
    const yearsOfExperience = parseInt(formDataLocal.drivingExperience) || 0;
    
    // Dispatch vehicle info to Redux
    dispatch(updateVehicleInfo({
      vehicleType: formDataLocal.vehicleType,
      licenseNumber: formDataLocal.licensePlateNumber,
      vehicleCapacity: vehicleCapacity,
      yearsOfExperience: yearsOfExperience,
      previousExperience: formDataLocal.previousExperience
    }));
    
    // Dispatch documents to Redux
    if (files.driverLicense && files.vehicleRegistration) {
      dispatch(updateDocuments({
        driverLicense: files.driverLicense,
        vehicleRegistration: files.vehicleRegistration,
        transportCertificate: files.animalTransportCert || new File([], "empty.txt") // Optional field
      }));
    }
    
    // Navigate to next step
    dispatch(goToNextStep());
    navigate("/driver-register-training");
  };

  const handleBack = () => {
    dispatch(goToPreviousStep());
    navigate("/driver-register");
  };

  const vehicleTypes = [
    { value: "SUV", label: "SUV" },
    { value: "VAN", label: "Van" },
    { value: "TRUCK", label: "Truck" },
    { value: "SEDAN", label: "Sedan" },
    { value: "HATCHBACK", label: "Hatchback" },
  ];

  const vehicleCapacityOptions = [
    { value: "1", label: "1 animal" },
    { value: "2", label: "2 animals" },
    { value: "4", label: "4 animals" },
    { value: "6", label: "6 animals" },
    { value: "8", label: "8+ animals" },
  ];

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
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">Training</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">Review</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleNext} className="space-y-6">
            {/* Vehicle Type and License Plate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type of Vehicle <span className="text-red-500">*</span>
                </label>
                <select
                  name="vehicleType"
                  value={formDataLocal.vehicleType}
                  onChange={handleInputChange}
                  required
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none ${
                    formErrors.vehicleType 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                >
                  <option value="">Select vehicle type</option>
                  {vehicleTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {formErrors.vehicleType && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.vehicleType}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  License Plate Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="licensePlateNumber"
                  value={formDataLocal.licensePlateNumber}
                  onChange={handleInputChange}
                  placeholder="Enter License Plate Number"
                  required
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none ${
                    formErrors.licensePlateNumber 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                />
                {formErrors.licensePlateNumber && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.licensePlateNumber}</p>
                )}
              </div>
            </div>

            {/* Vehicle Capacity and Driving Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Capacity (Animals) <span className="text-red-500">*</span>
                </label>
                <select
                  name="vehicleCapacity"
                  value={formDataLocal.vehicleCapacity}
                  onChange={handleInputChange}
                  required
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none ${
                    formErrors.vehicleCapacity 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                >
                  <option value="">Select capacity</option>
                  {vehicleCapacityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {formErrors.vehicleCapacity && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.vehicleCapacity}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Driving Experience <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="drivingExperience"
                  value={formDataLocal.drivingExperience}
                  onChange={handleInputChange}
                  placeholder="Enter years (e.g., 3)"
                  min="0"
                  max="50"
                  required
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none ${
                    formErrors.drivingExperience 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                />
                {formErrors.drivingExperience && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.drivingExperience}</p>
                )}
              </div>
            </div>

            {/* Previous Animal Transport Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Previous Animal Transport Experience (Optional) 
              </label>
              <input
                type="text"
                name="previousExperience"
                value={formDataLocal.previousExperience}
                onChange={handleInputChange}
                placeholder="e.g. 2 years with pets/ none etc"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
              />
            </div>

            {/* File Upload - Driver's License */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver's License <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="driverLicense"
                  onChange={(e) => handleFileChange(e, "driverLicense")}
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <label
                  htmlFor="driverLicense"
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border cursor-pointer hover:bg-gray-50 transition ${
                    formErrors.driverLicense 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                >
                  <span className="text-gray-500">
                    {files.driverLicense ? files.driverLicense.name : "Click to upload Driver's License"}
                  </span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </label>
              </div>
              {formErrors.driverLicense && (
                <p className="mt-1 text-sm text-red-600">{formErrors.driverLicense}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
            </div>

            {/* File Upload - Vehicle Registration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Registration <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="vehicleRegistration"
                  onChange={(e) => handleFileChange(e, "vehicleRegistration")}
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <label
                  htmlFor="vehicleRegistration"
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border cursor-pointer hover:bg-gray-50 transition ${
                    formErrors.vehicleRegistration 
                      ? "border-red-300 bg-red-50" 
                      : "border-gray-200 bg-[#F5F7FB]"
                  }`}
                >
                  <span className="text-gray-500">
                    {files.vehicleRegistration ? files.vehicleRegistration.name : "Click to upload Vehicle Registration"}
                  </span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </label>
              </div>
              {formErrors.vehicleRegistration && (
                <p className="mt-1 text-sm text-red-600">{formErrors.vehicleRegistration}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
            </div>

            {/* File Upload - Animal Transport Certification */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Animal Transport Certifications (if applicable)
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="animalTransportCert"
                  onChange={(e) => handleFileChange(e, "animalTransportCert")}
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <label
                  htmlFor="animalTransportCert"
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 cursor-pointer hover:bg-gray-50 transition"
                >
                  <span className="text-gray-500">
                    {files.animalTransportCert ? files.animalTransportCert.name : "Click to upload Animal Transport Certifications"}
                  </span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </label>
              </div>
              <p className="mt-1 text-xs text-gray-500">Optional - Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2"
              >
                Next
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DriverRegDoc;













// import logo from "@/assets/Logo/LogoMain.svg";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const DriverRegDoc = () => {
//   const navigate = useNavigate();
//   const [files, setFiles] = useState({
//     driverLicense: null as File | null,
//     vehicleRegistration: null as File | null,
//     animalTransportCert: null as File | null
//   });

//   const [formData, setFormData] = useState({
//     vehicleType: "",
//     licensePlateNumber: "",
//     vehicleCapacity: "",
//     drivingExperience: ""
//   });

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
//     if (e.target.files && e.target.files[0]) {
//       setFiles(prev => ({
//         ...prev,
//         [fieldName]: e.target.files![0]
//       }));
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleNext = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Navigate to training page
//     navigate("/driver-register-training");
//   };

//   const handleBack = () => {
//     navigate("/driver-register");
//   };

//   return (
    // <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
    //   <div className="w-full max-w-2xl">
    //     {/* Logo */}
    //     <div className="flex items-center justify-center mb-8">
    //       <img src={logo} alt="Rescue Transit" className="h-12" />
    //       <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
    //     </div>

    //     {/* Main Card */}
    //     <div className="bg-white rounded-2xl shadow-lg p-8">
    //       {/* Header */}
    //       <div className="text-center mb-8">
    //         <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
    //         <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
    //       </div>

    //       {/* Progress Steps */}
    //       <div className="flex items-center justify-between mb-8">
    //         <div className="flex flex-col items-center flex-1">
    //           <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
    //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    //               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //             </svg>
    //           </div>
    //           <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
    //         </div>
    //         <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
    //         <div className="flex flex-col items-center flex-1">
    //           <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
    //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    //             </svg>
    //           </div>
    //           <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
    //         </div>
    //         <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
    //         <div className="flex flex-col items-center flex-1">
    //           <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
    //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    //             </svg>
    //           </div>
    //           <span className="text-sm text-gray-400">Training</span>
    //         </div>
    //         <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
    //         <div className="flex flex-col items-center flex-1">
    //           <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
    //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    //             </svg>
    //           </div>
    //           <span className="text-sm text-gray-400">Review</span>
    //         </div>
    //       </div>

    //       {/* Form */}
    //       <form onSubmit={handleNext} className="space-y-6">
    //         {/* Vehicle Type and License Plate */}
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-2">
    //               Type of Vehicle <span className="text-red-500">*</span>
    //             </label>
    //             <select
    //               name="vehicleType"
    //               value={formData.vehicleType}
    //               onChange={handleInputChange}
    //               required
    //               className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
    //             >
    //               <option value="">SUV</option>
    //               <option value="Van">Van</option>
    //               <option value="Truck">Truck</option>
    //               <option value="Car">Car</option>
    //             </select>
    //           </div>
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-2">
    //               License Plate Number <span className="text-red-500">*</span>
    //             </label>
    //             <input
    //               type="text"
    //               name="licensePlateNumber"
    //               value={formData.licensePlateNumber}
    //               onChange={handleInputChange}
    //               placeholder="Enter License Plate Number"
    //               required
    //               className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
    //             />
    //           </div>
    //         </div>

    //         {/* Vehicle Capacity and Driving Experience */}
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-2">
    //               Vehicle Capacity (Animals) <span className="text-red-500">*</span>
    //             </label>
    //             <select
    //               name="vehicleCapacity"
    //               value={formData.vehicleCapacity}
    //               onChange={handleInputChange}
    //               required
    //               className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
    //             >
    //               <option value="">1 - 2 animals</option>
    //               <option value="3-5">3 - 5 animals</option>
    //               <option value="6-10">6 - 10 animals</option>
    //               <option value="10+">10+ animals</option>
    //             </select>
    //           </div>
    //           <div>
    //             <label className="block text-sm font-medium text-gray-700 mb-2">
    //               Year of Driving Experience <span className="text-red-500">*</span>
    //             </label>
    //             <input
    //               type="text"
    //               name="drivingExperience"
    //               value={formData.drivingExperience}
    //               onChange={handleInputChange}
    //               placeholder="3-5 years"
    //               required
    //               className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
    //             />
    //           </div>
    //         </div>

    //         {/* Previous Animal Transport Experience */}
    //         <div>
    //           <label className="block text-sm font-medium text-gray-700 mb-2">
    //             Previous Animal Transport Experience (Optional) 
    //           </label>
    //           <input
    //             type="text"
    //             placeholder="e.g. 2 years with pets/ none etc"
    //             className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
    //           />
    //         </div>

    //         {/* File Upload - Driver's License */}
    //         <div>
    //           <label className="block text-sm font-medium text-gray-700 mb-2">
    //             Driver's License <span className="text-red-500">*</span>
    //           </label>
    //           <div className="relative">
    //             <input
    //               type="file"
    //               id="driverLicense"
    //               onChange={(e) => handleFileChange(e, "driverLicense")}
    //               className="hidden"
    //               accept=".pdf,.jpg,.jpeg,.png"
    //             />
    //             <label
    //               htmlFor="driverLicense"
    //               className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 cursor-pointer hover:bg-gray-100 transition"
    //             >
    //               <span className="text-gray-500">
    //                 {files.driverLicense ? files.driverLicense.name : "Click to upload Driver's License"}
    //               </span>
    //               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    //               </svg>
    //             </label>
    //           </div>
    //         </div>

    //         {/* File Upload - Vehicle Registration */}
    //         <div>
    //           <label className="block text-sm font-medium text-gray-700 mb-2">
    //             Vehicle Registration <span className="text-red-500">*</span>
    //           </label>
    //           <div className="relative">
    //             <input
    //               type="file"
    //               id="vehicleRegistration"
    //               onChange={(e) => handleFileChange(e, "vehicleRegistration")}
    //               className="hidden"
    //               accept=".pdf,.jpg,.jpeg,.png"
    //             />
    //             <label
    //               htmlFor="vehicleRegistration"
    //               className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 cursor-pointer hover:bg-gray-100 transition"
    //             >
    //               <span className="text-gray-500">
    //                 {files.vehicleRegistration ? files.vehicleRegistration.name : "Click to upload Vehicle Registration"}
    //               </span>
    //               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    //               </svg>
    //             </label>
    //           </div>
    //         </div>

    //         {/* File Upload - Animal Transport Certification */}
    //         <div>
    //           <label className="block text-sm font-medium text-gray-700 mb-2">
    //             Animal Transport Certifications (if applicable)
    //           </label>
    //           <div className="relative">
    //             <input
    //               type="file"
    //               id="animalTransportCert"
    //               onChange={(e) => handleFileChange(e, "animalTransportCert")}
    //               className="hidden"
    //               accept=".pdf,.jpg,.jpeg,.png"
    //             />
    //             <label
    //               htmlFor="animalTransportCert"
    //               className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 cursor-pointer hover:bg-gray-100 transition"
    //             >
    //               <span className="text-gray-500">
    //                 {files.animalTransportCert ? files.animalTransportCert.name : "Click to upload Animal Transport Certifications"}
    //               </span>
    //               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    //               </svg>
    //             </label>
    //           </div>
    //         </div>

    //         {/* Buttons */}
    //         <div className="flex gap-4 pt-4">
    //           <button
    //             type="button"
    //             onClick={handleBack}
    //             className="flex-1 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition"
    //           >
    //             Back
    //           </button>
    //           <button
    //             type="submit"
    //             className="flex-1 bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2"
    //           >
    //             Next
    //             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    //             </svg>
    //           </button>
    //         </div>
    //       </form>
    //     </div>
    //   </div>
    // </div>
//   );
// };

// export default DriverRegDoc;